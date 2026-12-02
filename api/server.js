const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const env = require('./src/config/env');
const pool = require('./src/config/database');
const { initDb } = require('./src/db/initDb');
const routes = require('./src/routes');
const { securityHeaders } = require('./src/middlewares/rateLimit');

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 1);

// Cache leve de domínios customizados de tenants para validação de CORS
let customDomainsCache = { expiresAt: 0, domains: new Set() };
async function getAllowedCustomDomains() {
  if (Date.now() < customDomainsCache.expiresAt) {
    return customDomainsCache.domains;
  }
  try {
    const res = await pool.query(
      `SELECT LOWER(custom_domain) AS domain FROM tenants WHERE custom_domain IS NOT NULL AND TRIM(custom_domain) <> '' AND is_active = TRUE`
    );
    customDomainsCache = {
      expiresAt: Date.now() + 5 * 60 * 1000,
      domains: new Set(res.rows.map((r) => r.domain)),
    };
  } catch {
    // Mantém cache anterior em caso de indisponibilidade momentânea
  }
  return customDomainsCache.domains;
}

const STATIC_ALLOWED_ORIGINS = new Set([
  'https://mavtc.com',
  'https://www.mavtc.com',
  'https://mavi.tec.br',
  'https://www.mavi.tec.br',
  ...(process.env.CORS_ORIGINS
    ? process.env.CORS_ORIGINS.split(',').map((s) => s.trim()).filter(Boolean)
    : []),
]);

async function isOriginAllowed(origin) {
  if (!origin) return true; // Requisições same-origin/server-to-server sem header Origin
  if (STATIC_ALLOWED_ORIGINS.has(origin)) return true;
  if (origin.startsWith('chrome-extension://')) return true;

  let parsed;
  try {
    parsed = new URL(origin);
  } catch {
    return false;
  }

  const host = parsed.hostname.toLowerCase();
  if (parsed.protocol === 'https:' && (host === 'mavtc.com' || host.endsWith('.mavtc.com'))) {
    return true;
  }

  if (process.env.NODE_ENV !== 'production' && (host === 'localhost' || host === '127.0.0.1')) {
    return true;
  }

  if (parsed.protocol === 'https:') {
    const customDomains = await getAllowedCustomDomains();
    if (customDomains.has(host)) return true;
  }

  return false;
}

app.use(securityHeaders);
app.use(
  cors({
    origin: (origin, callback) => {
      isOriginAllowed(origin)
        .then((allowed) => callback(null, allowed))
        .catch(() => callback(null, false));
    },
    credentials: true,
  })
);

app.use(cookieParser(env.auth.cookieSecret));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Rota raiz
app.get('/', (req, res) => {
  res.json({
    status: 'ok',
    service: 'MAVTC API',
    health: '/api/health',
  });
});

// Rotas da API
app.use('/api', routes);

// Inicialização do Banco e Servidor
async function start() {
  try {
    console.log('[MAVTC API] Conectando ao banco de dados...');
    await initDb(pool);
    app.listen(env.port, () => {
      console.log(`[MAVTC API] Servidor rodando com sucesso na porta ${env.port}`);
    });
  } catch (err) {
    console.error('[MAVTC API] Falha na inicialização:', err);
    process.exit(1);
  }
}

start();
