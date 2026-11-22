import { useEffect, useState, useCallback } from 'react';
import { ChevronLeft, ChevronRight, X, Sparkles, Check } from 'lucide-react';

interface TourStep {
  selector: string;
  title: string;
  description: string;
}

const TOUR_STEPS: TourStep[] = [
  {
    selector: '[data-tour="search"]',
    title: 'Busca Rápida',
    description:
      'Pesquise qualquer ferramenta pelo nome, setor, categoria ou descrição em tempo real.',
  },
  {
    selector: '[data-tour="apps-grid"]',
    title: 'Área de Aplicativos',
    description:
      'Clique em um app para abrir. Use o botão direito para editar ou excluir, ou pressione as teclas 1 a 9 para abrir rápido.',
  },
  {
    selector: '[data-tour="slide-btn"]',
    title: 'Alternar Entre Áreas',
    description:
      'Deslize entre a Área Compartilhada (corporativa) e a sua Área Pessoal (privada), ou use as setas ← e → do teclado.',
  },
  {
    selector: '[data-tour="gear"]',
    title: 'Configurar & Importar',
    description:
      'Clique na engrenagem para adicionar atalhos manualmente, explorar o catálogo (+1.000 apps) ou importar favoritos do Google Chrome.',
  },
  {
    selector: '[data-tour="footer"]',
    title: 'Rever Tutorial',
    description:
      'Sempre que quiser rever este guia passo a passo, clique no botão Tutorial aqui no rodapé.',
  },
];

interface WorkspaceTourProps {
  open: boolean;
  onClose: () => void;
}

export function WorkspaceTour({ open, onClose }: WorkspaceTourProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [rect, setRect] = useState<DOMRect | null>(null);

  const measure = useCallback(() => {
    if (!open) return;
    const step = TOUR_STEPS[stepIndex];
    const el = document.querySelector(step.selector);
    if (el) {
      setRect(el.getBoundingClientRect());
    } else {
      setRect(null);
    }
  }, [open, stepIndex]);

  useEffect(() => {
    if (!open) {
      setStepIndex(0);
      return;
    }
    measure();
    window.addEventListener('resize', measure);
    window.addEventListener('scroll', measure, true);
    return () => {
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', measure, true);
    };
  }, [open, measure]);

  if (!open) return null;

  const step = TOUR_STEPS[stepIndex];
  const isLast = stepIndex === TOUR_STEPS.length - 1;

  const finishTour = () => {
    localStorage.setItem('mavtc_tour_seen_v1', '1');
    onClose();
  };

  // Posicionamento inteligente do card próximo ao elemento destacado
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1200;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 800;
  const cardWidth = Math.min(360, vw - 32);

  let cardTop = vh / 2 - 110;
  let cardLeft = vw / 2 - cardWidth / 2;

  if (rect) {
    const spaceBelow = vh - rect.bottom;
    const spaceAbove = rect.top;

    if (spaceBelow >= 230) {
      cardTop = rect.bottom + 16;
    } else if (spaceAbove >= 230) {
      cardTop = rect.top - 220;
    } else {
      cardTop = Math.max(16, Math.min(vh - 240, rect.top + rect.height / 2 - 110));
    }

    cardLeft = Math.max(
      16,
      Math.min(vw - cardWidth - 16, rect.left + rect.width / 2 - cardWidth / 2)
    );
  }

  const spotTop = rect ? Math.max(4, rect.top - 6) : 0;
  const spotLeft = rect ? Math.max(4, rect.left - 6) : 0;
  const spotWidth = rect ? rect.width + 12 : 0;
  const spotHeight = rect ? rect.height + 12 : 0;
  const spotRight = spotLeft + spotWidth;
  const spotBottom = spotTop + spotHeight;

  return (
    <div className="fixed inset-0 z-[70] pointer-events-auto">
      {/* 4 painéis ao redor do recorte para desfocar APENAS o fundo e manter o elemento alvo 100% nítido */}
      {rect ? (
        <>
          <div
            className="fixed top-0 left-0 right-0 bg-slate-950/75 backdrop-blur-[3px] transition-all duration-300"
            style={{ height: spotTop }}
            onClick={finishTour}
          />
          <div
            className="fixed left-0 right-0 bottom-0 bg-slate-950/75 backdrop-blur-[3px] transition-all duration-300"
            style={{ top: spotBottom }}
            onClick={finishTour}
          />
          <div
            className="fixed left-0 bg-slate-950/75 backdrop-blur-[3px] transition-all duration-300"
            style={{ top: spotTop, width: spotLeft, height: spotHeight }}
            onClick={finishTour}
          />
          <div
            className="fixed right-0 bg-slate-950/75 backdrop-blur-[3px] transition-all duration-300"
            style={{ top: spotTop, left: spotRight, height: spotHeight }}
            onClick={finishTour}
          />
        </>
      ) : (
        <div
          className="fixed inset-0 bg-slate-950/75 backdrop-blur-[3px]"
          onClick={finishTour}
        />
      )}

      {/* Borda neon ciano no recorte sem desfoque */}
      {rect && (
        <div
          className="fixed rounded-2xl border-2 border-cyan-400 shadow-[0_0_28px_rgba(34,211,238,0.55)] pointer-events-none transition-all duration-300 ease-out"
          style={{
            top: spotTop,
            left: spotLeft,
            width: spotWidth,
            height: spotHeight,
          }}
        />
      )}

      {/* Card do Tutorial */}
      <div
        className="fixed z-[75] rounded-2xl border border-cyan-400/40 bg-slate-900/95 text-white p-5 shadow-2xl shadow-black/60 backdrop-blur-md transition-all duration-300"
        style={{
          top: cardTop,
          left: cardLeft,
          width: cardWidth,
        }}
      >
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-cyan-500/20 text-cyan-300 border border-cyan-400/30">
            <Sparkles className="w-3 h-3" />
            Passo {stepIndex + 1} de {TOUR_STEPS.length}
          </span>
          <button
            type="button"
            onClick={finishTour}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            title="Fechar tutorial"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <h3 className="text-sm font-bold text-white">{step.title}</h3>
        <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">{step.description}</p>

        {/* Lista de passos clicáveis */}
        <div className="flex items-center gap-1.5 mt-4">
          {TOUR_STEPS.map((s, idx) => (
            <button
              key={s.title}
              type="button"
              onClick={() => setStepIndex(idx)}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                idx === stepIndex
                  ? 'w-6 bg-cyan-400'
                  : idx < stepIndex
                  ? 'w-2.5 bg-cyan-500/50'
                  : 'w-2.5 bg-white/15 hover:bg-white/30'
              }`}
              title={s.title}
            />
          ))}
        </div>

        <div className="flex items-center justify-between gap-2 mt-4 pt-3 border-t border-white/10">
          <button
            type="button"
            onClick={finishTour}
            className="text-[11px] font-semibold text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            Pular
          </button>

          <div className="flex items-center gap-2">
            {stepIndex > 0 && (
              <button
                type="button"
                onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
                className="px-2.5 py-1.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-xs font-semibold text-slate-200 flex items-center gap-1 cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Anterior</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                if (isLast) finishTour();
                else setStepIndex((i) => i + 1);
              }}
              className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-xs font-bold text-white shadow-md shadow-cyan-500/25 flex items-center gap-1 cursor-pointer"
            >
              {isLast ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Concluir</span>
                </>
              ) : (
                <>
                  <span>Próximo</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
