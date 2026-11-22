# OpenHub — Enterprise B2B2B App Launcher & Workspace Portal

OpenHub é uma plataforma corporativa multi-empresa (B2B2B) inspirada no conceito de startpages como o **Dashy**, porém desenhada especificamente para **ambientes corporativos, provedores MSP e organizações multi-cliente**.

---

## Principais Recursos

### 1. Duplo Workspace Inteligente
* **Área da Empresa (Principal):** Catálogo corporativo padronizado e gerido por administradores, visível para todos os colaboradores da organização.
* **Minha Bancada (Pessoal):** Espaço individual onde cada colaborador organiza seus próprios atalhos, ferramentas favoritas e fluxos diários.
* **Cópia em 1 Clique:** Possibilidade de clonar todos os atalhos corporativos para a bancada pessoal com um único botão.

### 2. Catálogo Global Pré-Pronto (300+ Ferramentas)
* Catálogo nativo com centenas de ferramentas corporativas brasileiras e mundiais cadastradas (Conta Azul, Omie, Bling, Tiny, Zabbix, Grafana, ChatGPT, Cloudflare, AWS, Jira, GitHub, Slack e muito mais).
* Adição instantânea com nome, descrição, ícone e categorização automática.

### 3. Motor Seguro de Ícones e Favicons (SSRF Shield)
* Detecção profunda de favicons e logotipos em alta fidelidade com inspeção de tags HTML (`rel="icon"`, `apple-touch-icon`, manifestos PWA).
* **Proteção ativa contra SSRF:** Bloqueio estrito de requisições a IPs privados (RFC 1918), portas locais e destinos link-local.
* Suporte a logotipos vetoriais SVG oficiais (Zabbix, Grafana, Uptime Kuma, etc.) e emojis.

### 4. Gestão de Usuários & Matriz de Perfis (RBAC)
* Controle completo de usuários (ativos/inativos, cargos, telefones e credenciais).
* Perfis granulares nativos (`SUPER_ADMIN`, `TENANT_ADMIN`, `MEMBER`, `VIEWER`) e suporte a perfis personalizados com permissões dinâmicas.

### 5. Arquitetura Multi-Tenant (B2B2B)
* Permite que um administrador central (MSP/Provedor) gerencie **múltiplas empresas clientes**.
* Cada cliente possui seu próprio isolamento de banco de dados, seus usuários e seu catálogo de aplicativos.
* Seletor rápido no topo para alternar entre empresas clientes em tempo real.

### 6. Produtividade & Teclado
* Atalhos numéricos `1` a `9` abrem os aplicativos diretamente.
* Tecla `Enter` dispara o primeiro aplicativo filtrado na busca.
* Setas `←` e `→` alternam entre a Área da Empresa e a Bancada Pessoal.
* Menu de contexto nativo com o botão direito do mouse (Abrir, Editar, Copiar Link, Excluir).

---

## Credenciais Padrão de Primeiro Acesso

* **E-mail:** `admin@openhub.local`
* **Senha:** `admin123456`
* **Perfil:** `SUPER_ADMIN` (Acesso irrestrito a todas as empresas e configurações)

---

## Como Rodar via Docker Compose (Recomendado)

```bash
# Na raiz do projeto openhub:
docker compose up -d --build
```

* **Frontend Web:** `http://localhost:8080`
* **API Backend:** `http://localhost:3001`
* **Banco PostgreSQL:** `localhost:5433` (externo) / `5432` (interno)

---

## Execução em Desenvolvimento Local

### 1. Backend (API)
```bash
cd api
npm install
npm run dev
```

### 2. Frontend (Vite + React)
```bash
cd app
npm install
npm run dev
```

Acesse no navegador: `http://localhost:5173`.
