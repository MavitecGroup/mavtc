const crypto = require('crypto');
const env = require('../config/env');

const ALGORITHM = 'aes-256-gcm';
const IV_LENGTH = 12;
const VERSION_PREFIX = 'v1';

let warnedFallback = false;

function getMasterKeyBuffer() {
  const configured = env.vault?.encryptionKey?.trim();
  if (configured) {
    return crypto.createHash('sha256').update(configured, 'utf8').digest();
  }

  if (!warnedFallback) {
    warnedFallback = true;
    console.warn(
      '[VAULT] VAULT_ENCRYPTION_KEY não definida. Usando chave derivada de JWT_SECRET (defina VAULT_ENCRYPTION_KEY em produção!).'
    );
  }
  return crypto.createHash('sha256').update(`vault:${env.auth.jwtSecret}`, 'utf8').digest();
}

/**
 * Deriva uma chave AES-256 exclusiva por tenant usando HKDF-SHA256.
 */
function deriveTenantKey(tenantId) {
  const masterKey = getMasterKeyBuffer();
  const salt = Buffer.from(String(tenantId || 'global'), 'utf8');
  const info = Buffer.from('mavtc-vault-aes256-gcm-v1', 'utf8');
  return Buffer.from(crypto.hkdfSync('sha256', masterKey, salt, info, 32));
}

/**
 * Criptografa um campo de texto usando AES-256-GCM com AAD vinculada ao tenant e atalho.
 * Retorna null se o valor for vazio/nulo.
 */
function encryptField(plaintext, { tenantId, shortcutId, scope = 'personal' }) {
  if (plaintext === undefined || plaintext === null) return null;
  const text = String(plaintext);
  if (text.length === 0) return null;

  const key = deriveTenantKey(tenantId);
  const iv = crypto.randomBytes(IV_LENGTH);
  const aad = Buffer.from(`${tenantId}:${shortcutId}:${scope}`, 'utf8');

  const cipher = crypto.createCipheriv(ALGORITHM, key, iv);
  cipher.setAAD(aad);

  const encrypted = Buffer.concat([cipher.update(text, 'utf8'), cipher.final()]);
  const authTag = cipher.getAuthTag();

  return `${VERSION_PREFIX}:${iv.toString('base64')}:${authTag.toString('base64')}:${encrypted.toString('base64')}`;
}

/**
 * Descriptografa um campo armazenado no formato v1:<iv>:<tag>:<ciphertext>.
 */
function decryptField(payload, { tenantId, shortcutId, scope = 'personal' }) {
  if (!payload || typeof payload !== 'string') return '';

  const parts = payload.split(':');
  if (parts.length !== 4 || parts[0] !== VERSION_PREFIX) {
    throw new Error('Formato de dado criptografado inválido');
  }

  const [, ivB64, tagB64, dataB64] = parts;
  const key = deriveTenantKey(tenantId);
  const iv = Buffer.from(ivB64, 'base64');
  const authTag = Buffer.from(tagB64, 'base64');
  const encrypted = Buffer.from(dataB64, 'base64');
  const aad = Buffer.from(`${tenantId}:${shortcutId}:${scope}`, 'utf8');

  const decipher = crypto.createDecipheriv(ALGORITHM, key, iv);
  decipher.setAAD(aad);
  decipher.setAuthTag(authTag);

  const decrypted = Buffer.concat([decipher.update(encrypted), decipher.final()]);
  return decrypted.toString('utf8');
}

module.exports = {
  encryptField,
  decryptField,
};
