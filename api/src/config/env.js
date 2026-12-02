const path = require('path');

module.exports = {
  port: parseInt(process.env.PORT, 10) || 3001,
  nodeEnv: process.env.NODE_ENV || 'development',
  database: {
    url: process.env.DATABASE_URL || 'postgres://mavtc:mavtc_secret@localhost:5432/mavtc_db',
  },
  auth: {
    jwtSecret: process.env.JWT_SECRET || 'mavtc_super_secret_jwt_key_2026_change_in_production',
    cookieSecret: process.env.COOKIE_SECRET || 'mavtc_cookie_secret_key_2026',
    tokenExpiresInHours: 24,
  },
  vault: {
    encryptionKey: process.env.VAULT_ENCRYPTION_KEY || '',
  },
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  cloudflare: {
    apiToken: process.env.CLOUDFLARE_API_TOKEN || '',
    zoneId: process.env.CLOUDFLARE_ZONE_ID || '',
    baseDomain: process.env.CLOUDFLARE_BASE_DOMAIN || 'mavtc.com',
    cnameTarget: process.env.CLOUDFLARE_CNAME_TARGET || 'mavtc.com',
  },
  asaas: {
    apiKey: process.env.ASAAS_API_KEY || '',
    baseUrl: process.env.ASAAS_BASE_URL || 'https://api.asaas.com/v3',
    webhookToken: process.env.ASAAS_WEBHOOK_TOKEN || '',
  },
};
