const pool = require('../config/database');

// GET /api/tenants -> Lista empresas (Super Admin vê todas; Admin normal vê apenas a sua)
async function listTenants(req, res) {
  try {
    const isSuperAdmin = req.user.role === 'SUPER_ADMIN';
    let query = 'SELECT id, name, slug, logo_url, is_active, created_at, updated_at FROM tenants';
    let params = [];

    if (!isSuperAdmin) {
      query += ' WHERE id = $1';
      params.push(req.user.originalTenantId || req.user.tenantId);
    } else {
      query += ' ORDER BY name ASC';
    }

    const result = await pool.query(query, params);
    return res.json({ success: true, tenants: result.rows });
  } catch (err) {
    console.error('[TENANTS:list]', err);
    return res.status(500).json({ error: 'Erro ao listar empresas clientes' });
  }
}

// POST /api/tenants -> Cria uma nova empresa cliente no modelo B2B2B (Exclusivo Super Admin)
async function createTenant(req, res) {
  const { name, slug, logo_url } = req.body || {};
  if (!name || !slug) {
    return res.status(400).json({ error: 'Nome e slug identificador da empresa são obrigatórios' });
  }

  try {
    const cleanSlug = slug.toLowerCase().trim().replace(/[^a-z0-9_-]/g, '-');
    const checkSlug = await pool.query('SELECT id FROM tenants WHERE slug = $1', [cleanSlug]);
    if (checkSlug.rows.length > 0) {
      return res.status(409).json({ error: 'Já existe uma empresa com este identificador (slug)' });
    }

    const result = await pool.query(
      `INSERT INTO tenants (name, slug, logo_url)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [name.trim(), cleanSlug, logo_url?.trim() || null]
    );

    const newTenant = result.rows[0];

    // Cria atalhos padrão iniciais para o novo cliente
    await pool.query(`
      INSERT INTO desktop_shortcuts (tenant_id, user_id, nome, descricao, url, tipo, icone, cor_fundo, categoria, ordem, is_principal)
      VALUES 
        ($1, NULL, 'Portal da Empresa', 'Página inicial e recursos corporativos', 'https://google.com', 'external', 'globe', '#0284c7', 'Geral', 1, TRUE),
        ($1, NULL, 'Suporte TI', 'Central de atendimento e chamados', 'https://github.com', 'external', 'wrench', '#10b981', 'Suporte', 2, TRUE)
    `, [newTenant.id]);

    return res.status(201).json({ success: true, tenant: newTenant });
  } catch (err) {
    console.error('[TENANTS:create]', err);
    return res.status(500).json({ error: 'Erro ao cadastrar empresa cliente' });
  }
}

// PUT /api/tenants/:id -> Atualiza dados da empresa
async function updateTenant(req, res) {
  const { id } = req.params;
  const { name, logo_url, is_active } = req.body || {};

  try {
    const result = await pool.query(
      `UPDATE tenants
       SET name = COALESCE($1, name),
           logo_url = COALESCE($2, logo_url),
           is_active = COALESCE($3, is_active),
           updated_at = NOW()
       WHERE id = $4
       RETURNING *`,
      [name?.trim(), logo_url?.trim(), is_active !== undefined ? Boolean(is_active) : null, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Empresa não encontrada' });
    }

    return res.json({ success: true, tenant: result.rows[0] });
  } catch (err) {
    console.error('[TENANTS:update]', err);
    return res.status(500).json({ error: 'Erro ao atualizar dados da empresa' });
  }
}

async function getAnnouncement(req, res) {
  try {
    const result = await pool.query(
      'SELECT announcement_text, announcement_url FROM tenants WHERE id = $1',
      [req.user.tenantId]
    );
    const row = result.rows[0] || {};
    return res.json({
      announcement_text: row.announcement_text || '',
      announcement_url: row.announcement_url || '',
    });
  } catch (err) {
    console.error('[TENANTS:getAnnouncement]', err);
    return res.status(500).json({ error: 'Erro ao buscar comunicado' });
  }
}

async function updateAnnouncement(req, res) {
  try {
    const { announcement_text, announcement_url } = req.body;
    const text = typeof announcement_text === 'string' ? announcement_text.trim() : '';
    const url = typeof announcement_url === 'string' ? announcement_url.trim() : '';
    const result = await pool.query(
      `UPDATE tenants
       SET announcement_text = $1,
           announcement_url = $2,
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $3
       RETURNING announcement_text, announcement_url`,
      [text || null, url || null, req.user.tenantId]
    );
    return res.json({
      success: true,
      announcement_text: result.rows[0]?.announcement_text || '',
      announcement_url: result.rows[0]?.announcement_url || '',
    });
  } catch (err) {
    console.error('[TENANTS:updateAnnouncement]', err);
    return res.status(500).json({ error: 'Erro ao atualizar comunicado' });
  }
}

module.exports = {
  listTenants,
  createTenant,
  updateTenant,
  getAnnouncement,
  updateAnnouncement,
};
