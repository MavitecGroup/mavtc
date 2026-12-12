const pool = require('../config/database');
const { discoverIcon, safeUrl } = require('../services/appIconService');

function extractApexDomain(domain) {
  if (!domain) return null;
  const parts = domain.split('.');
  if (parts.length <= 2) return domain;
  const secondLevelTLDs = ['com.br', 'net.br', 'org.br', 'gov.br', 'jus.br', 'edu.br', 'mil.br', 'art.br', 'co.uk', 'com.au'];
  for (const tld of secondLevelTLDs) {
    if (domain.endsWith('.' + tld)) {
      const remaining = domain.slice(0, -(tld.length + 1)).split('.');
      return remaining[remaining.length - 1] + '.' + tld;
    }
  }
  return parts.slice(-2).join('.');
}

async function resolveFavicon(targetUrl) {
  if (!targetUrl || typeof targetUrl !== 'string') return 'globe';
  let cleanUrl = targetUrl.trim();
  if (!cleanUrl.startsWith('http://') && !cleanUrl.startsWith('https://')) {
    cleanUrl = 'https://' + cleanUrl;
  }

  try {
    const parsed = safeUrl(cleanUrl);
    const domain = parsed.hostname.toLowerCase();
    const apexDomain = extractApexDomain(domain);

    // 1. Descoberta profunda HD com avaliação real de resolução (prioriza SVG, apple-touch-icon e PNGs >= 128px)
    let bestIcon = null;
    try {
      bestIcon = await discoverIcon(parsed.href);
    } catch {}

    // 2. Se for subdomínio (ex: app.empresa.com.br) e não achou ícone HD (>= 96px), tenta também no domínio raiz
    const bestMinSide = bestIcon ? Math.min(bestIcon.width || 0, bestIcon.height || 0) : 0;
    if ((!bestIcon || (!bestIcon.isVector && bestMinSide < 96)) && apexDomain && apexDomain !== domain) {
      try {
        const apexIcon = await discoverIcon(`https://${apexDomain}`);
        if (apexIcon && (!bestIcon || (apexIcon.score || 0) > (bestIcon.score || 0))) {
          bestIcon = apexIcon;
        }
      } catch {}
    }

    const finalMinSide = bestIcon ? Math.min(bestIcon.width || 0, bestIcon.height || 0) : 0;
    if (bestIcon?.url && (bestIcon.isVector || finalMinSide >= 48)) {
      return bestIcon.url;
    }

    // 3. Fallback HD do Google Favicon V2 (256px) quando o site só expõe .ico 16x16/32x32 ou bloqueia scraper
    const targetForGoogle = apexDomain ? `https://${apexDomain}` : parsed.origin;
    return `https://t2.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=${encodeURIComponent(targetForGoogle)}&size=256`;
  } catch (err) {
    return 'globe';
  }
}

// GET /api/shortcuts/favicon?url=...
async function getFavicon(req, res) {
  const targetUrl = req.query.url;
  if (!targetUrl) return res.status(400).json({ error: 'URL é obrigatória' });
  try {
    const faviconUrl = await resolveFavicon(targetUrl);
    return res.json({ success: true, faviconUrl });
  } catch (err) {
    return res.status(500).json({ error: 'Erro ao resolver favicon' });
  }
}

