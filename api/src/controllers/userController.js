const bcrypt = require('bcryptjs');
const pool = require('../config/database');

// GET /api/users -> Lista usuários do tenant ativo
async function listUsers(req, res) {
  try {
    const tenantId = req.user.tenantId;
    const result = await pool.query(
      `SELECT id, tenant_id, full_name, full_name AS name, email, role, phone, position, is_active, avatar_url, created_at, updated_at
       FROM users
       WHERE tenant_id = $1
       ORDER BY created_at DESC`,
      [tenantId]
    );
    return res.json({ success: true, users: result.rows });
  } catch (err) {
    console.error('[USERS:list]', err);
    return res.status(500).json({ error: 'Erro ao listar usuários' });
  }
}

// POST /api/users -> Cria usuário no tenant ativo
async function createUser(req, res) {
  const { full_name, email, role, phone, position, password, is_active } = req.body || {};
  if (!full_name || !email || !role) {
    return res.status(400).json({ error: 'Nome, e-mail e perfil são obrigatórios' });
  }

  try {
    const tenantId = req.user.tenantId;
    const cleanEmail = email.toLowerCase().trim();

    const exists = await pool.query('SELECT id FROM users WHERE email = $1', [cleanEmail]);
    if (exists.rows.length > 0) {
      return res.status(409).json({ error: 'Já existe um usuário cadastrado com este e-mail' });
    }

    const defaultPwd = password && password.length >= 6 ? password : 'senhaPadrao123@';
    const hash = await bcrypt.hash(defaultPwd, 10);

    const result = await pool.query(
      `INSERT INTO users (tenant_id, full_name, email, password_hash, role, phone, position, is_active)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING id, tenant_id, full_name, full_name AS name, email, role, phone, position, is_active, avatar_url, created_at`,
      [
        tenantId,
        full_name.trim(),
        cleanEmail,
        hash,
        role,
        phone?.trim() || null,
        position?.trim() || null,
        is_active !== undefined ? Boolean(is_active) : true,
      ]
    );

    return res.status(201).json({ success: true, user: result.rows[0] });
  } catch (err) {
    console.error('[USERS:create]', err);
    return res.status(500).json({ error: 'Erro ao criar usuário' });
  }
}

// PUT /api/users/:id -> Atualiza dados do usuário
async function updateUser(req, res) {
  const { id } = req.params;
  const { full_name, role, phone, position, is_active, password } = req.body || {};

  try {
    const tenantId = req.user.tenantId;
    const check = await pool.query('SELECT * FROM users WHERE id = $1 AND tenant_id = $2', [id, tenantId]);
    if (check.rows.length === 0) {
      return res.status(404).json({ error: 'Usuário não encontrado' });
    }

    let passwordHashUpdate = null;
    if (password && password.trim().length >= 6) {
      passwordHashUpdate = await bcrypt.hash(password.trim(), 10);
    }

    const result = await pool.query(
      `UPDATE users
       SET full_name = COALESCE($1, full_name),
           role = COALESCE($2, role),
           phone = COALESCE($3, phone),
           position = COALESCE($4, position),
           is_active = COALESCE($5, is_active),
           password_hash = COALESCE($6, password_hash),
           updated_at = NOW()
       WHERE id = $7 AND tenant_id = $8
       RETURNING id, tenant_id, full_name, full_name AS name, email, role, phone, position, is_active, avatar_url, updated_at`,
      [
        full_name?.trim(),
        role,
        phone?.trim(),
        position?.trim(),
        is_active !== undefined ? Boolean(is_active) : null,
        passwordHashUpdate,
        id,
        tenantId,
      ]
    );

    return res.json({ success: true, user: result.rows[0] });
  } catch (err) {
    console.error('[USERS:update]', err);
    return res.status(500).json({ error: 'Erro ao atualizar usuário' });
  }
}

// DELETE /api/users/:id -> Exclui um usuário
async function deleteUser(req, res) {
  const { id } = req.params;
  try {
    const tenantId = req.user.tenantId;
    if (id === req.user.id) {
      return res.status(400).json({ error: 'Você não pode excluir sua própria conta' });
    }

    const check = await pool.query('SELECT * FROM users WHERE id = $1 AND tenant_id = $2', [id, tenantId]);
    if (check.rows.length === 0) {
      return res.status(404).json({ error: 'Usuário não encontrado' });
    }

    await pool.query('DELETE FROM users WHERE id = $1 AND tenant_id = $2', [id, tenantId]);
    return res.json({ success: true, message: 'Usuário excluído com sucesso' });
  } catch (err) {
    console.error('[USERS:delete]', err);
    return res.status(500).json({ error: 'Erro ao excluir usuário' });
  }
}

module.exports = {
  listUsers,
  createUser,
  updateUser,
  deleteUser,
};
