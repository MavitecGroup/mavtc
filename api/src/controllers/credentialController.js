const pool = require('../config/database');
const { encryptField, decryptField } = require('../services/cryptoService');
const { generateTotpCode, normalizeTotpSecret } = require('../services/totpService');

const ADMIN_ROLES = ['SUPER_ADMIN', 'TENANT_ADMIN'];

function isAdminRole(role) {
  return ADMIN_ROLES.includes(role);
}

function getClientIp(req) {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim().slice(0, 64);
  }
  return (req.ip || req.socket?.remoteAddress || '').slice(0, 64);
}

async function writeAuditLog({
  tenantId,
  shortcutId,
  credentialId = null,
  actorUserId,
  targetUserId = null,
  action,
  scope = 'personal',
  req,
}) {
  try {
    await pool.query(
      `INSERT INTO credential_audit_logs
         (tenant_id, shortcut_id, credential_id, actor_user_id, target_user_id, action, scope, ip_address, user_agent)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
      [
        tenantId,
        shortcutId,
        credentialId,
        actorUserId,
        targetUserId,
        action,
        scope,
        getClientIp(req),
        (req.headers['user-agent'] || '').slice(0, 512),
      ]
    );
  } catch (err) {
    console.error('[VAULT:audit]', err);
  }
}

async function getAuthorizedShortcut(shortcutId, user) {
  const res = await pool.query(
    'SELECT * FROM desktop_shortcuts WHERE id = $1 AND tenant_id = $2 AND ativo = TRUE',
    [shortcutId, user.tenantId]
  );
  if (res.rows.length === 0) return { error: { status: 404, message: 'Atalho não encontrado' } };

  const shortcut = res.rows[0];
  if (!shortcut.is_principal && shortcut.user_id !== user.id) {
    return { error: { status: 403, message: 'Sem permissão para acessar credenciais deste atalho privado' } };
  }
  return { shortcut };
}

function decryptCredentialRow(row, { tenantId, shortcutId, scope }) {
  if (!row) return null;
  const ctx = { tenantId, shortcutId, scope };
  const totpSecret = row.totp_secret_enc ? decryptField(row.totp_secret_enc, ctx) : '';
  let totpData = null;
  if (totpSecret) {
    try {
      totpData = generateTotpCode(totpSecret);
    } catch {}
  }
  return {
    id: row.id,
    scope: row.scope,
    userId: row.user_id,
    login: decryptField(row.login_enc, ctx),
    password: decryptField(row.password_enc, ctx),
    extraCode: decryptField(row.extra_code_enc, ctx),
    comments: decryptField(row.comments_enc, ctx),
    totpSecret,
    totpCode: totpData?.code || '',
    totpRemainingSeconds: totpData?.remainingSeconds || 0,
    updatedAt: row.updated_at,
  };
}

// GET /api/credentials/shortcut/:shortcutId
async function getShortcutCredentials(req, res) {
  const shortcutId = parseInt(req.params.shortcutId, 10);
  if (!shortcutId) return res.status(400).json({ error: 'ID de atalho inválido' });

  try {
    const { shortcut, error } = await getAuthorizedShortcut(shortcutId, req.user);
    if (error) return res.status(error.status).json({ error: error.message });

    const isAdmin = isAdminRole(req.user.role);
    const isViewer = req.user.role === 'VIEWER';
    const requestedTargetUserId = req.query.targetUserId ? String(req.query.targetUserId) : null;

    let targetUserId = req.user.id;
    if (requestedTargetUserId && requestedTargetUserId !== req.user.id) {
      if (!isAdmin || !shortcut.is_principal) {
        return res.status(403).json({
          error: 'Apenas administradores podem gerenciar credenciais de outros colaboradores em atalhos corporativos',
        });
      }
      const userCheck = await pool.query(
        'SELECT id FROM users WHERE id = $1 AND tenant_id = $2',
        [requestedTargetUserId, req.user.tenantId]
      );
      if (userCheck.rows.length === 0) {
        return res.status(404).json({ error: 'Colaborador não encontrado nesta empresa' });
      }
      targetUserId = requestedTargetUserId;
    }

    const personalRes = await pool.query(
      `SELECT * FROM shortcut_credentials
       WHERE tenant_id = $1 AND shortcut_id = $2 AND user_id = $3 LIMIT 1`,
      [req.user.tenantId, shortcutId, targetUserId]
    );

    let sharedRow = null;
    if (shortcut.is_principal) {
      const sharedRes = await pool.query(
        `SELECT * FROM shortcut_credentials
         WHERE tenant_id = $1 AND shortcut_id = $2 AND user_id IS NULL LIMIT 1`,
        [req.user.tenantId, shortcutId]
      );
      sharedRow = sharedRes.rows[0] || null;
    }

    const personalRow = personalRes.rows[0] || null;
    const personal = decryptCredentialRow(personalRow, {
      tenantId: req.user.tenantId,
      shortcutId,
      scope: 'personal',
    });
    const shared = decryptCredentialRow(sharedRow, {
      tenantId: req.user.tenantId,
      shortcutId,
      scope: 'shared',
    });

    if (personalRow) {
      await writeAuditLog({
        tenantId: req.user.tenantId,
        shortcutId,
        credentialId: personalRow.id,
        actorUserId: req.user.id,
        targetUserId,
        action: 'VIEW',
        scope: 'personal',
        req,
      });
    }
    if (sharedRow) {
      await writeAuditLog({
        tenantId: req.user.tenantId,
        shortcutId,
        credentialId: sharedRow.id,
        actorUserId: req.user.id,
        targetUserId: null,
        action: 'VIEW',
        scope: 'shared',
        req,
      });
    }

    return res.json({
      success: true,
      shortcut: {
        id: shortcut.id,
        nome: shortcut.nome,
        url: shortcut.url,
        is_principal: shortcut.is_principal,
      },
      personal,
      shared,
      permissions: {
        canEditPersonal: !isViewer,
        canEditShared: isAdmin && shortcut.is_principal,
        canManageUsers: isAdmin && shortcut.is_principal,
        isViewer,
      },
    });
  } catch (err) {
    console.error('[VAULT:getShortcutCredentials]', err);
    return res.status(500).json({ error: 'Erro ao descriptografar credenciais do atalho' });
  }
}

// PUT /api/credentials/shortcut/:shortcutId
async function upsertShortcutCredential(req, res) {
  const shortcutId = parseInt(req.params.shortcutId, 10);
  if (!shortcutId) return res.status(400).json({ error: 'ID de atalho inválido' });

  if (req.user.role === 'VIEWER') {
    return res.status(403).json({ error: 'Usuários observadores (VIEWER) não têm permissão para salvar senhas' });
  }

  const {
    scope = 'personal',
    targetUserId: rawTargetUserId,
    login = '',
    password = '',
    extraCode = '',
    comments = '',
    totpSecret = '',
  } = req.body || {};
  if (!['personal', 'shared'].includes(scope)) {
    return res.status(400).json({ error: 'Escopo inválido. Use "personal" ou "shared"' });
  }

  const cleanLogin = String(login ?? '').trim();
  const cleanPassword = String(password ?? '');
  const cleanExtraCode = String(extraCode ?? '').trim();
  const cleanComments = String(comments ?? '').trim();
  const cleanTotpSecret = normalizeTotpSecret(totpSecret);

  if (cleanTotpSecret) {
    try {
      generateTotpCode(cleanTotpSecret);
    } catch {
      return res.status(400).json({ error: 'Chave 2FA (TOTP) inválida. Use uma chave Base32 ou URI otpauth://.' });
    }
  }

  if (!cleanLogin && !cleanPassword && !cleanExtraCode && !cleanComments && !cleanTotpSecret) {
    return res.status(400).json({ error: 'Informe ao menos código, login, senha, chave 2FA ou comentário para salvar' });
  }

  try {
    const { shortcut, error } = await getAuthorizedShortcut(shortcutId, req.user);
    if (error) return res.status(error.status).json({ error: error.message });

    const isAdmin = isAdminRole(req.user.role);
    let effectiveUserId = req.user.id;

    if (scope === 'shared') {
      if (!isAdmin || !shortcut.is_principal) {
        return res.status(403).json({
          error: 'Apenas administradores podem configurar credenciais compartilhadas em atalhos corporativos',
        });
      }
      effectiveUserId = null;
    } else if (rawTargetUserId && rawTargetUserId !== req.user.id) {
      if (!isAdmin || !shortcut.is_principal) {
        return res.status(403).json({
          error: 'Apenas administradores podem configurar credenciais de outros colaboradores em atalhos corporativos',
        });
      }
      const userCheck = await pool.query(
        'SELECT id FROM users WHERE id = $1 AND tenant_id = $2',
        [rawTargetUserId, req.user.tenantId]
      );
      if (userCheck.rows.length === 0) {
        return res.status(404).json({ error: 'Colaborador não encontrado nesta empresa' });
      }
      effectiveUserId = rawTargetUserId;
    }

    const encCtx = { tenantId: req.user.tenantId, shortcutId, scope };
    const loginEnc = encryptField(cleanLogin, encCtx);
    const passwordEnc = encryptField(cleanPassword, encCtx);
    const extraCodeEnc = encryptField(cleanExtraCode, encCtx);
    const commentsEnc = encryptField(cleanComments, encCtx);
    const totpSecretEnc = encryptField(cleanTotpSecret, encCtx);

    const existing = effectiveUserId
      ? await pool.query(
          'SELECT id FROM shortcut_credentials WHERE tenant_id = $1 AND shortcut_id = $2 AND user_id = $3 LIMIT 1',
          [req.user.tenantId, shortcutId, effectiveUserId]
        )
      : await pool.query(
          'SELECT id FROM shortcut_credentials WHERE tenant_id = $1 AND shortcut_id = $2 AND user_id IS NULL LIMIT 1',
          [req.user.tenantId, shortcutId]
        );

    let savedRow;
    let action;
    if (existing.rows.length > 0) {
      action = 'UPDATE';
      const upd = await pool.query(
        `UPDATE shortcut_credentials
         SET login_enc = $1,
             password_enc = $2,
             extra_code_enc = $3,
             comments_enc = $4,
             totp_secret_enc = $5,
             scope = $6,
             updated_by = $7,
             updated_at = NOW()
         WHERE id = $8
         RETURNING *`,
        [loginEnc, passwordEnc, extraCodeEnc, commentsEnc, totpSecretEnc, scope, req.user.id, existing.rows[0].id]
      );
      savedRow = upd.rows[0];
    } else {
      action = 'CREATE';
      const ins = await pool.query(
        `INSERT INTO shortcut_credentials
           (tenant_id, shortcut_id, user_id, scope, login_enc, password_enc, extra_code_enc, comments_enc, totp_secret_enc, updated_by)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
         RETURNING *`,
        [req.user.tenantId, shortcutId, effectiveUserId, scope, loginEnc, passwordEnc, extraCodeEnc, commentsEnc, totpSecretEnc, req.user.id]
      );
      savedRow = ins.rows[0];
    }

    await writeAuditLog({
      tenantId: req.user.tenantId,
      shortcutId,
      credentialId: savedRow.id,
      actorUserId: req.user.id,
      targetUserId: effectiveUserId,
      action,
      scope,
      req,
    });

    return res.json({
      success: true,
      credential: decryptCredentialRow(savedRow, encCtx),
    });
  } catch (err) {
    console.error('[VAULT:upsertShortcutCredential]', err);
    return res.status(500).json({ error: 'Erro ao salvar credencial criptografada' });
  }
}

// DELETE /api/credentials/shortcut/:shortcutId
async function deleteShortcutCredential(req, res) {
  const shortcutId = parseInt(req.params.shortcutId, 10);
  if (!shortcutId) return res.status(400).json({ error: 'ID de atalho inválido' });

  if (req.user.role === 'VIEWER') {
    return res.status(403).json({ error: 'Usuários observadores (VIEWER) não têm permissão para excluir senhas' });
  }

  const scope = req.query.scope === 'shared' ? 'shared' : 'personal';
  const rawTargetUserId = req.query.targetUserId ? String(req.query.targetUserId) : null;

  try {
    const { shortcut, error } = await getAuthorizedShortcut(shortcutId, req.user);
    if (error) return res.status(error.status).json({ error: error.message });

    const isAdmin = isAdminRole(req.user.role);
    let effectiveUserId = req.user.id;

    if (scope === 'shared') {
      if (!isAdmin || !shortcut.is_principal) {
        return res.status(403).json({ error: 'Sem permissão para remover credencial compartilhada' });
      }
      effectiveUserId = null;
    } else if (rawTargetUserId && rawTargetUserId !== req.user.id) {
      if (!isAdmin || !shortcut.is_principal) {
        return res.status(403).json({ error: 'Sem permissão para remover credencial de outro colaborador' });
      }
      effectiveUserId = rawTargetUserId;
    }

    const del = effectiveUserId
      ? await pool.query(
          'DELETE FROM shortcut_credentials WHERE tenant_id = $1 AND shortcut_id = $2 AND user_id = $3 RETURNING id',
          [req.user.tenantId, shortcutId, effectiveUserId]
        )
      : await pool.query(
          'DELETE FROM shortcut_credentials WHERE tenant_id = $1 AND shortcut_id = $2 AND user_id IS NULL RETURNING id',
          [req.user.tenantId, shortcutId]
        );

    if (del.rows.length === 0) {
      return res.status(404).json({ error: 'Credencial não encontrada' });
    }

    await writeAuditLog({
      tenantId: req.user.tenantId,
      shortcutId,
      credentialId: null,
      actorUserId: req.user.id,
      targetUserId: effectiveUserId,
      action: 'DELETE',
      scope,
      req,
    });

    return res.json({ success: true, message: 'Credencial removida com segurança' });
  } catch (err) {
    console.error('[VAULT:deleteShortcutCredential]', err);
    return res.status(500).json({ error: 'Erro ao remover credencial' });
  }
}

// POST /api/credentials/audit-copy
async function logCredentialCopy(req, res) {
  const { shortcutId, scope = 'personal', field = 'password', targetUserId = null } = req.body || {};
  const parsedId = parseInt(shortcutId, 10);
  if (!parsedId) return res.status(400).json({ error: 'ID de atalho inválido' });

  const action = field === 'login' ? 'COPY_LOGIN' : 'COPY_PASSWORD';
  await writeAuditLog({
    tenantId: req.user.tenantId,
    shortcutId: parsedId,
    actorUserId: req.user.id,
    targetUserId: scope === 'shared' ? null : targetUserId || req.user.id,
    action,
    scope: scope === 'shared' ? 'shared' : 'personal',
    req,
  });

  return res.json({ success: true });
}

// GET /api/credentials/audit (Admin only)
async function listAuditLogs(req, res) {
  const shortcutId = req.query.shortcutId ? parseInt(req.query.shortcutId, 10) : null;
  const limit = Math.min(parseInt(req.query.limit, 10) || 100, 250);

  try {
    const params = [req.user.tenantId];
    let whereExtra = '';
    if (shortcutId) {
      params.push(shortcutId);
      whereExtra = ` AND l.shortcut_id = $${params.length}`;
    }
    params.push(limit);

    const result = await pool.query(
      `SELECT l.id, l.shortcut_id, l.action, l.scope, l.ip_address, l.created_at,
              s.nome as shortcut_name,
              actor.full_name as actor_name, actor.email as actor_email,
              target.full_name as target_name, target.email as target_email
       FROM credential_audit_logs l
       LEFT JOIN desktop_shortcuts s ON s.id = l.shortcut_id
       LEFT JOIN users actor ON actor.id = l.actor_user_id
       LEFT JOIN users target ON target.id = l.target_user_id
       WHERE l.tenant_id = $1${whereExtra}
       ORDER BY l.created_at DESC
       LIMIT $${params.length}`,
      params
    );

    return res.json({ success: true, logs: result.rows });
  } catch (err) {
    console.error('[VAULT:listAuditLogs]', err);
    return res.status(500).json({ error: 'Erro ao carregar logs de auditoria' });
  }
}

module.exports = {
  getShortcutCredentials,
  upsertShortcutCredential,
  deleteShortcutCredential,
  logCredentialCopy,
  listAuditLogs,
};
