const bcrypt = require('bcryptjs');
const crypto = require('crypto');
const pool = require('../config/database');
const { createSession } = require('../middlewares/auth');
const { encryptField, decryptField } = require('../services/cryptoService');
const { generateTotpSecret, verifyTotpCode, buildOtpAuthUri } = require('../services/totpService');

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
  const { email, password, totpCode } = req.body || {};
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
    if (user.role !== 'SUPER_ADMIN' && user.tenant_active === false) {
      return res.status(403).json({ error: 'Empresa desativada. Contate o suporte.' });
    }

    const match = await bcrypt.compare(password, user.password_hash);
    if (!match) {
      return res.status(401).json({ error: 'Credenciais inválidas' });
    }

    if (user.totp_enabled && user.totp_secret_enc) {
      if (!totpCode) {
        return res.status(200).json({
          success: false,
          requires2FA: true,
          message: 'Informe o código de 6 dígitos do seu aplicativo autenticador.',
        });
      }
      const secret = decryptField(user.totp_secret_enc, {
        tenantId: user.tenant_id,
        shortcutId: `user-2fa-${user.id}`,
        scope: 'auth',
      });
      if (!verifyTotpCode(secret, totpCode)) {
        return res.status(401).json({ error: 'Código 2FA inválido ou expirado', requires2FA: true });
      }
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
        totpEnabled: Boolean(user.totp_enabled),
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

async function setup2FA(req, res) {
  try {
    const secret = generateTotpSecret();
    const enc = encryptField(secret, {
      tenantId: req.user.originalTenantId || req.user.tenantId,
      shortcutId: `user-2fa-${req.user.id}`,
      scope: 'auth',
    });
    await pool.query(
      'UPDATE users SET totp_secret_enc = $1, totp_enabled = FALSE, updated_at = NOW() WHERE id = $2',
      [enc, req.user.id]
    );
    const otpauthUri = buildOtpAuthUri({ secret, accountName: req.user.email, issuer: 'MAVTC' });
    return res.json({ success: true, secret, otpauthUri });
  } catch (err) {
    console.error('[AUTH:setup2FA]', err);
    return res.status(500).json({ error: 'Erro ao iniciar configuração de 2FA' });
  }
}

async function verify2FA(req, res) {
  const { code } = req.body || {};
  if (!code) return res.status(400).json({ error: 'Informe o código de 6 dígitos' });
  try {
    const uRes = await pool.query('SELECT tenant_id, totp_secret_enc FROM users WHERE id = $1', [req.user.id]);
    const row = uRes.rows[0];
    if (!row?.totp_secret_enc) {
      return res.status(400).json({ error: 'Inicie a configuração do 2FA primeiro' });
    }
    const secret = decryptField(row.totp_secret_enc, {
      tenantId: row.tenant_id,
      shortcutId: `user-2fa-${req.user.id}`,
      scope: 'auth',
    });
    if (!verifyTotpCode(secret, code)) {
      return res.status(400).json({ error: 'Código inválido. Verifique o relógio do celular e tente novamente.' });
    }
    await pool.query('UPDATE users SET totp_enabled = TRUE, updated_at = NOW() WHERE id = $1', [req.user.id]);
    return res.json({ success: true, totpEnabled: true });
  } catch (err) {
    console.error('[AUTH:verify2FA]', err);
    return res.status(500).json({ error: 'Erro ao ativar 2FA' });
  }
}

async function disable2FA(req, res) {
  const { password } = req.body || {};
  if (!password) return res.status(400).json({ error: 'Confirme sua senha atual para desativar o 2FA' });
  try {
    const uRes = await pool.query('SELECT password_hash FROM users WHERE id = $1', [req.user.id]);
    if (uRes.rows.length === 0) return res.status(404).json({ error: 'Usuário não encontrado' });
    const ok = await bcrypt.compare(password, uRes.rows[0].password_hash);
    if (!ok) return res.status(401).json({ error: 'Senha atual incorreta' });
    await pool.query('UPDATE users SET totp_enabled = FALSE, totp_secret_enc = NULL, updated_at = NOW() WHERE id = $1', [
      req.user.id,
    ]);
    return res.json({ success: true, totpEnabled: false });
  } catch (err) {
    console.error('[AUTH:disable2FA]', err);
    return res.status(500).json({ error: 'Erro ao desativar 2FA' });
  }
}

async function changePassword(req, res) {
  const { currentPassword, newPassword } = req.body || {};
  if (!currentPassword || !newPassword || String(newPassword).length < 6) {
    return res.status(400).json({ error: 'Informe a senha atual e uma nova senha com no mínimo 6 caracteres' });
  }
  try {
    const uRes = await pool.query('SELECT password_hash FROM users WHERE id = $1', [req.user.id]);
    if (uRes.rows.length === 0) return res.status(404).json({ error: 'Usuário não encontrado' });
    const ok = await bcrypt.compare(currentPassword, uRes.rows[0].password_hash);
    if (!ok) return res.status(401).json({ error: 'Senha atual incorreta' });
    const nextHash = await bcrypt.hash(String(newPassword), 10);
    await pool.query('UPDATE users SET password_hash = $1, updated_at = NOW() WHERE id = $2', [nextHash, req.user.id]);
    return res.json({ success: true, message: 'Senha alterada com sucesso' });
  } catch (err) {
    console.error('[AUTH:changePassword]', err);
    return res.status(500).json({ error: 'Erro ao alterar senha' });
  }
}

async function requestPasswordReset(req, res) {
  const { email } = req.body || {};
  if (!email) return res.status(400).json({ error: 'Informe seu e-mail' });
  try {
    const uRes = await pool.query('SELECT id, email FROM users WHERE LOWER(email) = LOWER($1) AND is_active = TRUE', [
      String(email).trim(),
    ]);
    if (uRes.rows.length > 0) {
      const rawToken = crypto.randomBytes(24).toString('hex');
      const tokenHash = crypto.createHash('sha256').update(rawToken).digest('hex');
      const expiresAt = new Date(Date.now() + 30 * 60 * 1000);
      await pool.query(
        'INSERT INTO password_reset_tokens (user_id, token_hash, expires_at) VALUES ($1, $2, $3)',
        [uRes.rows[0].id, tokenHash, expiresAt]
      );
      console.log(`[AUTH:reset] Token de recuperação gerado para ${uRes.rows[0].email} (expira em 30min)`);
    }
    return res.json({
      success: true,
      message:
        'Se o e-mail estiver cadastrado, um código de recuperação foi gerado. Caso sua empresa não utilize SMTP automático, solicite o reset ao administrador ou contato@mavi.tec.br.',
    });
  } catch (err) {
    console.error('[AUTH:requestPasswordReset]', err);
    return res.status(500).json({ error: 'Erro ao solicitar recuperação de senha' });
  }
}

async function resetPassword(req, res) {
  const { token, newPassword } = req.body || {};
  if (!token || !newPassword || String(newPassword).length < 6) {
    return res.status(400).json({ error: 'Informe o token de recuperação e a nova senha (mín. 6 caracteres)' });
  }
  try {
    const tokenHash = crypto.createHash('sha256').update(String(token).trim()).digest('hex');
    const tRes = await pool.query(
      'SELECT * FROM password_reset_tokens WHERE token_hash = $1 AND used_at IS NULL AND expires_at > NOW() LIMIT 1',
      [tokenHash]
    );
    if (tRes.rows.length === 0) {
      return res.status(400).json({ error: 'Token inválido ou expirado' });
    }
    const row = tRes.rows[0];
    const hash = await bcrypt.hash(String(newPassword), 10);
    await pool.query('UPDATE users SET password_hash = $1, updated_at = NOW() WHERE id = $2', [hash, row.user_id]);
    await pool.query('UPDATE password_reset_tokens SET used_at = NOW() WHERE id = $1', [row.id]);
    await pool.query('DELETE FROM sessions WHERE user_id = $1', [row.user_id]);
    return res.json({ success: true, message: 'Senha redefinida com sucesso! Faça login com a nova senha.' });
  } catch (err) {
    console.error('[AUTH:resetPassword]', err);
    return res.status(500).json({ error: 'Erro ao redefinir senha' });
  }
}

module.exports = {
  register,
  login,
  me,
  logout,
  setup2FA,
  verify2FA,
  disable2FA,
  changePassword,
  requestPasswordReset,
  resetPassword,
};
