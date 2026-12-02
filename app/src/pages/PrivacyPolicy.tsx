import { Link } from 'react-router-dom';
import { ShieldCheck, ArrowLeft, Lock, EyeOff, Server, KeyRound, Trash2, Mail } from 'lucide-react';

export function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 font-sans py-10 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto">
        <div className="mb-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-sky-600 dark:text-slate-400 dark:hover:text-sky-400 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Voltar ao Portal MAVTC</span>
          </Link>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 sm:p-10 shadow-xl space-y-8">
          <header className="border-b border-slate-200 dark:border-slate-800 pb-6">
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/assets/mavtc-logo.png"
                alt="MAVTC"
                className="h-12 w-12 rounded-xl object-contain shadow-sm"
              />
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Conformidade LGPD &amp; Chrome Web Store</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-0.5">
                  Política de Privacidade
                </h1>
              </div>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Aplicável ao Portal Web <strong>MAVTC Workspace Hub</strong> (<code>mavtc.com</code>) e à extensão de navegador{' '}
              <strong>MAVTC Auto-Login &amp; Cofre</strong>, desenvolvidos e mantidos pela{' '}
              <a
                href="https://mavi.tec.br"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-sky-600 dark:text-sky-400 hover:underline"
              >
                Mavitec (mavi.tec.br)
              </a>
              . Última atualização: Dezembro de 2026.
            </p>
          </header>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Lock className="w-5 h-5 text-sky-500" />
              <span>1. Propósito Único e Escopo</span>
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              A extensão <strong>MAVTC Auto-Login &amp; Cofre</strong> tem como único propósito permitir que usuários
              autenticados no portal MAVTC abram seus aplicativos corporativos cadastrados com 1 clique e realizem o
              preenchimento automático de credenciais previamente armazenadas em seu cofre criptografado.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <KeyRound className="w-5 h-5 text-sky-500" />
              <span>2. Dados Coletados e Como São Utilizados</span>
            </h2>
            <ul className="list-disc pl-5 space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              <li>
                <strong>Dados de autenticação na extensão:</strong> ao conectar a extensão à sua conta MAVTC, o e-mail e
                a senha informados são enviados exclusivamente via HTTPS para o servidor MAVTC configurado, retornando um
                token de sessão armazenado localmente em <code>chrome.storage.local</code>.
              </li>
              <li>
                <strong>Credenciais do cofre (sob demanda):</strong> login, senha e código adicional (ex.: código de
                empresa/laboratório) de um atalho só são solicitados à API do MAVTC no momento em que o usuário aciona
                explicitamente o auto-login ou o preenchimento da aba atual. Esses dados nunca são gravados em disco pela
                extensão — permanecem apenas temporariamente em memória de sessão (<code>chrome.storage.session</code>)
                por até 30 segundos para concluir logins em múltiplas etapas e são descartados automaticamente.
              </li>
              <li>
                <strong>Leitura de abas e formulários:</strong> a extensão verifica a URL da aba ativa exclusivamente
                para sugerir o atalho correspondente e aplicar validação anti-phishing (confirmando que o domínio da aba
                corresponde ao atalho cadastrado) antes de localizar e preencher os campos de login/senha no formulário.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Server className="w-5 h-5 text-sky-500" />
              <span>3. Permissões da Extensão do Chrome</span>
            </h2>
            <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 p-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
              <p>
                <strong>storage:</strong> guarda localmente o token de sessão do usuário e o estado efêmero de
                auto-login em andamento.
              </p>
              <p>
                <strong>tabs:</strong> abre novas abas para os atalhos e grupos de abas selecionados pelo usuário e
                verifica o domínio da aba ativa para proteção anti-phishing.
              </p>
              <p>
                <strong>scripting:</strong> injeta sob demanda o script de preenchimento automático (<code>autofill.js</code>)
                apenas na aba do aplicativo que o usuário escolheu acessar.
              </p>
              <p>
                <strong>Acesso a sites (<code>http://*/*</code> e <code>https://*/*</code>):</strong> necessário porque
                cada empresa e usuário cadastra seus próprios sistemas externos (ERPs, portais fiscais, laboratórios,
                CRMs e intranets corporativas) em domínios variados. A extensão nunca monitora navegação em segundo plano
                nem coleta histórico de páginas visitadas.
              </p>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <EyeOff className="w-5 h-5 text-sky-500" />
              <span>4. Compartilhamento de Dados e Uso Limitado</span>
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              O uso de informações obtidas pela extensão segue rigorosamente a{' '}
              <strong>Política de Dados do Usuário da Chrome Web Store</strong>, incluindo os requisitos de{' '}
              <em>Uso Limitado (Limited Use)</em>:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              <li>Não vendemos, alugamos ou transferimos dados de usuários a terceiros.</li>
              <li>Não utilizamos dados do usuário para publicidade, perfilamento comportamental ou análise de crédito.</li>
              <li>Não coletamos histórico de navegação, cookies de terceiros ou conteúdo de páginas fora da ação explícita de preenchimento de login.</li>
              <li>Toda comunicação entre a extensão e a API MAVTC ocorre exclusivamente via conexão criptografada HTTPS.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Trash2 className="w-5 h-5 text-sky-500" />
              <span>5. Retenção, Controle e Exclusão (LGPD)</span>
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              O usuário pode encerrar a sessão na extensão a qualquer momento clicando em <strong>Sair</strong>, o que
              remove imediatamente o token e os dados de sessão do navegador. Também é possível editar ou excluir
              credenciais diretamente no portal MAVTC ou solicitar a exclusão definitiva da conta e de todos os dados
              associados conforme previsto na Lei Geral de Proteção de Dados (Lei nº 13.709/2018 — LGPD).
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Mail className="w-5 h-5 text-sky-500" />
              <span>6. Contato e Responsável</span>
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Em caso de dúvidas sobre esta Política de Privacidade, suporte técnico ou solicitações relacionadas aos
              seus dados pessoais (LGPD), entre em contato com a <strong>Mavitec</strong> pelo e-mail{' '}
              <a
                href="mailto:contato@mavi.tec.br"
                className="font-semibold text-sky-600 dark:text-sky-400 hover:underline"
              >
                contato@mavi.tec.br
              </a>{' '}
              ou acesse{' '}
              <a
                href="https://mavi.tec.br"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-sky-600 dark:text-sky-400 hover:underline"
              >
                mavi.tec.br
              </a>
              .
            </p>
          </section>

          <footer className="pt-5 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400 dark:text-slate-500">
            <a
              href="https://mavi.tec.br"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-semibold text-slate-500 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
            >
              <img src="/assets/mavitec-favicon.png" alt="Mavitec" className="w-4 h-4 object-contain" />
              <span>Mavitec &bull; mavi.tec.br</span>
            </a>
            <span>&copy; 2026 Mavitec &bull; contato@mavi.tec.br</span>
          </footer>
        </div>
      </div>
    </div>
  );
}
