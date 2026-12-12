const bcrypt = require('bcryptjs');

async function initDb(pool) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // 1. Extensão pgcrypto para UUIDs
    await client.query(`CREATE EXTENSION IF NOT EXISTS "pgcrypto";`);

    // 2. Tabela de Tenants (Organizações / Empresas no modelo B2B2B)
    await client.query(`
      CREATE TABLE IF NOT EXISTS tenants (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        name VARCHAR(128) NOT NULL,
        slug VARCHAR(64) UNIQUE NOT NULL,
        logo_url TEXT,
        subdomain VARCHAR(64),
        custom_domain VARCHAR(255),
        custom_domain_paid BOOLEAN DEFAULT FALSE,
        cloudflare_record_id VARCHAR(128),
        cloudflare_hostname_id VARCHAR(128),
        domain_status VARCHAR(32) DEFAULT 'unconfigured',
        is_active BOOLEAN DEFAULT TRUE,
        created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
      );
      ALTER TABLE tenants ADD COLUMN IF NOT EXISTS subdomain VARCHAR(64);
      ALTER TABLE tenants ADD COLUMN IF NOT EXISTS custom_domain VARCHAR(255);
      ALTER TABLE tenants ADD COLUMN IF NOT EXISTS custom_domain_paid BOOLEAN DEFAULT FALSE;
      ALTER TABLE tenants ADD COLUMN IF NOT EXISTS cloudflare_record_id VARCHAR(128);
      ALTER TABLE tenants ADD COLUMN IF NOT EXISTS cloudflare_hostname_id VARCHAR(128);
      ALTER TABLE tenants ADD COLUMN IF NOT EXISTS domain_status VARCHAR(32) DEFAULT 'unconfigured';
      ALTER TABLE tenants ADD COLUMN IF NOT EXISTS asaas_customer_id VARCHAR(64);
      ALTER TABLE tenants ADD COLUMN IF NOT EXISTS asaas_payment_id VARCHAR(64);
      ALTER TABLE tenants ADD COLUMN IF NOT EXISTS asaas_payment_url TEXT;
      ALTER TABLE tenants ADD COLUMN IF NOT EXISTS announcement_text TEXT;
      ALTER TABLE tenants ADD COLUMN IF NOT EXISTS announcement_url TEXT;
    `);

    // 3. Tabela de Perfis & Permissões (RBAC)
    await client.query(`
      CREATE TABLE IF NOT EXISTS profiles (
        id VARCHAR(64) PRIMARY KEY,
        tenant_id UUID REFERENCES tenants(id) ON DELETE CASCADE,
        nome VARCHAR(128) NOT NULL,
        descricao TEXT,
        cor VARCHAR(32) DEFAULT '#0284c7',
        icone VARCHAR(32) DEFAULT 'shield',
        is_default BOOLEAN DEFAULT FALSE,
        permissions JSONB DEFAULT '{}',
        created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // 4. Tabela de Usuários
    await client.query(`
      CREATE TABLE IF NOT EXISTS users (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        tenant_id UUID REFERENCES tenants(id) ON DELETE CASCADE,
        full_name VARCHAR(160) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        role VARCHAR(64) NOT NULL DEFAULT 'MEMBER',
        phone VARCHAR(40),
        position VARCHAR(100),
        is_active BOOLEAN DEFAULT TRUE,
        avatar_url TEXT,
        created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // 5. Tabela de Sessões
    await client.query(`
      CREATE TABLE IF NOT EXISTS sessions (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id UUID REFERENCES users(id) ON DELETE CASCADE,
        token VARCHAR(255) UNIQUE NOT NULL,
        expires_at TIMESTAMPTZ NOT NULL,
        created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // 6. Tabela de Atalhos da Área de Trabalho (Desktop Workspace)
    await client.query(`
      CREATE TABLE IF NOT EXISTS desktop_shortcuts (
        id SERIAL PRIMARY KEY,
        tenant_id UUID REFERENCES tenants(id) ON DELETE CASCADE,
        user_id UUID REFERENCES users(id) ON DELETE CASCADE,
        nome VARCHAR(128) NOT NULL,
        descricao TEXT,
        url TEXT NOT NULL,
        tipo VARCHAR(32) NOT NULL DEFAULT 'external',
        icone TEXT DEFAULT 'globe',
        cor_fundo VARCHAR(64) DEFAULT '#0284c7',
        grupo VARCHAR(64) DEFAULT 'Geral',
        categoria VARCHAR(64) DEFAULT 'Geral',
        ordem INTEGER DEFAULT 0,
        is_principal BOOLEAN DEFAULT FALSE,
        ativo BOOLEAN DEFAULT TRUE,
        created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
      );
      ALTER TABLE desktop_shortcuts ADD COLUMN IF NOT EXISTS grupo VARCHAR(64) DEFAULT 'Geral';
      ALTER TABLE desktop_shortcuts ADD COLUMN IF NOT EXISTS urls JSONB DEFAULT '[]';
      ALTER TABLE desktop_shortcuts ADD COLUMN IF NOT EXISTS click_count INTEGER DEFAULT 0;
      ALTER TABLE desktop_shortcuts ADD COLUMN IF NOT EXISTS last_clicked_at TIMESTAMPTZ;
      CREATE INDEX IF NOT EXISTS idx_shortcuts_tenant ON desktop_shortcuts(tenant_id);
      CREATE INDEX IF NOT EXISTS idx_shortcuts_user ON desktop_shortcuts(user_id);
      CREATE INDEX IF NOT EXISTS idx_shortcuts_principal ON desktop_shortcuts(is_principal);

      CREATE TABLE IF NOT EXISTS shortcut_suggestions (
        id SERIAL PRIMARY KEY,
        tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
        user_id UUID REFERENCES users(id) ON DELETE SET NULL,
        user_name VARCHAR(160),
        nome VARCHAR(128) NOT NULL,
        url TEXT NOT NULL,
        descricao TEXT,
        grupo VARCHAR(64) DEFAULT 'Geral',
        categoria VARCHAR(64) DEFAULT 'Geral',
        status VARCHAR(16) NOT NULL DEFAULT 'pending',
        created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
      );
      CREATE INDEX IF NOT EXISTS idx_suggestions_tenant_status ON shortcut_suggestions(tenant_id, status);
    `);

    // 7. Tabela de Credenciais Criptografadas por Atalho (Cofre com Governança)
    await client.query(`
      CREATE TABLE IF NOT EXISTS shortcut_credentials (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
        shortcut_id INTEGER NOT NULL REFERENCES desktop_shortcuts(id) ON DELETE CASCADE,
        user_id UUID REFERENCES users(id) ON DELETE CASCADE,
        scope VARCHAR(16) NOT NULL DEFAULT 'personal',
        login_enc TEXT,
        password_enc TEXT,
        extra_code_enc TEXT,
        comments_enc TEXT,
        updated_by UUID REFERENCES users(id) ON DELETE SET NULL,
        created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
      );
      ALTER TABLE shortcut_credentials ADD COLUMN IF NOT EXISTS extra_code_enc TEXT;
      ALTER TABLE shortcut_credentials ADD COLUMN IF NOT EXISTS totp_secret_enc TEXT;
      ALTER TABLE users ADD COLUMN IF NOT EXISTS totp_secret_enc TEXT;
      ALTER TABLE users ADD COLUMN IF NOT EXISTS totp_enabled BOOLEAN DEFAULT FALSE;
      CREATE TABLE IF NOT EXISTS password_reset_tokens (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        token_hash VARCHAR(128) UNIQUE NOT NULL,
        expires_at TIMESTAMPTZ NOT NULL,
        used_at TIMESTAMPTZ,
        created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
      );
      CREATE INDEX IF NOT EXISTS idx_pwd_reset_user ON password_reset_tokens(user_id);
      CREATE UNIQUE INDEX IF NOT EXISTS idx_cred_unique_personal
        ON shortcut_credentials(tenant_id, shortcut_id, user_id) WHERE user_id IS NOT NULL;
      CREATE UNIQUE INDEX IF NOT EXISTS idx_cred_unique_shared
        ON shortcut_credentials(tenant_id, shortcut_id) WHERE user_id IS NULL;
      CREATE INDEX IF NOT EXISTS idx_cred_shortcut ON shortcut_credentials(shortcut_id);
      CREATE INDEX IF NOT EXISTS idx_cred_tenant_user ON shortcut_credentials(tenant_id, user_id);
    `);

    // 8. Tabela de Auditoria de Governança do Cofre
    await client.query(`
      CREATE TABLE IF NOT EXISTS credential_audit_logs (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
        shortcut_id INTEGER REFERENCES desktop_shortcuts(id) ON DELETE SET NULL,
        credential_id UUID REFERENCES shortcut_credentials(id) ON DELETE SET NULL,
        actor_user_id UUID REFERENCES users(id) ON DELETE SET NULL,
        target_user_id UUID REFERENCES users(id) ON DELETE SET NULL,
        action VARCHAR(32) NOT NULL,
        scope VARCHAR(16) NOT NULL DEFAULT 'personal',
        ip_address VARCHAR(64),
        user_agent TEXT,
        created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
      );
      CREATE INDEX IF NOT EXISTS idx_cred_audit_tenant_created ON credential_audit_logs(tenant_id, created_at DESC);
      CREATE INDEX IF NOT EXISTS idx_cred_audit_shortcut ON credential_audit_logs(shortcut_id);
    `);

    // Seed Inicial
    // 1. Tenant Padrão
    let tenantRes = await client.query(`SELECT id FROM tenants WHERE slug = 'mavitec' LIMIT 1`);
    let tenantId;
    if (tenantRes.rows.length === 0) {
      const insTenant = await client.query(`
        INSERT INTO tenants (name, slug, logo_url)
        VALUES ('Mavitec Group', 'mavitec', 'https://mavi.tec.br/favicon.ico')
        RETURNING id;
      `);
      tenantId = insTenant.rows[0].id;
    } else {
      tenantId = tenantRes.rows[0].id;
    }

    // 2. Perfis Padrão
    const defaultProfiles = [
      {
        id: 'SUPER_ADMIN',
        nome: 'Super Administrador (MSP)',
        descricao: 'Acesso irrestrito a todas as empresas clientes, configurações e usuários',
        cor: '#6366f1',
        icone: 'shield-alert',
        permissions: { all: true, manage_tenants: true, manage_users: true, manage_apps: true }
      },
      {
        id: 'TENANT_ADMIN',
        nome: 'Administrador da Empresa',
        descricao: 'Gerencia os usuários, perfis e atalhos compartilhados da sua empresa',
        cor: '#0284c7',
        icone: 'shield',
        permissions: { manage_tenants: false, manage_users: true, manage_apps: true }
      },
      {
        id: 'MEMBER',
        nome: 'Membro / Colaborador',
        descricao: 'Acessa os atalhos da empresa e gerencia sua própria bancada pessoal',
        cor: '#10b981',
        icone: 'user',
        permissions: { manage_tenants: false, manage_users: false, manage_apps: false }
      },
      {
        id: 'VIEWER',
        nome: 'Observador (Somente Leitura)',
        descricao: 'Visualiza os atalhos corporativos sem permissão de edição',
        cor: '#64748b',
        icone: 'eye',
        permissions: { manage_tenants: false, manage_users: false, manage_apps: false }
      }
    ];

    for (const p of defaultProfiles) {
      await client.query(`
        INSERT INTO profiles (id, tenant_id, nome, descricao, cor, icone, is_default, permissions)
        VALUES ($1, NULL, $2, $3, $4, $5, TRUE, $6)
        ON CONFLICT (id) DO UPDATE SET
          nome = EXCLUDED.nome,
          descricao = EXCLUDED.descricao,
          cor = EXCLUDED.cor,
          icone = EXCLUDED.icone,
          permissions = EXCLUDED.permissions,
          updated_at = NOW();
      `, [p.id, p.nome, p.descricao, p.cor, p.icone, JSON.stringify(p.permissions)]);
    }

    // 3. Usuário Administrador Padrão (apenas fora de produção ou quando explicitamente habilitado)
    if (process.env.NODE_ENV !== 'production' || process.env.SEED_DEFAULT_ADMIN === 'true') {
      const adminEmail = 'admin@mavtc.local';
      const userRes = await client.query(`SELECT id FROM users WHERE email = $1`, [adminEmail]);
      if (userRes.rows.length === 0) {
        const hash = await bcrypt.hash('admin123456', 10);
        await client.query(`
          INSERT INTO users (tenant_id, full_name, email, password_hash, role, position)
          VALUES ($1, 'Administrador MAVTC', $2, $3, 'SUPER_ADMIN', 'Tech Lead')
          RETURNING id;
        `, [tenantId, adminEmail, hash]);
        console.log('[DB Seed] Usuário admin padrão criado (ambiente de desenvolvimento).');
      }
    }

    // 4. Atalhos Padrão da Empresa Mavitec
    const shortcutsCount = await client.query(`SELECT COUNT(*) FROM desktop_shortcuts WHERE tenant_id = $1 AND is_principal = TRUE`, [tenantId]);
    if (parseInt(shortcutsCount.rows[0].count, 10) === 0) {
      const presets = [
        { nome: 'MAVTC Docs', desc: 'Base de conhecimento e documentações', url: 'https://github.com/mavitecgroup', icone: 'globe', cor: '#0284c7', cat: 'Geral', ordem: 1 },
        { nome: 'Conta Azul', desc: 'Gestão Financeira & ERP', url: 'https://app.contaazul.com', icone: 'https://www.google.com/s2/favicons?domain=contaazul.com&sz=128', cor: '#00afef', cat: 'Gestão & ERP', ordem: 2 },
        { nome: 'Zabbix Monitor', desc: 'Monitoramento de Infraestrutura e Redes', url: 'https://zabbix.com', icone: 'zabbix', cor: '#d40000', cat: 'Monitoramento & Redes', ordem: 3 },
        { nome: 'Grafana Cockpit', desc: 'Dashboards Executivos de TI', url: 'https://grafana.com', icone: 'grafana', cor: '#f05a28', cat: 'Monitoramento & Redes', ordem: 4 },
        { nome: 'Uptime Kuma', desc: 'Status Pages e SLA em tempo real', url: 'https://uptime.kuma.pet', icone: 'uptime', cor: '#5cdd8b', cat: 'Monitoramento & Redes', ordem: 5 },
        { nome: 'ChatGPT', desc: 'Inteligência Artificial & LLMs', url: 'https://chatgpt.com', icone: 'https://www.google.com/s2/favicons?domain=openai.com&sz=128', cor: '#10a37f', cat: 'Inteligência Artificial & LLMs', ordem: 6 },
      ];

      for (const s of presets) {
        await client.query(`
          INSERT INTO desktop_shortcuts (tenant_id, user_id, nome, descricao, url, tipo, icone, cor_fundo, categoria, ordem, is_principal)
          VALUES ($1, NULL, $2, $3, $4, 'external', $5, $6, $7, $8, TRUE);
        `, [tenantId, s.nome, s.desc, s.url, s.icone, s.cor, s.cat, s.ordem]);
      }
    }

    await client.query('COMMIT');
    console.log('[DB] Inicialização e Seed concluídos com sucesso!');
  } catch (err) {
    await client.query('ROLLBACK');
    console.error('[DB] Erro ao inicializar banco de dados:', err);
    throw err;
  } finally {
    client.release();
  }
}

module.exports = { initDb };