// GET /api/shortcuts -> Lista atalhos da Empresa (Principal) e Pessoal
async function listShortcuts(req, res) {
  try {
    const tenantId = req.user.tenantId;
    const userId = req.user.id;
    const isAdmin = ['SUPER_ADMIN', 'TENANT_ADMIN'].includes(req.user.role);

    const [principalRes, personalRes] = await Promise.all([
      pool.query(
        `SELECT ds.*,
                EXISTS(
                  SELECT 1 FROM shortcut_credentials sc
                  WHERE sc.shortcut_id = ds.id AND sc.tenant_id = $1 AND sc.user_id = $2
                ) AS has_personal_credential,
                EXISTS(
                  SELECT 1 FROM shortcut_credentials sc
                  WHERE sc.shortcut_id = ds.id AND sc.tenant_id = $1 AND sc.user_id IS NULL
                ) AS has_shared_credential
         FROM desktop_shortcuts ds
         WHERE ds.tenant_id = $1 AND ds.is_principal = TRUE AND ds.ativo = TRUE
         ORDER BY ds.ordem ASC, ds.id ASC`,
        [tenantId, userId]
      ),
      userId
        ? pool.query(
            `SELECT ds.*,
                    EXISTS(
                      SELECT 1 FROM shortcut_credentials sc
                      WHERE sc.shortcut_id = ds.id AND sc.tenant_id = $1 AND sc.user_id = $2
                    ) AS has_personal_credential,
                    FALSE AS has_shared_credential
             FROM desktop_shortcuts ds
             WHERE ds.tenant_id = $1 AND ds.user_id = $2 AND ds.ativo = TRUE
             ORDER BY ds.ordem ASC, ds.id ASC`,
            [tenantId, userId]
          )
        : { rows: [] },
    ]);

    return res.json({
      success: true,
      isAdmin,
      principal: principalRes.rows,
      personal: personalRes.rows,
    });
  } catch (err) {
    console.error('[SHORTCUTS:list]', err);
    return res.status(500).json({ error: 'Erro ao carregar atalhos' });
  }
}

function sanitizeTabGroupUrls(rawUrls) {
  if (!Array.isArray(rawUrls)) return [];
  const cleaned = [];
  for (const item of rawUrls) {
    if (!item) continue;
    const rawUrl = typeof item === 'string' ? item : item.url;
    if (!rawUrl || typeof rawUrl !== 'string') continue;
    let u = rawUrl.trim();
    if (!u) continue;
    if (!/^https?:\/\//i.test(u) && !u.startsWith('/')) {
      u = `https://${u}`;
    }
    const entry = {
      nome: typeof item === 'object' && item.nome ? String(item.nome).trim().slice(0, 80) : '',
      url: u,
    };
    if (typeof item === 'object' && item.shortcutId) {
      entry.shortcutId = Number(item.shortcutId);
    }
    cleaned.push(entry);
    if (cleaned.length >= 25) break;
  }
  return cleaned;
}

// POST /api/shortcuts -> Cria um atalho
async function createShortcut(req, res) {
  const { nome, descricao, url, tipo, icone, cor_fundo, grupo, categoria, is_principal, urls } = req.body || {};
  const cleanUrls = tipo === 'tab_group' ? sanitizeTabGroupUrls(urls) : [];
  const effectiveUrl = (url && String(url).trim()) || cleanUrls[0]?.url || '';

  if (!nome || !effectiveUrl) {
    return res.status(400).json({ error: 'Nome e URL são obrigatórios' });
  }
  if (tipo === 'tab_group' && cleanUrls.length === 0) {
    return res.status(400).json({ error: 'Adicione ao menos 1 URL no Grupo de Abas' });
  }

  const isPrincipal = Boolean(is_principal);
  const isAdmin = ['SUPER_ADMIN', 'TENANT_ADMIN'].includes(req.user.role);

  if (isPrincipal && !isAdmin) {
    return res.status(403).json({ error: 'Apenas administradores podem configurar atalhos corporativos da empresa' });
  }

  try {
    const tenantId = req.user.tenantId;
    const userId = isPrincipal ? null : req.user.id;

    let finalIcone = icone;
    if (!finalIcone || finalIcone === 'globe') {
      finalIcone = tipo === 'tab_group' ? 'layers' : await resolveFavicon(effectiveUrl);
    }

    const result = await pool.query(
      `INSERT INTO desktop_shortcuts (tenant_id, user_id, nome, descricao, url, tipo, icone, cor_fundo, grupo, categoria, is_principal, urls, ordem)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12::jsonb, (
         SELECT COALESCE(MAX(ordem), 0) + 1 FROM desktop_shortcuts WHERE tenant_id = $1 AND is_principal = $11 AND user_id IS NOT DISTINCT FROM $2
       ))
       RETURNING *`,
      [
        tenantId,
        userId,
        nome.trim(),
        descricao?.trim() || null,
        effectiveUrl,
        tipo || 'external',
        finalIcone || 'globe',
        cor_fundo || '#0284c7',
        (grupo?.trim() || 'Geral').slice(0, 64),
        (categoria?.trim() || 'Geral').slice(0, 64),
        isPrincipal,
        JSON.stringify(cleanUrls),
      ]
    );

    return res.status(201).json({ success: true, shortcut: result.rows[0] });
  } catch (err) {
    console.error('[SHORTCUTS:create]', err);
    return res.status(500).json({ error: 'Erro ao criar atalho' });
  }
}

