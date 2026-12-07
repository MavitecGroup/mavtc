import { useState, useRef, useEffect, useLayoutEffect, useCallback } from 'react';
import type { DesktopShortcut } from '@/types';

export interface PillDropTarget {
  field: 'grupo' | 'categoria';
  name: string;
  isPrincipal: boolean;
}

export interface DragSession {
  activeId: number;
  primaryShortcut: DesktopShortcut;
  movingShortcuts: DesktopShortcut[];
  movingIdSet: Set<number>;
  isPrincipal: boolean;
  cardWidth: number;
  cardHeight: number;
  initialLeft: number;
  initialTop: number;
  settling: boolean;
  settleLeft: number;
  settleTop: number;
}

interface SlotRect {
  id: number;
  shortcut: DesktopShortcut;
  index: number;
  left: number;
  right: number;
  top: number;
  bottom: number;
  width: number;
  height: number;
  cx: number;
  cy: number;
}

interface UseShortcutGridDragOptions {
  filteredPrincipal: DesktopShortcut[];
  filteredPersonal: DesktopShortcut[];
  canEditPrincipal: boolean;
  selectedShortcutIds: Set<number>;
  favoriteIds: Set<number>;
  onCommitReorder: (orderedVisibleIds: number[], isPrincipal: boolean) => void;
  onDropToPill: (moving: DesktopShortcut[], target: PillDropTarget) => void;
  onDropToFolder: (moving: DesktopShortcut[], folder: DesktopShortcut) => void;
}

const DRAG_THRESHOLD_PX = 6;
const TOUCH_HOLD_MS = 220;
const SETTLE_DURATION_MS = 185;
const FLIP_DURATION_MS = 260;

