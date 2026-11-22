const path = require('path');

module.exports = {
  port: parseInt(process.env.PORT, 10) || 3001,
  nodeEnv: process.env.NODE_ENV || 'development',
  database: {
    url: process.env.DATABASE_URL || 'postgres://openhub:openhub_secret@localhost:5432/openhub_db',
  },
  auth: {
    jwtSecret: process.env.JWT_SECRET || 'openhub_super_secret_jwt_key_2026_change_in_production',
    cookieSecret: process.env.COOKIE_SECRET || 'openhub_cookie_secret_key_2026',
    tokenExpiresInHours: 24,
  },
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:5173',
};