// PUT /api/shortcuts/:id -> Atualiza um atalho
async function updateShortcut(req, res) {
  const { id } = req.params;
  const { nome, descricao, url, tipo, icone, cor_fundo, grupo, categoria, ordem, urls } = req.body || {};
  const isAdmin = ['SUPER_ADMIN', 'TENANT_ADMIN'].includes(req.user.role);

  try {
    const check = await pool.query(
      'SELECT * FROM desktop_shortcuts WHERE id = $1 AND tenant_id = $2',
      [id, req.user.tenantId]
    );

    if (check.rows.length === 0) {
      return res.status(404).json({ error: 'Atalho não encontrado' });
    }

    const shortcut = check.rows[0];
    if (shortcut.is_principal && !isAdmin) {
      return res.status(403).json({ error: 'Sem permissão para alterar atalhos corporativos da empresa' });
    }
    if (!shortcut.is_principal && shortcut.user_id !== req.user.id && !isAdmin) {
      return res.status(403).json({ error: 'Sem permissão para alterar este atalho pessoal' });
    }

    const nextTipo = tipo || shortcut.tipo;
    const cleanUrls = urls !== undefined
      ? (nextTipo === 'tab_group' ? sanitizeTabGroupUrls(urls) : [])
      : null;
    const effectiveUrl = (url && String(url).trim()) || cleanUrls?.[0]?.url || undefined;

    let finalIcone = icone || shortcut.icone;
    if (effectiveUrl && effectiveUrl !== shortcut.url && (!icone || icone === 'globe')) {
      finalIcone = nextTipo === 'tab_group' ? 'layers' : await resolveFavicon(effectiveUrl);
    }

    const result = await pool.query(
      `UPDATE desktop_shortcuts
       SET nome = COALESCE($1, nome),
           descricao = COALESCE($2, descricao),
           url = COALESCE($3, url),
           tipo = COALESCE($4, tipo),
           icone = COALESCE($5, icone),
           cor_fundo = COALESCE($6, cor_fundo),
           grupo = COALESCE($7, grupo),
           categoria = COALESCE($8, categoria),
           ordem = COALESCE($9, ordem),
           urls = COALESCE($10::jsonb, urls),
           updated_at = NOW()
       WHERE id = $11
       RETURNING *`,
      [
        nome?.trim(),
        descricao?.trim(),
        effectiveUrl,
        tipo,
        finalIcone,
        cor_fundo,
        grupo !== undefined ? (grupo?.trim() || 'Geral').slice(0, 64) : null,
        categoria !== undefined ? (categoria?.trim() || 'Geral').slice(0, 64) : null,
        ordem !== undefined ? Number(ordem) : null,
        cleanUrls !== null ? JSON.stringify(cleanUrls) : null,
        id,
      ]
    );

    return res.json({ success: true, shortcut: result.rows[0] });
  } catch (err) {
    console.error('[SHORTCUTS:update]', err);
    return res.status(500).json({ error: 'Erro ao atualizar atalho' });
  }
}

