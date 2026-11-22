const pool = require('../config/database');

// GET /api/profiles -> Lista perfis do sistema e da empresa
async function listProfiles(req, res) {
  try {
    const tenantId = req.user.tenantId;
    const result = await pool.query(
      `SELECT id, tenant_id, nome, descricao, cor, icone, is_default, permissions, created_at, updated_at
       FROM profiles
       WHERE tenant_id IS NULL OR tenant_id = $1
       ORDER BY is_default DESC, nome ASC`,
      [tenantId]
    );
    return res.json({ success: true, profiles: result.rows });
  } catch (err) {
    console.error('[PROFILES:list]', err);
    return res.status(500).json({ error: 'Erro ao listar perfis de acesso' });
  }
}

// POST /api/profiles -> Cria um perfil personalizado para o tenant
async function createProfile(req, res) {
  const { nome, descricao, cor, icone, permissions } = req.body || {};
  if (!nome) {
    return res.status(400).json({ error: 'O nome do perfil é obrigatório' });
  }

  try {
    const tenantId = req.user.tenantId;
    const profileId = 'PERFIL_' + Date.now().toString(36).toUpperCase();

    const result = await pool.query(
      `INSERT INTO profiles (id, tenant_id, nome, descricao, cor, icone, is_default, permissions)
       VALUES ($1, $2, $3, $4, $5, $6, FALSE, $7)
       RETURNING *`,
      [
        profileId,
        tenantId,
        nome.trim(),
        descricao?.trim() || null,
        cor || '#0284c7',
        icone || 'shield',
        JSON.stringify(permissions || {}),
      ]
    );

    return res.status(201).json({ success: true, profile: result.rows[0] });
  } catch (err) {
    console.error('[PROFILES:create]', err);
    return res.status(500).json({ error: 'Erro ao criar perfil' });
  }
}

// PUT /api/profiles/:id -> Atualiza perfil existente
async function updateProfile(req, res) {
  const { id } = req.params;
  const { nome, descricao, cor, icone, permissions } = req.body || {};

  try {
    const check = await pool.query('SELECT * FROM profiles WHERE id = $1', [id]);
    if (check.rows.length === 0) {
      return res.status(404).json({ error: 'Perfil não encontrado' });
    }
    const profile = check.rows[0];
    if (profile.is_default && req.user.role !== 'SUPER_ADMIN') {
      return res.status(403).json({ error: 'Perfis nativos do sistema não podem ser alterados' });
    }

    const result = await pool.query(
      `UPDATE profiles
       SET nome = COALESCE($1, nome),
           descricao = COALESCE($2, descricao),
           cor = COALESCE($3, cor),
           icone = COALESCE($4, icone),
           permissions = COALESCE($5, permissions),
           updated_at = NOW()
       WHERE id = $6
       RETURNING *`,
      [
        nome?.trim(),
        descricao?.trim(),
        cor,
        icone,
        permissions ? JSON.stringify(permissions) : null,
        id,
      ]
    );

    return res.json({ success: true, profile: result.rows[0] });
  } catch (err) {
    console.error('[PROFILES:update]', err);
    return res.status(500).json({ error: 'Erro ao atualizar perfil' });
  }
}

// DELETE /api/profiles/:id -> Exclui perfil personalizado
async function deleteProfile(req, res) {
  const { id } = req.params;
  try {
    const check = await pool.query('SELECT * FROM profiles WHERE id = $1', [id]);
    if (check.rows.length === 0) {
      return res.status(404).json({ error: 'Perfil não encontrado' });
    }
    if (check.rows[0].is_default) {
      return res.status(403).json({ error: 'Perfis padrão do sistema não podem ser excluídos' });
    }

    await pool.query('DELETE FROM profiles WHERE id = $1', [id]);
    return res.json({ success: true, message: 'Perfil removido com sucesso' });
  } catch (err) {
    console.error('[PROFILES:delete]', err);
    return res.status(500).json({ error: 'Erro ao excluir perfil' });
  }
}

module.exports = {
  listProfiles,
  createProfile,
  updateProfile,
  deleteProfile,
};
