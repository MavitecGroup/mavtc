const crypto = require('crypto');
const pool = require('../config/database');

function generateToken() {
  return crypto.randomBytes(32).toString('hex');
}

async function createSession(userId) {
  const token = generateToken();
  const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000 * 7); // 7 dias
  await pool.query(
    'INSERT INTO sessions (user_id, token, expires_at) VALUES ($1, $2, $3)',
    [userId, token, expiresAt]
  );
  return { token, expiresAt };
}

async function authenticate(req, res, next) {
  const token = req.cookies?.mavtc_session || req.headers.authorization?.replace(/^Bearer\s+/i, '');
  if (!token) {
    return res.status(401).json({ error: 'Não autenticado' });
  }

  try {
    const sessionRes = await pool.query(
      `SELECT s.id as session_id, s.expires_at, u.id, u.tenant_id, u.full_name, u.email, u.role, u.position, u.is_active, u.avatar_url, u.totp_enabled,
              t.name as tenant_name, t.slug as tenant_slug, t.is_active as tenant_active
       FROM sessions s
       JOIN users u ON u.id = s.user_id
       LEFT JOIN tenants t ON t.id = u.tenant_id
       WHERE s.token = $1 AND s.expires_at > NOW()`,
      [token]
    );

    if (sessionRes.rows.length === 0) {
      return res.status(401).json({ error: 'Sessão inválida ou expirada' });
    }

    const row = sessionRes.rows[0];
    if (!row.is_active) {
      return res.status(403).json({ error: 'Usuário inativo. Contate o suporte.' });
    }
    if (row.role !== 'SUPER_ADMIN' && row.tenant_active === false) {
      return res.status(403).json({ error: 'Empresa desativada. Contate o suporte.' });
    }

    // Suporte B2B2B: Se for SUPER_ADMIN e enviar o header X-Tenant-Id, altera o contexto
    let effectiveTenantId = row.tenant_id;
    if (row.role === 'SUPER_ADMIN' && req.headers['x-tenant-id']) {
      effectiveTenantId = req.headers['x-tenant-id'];
    }

    req.user = {
      id: row.id,
      tenantId: effectiveTenantId,
      originalTenantId: row.tenant_id,
      name: row.full_name,
      email: row.email,
      role: row.role,
      position: row.position,
      avatarUrl: row.avatar_url,
      tenantName: row.tenant_name,
      tenantSlug: row.tenant_slug,
      totpEnabled: Boolean(row.totp_enabled),
    };

    req.sessionToken = token;
    next();
  } catch (err) {
    console.error('[AUTH Middleware Error]', err);
    return res.status(500).json({ error: 'Erro ao autenticar requisição' });
  }
}

function requireRole(roles = []) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Não autenticado' });
    }
    // SUPER_ADMIN tem passe-livre em tudo
    if (req.user.role === 'SUPER_ADMIN') {
      return next();
    }
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Permissão insuficiente para esta ação' });
    }
    next();
  };
}

module.exports = {
  createSession,
  authenticate,
  requireRole,
  generateToken,
};