// DELETE /api/shortcuts/:id -> Remove um atalho
async function deleteShortcut(req, res) {
  const { id } = req.params;
  const isAdmin = ['SUPER_ADMIN', 'TENANT_ADMIN'].includes(req.user.role);

  try {
    const check = await pool.query(
      'SELECT * FROM desktop_shortcuts WHERE id = $1 AND tenant_id = $2',
      [id, req.user.tenantId]
    );

    if (check.rows.length === 0) {
      return res.status(404).json({ error: 'Atalho não encontrado' });
    }

    const shortcut = check.rows[0];
    if (shortcut.is_principal && !isAdmin) {
      return res.status(403).json({ error: 'Sem permissão para excluir atalhos corporativos' });
    }
    if (!shortcut.is_principal && shortcut.user_id !== req.user.id && !isAdmin) {
      return res.status(403).json({ error: 'Sem permissão para excluir este atalho' });
    }

    await pool.query('DELETE FROM desktop_shortcuts WHERE id = $1', [id]);
    return res.json({ success: true, message: 'Atalho removido com sucesso' });
  } catch (err) {
    console.error('[SHORTCUTS:delete]', err);
    return res.status(500).json({ error: 'Erro ao remover atalho' });
  }
}

// POST /api/shortcuts/import -> Importa favoritos em lote (ex: Google Chrome)
async function importShortcuts(req, res) {
  const { items, is_principal } = req.body || {};
  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'Lista de favoritos vazia ou inválida' });
  }
  if (items.length > 500) {
    return res.status(400).json({ error: 'Limite máximo de 500 favoritos por importação' });
  }

  const isPrincipal = Boolean(is_principal);
  const isAdmin = ['SUPER_ADMIN', 'TENANT_ADMIN'].includes(req.user.role);
  if (isPrincipal && !isAdmin) {
    return res.status(403).json({ error: 'Apenas administradores podem importar atalhos para a área da empresa' });
  }

  const tenantId = req.user.tenantId;
  const userId = isPrincipal ? null : req.user.id;
  const client = await pool.connect();

  try {
    await client.query('BEGIN');

    const maxRes = await client.query(
      `SELECT COALESCE(MAX(ordem), 0) AS max_ordem
       FROM desktop_shortcuts
       WHERE tenant_id = $1 AND is_principal = $2 AND user_id IS NOT DISTINCT FROM $3`,
      [tenantId, isPrincipal, userId]
    );
    let nextOrdem = Number(maxRes.rows[0]?.max_ordem || 0) + 1;

    const created = [];
    for (const rawItem of items) {
      const rawUrl = typeof rawItem?.url === 'string' ? rawItem.url.trim() : '';
      if (!rawUrl || (!rawUrl.startsWith('http://') && !rawUrl.startsWith('https://'))) {
        continue;
      }

      const nome = typeof rawItem?.nome === 'string' ? rawItem.nome.trim().slice(0, 128) : '';
      const grupo = (typeof rawItem?.grupo === 'string' && rawItem.grupo.trim() ? rawItem.grupo.trim() : 'Geral').slice(0, 64);
      const categoria = (typeof rawItem?.categoria === 'string' && rawItem.categoria.trim() ? rawItem.categoria.trim() : 'Chrome').slice(0, 64);

      let icone = typeof rawItem?.icone === 'string' ? rawItem.icone.trim() : '';
      if (!icone || icone === 'globe' || (!icone.startsWith('http://') && !icone.startsWith('https://') && !icone.startsWith('data:image/'))) {
        try {
          const parsed = safeUrl(rawUrl);
          const apex = extractApexDomain(parsed.hostname.toLowerCase()) || parsed.hostname.toLowerCase();
          icone = `https://t2.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=${encodeURIComponent(`https://${apex}`)}&size=256`;
        } catch {
          icone = 'globe';
        }
      }

      const insertRes = await client.query(
        `INSERT INTO desktop_shortcuts (tenant_id, user_id, nome, descricao, url, tipo, icone, cor_fundo, grupo, categoria, is_principal, ordem)
         VALUES ($1, $2, $3, $4, $5, 'external', $6, '#0284c7', $7, $8, $9, $10)
         RETURNING *`,
        [tenantId, userId, nome, null, rawUrl, icone, grupo, categoria, isPrincipal, nextOrdem++]
      );
      created.push(insertRes.rows[0]);
    }

    await client.query('COMMIT');
    return res.status(201).json({ success: true, count: created.length, shortcuts: created });
  } catch (err) {
    await client.query('ROLLBACK');
    console.error('[SHORTCUTS:import]', err);
    return res.status(500).json({ error: 'Erro ao importar favoritos' });
  } finally {
    client.release();
  }
}

