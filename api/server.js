const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const env = require('./src/config/env');
const pool = require('./src/config/database');
const { initDb } = require('./src/db/initDb');
const routes = require('./src/routes');

const app = express();

app.use(cors({
  origin: true,
  credentials: true,
}));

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
