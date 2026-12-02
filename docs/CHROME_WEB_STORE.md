# Guia de Publicação — Chrome Web Store (`MAVTC Auto-Login & Cofre`)

Este documento reúne todos os textos, justificativas de privacidade e checklist prontos para colar no **Chrome Web Store Developer Dashboard**.

---

## 1. Pacote para Upload

- **Arquivo ZIP pronto para envio:** `app/public/downloads/mavtc-autologin-extension.zip`
- **Para regerar após futuras alterações:**
  ```bash
  bash scripts/package-extension.sh
  ```

---

## 2. Ficha da Loja (Store Listing)

- **Nome:** `MAVTC Auto-Login & Cofre` *(24 / 75 caracteres)*
- **Desenvolvedor / Créditos:** `Mavitec`
- **Resumo (Short Description):**
  > Abra seus aplicativos do portal MAVTC com 1 clique e faça login automático usando suas credenciais criptografadas.
- **Categoria:** Produtividade (`Productivity`)
- **Idioma:** Português (Brasil)
- **URL Oficial / Homepage:** `https://mavi.tec.br`
- **URL de Suporte:** `https://mavi.tec.br`
- **E-mail de Contato / Suporte:** `contato@mavi.tec.br`
- **URL da Política de Privacidade:** `https://mavtc.com/privacidade` *(publicada e respondendo HTTP 200; também acessível em `https://mavtc.com/privacy`)*

### Descrição Detalhada (pronta para colar)

```text
O MAVTC Auto-Login & Cofre conecta o seu navegador diretamente ao Portal MAVTC Workspace Hub, eliminando a digitação repetitiva de senhas no dia a dia corporativo.

Principais recursos:
• Acesso com 1 clique: abra seus sistemas corporativos (ERPs, portais fiscais, laboratórios, CRMs e intranets) diretamente do portal MAVTC ou pelo popup da extensão.
• Auto-login inteligente: suporta formulários HTML padrão, SPAs (React/Vue/Angular), logins em múltiplas etapas e sistemas que exigem código adicional (código de laboratório, empresa, filial ou convênio).
• Preenchimento na aba atual: detecta automaticamente se a aba aberta corresponde a um aplicativo salvo no seu cofre e oferece o preenchimento instantâneo.
• Grupos de abas: abra conjuntos completos de ferramentas de trabalho de uma só vez, já autenticados.
• Proteção anti-phishing: valida o domínio registrável da aba (incluindo domínios .com.br e subdomínios) antes de preencher qualquer credencial.
• Segurança em primeiro lugar: toda comunicação com o portal MAVTC ocorre exclusivamente via HTTPS e nenhuma credencial de aplicativo é gravada em disco pela extensão.

Requisito: é necessário possuir uma conta ativa no portal MAVTC (https://mavtc.com).

Desenvolvido por Mavitec • https://mavi.tec.br • Suporte: contato@mavi.tec.br
```

---

## 3. Ativos Gráficos

| Ativo | Dimensão | Status / Arquivo |
|---|---|---|
| Ícone da loja | `128×128` PNG | Pronto em `extension/icons/icon128.png` |
| Small Promo Tile | `440×280` PNG (RGB sem transparência) | Pronto em `docs/store-assets/small-promo-440x280.png` |
| Captura de tela 1 (Portal + Cofre conectado) | `1280×800` PNG (RGB sem transparência) | Pronto em `docs/store-assets/screenshot-1-portal-vault.png` |
| Captura de tela 2 (Preencher Aba Atual / Auto-Login) | `1280×800` PNG (RGB sem transparência) | Pronto em `docs/store-assets/screenshot-2-autologin.png` |
| Captura de tela 3 (Conexão HTTPS ao Cofre) | `1280×800` PNG (RGB sem transparência) | Pronto em `docs/store-assets/screenshot-3-login-connect.png` |

---

## 4. Aba "Práticas de Privacidade" (Privacy Practices)

### Propósito Único (Single Purpose Description)

> Permitir que usuários autenticados no portal MAVTC abram seus aplicativos corporativos cadastrados com 1 clique e realizem o preenchimento automático (auto-login) das credenciais armazenadas em seu cofre MAVTC.

### Justificativa de Permissões

- **`storage`:**
  > Armazena localmente (`chrome.storage.local`) apenas o token de autenticação e os metadados básicos da sessão do usuário no portal MAVTC, além de utilizar `chrome.storage.session` (somente memória volátil) por até 30 segundos para concluir fluxos de login em múltiplas etapas durante o carregamento de uma aba.

- **`tabs`:**
  > Necessária para abrir novas abas quando o usuário clica em um atalho ou grupo de abas, identificar o domínio da aba ativa para exibir o botão "Preencher Aba Atual" e validar o domínio de destino (proteção anti-phishing) antes de preencher credenciais.

- **`scripting`:**
  > Injeta sob demanda o script local `autofill.js` exclusivamente na aba do aplicativo selecionado pelo usuário, para localizar e preencher os campos de login, senha e código corporativo no formulário da página.

- **`host_permissions` (`http://*/*` e `https://*/*`):**
  > O portal MAVTC é um hub corporativo onde cada empresa e colaborador cadastra seus próprios sistemas externos e intranets em domínios arbitrários (ERPs, portais governamentais, laboratórios de apoio, CRMs, etc.). Por isso não é possível restringir antecipadamente a uma lista fixa de domínios. A extensão nunca executa scripts em segundo plano em sites aleatórios nem monitora histórico de navegação; a injeção só ocorre após clique explícito do usuário e somente após validar que o domínio da aba corresponde ao atalho cadastrado.

- **Uso de código remoto (Remote Code):**
  > Marque **"No, I am not using Remote code"** — todo o JavaScript está empacotado localmente na extensão.

### Uso de Dados (Data Usage)

Marque **apenas** os tipos de dados efetivamente tratados pela extensão:
- [x] **Authentication information** *(e-mail/senha de login no MAVTC e credenciais de aplicativos recuperadas sob demanda para preenchimento)*
- [x] **Website content** *(leitura pontual dos campos `<input>` de formulários de login no momento em que o usuário aciona o auto-login)*

E marque as **3 declarações de certificação (Limited Use)**:
- [x] Não vendo nem transfiro dados de usuários a terceiros fora dos casos de uso aprovados.
- [x] Não uso nem transfiro dados de usuários para fins não relacionados ao propósito único do item.
- [x] Não uso nem transfiro dados de usuários para determinar elegibilidade de crédito ou empréstimos.

---

## 5. Instruções para o Revisor (Notes for Reviewer)

Use uma conta de revisão dedicada e isolada no portal `https://mavtc.com` com atalhos públicos de demonstração pré-configurados. Cole o modelo abaixo (limite de 500 caracteres) preenchendo as credenciais de teste no campo **Notes for Reviewer** da Chrome Web Store:

```text
Test account (isolated demo):
Server: https://mavtc.com
Email: [PREENCHER_EMAIL_TESTE]
Pass: [PREENCHER_SENHA_TESTE]

Steps:
1. Click the MAVTC extension icon and sign in above.
2. Click "Sistema ERP Demo" (saucedemo.com) or "Demo Login (HerokuApp)" in the popup to open a tab and see auto-login fill & submit.
3. Or visit https://www.saucedemo.com/, open the popup, and click "Preencher Aba Atual".
4. You can also sign in at https://mavtc.com and click a shortcut on the portal.
```