// PUT /api/shortcuts/reorder -> Reordena atalhos em lote
async function reorderShortcuts(req, res) {
  const { items } = req.body || {};
  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'Lista de ordenação vazia' });
  }
  const isAdmin = ['SUPER_ADMIN', 'TENANT_ADMIN'].includes(req.user.role);
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    for (const entry of items.slice(0, 500)) {
      const id = Number(entry?.id);
      const ordem = Number(entry?.ordem);
      if (!Number.isInteger(id) || !Number.isFinite(ordem)) continue;
      if (isAdmin) {
        await client.query(
          `UPDATE desktop_shortcuts
           SET ordem = $1, updated_at = NOW()
           WHERE id = $2 AND tenant_id = $3 AND (is_principal = TRUE OR user_id = $4)`,
          [Math.round(ordem), id, req.user.tenantId, req.user.id]
        );
      } else {
        await client.query(
          `UPDATE desktop_shortcuts
           SET ordem = $1, updated_at = NOW()
           WHERE id = $2 AND tenant_id = $3 AND is_principal = FALSE AND user_id = $4`,
          [Math.round(ordem), id, req.user.tenantId, req.user.id]
        );
      }
    }
    await client.query('COMMIT');
    return res.json({ success: true });
  } catch (err) {
    await client.query('ROLLBACK');
    console.error('[SHORTCUTS:reorder]', err);
    return res.status(500).json({ error: 'Erro ao salvar ordem dos atalhos' });
  } finally {
    client.release();
  }
}

// POST /api/shortcuts/refresh-favicons -> Atualiza favicons antigos para HD em lote
async function refreshFaviconsBatch(req, res) {
  const { scope = 'personal' } = req.body || {};
  const isAdmin = ['SUPER_ADMIN', 'TENANT_ADMIN'].includes(req.user.role);

  if ((scope === 'principal' || scope === 'all') && !isAdmin) {
    return res.status(403).json({ error: 'Apenas administradores podem atualizar ícones da Área Compartilhada' });
  }

  try {
    let query;
    let params;
    if (scope === 'principal') {
      query = `SELECT id, url, icone FROM desktop_shortcuts WHERE tenant_id = $1 AND is_principal = TRUE AND ativo = TRUE AND tipo <> 'tab_group' LIMIT 50`;
      params = [req.user.tenantId];
    } else if (scope === 'all') {
      query = `SELECT id, url, icone FROM desktop_shortcuts WHERE tenant_id = $1 AND (is_principal = TRUE OR user_id = $2) AND ativo = TRUE AND tipo <> 'tab_group' LIMIT 60`;
      params = [req.user.tenantId, req.user.id];
    } else {
      query = `SELECT id, url, icone FROM desktop_shortcuts WHERE tenant_id = $1 AND is_principal = FALSE AND user_id = $2 AND ativo = TRUE AND tipo <> 'tab_group' LIMIT 50`;
      params = [req.user.tenantId, req.user.id];
    }

    const rowsRes = await pool.query(query, params);
    const candidates = rowsRes.rows.filter((r) => {
      if (!r.url || (!r.url.startsWith('http://') && !r.url.startsWith('https://'))) return false;
      // Preserva ícones enviados manualmente (data:image) e logos oficiais/emojis/lucide
      if (r.icone && r.icone.startsWith('data:image/')) return false;
      if (r.icone && !r.icone.startsWith('http://') && !r.icone.startsWith('https://') && r.icone !== 'globe') return false;
      return true;
    });

    let updatedCount = 0;
    const concurrency = 4;
    for (let i = 0; i < candidates.length; i += concurrency) {
      const slice = candidates.slice(i, i + concurrency);
      await Promise.all(
        slice.map(async (row) => {
          try {
            const hdIcon = await resolveFavicon(row.url);
            if (hdIcon && hdIcon !== 'globe' && hdIcon !== row.icone) {
              await pool.query('UPDATE desktop_shortcuts SET icone = $1, updated_at = NOW() WHERE id = $2', [
                hdIcon,
                row.id,
              ]);
              updatedCount++;
            }
          } catch {}
        })
      );
    }

    return res.json({ success: true, totalChecked: candidates.length, updatedCount });
  } catch (err) {
    console.error('[SHORTCUTS:refreshFaviconsBatch]', err);
    return res.status(500).json({ error: 'Erro ao atualizar favicons em lote' });
  }
}

