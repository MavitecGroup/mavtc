const bcrypt = require('bcryptjs');
const crypto = require('crypto');
const pool = require('../config/database');
const { createSession } = require('../middlewares/auth');

function buildTenantSlug(name) {
  const base = String(name || 'workspace')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40) || 'workspace';
  const suffix = crypto.randomBytes(3).toString('hex');
  return `${base}-${suffix}`;
}

async function register(req, res) {
  const { name, email, password, workspaceName } = req.body || {};
  if (!name || !email || !password || !workspaceName || !String(workspaceName).trim()) {
    return res.status(400).json({ error: 'Nome, nome da empresa, e-mail e senha são obrigatórios' });
  }
  if (String(password).length < 6) {
    return res.status(400).json({ error: 'A senha deve ter pelo menos 6 caracteres' });
  }

  const cleanName = String(name).trim();
  const cleanEmail = String(email).trim().toLowerCase();
  const cleanWorkspace = String(workspaceName).trim();

  const client = await pool.connect();
  try {
    const existing = await client.query('SELECT id FROM users WHERE LOWER(email) = LOWER($1)', [cleanEmail]);
    if (existing.rows.length > 0) {
      return res.status(409).json({ error: 'Este e-mail já está cadastrado' });
    }

    const existingTenant = await client.query(
      'SELECT id FROM tenants WHERE LOWER(TRIM(name)) = LOWER($1)',
      [cleanWorkspace]
    );
    if (existingTenant.rows.length > 0) {
      return res.status(409).json({ error: 'Já existe uma empresa cadastrada com este nome' });
    }

    await client.query('BEGIN');

    const slug = buildTenantSlug(cleanWorkspace);
    const tenantRes = await client.query(
      `INSERT INTO tenants (name, slug) VALUES ($1, $2) RETURNING id, name, slug`,
      [cleanWorkspace, slug]
    );
    const tenant = tenantRes.rows[0];

    const passwordHash = await bcrypt.hash(String(password), 10);
    const userRes = await client.query(
      `INSERT INTO users (tenant_id, full_name, email, password_hash, role, position, is_active)
       VALUES ($1, $2, $3, $4, 'TENANT_ADMIN', 'Proprietário', TRUE)
       RETURNING id, tenant_id, full_name, email, role, position, avatar_url`,
      [tenant.id, cleanName, cleanEmail, passwordHash]
    );
    const user = userRes.rows[0];

    await client.query('COMMIT');

    const { token, expiresAt } = await createSession(user.id);
    res.cookie('mavtc_session', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      expires: expiresAt,
    });

    return res.status(201).json({
      success: true,
      token,
      user: {
        id: user.id,
        tenantId: user.tenant_id,
        name: user.full_name,
        email: user.email,
        role: user.role,
        position: user.position,
        avatarUrl: user.avatar_url,
        tenantName: tenant.name,
        tenantSlug: tenant.slug,
      },
    });
  } catch (err) {
    await client.query('ROLLBACK').catch(() => {});
    console.error('[AUTH:register]', err);
    return res.status(500).json({ error: 'Erro interno ao criar conta' });
  } finally {
    client.release();
  }
}

async function login(req, res) {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ error: 'E-mail e senha são obrigatórios' });
  }

  try {
    const userRes = await pool.query(
      `SELECT u.*, t.name as tenant_name, t.slug as tenant_slug, t.is_active as tenant_active
       FROM users u
       LEFT JOIN tenants t ON t.id = u.tenant_id
       WHERE LOWER(u.email) = LOWER($1)`,
      [email.trim()]
    );

    if (userRes.rows.length === 0) {
      return res.status(401).json({ error: 'Credenciais inválidas' });
    }

    const user = userRes.rows[0];
    if (!user.is_active) {
      return res.status(403).json({ error: 'Usuário desativado pelo administrador' });
    }

    const match = await bcrypt.compare(password, user.password_hash);
    if (!match) {
      return res.status(401).json({ error: 'Credenciais inválidas' });
    }

    const { token, expiresAt } = await createSession(user.id);

    // Salvar cookie httpOnly seguro
    res.cookie('mavtc_session', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      expires: expiresAt,
    });

    return res.json({
      success: true,
      token,
      user: {
        id: user.id,
        tenantId: user.tenant_id,
        name: user.full_name,
        email: user.email,
        role: user.role,
        position: user.position,
        avatarUrl: user.avatar_url,
        tenantName: user.tenant_name,
        tenantSlug: user.tenant_slug,
      },
    });
  } catch (err) {
    console.error('[AUTH:login]', err);
    return res.status(500).json({ error: 'Erro interno ao processar login' });
  }
}

async function me(req, res) {
  return res.json({
    success: true,
    user: req.user,
  });
}

async function logout(req, res) {
  try {
    if (req.sessionToken) {
      await pool.query('DELETE FROM sessions WHERE token = $1', [req.sessionToken]);
    }
  } catch (e) {
    console.error('[AUTH:logout]', e);
  }
  res.clearCookie('mavtc_session');
  return res.json({ success: true, message: 'Desconectado com sucesso' });
}

module.exports = {
  register,
  login,
  me,
  logout,
};
