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

    // 1. Tentar descoberta profunda com o motor seguro appIconService
    try {
      const icon = await discoverIcon(parsed.origin);
      if (icon && icon.body) {
        // Retorna /api/shortcuts/icon-proxy ou a URL direta se encontrada
        return `${parsed.origin}/favicon.ico`;
      }
    } catch (e) {}

    // 2. Fallback de alta fidelidade
    if (apexDomain) {
      return `https://www.google.com/s2/favicons?domain=${apexDomain}&sz=128`;
    }
    return `https://www.google.com/s2/favicons?domain=${domain}&sz=128`;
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
        'SELECT * FROM desktop_shortcuts WHERE tenant_id = $1 AND is_principal = TRUE AND ativo = TRUE ORDER BY ordem ASC, id ASC',
        [tenantId]
      ),
      userId
        ? pool.query(
            'SELECT * FROM desktop_shortcuts WHERE tenant_id = $1 AND user_id = $2 AND ativo = TRUE ORDER BY ordem ASC, id ASC',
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

// POST /api/shortcuts -> Cria um atalho
async function createShortcut(req, res) {
  const { nome, descricao, url, tipo, icone, cor_fundo, categoria, is_principal } = req.body || {};
  if (!nome || !url) {
    return res.status(400).json({ error: 'Nome e URL são obrigatórios' });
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
      finalIcone = await resolveFavicon(url);
    }

    const result = await pool.query(
      `INSERT INTO desktop_shortcuts (tenant_id, user_id, nome, descricao, url, tipo, icone, cor_fundo, categoria, is_principal, ordem)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, (
         SELECT COALESCE(MAX(ordem), 0) + 1 FROM desktop_shortcuts WHERE tenant_id = $1 AND is_principal = $10 AND user_id IS NOT DISTINCT FROM $2
       ))
       RETURNING *`,
      [
        tenantId,
        userId,
        nome.trim(),
        descricao?.trim() || null,
        url.trim(),
        tipo || 'external',
        finalIcone || 'globe',
        cor_fundo || '#0284c7',
        categoria?.trim() || 'Geral',
        isPrincipal,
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
  const { nome, descricao, url, tipo, icone, cor_fundo, categoria, ordem } = req.body || {};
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

    let finalIcone = icone || shortcut.icone;
    if (url && url !== shortcut.url && (!icone || icone === 'globe')) {
      finalIcone = await resolveFavicon(url);
    }

    const result = await pool.query(
      `UPDATE desktop_shortcuts
       SET nome = COALESCE($1, nome),
           descricao = COALESCE($2, descricao),
           url = COALESCE($3, url),
           tipo = COALESCE($4, tipo),
           icone = COALESCE($5, icone),
           cor_fundo = COALESCE($6, cor_fundo),
           categoria = COALESCE($7, categoria),
           ordem = COALESCE($8, ordem),
           updated_at = NOW()
       WHERE id = $9
       RETURNING *`,
      [
        nome?.trim(),
        descricao?.trim(),
        url?.trim(),
        tipo,
        finalIcone,
        cor_fundo,
        categoria?.trim(),
        ordem !== undefined ? Number(ordem) : null,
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

module.exports = {
  getFavicon,
  listShortcuts,
  createShortcut,
  updateShortcut,
  deleteShortcut,
};