async function trackClick(req, res) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: 'ID inválido' });
    }
    await pool.query(
      `UPDATE desktop_shortcuts
       SET click_count = COALESCE(click_count, 0) + 1,
           last_clicked_at = CURRENT_TIMESTAMP
       WHERE id = $1 AND tenant_id = $2`,
      [id, req.user.tenantId]
    );
    return res.json({ success: true });
  } catch (err) {
    console.error('[SHORTCUTS:trackClick]', err);
    return res.status(500).json({ error: 'Erro ao registrar acesso' });
  }
}

async function getAnalytics(req, res) {
  try {
    const tenantId = req.user.tenantId;
    const [topRes, unusedRes, summaryRes] = await Promise.all([
      pool.query(
        `SELECT id, nome, url, grupo, categoria, is_principal, COALESCE(click_count, 0) AS click_count, last_clicked_at
         FROM desktop_shortcuts
         WHERE tenant_id = $1 AND ativo = TRUE
         ORDER BY COALESCE(click_count, 0) DESC, id ASC
         LIMIT 15`,
        [tenantId]
      ),
      pool.query(
        `SELECT id, nome, url, grupo, categoria
         FROM desktop_shortcuts
         WHERE tenant_id = $1 AND ativo = TRUE AND is_principal = TRUE AND COALESCE(click_count, 0) = 0
         ORDER BY nome ASC
         LIMIT 20`,
        [tenantId]
      ),
      pool.query(
        `SELECT
           COUNT(*)::int AS total_shortcuts,
           COALESCE(SUM(click_count), 0)::int AS total_clicks,
           COUNT(*) FILTER (WHERE is_principal = TRUE)::int AS corporate_shortcuts
         FROM desktop_shortcuts
         WHERE tenant_id = $1 AND ativo = TRUE`,
        [tenantId]
      ),
    ]);

    return res.json({
      summary: summaryRes.rows[0] || { total_shortcuts: 0, total_clicks: 0, corporate_shortcuts: 0 },
      topShortcuts: topRes.rows,
      unusedCorporate: unusedRes.rows,
    });
  } catch (err) {
    console.error('[SHORTCUTS:getAnalytics]', err);
    return res.status(500).json({ error: 'Erro ao carregar analytics' });
  }
}

async function checkLinkHealth(req, res) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: 'ID inválido' });
    }
    const rowRes = await pool.query(
      'SELECT url, tipo FROM desktop_shortcuts WHERE id = $1 AND tenant_id = $2',
      [id, req.user.tenantId]
    );
    const row = rowRes.rows[0];
    if (!row || !row.url) {
      return res.status(404).json({ error: 'Atalho não encontrado' });
    }
    let target = row.url.trim();
    if (target.startsWith('/')) {
      return res.json({ ok: true, status: 200, message: 'Rota interna' });
    }
    if (!/^https?:\/\//i.test(target)) {
      target = `https://${target}`;
    }
    const parsed = new URL(target);
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(host)
    ) {
      return res.status(400).json({ error: 'Verificação bloqueada para endereços privados/locais' });
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);
    try {
      let resp = await fetch(parsed.toString(), {
        method: 'HEAD',
        redirect: 'follow',
        signal: controller.signal,
      });
      if (resp.status === 405 || resp.status === 403) {
        resp = await fetch(parsed.toString(), {
          method: 'GET',
          redirect: 'follow',
          signal: controller.signal,
        });
      }
      return res.json({ ok: resp.status < 400, status: resp.status });
    } finally {
      clearTimeout(timeout);
    }
  } catch (err) {
    return res.json({ ok: false, status: 0, error: err?.name === 'AbortError' ? 'Timeout (5s)' : 'Falha de conexão' });
  }
}

