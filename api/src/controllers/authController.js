const bcrypt = require('bcryptjs');
const pool = require('../config/database');
const { createSession } = require('../middlewares/auth');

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
    res.cookie('openhub_session', token, {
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
  res.clearCookie('openhub_session');
  return res.json({ success: true, message: 'Desconectado com sucesso' });
}

module.exports = {
  login,
  me,
  logout,
};