export function useShortcutGridDrag({
  filteredPrincipal,
  filteredPersonal,
  canEditPrincipal,
  selectedShortcutIds,
  favoriteIds,
  onCommitReorder,
  onDropToPill,
  onDropToFolder,
}: UseShortcutGridDragOptions) {
  const [dragSession, setDragSession] = useState<DragSession | null>(null);
  const [liveOrderIds, setLiveOrderIds] = useState<number[] | null>(null);
  const [dropFolderId, setDropFolderId] = useState<number | null>(null);
  const [dropPillTarget, setDropPillTarget] = useState<PillDropTarget | null>(null);

  const justDraggedRef = useRef(false);
  const overlayOuterRef = useRef<HTMLDivElement | null>(null);
  const overlayInnerRef = useRef<HTMLDivElement | null>(null);

  // Registro dos elementos DOM de cada card e dos containers com scroll
  const cardElsRef = useRef<Map<string, HTMLElement>>(new Map());
  const containerElsRef = useRef<{ principal: HTMLElement | null; personal: HTMLElement | null }>({
    principal: null,
    personal: null,
  });

  // Refs mutáveis para leitura sem stale closures durante pointermove/up
  const filteredPrincipalRef = useRef(filteredPrincipal);
  filteredPrincipalRef.current = filteredPrincipal;
  const filteredPersonalRef = useRef(filteredPersonal);
  filteredPersonalRef.current = filteredPersonal;
  const canEditPrincipalRef = useRef(canEditPrincipal);
  canEditPrincipalRef.current = canEditPrincipal;
  const selectedIdsRef = useRef(selectedShortcutIds);
  selectedIdsRef.current = selectedShortcutIds;
  const favoriteIdsRef = useRef(favoriteIds);
  favoriteIdsRef.current = favoriteIds;
  const callbacksRef = useRef({ onCommitReorder, onDropToPill, onDropToFolder });
  callbacksRef.current = { onCommitReorder, onDropToPill, onDropToFolder };

  // Snapshots geométricos para FLIP e hit-testing livre de oscilação
  const prevRectsRef = useRef<Map<number, DOMRect>>(new Map());
  const restingSlotsRef = useRef<SlotRect[]>([]);
  const flipContextRef = useRef<{ isPrincipal: boolean; skipId: number | null } | null>(null);
  const settleTimerRef = useRef<number | null>(null);
  const tiltResetTimerRef = useRef<number | null>(null);
  const autoScrollRafRef = useRef<number | null>(null);

  const activeDragRef = useRef<{
    activeId: number;
    primaryShortcut: DesktopShortcut;
    movingShortcuts: DesktopShortcut[];
    movingIdSet: Set<number>;
    isPrincipal: boolean;
    offsetX: number;
    offsetY: number;
    pointerX: number;
    pointerY: number;
    lastPointerX: number;
    cardWidth: number;
    cardHeight: number;
    originVisibleIds: number[];
    originLiveOrderIds: number[];
    liveOrderIds: number[];
    dropFolderId: number | null;
    dropPillTarget: PillDropTarget | null;
    pointerId: number;
  } | null>(null);

  const pendingDragRef = useRef<{
    shortcut: DesktopShortcut;
    startX: number;
    startY: number;
    pointerId: number;
    pointerType: string;
    cardEl: HTMLElement;
    touchTimer: number | null;
  } | null>(null);

  const cardKey = (isPrincipal: boolean, id: number) => `${isPrincipal ? 'p' : 'u'}:${id}`;

  const registerCardEl = useCallback((isPrincipal: boolean, id: number, el: HTMLElement | null) => {
    const key = cardKey(isPrincipal, id);
    if (el) {
      cardElsRef.current.set(key, el);
    } else {
      cardElsRef.current.delete(key);
    }
  }, []);

  const registerContainerEl = useCallback((isPrincipal: boolean, el: HTMLElement | null) => {
    if (isPrincipal) {
      containerElsRef.current.principal = el;
    } else {
      containerElsRef.current.personal = el;
    }
  }, []);

  const getContainerEl = (isPrincipal: boolean) =>
    isPrincipal ? containerElsRef.current.principal : containerElsRef.current.personal;

  const getBaseList = (isPrincipal: boolean) =>
    isPrincipal ? filteredPrincipalRef.current : filteredPersonalRef.current;

  const capturePrevRects = useCallback((isPrincipal: boolean, ids: number[]) => {
    const map = new Map<number, DOMRect>();
    for (const id of ids) {
      const el = cardElsRef.current.get(cardKey(isPrincipal, id));
      if (el) {
        map.set(id, el.getBoundingClientRect());
      }
    }
    prevRectsRef.current = map;
  }, []);

  const clearInlineCardStyles = useCallback((isPrincipal: boolean) => {
    const prefix = isPrincipal ? 'p:' : 'u:';
    cardElsRef.current.forEach((el, key) => {
      if (key.startsWith(prefix)) {
        el.style.transition = '';
        el.style.transform = '';
        el.style.willChange = '';
      }
    });
  }, []);

  // Posiciona o overlay flutuante sincronamente antes do primeiro paint (imune a re-renders do relógio)
  useLayoutEffect(() => {
    const active = activeDragRef.current;
    if (!dragSession || !active || dragSession.settling) return;
    if (overlayOuterRef.current) {
      const left = active.pointerX - active.offsetX;
      const top = active.pointerY - active.offsetY;
      overlayOuterRef.current.style.transition = '';
      overlayOuterRef.current.style.transform = `translate3d(${left}px, ${top}px, 0)`;
    }
    if (overlayInnerRef.current) {
      overlayInnerRef.current.style.transition = 'transform 130ms cubic-bezier(0.22, 1, 0.36, 1)';
      overlayInnerRef.current.style.transform = 'scale(1.06) rotate(0deg)';
    }
  }, [dragSession?.activeId]);

  // FLIP + medição das posições finais de repouso (sem transform)
  useLayoutEffect(() => {
    const flipCtx = flipContextRef.current;
    if (!flipCtx || !liveOrderIds) return;

    const { isPrincipal, skipId } = flipCtx;
    const containerEl = getContainerEl(isPrincipal);
    const listMap = new Map(getBaseList(isPrincipal).map((s) => [s.id, s]));

    // 1. Limpar transforms inline antes de medir layout real
    for (const id of liveOrderIds) {
      const el = cardElsRef.current.get(cardKey(isPrincipal, id));
      if (el) {
        el.style.transition = '';
        el.style.transform = '';
      }
    }

    const containerRect = containerEl ? containerEl.getBoundingClientRect() : { left: 0, top: 0 };
    const scrollLeft = containerEl ? containerEl.scrollLeft : 0;
    const scrollTop = containerEl ? containerEl.scrollTop : 0;

    // 2. Medir novas posições de repouso e calcular deltas FLIP
    const nextSlots: SlotRect[] = [];
    const toAnimate: Array<{ el: HTMLElement; dx: number; dy: number }> = [];

    liveOrderIds.forEach((id, index) => {
      const el = cardElsRef.current.get(cardKey(isPrincipal, id));
      const shortcut = listMap.get(id);
      if (!el || !shortcut) return;

      const rect = el.getBoundingClientRect();
      const left = rect.left - containerRect.left + scrollLeft;
      const top = rect.top - containerRect.top + scrollTop;
      nextSlots.push({
        id,
        shortcut,
        index,
        left,
        right: left + rect.width,
        top,
        bottom: top + rect.height,
        width: rect.width,
        height: rect.height,
        cx: left + rect.width / 2,
        cy: top + rect.height / 2,
      });

      if (skipId !== null && id === skipId) return;

      const prev = prevRectsRef.current.get(id);
      if (prev) {
        const dx = prev.left - rect.left;
        const dy = prev.top - rect.top;
        if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) {
          toAnimate.push({ el, dx, dy });
        }
      }
    });

    restingSlotsRef.current = nextSlots;
    prevRectsRef.current.clear();

    if (toAnimate.length === 0) return;

    // 3. Inverter: posiciona imediatamente no ponto anterior
    for (const { el, dx, dy } of toAnimate) {
      el.style.willChange = 'transform';
      el.style.transition = 'none';
      el.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
    }

    // Força 1 único reflow para aplicar o estado invertido antes da transição
    void toAnimate[0].el.getBoundingClientRect();

    // 4. Play: desliza suavemente para a nova posição
    for (const { el } of toAnimate) {
      el.style.transition = `transform ${FLIP_DURATION_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`;
      el.style.transform = 'translate3d(0px, 0px, 0px)';
    }
  }, [liveOrderIds]);

  const stopAutoScroll = useCallback(() => {
    if (autoScrollRafRef.current !== null) {
      cancelAnimationFrame(autoScrollRafRef.current);
      autoScrollRafRef.current = null;
    }
  }, []);

  const updateOverlayTransform = useCallback((pointerX: number, pointerY: number, vx: number) => {
    const active = activeDragRef.current;
    if (!active) return;

    const left = pointerX - active.offsetX;
    const top = pointerY - active.offsetY;

    if (overlayOuterRef.current) {
      overlayOuterRef.current.style.transform = `translate3d(${left}px, ${top}px, 0)`;
    }

    if (overlayInnerRef.current) {
      const tilt = Math.max(-5.5, Math.min(5.5, vx * 0.28));
      overlayInnerRef.current.style.transform = `scale(1.06) rotate(${tilt.toFixed(2)}deg)`;
      if (tiltResetTimerRef.current !== null) {
        window.clearTimeout(tiltResetTimerRef.current);
      }
      tiltResetTimerRef.current = window.setTimeout(() => {
        if (overlayInnerRef.current && activeDragRef.current) {
          overlayInnerRef.current.style.transform = 'scale(1.06) rotate(0deg)';
        }
      }, 90);
    }
  }, []);

  const hitTestAndReorder = useCallback(
    (pointerX: number, pointerY: number) => {
      const active = activeDragRef.current;
      if (!active) return;

      const isPrincipal = active.isPrincipal;

      // 1. Verificar se o ponteiro está sobre alguma pílula de Setor / Categoria / Subcategoria
      const pills = document.querySelectorAll<HTMLElement>(
        `[data-drop-field][data-drop-principal="${isPrincipal ? 'true' : 'false'}"]`
      );
      let matchedPill: PillDropTarget | null = null;
      pills.forEach((pill) => {
        if (matchedPill) return;
        const r = pill.getBoundingClientRect();
        if (pointerX >= r.left && pointerX <= r.right && pointerY >= r.top && pointerY <= r.bottom) {
          const field = pill.dataset.dropField as 'grupo' | 'categoria' | undefined;
          const name = pill.dataset.dropName;
          if (field && name) {
            matchedPill = { field, name, isPrincipal };
          }
        }
      });

      if (matchedPill) {
        const nextPill = matchedPill as PillDropTarget;
        const prevPill = active.dropPillTarget;
        if (
          !prevPill ||
          prevPill.field !== nextPill.field ||
          prevPill.name !== nextPill.name ||
          prevPill.isPrincipal !== nextPill.isPrincipal
        ) {
          active.dropPillTarget = nextPill;
          setDropPillTarget(nextPill);
        }
        if (active.dropFolderId !== null) {
          active.dropFolderId = null;
          setDropFolderId(null);
        }
        return;
      } else if (active.dropPillTarget !== null) {
        active.dropPillTarget = null;
        setDropPillTarget(null);
      }

      // 2. Converter o centro visual do card arrastado para o espaço de conteúdo do container
      const containerEl = getContainerEl(isPrincipal);
      const containerRect = containerEl ? containerEl.getBoundingClientRect() : { left: 0, top: 0 };
      const cardCenterX = pointerX - active.offsetX + active.cardWidth / 2;
      const cardCenterY = pointerY - active.offsetY + active.cardHeight / 2;
      const px = cardCenterX - containerRect.left + (containerEl ? containerEl.scrollLeft : 0);
      const py = cardCenterY - containerRect.top + (containerEl ? containerEl.scrollTop : 0);

      const slots = restingSlotsRef.current;
      if (slots.length <= 1) return;

      // Verificar se o ponteiro está próximo da área da grade
      let minTop = Infinity;
      let maxBottom = -Infinity;
      let minLeft = Infinity;
      let maxRight = -Infinity;
      for (const s of slots) {
        if (s.top < minTop) minTop = s.top;
        if (s.bottom > maxBottom) maxBottom = s.bottom;
        if (s.left < minLeft) minLeft = s.left;
        if (s.right > maxRight) maxRight = s.right;
      }

      if (py < minTop - 80 || py > maxBottom + 100 || px < minLeft - 120 || px > maxRight + 120) {
        if (active.dropFolderId !== null) {
          active.dropFolderId = null;
          setDropFolderId(null);
        }
        return;
      }

      // 3. Verificar se o ponteiro está no miolo central de uma pasta (tab_group)
      let hoveredFolderId: number | null = null;
      for (const s of slots) {
        if (s.id === active.activeId) continue;
        if (s.shortcut.tipo !== 'tab_group') continue;
        const insetX = s.width * 0.22;
        const insetY = s.height * 0.18;
        if (
          px >= s.left + insetX &&
          px <= s.right - insetX &&
          py >= s.top + insetY &&
          py <= s.bottom - insetY
        ) {
          hoveredFolderId = s.id;
          break;
        }
      }

      if (hoveredFolderId !== null) {
        if (active.dropFolderId !== hoveredFolderId) {
          active.dropFolderId = hoveredFolderId;
          setDropFolderId(hoveredFolderId);
        }
        return;
      } else if (active.dropFolderId !== null) {
        active.dropFolderId = null;
        setDropFolderId(null);
      }

      // 4. Encontrar slot destino para reordenação (mantendo zona de favoritos intacta)
      const currentIdx = active.liveOrderIds.indexOf(active.activeId);
      if (currentIdx === -1) return;

      const favs = favoriteIdsRef.current;
      const activeIsFav = favs.has(active.activeId);
      const eligibleSlots = slots.filter(
        (s) => s.id === active.activeId || favs.has(s.id) === activeIsFav
      );
      if (eligibleSlots.length <= 1) return;

      // Agrupar slots elegíveis em linhas visuais
      const rows: Array<{ cy: number; top: number; bottom: number; items: SlotRect[] }> = [];
      for (const slot of eligibleSlots) {
        const existingRow = rows.find(
          (row) => Math.abs(row.cy - slot.cy) < slot.height * 0.55
        );
        if (existingRow) {
          existingRow.items.push(slot);
          existingRow.top = Math.min(existingRow.top, slot.top);
          existingRow.bottom = Math.max(existingRow.bottom, slot.bottom);
          existingRow.cy = (existingRow.top + existingRow.bottom) / 2;
        } else {
          rows.push({
            cy: slot.cy,
            top: slot.top,
            bottom: slot.bottom,
            items: [slot],
          });
        }
      }
      rows.sort((a, b) => a.cy - b.cy);
      rows.forEach((r) => r.items.sort((a, b) => a.left - b.left));

      // Identificar a linha onde está o ponteiro
      let targetRow = rows[0];
      let bestRowDist = Math.abs(py - rows[0].cy);
      for (let i = 1; i < rows.length; i++) {
        const d = Math.abs(py - rows[i].cy);
        if (d < bestRowDist) {
          bestRowDist = d;
          targetRow = rows[i];
        }
      }

      const currentSlot = slots[currentIdx];
      const onSameRow =
        currentSlot && Math.abs(targetRow.cy - currentSlot.cy) < currentSlot.height * 0.55;

      let targetIndex = currentIdx;

      if (onSameRow) {
        // Mesma linha: histerese direcional (15% dentro do card vizinho pelo centro do card arrastado) — responsivo e sem oscilação!
        let rightmostCrossed: number | null = null;
        let leftmostCrossed: number | null = null;

        for (const s of targetRow.items) {
          if (s.index > currentIdx && px > s.left + s.width * 0.15) {
            rightmostCrossed = s.index;
          } else if (s.index < currentIdx && px < s.right - s.width * 0.15) {
            if (leftmostCrossed === null) {
              leftmostCrossed = s.index;
            }
          }
        }

        if (rightmostCrossed !== null) {
          targetIndex = rightmostCrossed;
        } else if (leftmostCrossed !== null) {
          targetIndex = leftmostCrossed;
        }
      } else {
        // Outra linha: escolhe o slot com centro horizontal mais próximo do ponteiro
        let closestSlot = targetRow.items[0];
        let minDx = Math.abs(px - closestSlot.cx);
        for (let i = 1; i < targetRow.items.length; i++) {
          const d = Math.abs(px - targetRow.items[i].cx);
          if (d < minDx) {
            minDx = d;
            closestSlot = targetRow.items[i];
          }
        }
        targetIndex = closestSlot.index;
      }

      if (targetIndex !== currentIdx) {
        capturePrevRects(isPrincipal, active.liveOrderIds);
        const nextOrder = [...active.liveOrderIds];
        nextOrder.splice(currentIdx, 1);
        nextOrder.splice(targetIndex, 0, active.activeId);
        active.liveOrderIds = nextOrder;
        setLiveOrderIds(nextOrder);
      }
    },
    [capturePrevRects]
  );

  const startAutoScrollLoop = useCallback(() => {
    if (autoScrollRafRef.current !== null) return;

    const tick = () => {
      const active = activeDragRef.current;
      if (!active) {
        autoScrollRafRef.current = null;
        return;
      }
      const containerEl = getContainerEl(active.isPrincipal);
      if (containerEl) {
        const rect = containerEl.getBoundingClientRect();
        const edge = 64;
        let delta = 0;
        if (active.pointerY < rect.top + edge && containerEl.scrollTop > 0) {
          const factor = 1 - Math.max(0, active.pointerY - rect.top) / edge;
          delta = -Math.ceil(4 + factor * 12);
        } else if (
          active.pointerY > rect.bottom - edge &&
          containerEl.scrollTop + containerEl.clientHeight < containerEl.scrollHeight
        ) {
          const factor = 1 - Math.max(0, rect.bottom - active.pointerY) / edge;
          delta = Math.ceil(4 + factor * 12);
        }
        if (delta !== 0) {
          containerEl.scrollTop += delta;
          hitTestAndReorder(active.pointerX, active.pointerY);
        }
      }
      autoScrollRafRef.current = requestAnimationFrame(tick);
    };

    autoScrollRafRef.current = requestAnimationFrame(tick);
  }, [hitTestAndReorder]);

  const beginActiveDrag = useCallback(
    (
      shortcut: DesktopShortcut,
      cardEl: HTMLElement,
      startX: number,
      startY: number,
      pointerX: number,
      pointerY: number,
      pointerId: number
    ) => {
      if (settleTimerRef.current !== null) {
        window.clearTimeout(settleTimerRef.current);
        settleTimerRef.current = null;
      }

      const isPrincipal = Boolean(shortcut.is_principal);
      const visibleList = getBaseList(isPrincipal);
      const selected = selectedIdsRef.current;

      const movingShortcuts =
        selected.size > 1 && selected.has(shortcut.id)
          ? visibleList.filter((s) => selected.has(s.id))
          : [shortcut];

      const movingIdSet = new Set(movingShortcuts.map((s) => s.id));
      const originVisibleIds = visibleList.map((s) => s.id);
      const originLiveOrderIds = originVisibleIds.filter(
        (id) => id === shortcut.id || !movingIdSet.has(id)
      );

      const rect = cardEl.getBoundingClientRect();
      const offsetX = startX - rect.left;
      const offsetY = startY - rect.top;
      const initialLeft = pointerX - offsetX;
      const initialTop = pointerY - offsetY;

      // Captura posições antes caso multi-seleção recolha cards secundários
      capturePrevRects(isPrincipal, originVisibleIds);
      flipContextRef.current = { isPrincipal, skipId: shortcut.id };

      justDraggedRef.current = true;
      activeDragRef.current = {
        activeId: shortcut.id,
        primaryShortcut: shortcut,
        movingShortcuts,
        movingIdSet,
        isPrincipal,
        offsetX,
        offsetY,
        pointerX,
        pointerY,
        lastPointerX: pointerX,
        cardWidth: rect.width,
        cardHeight: rect.height,
        originVisibleIds,
        originLiveOrderIds,
        liveOrderIds: originLiveOrderIds,
        dropFolderId: null,
        dropPillTarget: null,
        pointerId,
      };

      document.body.style.cursor = 'grabbing';
      document.body.style.userSelect = 'none';
      document.body.style.touchAction = 'none';

      setLiveOrderIds(originLiveOrderIds);
      setDropFolderId(null);
      setDropPillTarget(null);
      setDragSession({
        activeId: shortcut.id,
        primaryShortcut: shortcut,
        movingShortcuts,
        movingIdSet,
        isPrincipal,
        cardWidth: rect.width,
        cardHeight: rect.height,
        initialLeft,
        initialTop,
        settling: false,
        settleLeft: initialLeft,
        settleTop: initialTop,
      });

      startAutoScrollLoop();
    },
    [capturePrevRects, startAutoScrollLoop]
  );

  const finishDrag = useCallback(
    (cancelled: boolean) => {
      stopAutoScroll();
      if (tiltResetTimerRef.current !== null) {
        window.clearTimeout(tiltResetTimerRef.current);
        tiltResetTimerRef.current = null;
      }

      document.body.style.cursor = '';
      document.body.style.userSelect = '';
      document.body.style.touchAction = '';

      const active = activeDragRef.current;
      if (!active) return;

      const {
        activeId,
        isPrincipal,
        movingShortcuts,
        originVisibleIds,
        originLiveOrderIds,
        liveOrderIds: currentLiveIds,
        dropPillTarget: finalPill,
        dropFolderId: finalFolderId,
      } = active;

      activeDragRef.current = null;
      setDropPillTarget(null);
      setDropFolderId(null);

      // 1. Cancelado via Escape -> volta suavemente à ordem original
      if (cancelled) {
        capturePrevRects(isPrincipal, currentLiveIds);
        flipContextRef.current = { isPrincipal, skipId: null };
        setLiveOrderIds(originLiveOrderIds);
        setDragSession(null);
        window.setTimeout(() => {
          flipContextRef.current = null;
          setLiveOrderIds(null);
          clearInlineCardStyles(isPrincipal);
          justDraggedRef.current = false;
        }, FLIP_DURATION_MS + 30);
        return;
      }

      flipContextRef.current = null;

      // 2. Solto em pílula de Setor / Categoria / Subcategoria
      if (finalPill) {
        setDragSession(null);
        setLiveOrderIds(null);
        clearInlineCardStyles(isPrincipal);
        callbacksRef.current.onDropToPill(movingShortcuts, finalPill);
        window.setTimeout(() => {
          justDraggedRef.current = false;
        }, 150);
        return;
      }

      // 3. Solto no miolo de uma pasta (tab_group)
      if (finalFolderId !== null) {
        const targetFolder = getBaseList(isPrincipal).find((s) => s.id === finalFolderId);
        setDragSession(null);
        setLiveOrderIds(null);
        clearInlineCardStyles(isPrincipal);
        if (targetFolder) {
          callbacksRef.current.onDropToFolder(movingShortcuts, targetFolder);
        }
        window.setTimeout(() => {
          justDraggedRef.current = false;
        }, 150);
        return;
      }

      // 4. Solto na grade: expande grupo selecionado no ponto do placeholder e persiste se mudou
      const movingIdsOrdered = movingShortcuts.map((m) => m.id);
      const finalVisibleIds: number[] = [];
      for (const id of currentLiveIds) {
        if (id === activeId) {
          finalVisibleIds.push(...movingIdsOrdered);
        } else {
          finalVisibleIds.push(id);
        }
      }

      const orderChanged =
        finalVisibleIds.length === originVisibleIds.length &&
        finalVisibleIds.some((id, idx) => id !== originVisibleIds[idx]);

      // Medir posição final do slot placeholder para animação suave de encaixe (settle)
      const placeholderEl = cardElsRef.current.get(cardKey(isPrincipal, activeId));
      const settleRect = placeholderEl?.getBoundingClientRect();

      if (orderChanged) {
        callbacksRef.current.onCommitReorder(finalVisibleIds, isPrincipal);
      }

      if (settleRect && overlayOuterRef.current) {
        setDragSession((prev) =>
          prev
            ? {
                ...prev,
                settling: true,
                settleLeft: settleRect.left,
                settleTop: settleRect.top,
              }
            : null
        );

        requestAnimationFrame(() => {
          if (overlayOuterRef.current) {
            overlayOuterRef.current.style.transition = `transform ${SETTLE_DURATION_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`;
            overlayOuterRef.current.style.transform = `translate3d(${settleRect.left}px, ${settleRect.top}px, 0)`;
          }
          if (overlayInnerRef.current) {
            overlayInnerRef.current.style.transition = `transform ${SETTLE_DURATION_MS}ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow ${SETTLE_DURATION_MS}ms ease`;
            overlayInnerRef.current.style.transform = 'scale(1) rotate(0deg)';
          }
        });

        settleTimerRef.current = window.setTimeout(() => {
          settleTimerRef.current = null;
          setDragSession(null);
          setLiveOrderIds(null);
          clearInlineCardStyles(isPrincipal);
          justDraggedRef.current = false;
        }, SETTLE_DURATION_MS + 10);
      } else {
        setDragSession(null);
        setLiveOrderIds(null);
        clearInlineCardStyles(isPrincipal);
        window.setTimeout(() => {
          justDraggedRef.current = false;
        }, 150);
      }
    },
    [capturePrevRects, clearInlineCardStyles, stopAutoScroll]
  );

  // Listeners globais enquanto há drag pendente ou ativo
  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      const pending = pendingDragRef.current;
      if (pending && e.pointerId === pending.pointerId) {
        const dx = e.clientX - pending.startX;
        const dy = e.clientY - pending.startY;
        const dist = Math.hypot(dx, dy);

        if (pending.pointerType === 'touch') {
          // Em telas touch, movimento antes do long-press cancela o arrasto para permitir rolagem
          if (dist > 10) {
            if (pending.touchTimer !== null) {
              window.clearTimeout(pending.touchTimer);
            }
            pendingDragRef.current = null;
          }
          return;
        }

        if (dist >= DRAG_THRESHOLD_PX) {
          const { shortcut, cardEl, startX, startY, pointerId } = pending;
          pendingDragRef.current = null;
          beginActiveDrag(shortcut, cardEl, startX, startY, e.clientX, e.clientY, pointerId);
          updateOverlayTransform(e.clientX, e.clientY, dx);
          hitTestAndReorder(e.clientX, e.clientY);
        }
        return;
      }

      const active = activeDragRef.current;
      if (active && e.pointerId === active.pointerId) {
        e.preventDefault();
        const vx = e.clientX - active.lastPointerX;
        active.lastPointerX = e.clientX;
        active.pointerX = e.clientX;
        active.pointerY = e.clientY;
        updateOverlayTransform(e.clientX, e.clientY, vx);
        hitTestAndReorder(e.clientX, e.clientY);
      }
    };

    const handlePointerUp = (e: PointerEvent) => {
      const pending = pendingDragRef.current;
      if (pending && e.pointerId === pending.pointerId) {
        if (pending.touchTimer !== null) {
          window.clearTimeout(pending.touchTimer);
        }
        pendingDragRef.current = null;
        return;
      }

      const active = activeDragRef.current;
      if (active && e.pointerId === active.pointerId) {
        finishDrag(false);
      }
    };

    const handlePointerCancel = (e: PointerEvent) => {
      const pending = pendingDragRef.current;
      if (pending && e.pointerId === pending.pointerId) {
        if (pending.touchTimer !== null) {
          window.clearTimeout(pending.touchTimer);
        }
        pendingDragRef.current = null;
        return;
      }

      const active = activeDragRef.current;
      if (active && e.pointerId === active.pointerId) {
        finishDrag(true);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activeDragRef.current) {
        e.preventDefault();
        finishDrag(true);
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: false });
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerCancel);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerCancel);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [beginActiveDrag, finishDrag, hitTestAndReorder, updateOverlayTransform]);

  // Limpeza ao desmontar
  useEffect(() => {
    return () => {
      stopAutoScroll();
      if (settleTimerRef.current !== null) window.clearTimeout(settleTimerRef.current);
      if (tiltResetTimerRef.current !== null) window.clearTimeout(tiltResetTimerRef.current);
      if (pendingDragRef.current?.touchTimer) window.clearTimeout(pendingDragRef.current.touchTimer);
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
      document.body.style.touchAction = '';
    };
  }, [stopAutoScroll]);

  const handleCardPointerDown = useCallback(
    (e: React.PointerEvent<HTMLElement>, shortcut: DesktopShortcut) => {
      if (e.button !== 0) return;
      if (shortcut.is_principal && !canEditPrincipalRef.current) return;

      // Não inicia arrasto se clicou em um botão interno (ex: badge da pasta)
      const target = e.target as HTMLElement | null;
      if (target && target.closest('button')) return;

      const cardEl = e.currentTarget;
      const startX = e.clientX;
      const startY = e.clientY;
      const pointerId = e.pointerId;
      const pointerType = e.pointerType;

      let touchTimer: number | null = null;
      if (pointerType === 'touch') {
        touchTimer = window.setTimeout(() => {
          const pending = pendingDragRef.current;
          if (!pending || pending.pointerId !== pointerId) return;
          pendingDragRef.current = null;
          if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
            try {
              navigator.vibrate(15);
            } catch {
              // ignore
            }
          }
          beginActiveDrag(shortcut, cardEl, startX, startY, startX, startY, pointerId);
        }, TOUCH_HOLD_MS);
      }

      pendingDragRef.current = {
        shortcut,
        startX,
        startY,
        pointerId,
        pointerType,
        cardEl,
        touchTimer,
      };
    },
    [beginActiveDrag]
  );

  // Ordena a lista visível conforme a prévia em tempo real durante o arrasto
  const getOrderedShortcuts = useCallback(
    (baseList: DesktopShortcut[], isPrincipal: boolean): DesktopShortcut[] => {
      if (!dragSession || dragSession.isPrincipal !== isPrincipal || !liveOrderIds) {
        return baseList;
      }
      const byId = new Map(baseList.map((s) => [s.id, s]));
      const ordered: DesktopShortcut[] = [];
      for (const id of liveOrderIds) {
        const found = byId.get(id);
        if (found) ordered.push(found);
      }
      return ordered;
    },
    [dragSession, liveOrderIds]
  );

  return {
    dragSession,
    dropFolderId,
    dropPillTarget,
    justDraggedRef,
    overlayOuterRef,
    overlayInnerRef,
    registerCardEl,
    registerContainerEl,
    handleCardPointerDown,
    getOrderedShortcuts,
  };
}