async function createSuggestion(req, res) {
  try {
    const { nome, url, descricao, grupo, categoria } = req.body;
    if (!nome || !url) {
      return res.status(400).json({ error: 'Nome e URL são obrigatórios' });
    }
    const cleanUrl = url.trim().startsWith('http') || url.trim().startsWith('/') ? url.trim() : `https://${url.trim()}`;
    const result = await pool.query(
      `INSERT INTO shortcut_suggestions (tenant_id, user_id, user_name, nome, url, descricao, grupo, categoria)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING *`,
      [
        req.user.tenantId,
        req.user.userId,
        req.user.name || req.user.email || 'Colaborador',
        nome.trim().slice(0, 128),
        cleanUrl,
        descricao ? descricao.trim() : null,
        (grupo || 'Geral').trim().slice(0, 64),
        (categoria || 'Geral').trim().slice(0, 64),
      ]
    );
    return res.status(201).json({ success: true, suggestion: result.rows[0] });
  } catch (err) {
    console.error('[SHORTCUTS:createSuggestion]', err);
    return res.status(500).json({ error: 'Erro ao enviar sugestão' });
  }
}

async function listSuggestions(req, res) {
  try {
    const result = await pool.query(
      `SELECT * FROM shortcut_suggestions
       WHERE tenant_id = $1 AND status = 'pending'
       ORDER BY created_at DESC`,
      [req.user.tenantId]
    );
    return res.json({ suggestions: result.rows });
  } catch (err) {
    console.error('[SHORTCUTS:listSuggestions]', err);
    return res.status(500).json({ error: 'Erro ao listar sugestões' });
  }
}

async function approveSuggestion(req, res) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) return res.status(400).json({ error: 'ID inválido' });
    const sugRes = await pool.query(
      `SELECT * FROM shortcut_suggestions WHERE id = $1 AND tenant_id = $2 AND status = 'pending'`,
      [id, req.user.tenantId]
    );
    const sug = sugRes.rows[0];
    if (!sug) return res.status(404).json({ error: 'Sugestão não encontrada' });

    const icone = await resolveFavicon(sug.url).catch(() => 'globe');
    const created = await pool.query(
      `INSERT INTO desktop_shortcuts (tenant_id, user_id, nome, descricao, url, tipo, icone, grupo, categoria, is_principal)
       VALUES ($1, $2, $3, $4, $5, 'external', $6, $7, $8, TRUE)
       RETURNING *`,
      [req.user.tenantId, req.user.userId, sug.nome, sug.descricao, sug.url, icone || 'globe', sug.grupo || 'Geral', sug.categoria || 'Geral']
    );
    await pool.query(`UPDATE shortcut_suggestions SET status = 'approved' WHERE id = $1`, [id]);
    return res.json({ success: true, shortcut: created.rows[0] });
  } catch (err) {
    console.error('[SHORTCUTS:approveSuggestion]', err);
    return res.status(500).json({ error: 'Erro ao aprovar sugestão' });
  }
}

async function rejectSuggestion(req, res) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) return res.status(400).json({ error: 'ID inválido' });
    await pool.query(
      `UPDATE shortcut_suggestions SET status = 'rejected' WHERE id = $1 AND tenant_id = $2`,
      [id, req.user.tenantId]
    );
    return res.json({ success: true });
  } catch (err) {
    console.error('[SHORTCUTS:rejectSuggestion]', err);
    return res.status(500).json({ error: 'Erro ao recusar sugestão' });
  }
}

module.exports = {
  getFavicon,
  listShortcuts,
  createShortcut,
  importShortcuts,
  updateShortcut,
  deleteShortcut,
  reorderShortcuts,
  refreshFaviconsBatch,
  trackClick,
  getAnalytics,
  checkLinkHealth,
  createSuggestion,
  listSuggestions,
  approveSuggestion,
  rejectSuggestion,
};
