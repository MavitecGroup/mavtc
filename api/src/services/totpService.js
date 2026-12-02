const crypto = require('crypto');

const BASE32_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';

function encodeBase32(buffer) {
  let bits = 0;
  let value = 0;
  let output = '';
  for (const byte of buffer) {
    value = (value << 8) | byte;
    bits += 8;
    while (bits >= 5) {
      output += BASE32_ALPHABET[(value >>> (bits - 5)) & 31];
      bits -= 5;
    }
  }
  if (bits > 0) {
    output += BASE32_ALPHABET[(value << (5 - bits)) & 31];
  }
  return output;
}

function decodeBase32(raw) {
  const clean = String(raw || '')
    .toUpperCase()
    .replace(/[\s\-=]/g, '');
  if (!clean) return Buffer.alloc(0);

  let bits = 0;
  let value = 0;
  const bytes = [];
  for (const ch of clean) {
    const idx = BASE32_ALPHABET.indexOf(ch);
    if (idx === -1) {
      throw new Error('Segredo TOTP inválido (deve estar em Base32)');
    }
    value = (value << 5) | idx;
    bits += 5;
    if (bits >= 8) {
      bytes.push((value >>> (bits - 8)) & 0xff);
      bits -= 8;
    }
  }
  return Buffer.from(bytes);
}

function generateTotpSecret(byteLength = 20) {
  return encodeBase32(crypto.randomBytes(byteLength));
}

function normalizeTotpSecret(raw) {
  const str = String(raw || '').trim();
  if (!str) return '';
  // Permite colar URI otpauth://totp/...?secret=XXXX
  if (str.toLowerCase().startsWith('otpauth://')) {
    try {
      const parsed = new URL(str);
      const sec = parsed.searchParams.get('secret') || '';
      return sec.toUpperCase().replace(/[\s\-=]/g, '');
    } catch {
      return '';
    }
  }
  return str.toUpperCase().replace(/[\s\-=]/g, '');
}

function generateTotpCode(secretBase32, { stepSeconds = 30, digits = 6, timestampMs = Date.now(), offsetSteps = 0 } = {}) {
  const clean = normalizeTotpSecret(secretBase32);
  if (!clean) return null;
  const key = decodeBase32(clean);
  if (key.length === 0) return null;

  const counter = Math.floor(timestampMs / 1000 / stepSeconds) + offsetSteps;
  const msg = Buffer.alloc(8);
  msg.writeUInt32BE(Math.floor(counter / 0x100000000), 0);
  msg.writeUInt32BE(counter >>> 0, 4);

  const hmac = crypto.createHmac('sha1', key).update(msg).digest();
  const offset = hmac[hmac.length - 1] & 0x0f;
  const binary =
    ((hmac[offset] & 0x7f) << 24) |
    ((hmac[offset + 1] & 0xff) << 16) |
    ((hmac[offset + 2] & 0xff) << 8) |
    (hmac[offset + 3] & 0xff);

  const code = String(binary % 10 ** digits).padStart(digits, '0');
  const elapsed = Math.floor(timestampMs / 1000) % stepSeconds;
  const remainingSeconds = stepSeconds - elapsed;
  return { code, remainingSeconds, period: stepSeconds };
}

function verifyTotpCode(secretBase32, token, { window = 1, stepSeconds = 30 } = {}) {
  const cleanToken = String(token || '').replace(/\s+/g, '');
  if (!/^\d{6}$/.test(cleanToken)) return false;

  const now = Date.now();
  for (let offset = -window; offset <= window; offset++) {
    const gen = generateTotpCode(secretBase32, { stepSeconds, timestampMs: now, offsetSteps: offset });
    if (gen && crypto.timingSafeEqual(Buffer.from(gen.code), Buffer.from(cleanToken))) {
      return true;
    }
  }
  return false;
}

function buildOtpAuthUri({ secret, accountName, issuer = 'MAVTC' }) {
  const label = encodeURIComponent(`${issuer}:${accountName}`);
  return `otpauth://totp/${label}?secret=${encodeURIComponent(secret)}&issuer=${encodeURIComponent(issuer)}&algorithm=SHA1&digits=6&period=30`;
}

module.exports = {
  generateTotpSecret,
  normalizeTotpSecret,
  generateTotpCode,
  verifyTotpCode,
  buildOtpAuthUri,
};
