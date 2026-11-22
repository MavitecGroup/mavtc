export interface PresetTool {
  id: string;
  nome: string;
  categoria: string;
  descricao: string;
  url: string;
  icone: string;
  tags?: string[];
}

export const PRESET_CATALOG_CATEGORIES = [
  "Todos",
  "Gestão & ERP",
  "Administração & Finanças",
  "Marketing & Vendas",
  "Inteligência Artificial & LLMs",
  "Produtividade & Documentos",
  "Design & Criatividade",
  "Jurídico & Compliance",
  "Segurança & Senhas",
  "Nuvem & Infraestrutura",
  "Monitoramento & Métricas",
  "Acesso Remoto & Suporte",
  "Redes, VPN & Firewall",
  "Help Desk & Chamados",
  "Backup & Armazenamento",
  "DevOps & Contêineres",
  "Bancos de Dados & Analytics",
  "Desenvolvimento & APIs",
  "Comunicação & Omnichannel",
  "Servidores & Web",
] as const;

export const PRESET_TOOLS_CATALOG: PresetTool[] = [
  {
    "id": "conta-azul",
    "nome": "Conta Azul ERP",
    "categoria": "Gestão & ERP",
    "descricao": "Gestão financeira em nuvem, controle de fluxo de caixa, emissão de notas e conciliação bancária.",
    "url": "https://app.contaazul.com",
    "icone": "https://www.google.com/s2/favicons?domain=contaazul.com&sz=128",
    "tags": [
      "finanças",
      "erp",
      "notas fiscais",
      "fluxo de caixa",
      "contabilidade",
      "conta azul"
    ]
  },
  {
    "id": "omie-erp",
    "nome": "Omie ERP",
    "categoria": "Gestão & ERP",
    "descricao": "Sistema de gestão empresarial integrado na nuvem para finanças, vendas, faturamento e estoque.",
    "url": "https://app.omie.com.br",
    "icone": "https://www.google.com/s2/favicons?domain=omie.com.br&sz=128",
    "tags": [
      "omie",
      "erp",
      "gestão",
      "faturamento",
      "estoque",
      "finanças",
      "vendas"
    ]
  },
  {
    "id": "bling-erp",
    "nome": "Bling ERP",
    "categoria": "Gestão & ERP",
    "descricao": "Gestão para e-commerce e empresas com emissão rápida de NF-e, controle de estoque e expedição.",
    "url": "https://www.bling.com.br/login",
    "icone": "https://www.google.com/s2/favicons?domain=bling.com.br&sz=128",
    "tags": [
      "bling",
      "erp",
      "ecommerce",
      "notas fiscais",
      "estoque",
      "vendas"
    ]
  },
  {
    "id": "tiny-erp",
    "nome": "Tiny ERP",
    "categoria": "Gestão & ERP",
    "descricao": "Software de gestão ERP completo para pequenas e médias empresas e operações multicanal.",
    "url": "https://tiny.com.br/login",
    "icone": "https://www.google.com/s2/favicons?domain=tiny.com.br&sz=128",
    "tags": [
      "tiny",
      "erp",
      "faturamento",
      "ecommerce",
      "pedidos"
    ]
  },
  {
    "id": "clickup",
    "nome": "ClickUp",
    "categoria": "Gestão & ERP",
    "descricao": "Gerenciamento de tarefas, sprints ágeis, cronogramas, metas e produtividade de equipes.",
    "url": "https://app.clickup.com",
    "icone": "https://www.google.com/s2/favicons?domain=clickup.com&sz=128",
    "tags": [
      "tarefas",
      "projetos",
      "sprints",
      "equipes",
      "gestão",
      "clickup",
      "produtividade"
    ]
  },
  {
    "id": "monday",
    "nome": "Monday.com",
    "categoria": "Gestão & ERP",
    "descricao": "Work OS para gerenciamento visual e intuitivo de projetos, processos e fluxos corporativos.",
    "url": "https://monday.com/login",
    "icone": "https://www.google.com/s2/favicons?domain=monday.com&sz=128",
    "tags": [
      "projetos",
      "gestão",
      "processos",
      "work os",
      "monday",
      "equipes"
    ]
  },
  {
    "id": "notion-workspace",
    "nome": "Notion Workspace",
    "categoria": "Gestão & ERP",
    "descricao": "Base de conhecimento corporativa, wikis internas, documentações de processos e roadmaps.",
    "url": "https://www.notion.so",
    "icone": "https://www.google.com/s2/favicons?domain=notion.so&sz=128",
    "tags": [
      "wiki",
      "notion",
      "docs",
      "documentos",
      "processos",
      "gestão"
    ]
  },
  {
    "id": "receita-ecac",
    "nome": "Receita Federal (e-CAC)",
    "categoria": "Administração & Finanças",
    "descricao": "Centro Virtual de Atendimento ao Contribuinte da Receita Federal (tributos, certidões e declarações).",
    "url": "https://cav.receita.fazenda.gov.br",
    "icone": "https://www.google.com/s2/favicons?domain=fazenda.gov.br&sz=128",
    "tags": [
      "receita",
      "ecac",
      "impostos",
      "tributos",
      "certidões",
      "governo",
      "fiscal",
      "darf"
    ]
  },
  {
    "id": "portal-esocial",
    "nome": "Portal eSocial",
    "categoria": "Administração & Finanças",
    "descricao": "Sistema de escrituração digital das obrigações fiscais, previdenciárias e trabalhistas.",
    "url": "https://login.esocial.gov.br",
    "icone": "https://www.google.com/s2/favicons?domain=esocial.gov.br&sz=128",
    "tags": [
      "esocial",
      "trabalhista",
      "folha",
      "governo",
      "rh",
      "departamento pessoal"
    ]
  },
  {
    "id": "sefaz-nfe",
    "nome": "Portal da Nota Fiscal Eletrônica (SEFAZ)",
    "categoria": "Administração & Finanças",
    "descricao": "Consulta de chave de acesso de NF-e, eventos fiscais, DFe e disponibilidade de servidores SEFAZ.",
    "url": "https://www.nfe.fazenda.gov.br/portal/principal.aspx",
    "icone": "https://www.google.com/s2/favicons?domain=nfe.fazenda.gov.br&sz=128",
    "tags": [
      "sefaz",
      "nfe",
      "fiscal",
      "notas fiscais",
      "xml",
      "danfe"
    ]
  },
  {
    "id": "asaas-financeiro",
    "nome": "Asaas Gestão Financeira",
    "categoria": "Administração & Finanças",
    "descricao": "Cobranças recorrentes, emissão automatizada de boletos bancários, Pix corporativo e split de pagamentos.",
    "url": "https://www.asaas.com/login",
    "icone": "https://www.google.com/s2/favicons?domain=asaas.com&sz=128",
    "tags": [
      "asaas",
      "cobrança",
      "boletos",
      "pix",
      "financeiro",
      "gateway",
      "recebimentos"
    ]
  },
  {
    "id": "inter-pj",
    "nome": "Inter Empresas (PJ)",
    "categoria": "Administração & Finanças",
    "descricao": "Internet banking corporativo do Banco Inter para gestão de conta jurídica e pagamentos em lote.",
    "url": "https://pj.inter.co",
    "icone": "https://www.google.com/s2/favicons?domain=inter.co&sz=128",
    "tags": [
      "inter",
      "banco",
      "pj",
      "conta corrente",
      "pagamentos",
      "ted",
      "pix",
      "finanças"
    ]
  },
  {
    "id": "nubank-pj",
    "nome": "Nubank PJ Web",
    "categoria": "Administração & Finanças",
    "descricao": "Acesso web à conta jurídica corporativa do Nubank para extratos, conciliação e transferências.",
    "url": "https://conta.nubank.com.br",
    "icone": "https://www.google.com/s2/favicons?domain=nubank.com.br&sz=128",
    "tags": [
      "nubank",
      "pj",
      "banco",
      "extrato",
      "cartão",
      "pix",
      "finanças"
    ]
  },
  {
    "id": "docusign",
    "nome": "DocuSign",
    "categoria": "Administração & Finanças",
    "descricao": "Assinatura digital e eletrônica de contratos corporativos com validade e conformidade legal.",
    "url": "https://app.docusign.com",
    "icone": "https://www.google.com/s2/favicons?domain=docusign.com&sz=128",
    "tags": [
      "docusign",
      "assinatura",
      "contratos",
      "jurídico",
      "documentos",
      "acordos"
    ]
  },
  {
    "id": "clicksign",
    "nome": "Clicksign",
    "categoria": "Administração & Finanças",
    "descricao": "Plataforma brasileira de assinatura eletrônica de documentos e gestão ágil de contratos.",
    "url": "https://app.clicksign.com",
    "icone": "https://www.google.com/s2/favicons?domain=clicksign.com&sz=128",
    "tags": [
      "clicksign",
      "assinatura",
      "contratos",
      "jurídico",
      "eletrônica"
    ]
  },
  {
    "id": "meta-business",
    "nome": "Meta Business Suite / Ads",
    "categoria": "Marketing & Vendas",
    "descricao": "Gerenciador central de anúncios, campanhas de tráfego pago e páginas do Facebook e Instagram.",
    "url": "https://business.facebook.com",
    "icone": "https://www.google.com/s2/favicons?domain=facebook.com&sz=128",
    "tags": [
      "meta",
      "facebook",
      "instagram",
      "ads",
      "anúncios",
      "marketing",
      "tráfego",
      "campanhas"
    ]
  },
  {
    "id": "google-ads",
    "nome": "Google Ads",
    "categoria": "Marketing & Vendas",
    "descricao": "Plataforma de anúncios de busca, YouTube Ads, Rede de Display e campanhas de conversão do Google.",
    "url": "https://ads.google.com",
    "icone": "https://www.google.com/s2/favicons?domain=ads.google.com&sz=128",
    "tags": [
      "google",
      "ads",
      "adwords",
      "tráfego",
      "marketing",
      "campanhas",
      "conversões"
    ]
  },
  {
    "id": "google-analytics",
    "nome": "Google Analytics (GA4)",
    "categoria": "Marketing & Vendas",
    "descricao": "Métricas detalhadas de visitantes, fontes de tráfego, eventos, funis e conversões do site.",
    "url": "https://analytics.google.com",
    "icone": "https://www.google.com/s2/favicons?domain=analytics.google.com&sz=128",
    "tags": [
      "analytics",
      "ga4",
      "métricas",
      "conversões",
      "tráfego",
      "web",
      "dados"
    ]
  },
  {
    "id": "google-search-console",
    "nome": "Google Search Console",
    "categoria": "Marketing & Vendas",
    "descricao": "Monitoramento de indexação de páginas, desempenho de SEO orgânico, palavras-chave e sitemaps.",
    "url": "https://search.google.com/search-console",
    "icone": "https://www.google.com/s2/favicons?domain=search.google.com&sz=128",
    "tags": [
      "seo",
      "google",
      "busca",
      "indexação",
      "palavras-chave",
      "sitemap",
      "organico"
    ]
  },
  {
    "id": "rd-station-marketing",
    "nome": "RD Station Marketing",
    "categoria": "Marketing & Vendas",
    "descricao": "Automação de marketing, criação de landing pages, disparo de e-mail marketing e nutrição de leads.",
    "url": "https://app.rdstation.com.br",
    "icone": "https://www.google.com/s2/favicons?domain=rdstation.com&sz=128",
    "tags": [
      "rd station",
      "marketing",
      "leads",
      "automação",
      "email marketing",
      "inbound"
    ]
  },
  {
    "id": "rd-station-crm",
    "nome": "RD Station CRM",
    "categoria": "Marketing & Vendas",
    "descricao": "Gestão de funil de vendas, acompanhamento de oportunidades e tarefas comerciais.",
    "url": "https://crm.rdstation.com",
    "icone": "https://www.google.com/s2/favicons?domain=crm.rdstation.com&sz=128",
    "tags": [
      "crm",
      "vendas",
      "pipeline",
      "negociações",
      "comercial",
      "leads"
    ]
  },
  {
    "id": "hubspot",
    "nome": "HubSpot CRM & Marketing",
    "categoria": "Marketing & Vendas",
    "descricao": "Plataforma tudo-em-um para CRM corporativo, automação de inbound e gestão de clientes.",
    "url": "https://app.hubspot.com",
    "icone": "https://www.google.com/s2/favicons?domain=hubspot.com&sz=128",
    "tags": [
      "hubspot",
      "crm",
      "inbound",
      "marketing",
      "vendas",
      "leads"
    ]
  },
  {
    "id": "canva",
    "nome": "Canva Pro",
    "categoria": "Marketing & Vendas",
    "descricao": "Criação de designs corporativos, banners de campanhas, apresentações e criativos para redes sociais.",
    "url": "https://www.canva.com",
    "icone": "https://www.google.com/s2/favicons?domain=canva.com&sz=128",
    "tags": [
      "canva",
      "design",
      "artes",
      "banners",
      "marketing",
      "redes sociais",
      "criativos"
    ]
  },
  {
    "id": "semrush",
    "nome": "Semrush",
    "categoria": "Marketing & Vendas",
    "descricao": "Pesquisa de concorrência, auditoria de SEO técnico, rastreamento de posições e backlinks.",
    "url": "https://www.semrush.com",
    "icone": "https://www.google.com/s2/favicons?domain=semrush.com&sz=128",
    "tags": [
      "semrush",
      "seo",
      "concorrentes",
      "backlinks",
      "palavras-chave",
      "conteúdo"
    ]
  },
  {
    "id": "mailchimp",
    "nome": "Mailchimp",
    "categoria": "Marketing & Vendas",
    "descricao": "Gestão de listas de contatos, automações de boas-vindas e envio de campanhas de e-mail marketing.",
    "url": "https://admin.mailchimp.com",
    "icone": "https://www.google.com/s2/favicons?domain=mailchimp.com&sz=128",
    "tags": [
      "mailchimp",
      "email marketing",
      "newsletter",
      "disparos",
      "audiência"
    ]
  },
  {
    "id": "linkedin-ads",
    "nome": "LinkedIn Campaign Manager",
    "categoria": "Marketing & Vendas",
    "descricao": "Gestão de anúncios corporativos B2B para tomada de decisão, contratação e prospecção de leads.",
    "url": "https://www.linkedin.com/campaignmanager",
    "icone": "https://www.google.com/s2/favicons?domain=linkedin.com&sz=128",
    "tags": [
      "linkedin",
      "b2b",
      "ads",
      "anúncios",
      "leads",
      "marketing"
    ]
  },
  {
    "id": "wordpress",
    "nome": "WordPress",
    "categoria": "Marketing & Vendas",
    "descricao": "Painel de administração e publicação de conteúdos em sites e blogs corporativos.",
    "url": "https://wordpress.com/log-in",
    "icone": "https://www.google.com/s2/favicons?domain=wordpress.org&sz=128",
    "tags": [
      "wordpress",
      "cms",
      "blog",
      "site",
      "conteúdo",
      "posts"
    ]
  },
  {
    "id": "projuris",
    "nome": "ProJuris",
    "categoria": "Jurídico & Compliance",
    "descricao": "Software de gestão jurídica para departamentos jurídicos corporativos e escritórios de advocacia.",
    "url": "https://app.projuris.com.br",
    "icone": "https://www.google.com/s2/favicons?domain=projuris.com.br&sz=128",
    "tags": [
      "projuris",
      "jurídico",
      "processos",
      "contratos",
      "contencioso",
      "advocacia",
      "compliance"
    ]
  },
  {
    "id": "legal-one",
    "nome": "Legal One (Thomson Reuters)",
    "categoria": "Jurídico & Compliance",
    "descricao": "Plataforma de inteligência jurídica para gestão processual, acompanhamento de intimações e prazos.",
    "url": "https://www.legalone.com.br",
    "icone": "https://www.google.com/s2/favicons?domain=legalone.com.br&sz=128",
    "tags": [
      "legal one",
      "jurídico",
      "thomson reuters",
      "processos",
      "intimações",
      "prazos"
    ]
  },
  {
    "id": "gov-br-assinador",
    "nome": "Assinador Gov.br (ICP-Brasil)",
    "categoria": "Jurídico & Compliance",
    "descricao": "Assinador eletrônico gratuito do Governo Federal com validade jurídica de certificados digitais.",
    "url": "https://assinador.iti.br",
    "icone": "https://www.google.com/s2/favicons?domain=gov.br&sz=128",
    "tags": [
      "gov.br",
      "assinatura",
      "icp-brasil",
      "certificado digital",
      "jurídico",
      "governo"
    ]
  },
  {
    "id": "proton-pass",
    "nome": "Proton Pass",
    "categoria": "Segurança & Senhas",
    "descricao": "Gerenciador de senhas e identidades criptografado de ponta a ponta com privacidade e segurança suíça.",
    "url": "https://pass.proton.me",
    "icone": "https://www.google.com/s2/favicons?domain=proton.me&sz=128",
    "tags": [
      "proton",
      "pass",
      "senhas",
      "cofre",
      "segurança",
      "criptografia",
      "credenciais",
      "2fa",
      "privacidade"
    ]
  },
  {
    "id": "bitwarden",
    "nome": "Bitwarden Vault",
    "categoria": "Segurança & Senhas",
    "descricao": "Cofre de senhas corporativo criptografado ponta a ponta para credenciais, cartões e chaves seguras.",
    "url": "https://vault.bitwarden.com",
    "icone": "https://www.google.com/s2/favicons?domain=bitwarden.com&sz=128",
    "tags": [
      "senhas",
      "cofre",
      "segurança",
      "bitwarden",
      "criptografia",
      "credenciais",
      "passwords"
    ]
  },
  {
    "id": "one-password",
    "nome": "1Password",
    "categoria": "Segurança & Senhas",
    "descricao": "Gerenciador seguro de senhas, chaves SSH e dados confidenciais para equipes de tecnologia.",
    "url": "https://my.1password.com",
    "icone": "https://www.google.com/s2/favicons?domain=1password.com&sz=128",
    "tags": [
      "1password",
      "senhas",
      "cofre",
      "ssh",
      "segurança",
      "equipes"
    ]
  },
  {
    "id": "vaultwarden",
    "nome": "Vaultwarden (Self-Hosted)",
    "categoria": "Segurança & Senhas",
    "descricao": "Servidor de cofre de senhas auto-hospedado compatível com clientes Bitwarden para total soberania dos dados.",
    "url": "https://vaultwarden.net",
    "icone": "https://www.google.com/s2/favicons?domain=bitwarden.com&sz=128",
    "tags": [
      "vaultwarden",
      "bitwarden",
      "senhas",
      "self-hosted",
      "cofre",
      "segurança"
    ]
  },
  {
    "id": "virustotal",
    "nome": "VirusTotal",
    "categoria": "Segurança & Senhas",
    "descricao": "Inspeção e análise rápida de arquivos suspeitos, hashes, domínios e URLs com dezenas de antivírus.",
    "url": "https://www.virustotal.com",
    "icone": "https://www.google.com/s2/favicons?domain=virustotal.com&sz=128",
    "tags": [
      "virustotal",
      "antivírus",
      "malware",
      "segurança",
      "scan",
      "urls",
      "arquivos",
      "phishing"
    ]
  },
  {
    "id": "haveibeenpwned",
    "nome": "Have I Been Pwned",
    "categoria": "Segurança & Senhas",
    "descricao": "Consulta de vazamentos públicos de credenciais e contas de e-mail corporativas na internet.",
    "url": "https://haveibeenpwned.com",
    "icone": "https://www.google.com/s2/favicons?domain=haveibeenpwned.com&sz=128",
    "tags": [
      "vazamentos",
      "senhas",
      "pwned",
      "segurança",
      "breach",
      "contas",
      "vulnerabilidades"
    ]
  },
  {
    "id": "mxtoolbox",
    "nome": "MXToolbox",
    "categoria": "Segurança & Senhas",
    "descricao": "Diagnóstico completo de servidores de e-mail, registros DNS, validação de SPF, DKIM, DMARC e blacklists.",
    "url": "https://mxtoolbox.com",
    "icone": "https://www.google.com/s2/favicons?domain=mxtoolbox.com&sz=128",
    "tags": [
      "mxtoolbox",
      "dns",
      "spf",
      "dkim",
      "dmarc",
      "email",
      "blacklists",
      "rede"
    ]
  },
  {
    "id": "abuseipdb",
    "nome": "AbuseIPDB",
    "categoria": "Segurança & Senhas",
    "descricao": "Checagem de reputação e histórico de ataques de força bruta, spam e varredura de portas de IPs.",
    "url": "https://www.abuseipdb.com",
    "icone": "https://www.google.com/s2/favicons?domain=abuseipdb.com&sz=128",
    "tags": [
      "abuseipdb",
      "ip",
      "reputação",
      "bloqueio",
      "firewall",
      "ataques",
      "segurança"
    ]
  },
  {
    "id": "shodan",
    "nome": "Shodan",
    "categoria": "Segurança & Senhas",
    "descricao": "Motor de busca de segurança para localização de serviços, portas e dispositivos conectados à internet.",
    "url": "https://www.shodan.io",
    "icone": "https://www.google.com/s2/favicons?domain=shodan.io&sz=128",
    "tags": [
      "shodan",
      "portas",
      "serviços",
      "iot",
      "osint",
      "segurança",
      "scanners"
    ]
  },
  {
    "id": "aws-console",
    "nome": "Amazon Web Services (AWS)",
    "categoria": "Nuvem & Infraestrutura",
    "descricao": "Console de gerenciamento em nuvem da AWS (EC2, S3, RDS, Lambda, VPC e IAM).",
    "url": "https://aws.amazon.com/console",
    "icone": "https://www.google.com/s2/favicons?domain=aws.amazon.com&sz=128",
    "tags": [
      "cloud",
      "vps",
      "nuvem",
      "ec2",
      "s3",
      "amazon",
      "servidores",
      "infra"
    ]
  },
  {
    "id": "gcp-console",
    "nome": "Google Cloud Platform (GCP)",
    "categoria": "Nuvem & Infraestrutura",
    "descricao": "Painel de infraestrutura em nuvem do Google Cloud para Compute Engine, Kubernetes e BigQuery.",
    "url": "https://console.cloud.google.com",
    "icone": "https://www.google.com/s2/favicons?domain=cloud.google.com&sz=128",
    "tags": [
      "google",
      "cloud",
      "compute",
      "nuvem",
      "kubernetes",
      "gcp"
    ]
  },
  {
    "id": "azure-portal",
    "nome": "Microsoft Azure",
    "categoria": "Nuvem & Infraestrutura",
    "descricao": "Portal de administração de máquinas virtuais, bancos SQL e serviços de nuvem da Microsoft.",
    "url": "https://portal.azure.com",
    "icone": "https://www.google.com/s2/favicons?domain=azure.microsoft.com&sz=128",
    "tags": [
      "azure",
      "microsoft",
      "vps",
      "active directory",
      "nuvem"
    ]
  },
  {
    "id": "cloudflare-dash",
    "nome": "Cloudflare Dashboard",
    "categoria": "Nuvem & Infraestrutura",
    "descricao": "Gestão global de DNS autoritativo, CDN, proteção DDoS, certificados SSL, WAF e Zero Trust.",
    "url": "https://dash.cloudflare.com",
    "icone": "https://www.google.com/s2/favicons?domain=cloudflare.com&sz=128",
    "tags": [
      "dns",
      "cdn",
      "segurança",
      "waf",
      "cloudflare",
      "ssl",
      "ddos"
    ]
  },
  {
    "id": "hetzner-cloud",
    "nome": "Hetzner Cloud Console",
    "categoria": "Nuvem & Infraestrutura",
    "descricao": "Painel de servidores dedicados e instâncias VPS de alta performance na Europa e EUA.",
    "url": "https://console.hetzner.cloud",
    "icone": "https://www.google.com/s2/favicons?domain=hetzner.com&sz=128",
    "tags": [
      "hetzner",
      "vps",
      "servidores",
      "nuvem",
      "cloud",
      "infra"
    ]
  },
  {
    "id": "digitalocean",
    "nome": "DigitalOcean",
    "categoria": "Nuvem & Infraestrutura",
    "descricao": "Droplets, clusters de Kubernetes e volumes de armazenamento em nuvem sob demanda.",
    "url": "https://cloud.digitalocean.com",
    "icone": "https://www.google.com/s2/favicons?domain=digitalocean.com&sz=128",
    "tags": [
      "droplets",
      "vps",
      "digitalocean",
      "nuvem",
      "kubernetes"
    ]
  },
  {
    "id": "oracle-cloud",
    "nome": "Oracle Cloud Infrastructure",
    "categoria": "Nuvem & Infraestrutura",
    "descricao": "Console corporativo de nuvem e bancos de dados autônomos da Oracle Cloud (OCI).",
    "url": "https://cloud.oracle.com",
    "icone": "https://www.google.com/s2/favicons?domain=oracle.com&sz=128",
    "tags": [
      "oracle",
      "oci",
      "nuvem",
      "database"
    ]
  },
  {
    "id": "vultr-cloud",
    "nome": "Vultr",
    "categoria": "Nuvem & Infraestrutura",
    "descricao": "Instâncias em nuvem de alta frequência, bare-metal e armazenamento de objetos global.",
    "url": "https://my.vultr.com",
    "icone": "https://www.google.com/s2/favicons?domain=vultr.com&sz=128",
    "tags": [
      "vultr",
      "vps",
      "cloud",
      "computação"
    ]
  },
  {
    "id": "linode-cloud",
    "nome": "Linode / Akamai Cloud",
    "categoria": "Nuvem & Infraestrutura",
    "descricao": "Infraestrutura em nuvem simplificada e acessível com computação distribuída Akamai.",
    "url": "https://cloud.linode.com",
    "icone": "https://www.google.com/s2/favicons?domain=linode.com&sz=128",
    "tags": [
      "linode",
      "akamai",
      "cloud",
      "vps"
    ]
  },
  {
    "id": "ovh-cloud",
    "nome": "OVHcloud Manager",
    "categoria": "Nuvem & Infraestrutura",
    "descricao": "Painel de controle de servidores dedicados, hospedagem web e domínios da OVH.",
    "url": "https://www.ovh.com/manager",
    "icone": "https://www.google.com/s2/favicons?domain=ovh.com&sz=128",
    "tags": [
      "ovh",
      "dedicado",
      "vps",
      "hospedagem"
    ]
  },
  {
    "id": "zabbix",
    "nome": "Zabbix Server",
    "categoria": "Monitoramento & Métricas",
    "descricao": "Monitoramento de disponibilidade de servidores, switches, roteadores, ICMP e agentes de SO.",
    "url": "https://zabbix.org",
    "icone": "zabbix",
    "tags": [
      "zabbix",
      "snmp",
      "agentes",
      "monitoramento",
      "alertas",
      "infra"
    ]
  },
  {
    "id": "grafana",
    "nome": "Grafana Dashboards",
    "categoria": "Monitoramento & Métricas",
    "descricao": "Dashboards visuais de séries temporais, métricas de rede, Prometheus e bancos de dados.",
    "url": "https://grafana.com",
    "icone": "grafana",
    "tags": [
      "grafana",
      "dashboards",
      "gráficos",
      "métricas",
      "prometheus"
    ]
  },
  {
    "id": "uptime-kuma",
    "nome": "Uptime Kuma",
    "categoria": "Monitoramento & Métricas",
    "descricao": "Páginas de status públicas e monitoramento de ping, portas TCP, HTTP(s) e certificados SSL.",
    "url": "https://uptime.kuma.pet",
    "icone": "uptime",
    "tags": [
      "uptime",
      "status",
      "http",
      "ping",
      "ssl",
      "alertas"
    ]
  },
  {
    "id": "prometheus",
    "nome": "Prometheus",
    "categoria": "Monitoramento & Métricas",
    "descricao": "Sistema de monitoramento e alertas com banco de dados de séries temporais de alta escala.",
    "url": "https://prometheus.io",
    "icone": "https://www.google.com/s2/favicons?domain=prometheus.io&sz=128",
    "tags": [
      "prometheus",
      "metrics",
      "timeseries",
      "alertmanager",
      "devops"
    ]
  },
  {
    "id": "datadog",
    "nome": "Datadog",
    "categoria": "Monitoramento & Métricas",
    "descricao": "Observabilidade corporativa na nuvem com APM, logs centralizados e segurança em tempo real.",
    "url": "https://app.datadoghq.com",
    "icone": "https://www.google.com/s2/favicons?domain=datadoghq.com&sz=128",
    "tags": [
      "datadog",
      "apm",
      "logs",
      "métricas",
      "observabilidade"
    ]
  },
  {
    "id": "new-relic",
    "nome": "New Relic",
    "categoria": "Monitoramento & Métricas",
    "descricao": "Telemetria full-stack de desempenho de aplicações, bancos de dados e infraestrutura.",
    "url": "https://one.newrelic.com",
    "icone": "https://www.google.com/s2/favicons?domain=newrelic.com&sz=128",
    "tags": [
      "new relic",
      "apm",
      "telemetria",
      "desempenho"
    ]
  },
  {
    "id": "netdata",
    "nome": "Netdata Cloud",
    "categoria": "Monitoramento & Métricas",
    "descricao": "Monitoramento de métricas de saúde de servidores em tempo real com resolução por segundo.",
    "url": "https://app.netdata.cloud",
    "icone": "https://www.google.com/s2/favicons?domain=netdata.cloud&sz=128",
    "tags": [
      "netdata",
      "métricas",
      "cpu",
      "memória",
      "realtime"
    ]
  },
  {
    "id": "prtg",
    "nome": "PRTG Network Monitor",
    "categoria": "Monitoramento & Métricas",
    "descricao": "Monitoramento de largura de banda, tráfego de rede e roteadores com sensores SNMP.",
    "url": "https://www.paessler.com/prtg",
    "icone": "https://www.google.com/s2/favicons?domain=paessler.com&sz=128",
    "tags": [
      "prtg",
      "paessler",
      "snmp",
      "banda",
      "rede"
    ]
  },
  {
    "id": "anydesk",
    "nome": "AnyDesk",
    "categoria": "Acesso Remoto & Suporte",
    "descricao": "Software de controle remoto rápido e seguro para suporte a estações de trabalho e servidores.",
    "url": "https://anydesk.com",
    "icone": "https://www.google.com/s2/favicons?domain=anydesk.com&sz=128",
    "tags": [
      "remoto",
      "suporte",
      "anydesk",
      "acesso",
      "desktop"
    ]
  },
  {
    "id": "teamviewer",
    "nome": "TeamViewer",
    "categoria": "Acesso Remoto & Suporte",
    "descricao": "Solução global corporativa de acesso remoto, suporte e reuniões online.",
    "url": "https://login.teamviewer.com",
    "icone": "https://www.google.com/s2/favicons?domain=teamviewer.com&sz=128",
    "tags": [
      "teamviewer",
      "suporte",
      "remoto",
      "conexão"
    ]
  },
  {
    "id": "rustdesk",
    "nome": "RustDesk",
    "categoria": "Acesso Remoto & Suporte",
    "descricao": "Alternativa open-source e auto-hospedada para acesso e controle remoto de desktops.",
    "url": "https://rustdesk.com",
    "icone": "https://www.google.com/s2/favicons?domain=rustdesk.com&sz=128",
    "tags": [
      "rustdesk",
      "remoto",
      "opensource",
      "suporte"
    ]
  },
  {
    "id": "guacamole",
    "nome": "Apache Guacamole",
    "categoria": "Acesso Remoto & Suporte",
    "descricao": "Gateway de acesso remoto sem cliente via navegador (suporte nativo a RDP, VNC e SSH).",
    "url": "https://guacamole.apache.org",
    "icone": "https://www.google.com/s2/favicons?domain=apache.org&sz=128",
    "tags": [
      "rdp",
      "ssh",
      "vnc",
      "guacamole",
      "gateway",
      "navegador"
    ]
  },
  {
    "id": "chrome-remote-desktop",
    "nome": "Chrome Remote Desktop",
    "categoria": "Acesso Remoto & Suporte",
    "descricao": "Controle remoto rápido de computadores direto pelo navegador Google Chrome.",
    "url": "https://remotedesktop.google.com",
    "icone": "https://www.google.com/s2/favicons?domain=google.com&sz=128",
    "tags": [
      "google",
      "chrome",
      "remoto",
      "desktop"
    ]
  },
  {
    "id": "tailscale",
    "nome": "Tailscale Admin Console",
    "categoria": "Redes, VPN & Firewall",
    "descricao": "VPN mesh corporativa segura baseada em WireGuard com controle de acesso zero-trust e ACLs.",
    "url": "https://login.tailscale.com/admin",
    "icone": "https://www.google.com/s2/favicons?domain=tailscale.com&sz=128",
    "tags": [
      "vpn",
      "wireguard",
      "tailscale",
      "mesh",
      "zero trust",
      "redes"
    ]
  },
  {
    "id": "pfsense",
    "nome": "pfSense Firewall",
    "categoria": "Redes, VPN & Firewall",
    "descricao": "Sistema operacional de firewall de alta performance, roteamento, gateway e VPN OpenVPN/IPsec.",
    "url": "https://pfsense.org",
    "icone": "https://www.google.com/s2/favicons?domain=pfsense.org&sz=128",
    "tags": [
      "firewall",
      "pfsense",
      "roteamento",
      "openvpn",
      "redes",
      "segurança"
    ]
  },
  {
    "id": "mikrotik",
    "nome": "MikroTik WebFig",
    "categoria": "Redes, VPN & Firewall",
    "descricao": "Interface web de configuração de roteadores e switches MikroTik RouterOS.",
    "url": "https://mikrotik.com",
    "icone": "https://www.google.com/s2/favicons?domain=mikrotik.com&sz=128",
    "tags": [
      "mikrotik",
      "routeros",
      "webfig",
      "roteadores",
      "switches",
      "redes"
    ]
  },
  {
    "id": "fortigate",
    "nome": "Fortinet FortiGate",
    "categoria": "Redes, VPN & Firewall",
    "descricao": "Console de gerenciamento de Next-Generation Firewalls (NGFW) e segurança de perímetro Fortinet.",
    "url": "https://www.fortinet.com",
    "icone": "https://www.google.com/s2/favicons?domain=fortinet.com&sz=128",
    "tags": [
      "fortinet",
      "fortigate",
      "firewall",
      "ngfw",
      "segurança"
    ]
  },
  {
    "id": "unifi-portal",
    "nome": "UniFi Network Portal",
    "categoria": "Redes, VPN & Firewall",
    "descricao": "Gestão centralizada de pontos de acesso Wi-Fi, switches PoE e gateways corporativos UniFi.",
    "url": "https://unifi.ui.com",
    "icone": "https://www.google.com/s2/favicons?domain=ui.com&sz=128",
    "tags": [
      "unifi",
      "ubiquiti",
      "wifi",
      "switches",
      "redes"
    ]
  },
  {
    "id": "cisco-meraki",
    "nome": "Cisco Meraki Dashboard",
    "categoria": "Redes, VPN & Firewall",
    "descricao": "Gerenciamento 100% em nuvem de infraestrutura de rede, Wi-Fi e segurança Cisco Meraki.",
    "url": "https://dashboard.meraki.com",
    "icone": "https://www.google.com/s2/favicons?domain=meraki.com&sz=128",
    "tags": [
      "cisco",
      "meraki",
      "redes",
      "wifi",
      "nuvem"
    ]
  },
  {
    "id": "glpi",
    "nome": "GLPI ITSM",
    "categoria": "Help Desk & Chamados",
    "descricao": "Gestão completa de chamados de TI, inventário de ativos, contratos e SLA corporativo.",
    "url": "https://glpi-project.org",
    "icone": "https://www.google.com/s2/favicons?domain=glpi-project.org&sz=128",
    "tags": [
      "glpi",
      "itsm",
      "chamados",
      "helpdesk",
      "inventário",
      "ativos",
      "suporte"
    ]
  },
  {
    "id": "jira-service",
    "nome": "Jira Service Management",
    "categoria": "Help Desk & Chamados",
    "descricao": "Mesa de serviços de alta agilidade para equipes de suporte, incidentes e mudanças de TI.",
    "url": "https://jira.atlassian.com",
    "icone": "https://www.google.com/s2/favicons?domain=atlassian.com&sz=128",
    "tags": [
      "jira",
      "atlassian",
      "itsm",
      "helpdesk",
      "incidentes"
    ]
  },
  {
    "id": "zendesk",
    "nome": "Zendesk",
    "categoria": "Help Desk & Chamados",
    "descricao": "Plataforma de atendimento omnicanal ao cliente com suporte a e-mail, chat, telefone e mensagens.",
    "url": "https://www.zendesk.com/login",
    "icone": "https://www.google.com/s2/favicons?domain=zendesk.com&sz=128",
    "tags": [
      "zendesk",
      "suporte",
      "tickets",
      "chat",
      "atendimento"
    ]
  },
  {
    "id": "freshdesk",
    "nome": "Freshdesk",
    "categoria": "Help Desk & Chamados",
    "descricao": "Software de suporte ao cliente com automação inteligente de tickets e portal de autoatendimento.",
    "url": "https://freshdesk.com",
    "icone": "https://www.google.com/s2/favicons?domain=freshworks.com&sz=128",
    "tags": [
      "freshdesk",
      "freshworks",
      "chamados",
      "tickets",
      "suporte"
    ]
  },
  {
    "id": "trello",
    "nome": "Trello",
    "categoria": "Help Desk & Chamados",
    "descricao": "Quadros visuais no estilo Kanban para organização ágil de demandas operacionais e listas.",
    "url": "https://trello.com",
    "icone": "https://www.google.com/s2/favicons?domain=trello.com&sz=128",
    "tags": [
      "trello",
      "kanban",
      "quadros",
      "tarefas",
      "projetos"
    ]
  },
  {
    "id": "asana",
    "nome": "Asana",
    "categoria": "Help Desk & Chamados",
    "descricao": "Organização colaborativa de fluxos de trabalho e cronogramas de entrega para times.",
    "url": "https://app.asana.com",
    "icone": "https://www.google.com/s2/favicons?domain=asana.com&sz=128",
    "tags": [
      "asana",
      "tarefas",
      "projetos",
      "equipes",
      "fluxos"
    ]
  },
  {
    "id": "acronis",
    "nome": "Acronis Cyber Protect Cloud",
    "categoria": "Backup & Armazenamento",
    "descricao": "Console unificado de backup em nuvem, recuperação de desastres e proteção contra ransomware.",
    "url": "https://cloud.acronis.com",
    "icone": "acronis",
    "tags": [
      "acronis",
      "backup",
      "ransomware",
      "segurança",
      "disaster recovery",
      "nuvem"
    ]
  },
  {
    "id": "veeam",
    "nome": "Veeam Backup & Replication",
    "categoria": "Backup & Armazenamento",
    "descricao": "Proteção moderna de dados e replicação contínua para cargas de trabalho virtuais e físicas.",
    "url": "https://www.veeam.com",
    "icone": "https://www.google.com/s2/favicons?domain=veeam.com&sz=128",
    "tags": [
      "veeam",
      "backup",
      "vmware",
      "hyper-v",
      "replicação"
    ]
  },
  {
    "id": "proxmox",
    "nome": "Proxmox Virtual Environment",
    "categoria": "Backup & Armazenamento",
    "descricao": "Plataforma de virtualização de código aberto completa para gerenciar VMs KVM e contêineres LXC.",
    "url": "https://www.proxmox.com",
    "icone": "https://www.google.com/s2/favicons?domain=proxmox.com&sz=128",
    "tags": [
      "proxmox",
      "kvm",
      "lxc",
      "virtualização",
      "servidores"
    ]
  },
  {
    "id": "vmware",
    "nome": "VMware vSphere",
    "categoria": "Backup & Armazenamento",
    "descricao": "Virtualização corporativa de servidores e centros de dados de alta disponibilidade.",
    "url": "https://www.vmware.com",
    "icone": "https://www.google.com/s2/favicons?domain=vmware.com&sz=128",
    "tags": [
      "vmware",
      "vsphere",
      "esxi",
      "vcenter",
      "virtualização"
    ]
  },
  {
    "id": "truenas",
    "nome": "TrueNAS Storage",
    "categoria": "Backup & Armazenamento",
    "descricao": "Sistema operacional de armazenamento em rede (NAS) corporativo com sistema de arquivos ZFS.",
    "url": "https://www.truenas.com",
    "icone": "https://www.google.com/s2/favicons?domain=truenas.com&sz=128",
    "tags": [
      "truenas",
      "nas",
      "zfs",
      "storage",
      "backup",
      "dados"
    ]
  },
  {
    "id": "synology",
    "nome": "Synology DSM",
    "categoria": "Backup & Armazenamento",
    "descricao": "Painel web de gerenciamento de storages NAS Synology, replicação de arquivos e nuvem privada.",
    "url": "https://www.synology.com",
    "icone": "https://www.google.com/s2/favicons?domain=synology.com&sz=128",
    "tags": [
      "synology",
      "dsm",
      "nas",
      "storage",
      "arquivos"
    ]
  },
  {
    "id": "google-drive",
    "nome": "Google Drive Corporativo",
    "categoria": "Backup & Armazenamento",
    "descricao": "Armazenamento em nuvem, drives compartilhados da equipe e colaboração com Google Workspace.",
    "url": "https://drive.google.com",
    "icone": "https://www.google.com/s2/favicons?domain=drive.google.com&sz=128",
    "tags": [
      "google",
      "drive",
      "nuvem",
      "arquivos",
      "documentos",
      "workspace"
    ]
  },
  {
    "id": "onedrive",
    "nome": "Microsoft OneDrive",
    "categoria": "Backup & Armazenamento",
    "descricao": "Armazenamento corporativo de arquivos e sincronização em tempo real integrada ao Microsoft 365.",
    "url": "https://onedrive.live.com",
    "icone": "https://www.google.com/s2/favicons?domain=microsoft.com&sz=128",
    "tags": [
      "onedrive",
      "microsoft",
      "nuvem",
      "arquivos",
      "office"
    ]
  },
  {
    "id": "github",
    "nome": "GitHub",
    "categoria": "DevOps & Contêineres",
    "descricao": "Hospedagem de repositórios Git, GitHub Actions (CI/CD), Pull Requests e auditoria de código.",
    "url": "https://github.com",
    "icone": "https://www.google.com/s2/favicons?domain=github.com&sz=128",
    "tags": [
      "git",
      "github",
      "repositório",
      "código",
      "actions",
      "ci/cd",
      "devops"
    ]
  },
  {
    "id": "gitlab",
    "nome": "GitLab",
    "categoria": "DevOps & Contêineres",
    "descricao": "Plataforma integrada de DevOps com pipelines de CI/CD, registro de pacotes e monitoramento.",
    "url": "https://gitlab.com",
    "icone": "https://www.google.com/s2/favicons?domain=gitlab.com&sz=128",
    "tags": [
      "gitlab",
      "git",
      "ci/cd",
      "devops",
      "pipelines"
    ]
  },
  {
    "id": "docker-hub",
    "nome": "Docker Hub",
    "categoria": "DevOps & Contêineres",
    "descricao": "Repositório público e privado de imagens Docker de contêineres e aplicações.",
    "url": "https://hub.docker.com",
    "icone": "https://www.google.com/s2/favicons?domain=docker.com&sz=128",
    "tags": [
      "docker",
      "contêineres",
      "imagens",
      "hub",
      "devops"
    ]
  },
  {
    "id": "portainer",
    "nome": "Portainer",
    "categoria": "DevOps & Contêineres",
    "descricao": "Interface gráfica leve e intuitiva para orquestração de Docker, Swarm e clusters Kubernetes.",
    "url": "https://www.portainer.io",
    "icone": "https://www.google.com/s2/favicons?domain=portainer.io&sz=128",
    "tags": [
      "portainer",
      "docker",
      "kubernetes",
      "contêineres",
      "gestão"
    ]
  },
  {
    "id": "postman",
    "nome": "Postman Web",
    "categoria": "DevOps & Contêineres",
    "descricao": "Desenvolvimento, testes automatizados e documentação colaborativa de APIs REST e GraphQL.",
    "url": "https://web.postman.co",
    "icone": "https://www.google.com/s2/favicons?domain=postman.com&sz=128",
    "tags": [
      "postman",
      "api",
      "rest",
      "graphql",
      "testes"
    ]
  },
  {
    "id": "sentry",
    "nome": "Sentry",
    "categoria": "DevOps & Contêineres",
    "descricao": "Monitoramento e rastreamento de exceções, erros de software e problemas de performance no código.",
    "url": "https://sentry.io",
    "icone": "https://www.google.com/s2/favicons?domain=sentry.io&sz=128",
    "tags": [
      "sentry",
      "erros",
      "bugs",
      "logs",
      "monitoramento",
      "software"
    ]
  },
  {
    "id": "bezura-chat",
    "nome": "Bezura Chat (Omnichannel)",
    "categoria": "Comunicação & Omnichannel",
    "descricao": "Plataforma de atendimento omnichannel, multiatendimento via WhatsApp, chatbots e mensageria unificada.",
    "url": "https://app.bezura.com.br",
    "icone": "https://bezura.com.br/wp-content/uploads/2025/10/favicon-150x150.jpg",
    "tags": [
      "bezura",
      "chat",
      "omnichannel",
      "whatsapp",
      "atendimento",
      "multiatendimento",
      "sac",
      "mensagens",
      "bot",
      "mensageria"
    ]
  },
  {
    "id": "whatsapp-web",
    "nome": "WhatsApp Web",
    "categoria": "Comunicação & Omnichannel",
    "descricao": "Acesso direto e rápido ao aplicativo de mensagens corporativas e atendimento WhatsApp no navegador.",
    "url": "https://web.whatsapp.com",
    "icone": "https://www.google.com/s2/favicons?domain=whatsapp.com&sz=128",
    "tags": [
      "whatsapp",
      "mensagens",
      "chat",
      "atendimento",
      "comunicação"
    ]
  },
  {
    "id": "slack",
    "nome": "Slack",
    "categoria": "Comunicação & Omnichannel",
    "descricao": "Canais de comunicação em tempo real, mensagens diretas e integrações para times corporativos.",
    "url": "https://slack.com/signin",
    "icone": "https://www.google.com/s2/favicons?domain=slack.com&sz=128",
    "tags": [
      "slack",
      "chat",
      "comunicação",
      "canais",
      "mensagens"
    ]
  },
  {
    "id": "teams",
    "nome": "Microsoft Teams",
    "categoria": "Comunicação & Omnichannel",
    "descricao": "Reuniões virtuais, videoconferências corporativas, bate-papo e colaboração Microsoft 365.",
    "url": "https://teams.microsoft.com",
    "icone": "https://www.google.com/s2/favicons?domain=teams.microsoft.com&sz=128",
    "tags": [
      "teams",
      "microsoft",
      "reuniões",
      "video",
      "chat"
    ]
  },
  {
    "id": "telegram-web",
    "nome": "Telegram Web",
    "categoria": "Comunicação & Omnichannel",
    "descricao": "Mensageiro instantâneo com canais de alerta de infraestrutura, grupos e bots automatizados.",
    "url": "https://web.telegram.org",
    "icone": "https://www.google.com/s2/favicons?domain=telegram.org&sz=128",
    "tags": [
      "telegram",
      "chat",
      "mensagens",
      "bots",
      "alertas"
    ]
  },
  {
    "id": "discord",
    "nome": "Discord",
    "categoria": "Comunicação & Omnichannel",
    "descricao": "Canais de voz de baixa latência, transmissões de tela e salas de bate-papo para equipes de TI.",
    "url": "https://discord.com/app",
    "icone": "https://www.google.com/s2/favicons?domain=discord.com&sz=128",
    "tags": [
      "discord",
      "voz",
      "chat",
      "comunicação"
    ]
  },
  {
    "id": "google-meet",
    "nome": "Google Meet",
    "categoria": "Comunicação & Omnichannel",
    "descricao": "Videoconferências seguras e chamadas de vídeo corporativas em alta definição pelo navegador.",
    "url": "https://meet.google.com",
    "icone": "https://www.google.com/s2/favicons?domain=meet.google.com&sz=128",
    "tags": [
      "google",
      "meet",
      "reuniões",
      "videoconferência",
      "chamadas"
    ]
  },
  {
    "id": "cpanel",
    "nome": "cPanel / WHM",
    "categoria": "Servidores & Web",
    "descricao": "Painel de controle líder de hospedagem de sites, contas de e-mail corporativo e bancos MySQL.",
    "url": "https://cpanel.net",
    "icone": "https://www.google.com/s2/favicons?domain=cpanel.net&sz=128",
    "tags": [
      "cpanel",
      "whm",
      "hospedagem",
      "web",
      "emails",
      "mysql"
    ]
  },
  {
    "id": "plesk",
    "nome": "Plesk Control Panel",
    "categoria": "Servidores & Web",
    "descricao": "Plataforma de hospedagem para gerenciar aplicações web, contêineres Docker e servidores Linux/Windows.",
    "url": "https://www.plesk.com",
    "icone": "https://www.google.com/s2/favicons?domain=plesk.com&sz=128",
    "tags": [
      "plesk",
      "hospedagem",
      "servidores",
      "web"
    ]
  },
  {
    "id": "phpmyadmin",
    "nome": "phpMyAdmin",
    "categoria": "Servidores & Web",
    "descricao": "Ferramenta gráfica escrita em PHP para administração e gerenciamento de bancos MySQL e MariaDB.",
    "url": "https://www.phpmyadmin.net",
    "icone": "https://www.google.com/s2/favicons?domain=phpmyadmin.net&sz=128",
    "tags": [
      "mysql",
      "mariadb",
      "banco",
      "database",
      "sql",
      "phpmyadmin"
    ]
  },
  {
    "id": "pgadmin",
    "nome": "pgAdmin 4",
    "categoria": "Servidores & Web",
    "descricao": "Plataforma de desenvolvimento e administração de ponta para bancos de dados PostgreSQL.",
    "url": "https://www.pgadmin.org",
    "icone": "https://www.google.com/s2/favicons?domain=pgadmin.org&sz=128",
    "tags": [
      "postgres",
      "postgresql",
      "database",
      "banco",
      "pgadmin"
    ]
  },
  {
    "id": "nginx-proxy-manager",
    "nome": "Nginx Proxy Manager",
    "categoria": "Servidores & Web",
    "descricao": "Proxy reverso com interface web para roteamento de domínios internos e emissão automática de SSL Let's Encrypt.",
    "url": "https://nginxproxymanager.com",
    "icone": "https://www.google.com/s2/favicons?domain=nginxproxymanager.com&sz=128",
    "tags": [
      "nginx",
      "proxy",
      "ssl",
      "certificados",
      "redirecionamento"
    ]
  },
  {
    "id": "sap-s4hana",
    "nome": "SAP S/4HANA Cloud",
    "categoria": "Gestão & ERP",
    "descricao": "ERP inteligente corporativo líder global para finanças, cadeia de suprimentos e operações.",
    "url": "https://my.sap.com",
    "icone": "https://www.google.com/s2/favicons?domain=sap.com&sz=128",
    "tags": [
      "sap-s4hana",
      "sap s/4hana cloud",
      "sap",
      "erp",
      "corporativo",
      "finanças",
      "suprimentos"
    ]
  },
  {
    "id": "oracle-netsuite",
    "nome": "Oracle NetSuite ERP",
    "categoria": "Gestão & ERP",
    "descricao": "ERP em nuvem integrado com contabilidade, CRM, inventário e gestão de faturamento.",
    "url": "https://system.netsuite.com",
    "icone": "https://www.google.com/s2/favicons?domain=netsuite.com&sz=128",
    "tags": [
      "oracle-netsuite",
      "oracle netsuite erp",
      "oracle",
      "netsuite",
      "erp",
      "nuvem"
    ]
  },
  {
    "id": "microsoft-dynamics-365",
    "nome": "Microsoft Dynamics 365",
    "categoria": "Gestão & ERP",
    "descricao": "Plataforma unificada de CRM e ERP da Microsoft para finanças, vendas e operações.",
    "url": "https://home.dynamics.com",
    "icone": "https://www.google.com/s2/favicons?domain=microsoft.com&sz=128",
    "tags": [
      "microsoft-dynamics-365",
      "microsoft dynamics 365",
      "microsoft",
      "dynamics",
      "erp",
      "crm"
    ]
  },
  {
    "id": "totvs-protheus",
    "nome": "TOTVS Protheus",
    "categoria": "Gestão & ERP",
    "descricao": "O maior ecossistema de gestão empresarial (ERP) do Brasil para médias e grandes corporações.",
    "url": "https://www.totvs.com/protheus",
    "icone": "https://www.google.com/s2/favicons?domain=totvs.com&sz=128",
    "tags": [
      "totvs-protheus",
      "totvs protheus",
      "totvs",
      "protheus",
      "erp",
      "brasil",
      "fiscal"
    ]
  },
  {
    "id": "totvs-fluig",
    "nome": "TOTVS Fluig",
    "categoria": "Gestão & ERP",
    "descricao": "Plataforma de produtividade e processos BPM com integração nativa aos ERPs TOTVS.",
    "url": "https://www.fluig.com",
    "icone": "https://www.google.com/s2/favicons?domain=fluig.com&sz=128",
    "tags": [
      "totvs-fluig",
      "totvs fluig",
      "totvs",
      "fluig",
      "bpm",
      "processos",
      "workflows"
    ]
  },
  {
    "id": "sankhya-erp",
    "nome": "Sankhya Gestão de Negócios",
    "categoria": "Gestão & ERP",
    "descricao": "ERP corporativo brasileiro focado em gestão estratégica de pessoas, finanças e logística.",
    "url": "https://www.sankhya.com.br",
    "icone": "https://www.google.com/s2/favicons?domain=sankhya.com.br&sz=128",
    "tags": [
      "sankhya-erp",
      "sankhya gestão de negócios",
      "sankhya",
      "erp",
      "gestão",
      "finanças"
    ]
  },
  {
    "id": "senior-sistemas",
    "nome": "Senior Sistemas ERP",
    "categoria": "Gestão & ERP",
    "descricao": "Soluções corporativas integradas de ERP, gestão de pessoas (RH) e controle logístico.",
    "url": "https://www.senior.com.br",
    "icone": "https://www.google.com/s2/favicons?domain=senior.com.br&sz=128",
    "tags": [
      "senior-sistemas",
      "senior sistemas erp",
      "senior",
      "erp",
      "rh",
      "logística"
    ]
  },
  {
    "id": "odoo-erp",
    "nome": "Odoo ERP Online",
    "categoria": "Gestão & ERP",
    "descricao": "Suite modular open-source de gestão integrada de vendas, estoque, compras e manufatura.",
    "url": "https://www.odoo.com/web/login",
    "icone": "https://www.google.com/s2/favicons?domain=odoo.com&sz=128",
    "tags": [
      "odoo-erp",
      "odoo erp online",
      "odoo",
      "erp",
      "open-source",
      "estoque",
      "crm"
    ]
  },
  {
    "id": "zoho-one",
    "nome": "Zoho One Enterprise",
    "categoria": "Gestão & ERP",
    "descricao": "Sistema operacional unificado com mais de 45 aplicativos integrados para empresas.",
    "url": "https://one.zoho.com",
    "icone": "https://www.google.com/s2/favicons?domain=zoho.com&sz=128",
    "tags": [
      "zoho-one",
      "zoho one enterprise",
      "zoho",
      "suite",
      "erp",
      "gestão"
    ]
  },
  {
    "id": "linear-app",
    "nome": "Linear",
    "categoria": "Gestão & ERP",
    "descricao": "Gestão ágil moderna de produtos, sprints e backlog com altíssima velocidade e foco em engenharia.",
    "url": "https://linear.app",
    "icone": "https://www.google.com/s2/favicons?domain=linear.app&sz=128",
    "tags": [
      "linear-app",
      "linear",
      "sprints",
      "jira",
      "engenharia",
      "backlog"
    ]
  },
  {
    "id": "smartsheet",
    "nome": "Smartsheet Enterprise",
    "categoria": "Gestão & ERP",
    "descricao": "Gerenciamento de projetos e fluxos de trabalho corporativos em planilhas dinâmicas.",
    "url": "https://app.smartsheet.com",
    "icone": "https://www.google.com/s2/favicons?domain=smartsheet.com&sz=128",
    "tags": [
      "smartsheet",
      "smartsheet enterprise",
      "planilhas",
      "projetos",
      "gestão"
    ]
  },
  {
    "id": "wrike-work",
    "nome": "Wrike Project Management",
    "categoria": "Gestão & ERP",
    "descricao": "Gestão colaborativa de projetos empresariais, alocação de recursos e relatórios de progresso.",
    "url": "https://www.wrike.com/login",
    "icone": "https://www.google.com/s2/favicons?domain=wrike.com&sz=128",
    "tags": [
      "wrike-work",
      "wrike project management",
      "wrike",
      "projetos",
      "gantt",
      "equipes"
    ]
  },
  {
    "id": "basecamp",
    "nome": "Basecamp",
    "categoria": "Gestão & ERP",
    "descricao": "Gerenciamento simples e eficiente de projetos, to-dos, cronogramas e mensagens em equipe.",
    "url": "https://launchpad.37signals.com",
    "icone": "https://www.google.com/s2/favicons?domain=basecamp.com&sz=128",
    "tags": [
      "basecamp",
      "projetos",
      "comunicação",
      "tarefas"
    ]
  },
  {
    "id": "targetprocess",
    "nome": "Apptio Targetprocess",
    "categoria": "Gestão & ERP",
    "descricao": "Gestão ágil escalada (SAFe, Scrum e Kanban) para grandes portfólios corporativos.",
    "url": "https://www.apptio.com/products/targetprocess",
    "icone": "https://www.google.com/s2/favicons?domain=apptio.com&sz=128",
    "tags": [
      "targetprocess",
      "apptio targetprocess",
      "safe",
      "agile",
      "portfólio",
      "scrum"
    ]
  },
  {
    "id": "teamwork",
    "nome": "Teamwork Projects",
    "categoria": "Gestão & ERP",
    "descricao": "Gestão de projetos e clientes com controle de horas trabalhadas, faturamento e marcos.",
    "url": "https://www.teamwork.com",
    "icone": "https://www.google.com/s2/favicons?domain=teamwork.com&sz=128",
    "tags": [
      "teamwork",
      "teamwork projects",
      "horas",
      "timesheet",
      "projetos"
    ]
  },
  {
    "id": "scoro",
    "nome": "Scoro Business Management",
    "categoria": "Gestão & ERP",
    "descricao": "Software completo de gestão de negócios combinando projetos, faturamento, CRM e KPIs.",
    "url": "https://www.scoro.com",
    "icone": "https://www.google.com/s2/favicons?domain=scoro.com&sz=128",
    "tags": [
      "scoro",
      "scoro business management",
      "gestão",
      "faturamento",
      "kpis"
    ]
  },
  {
    "id": "productboard",
    "nome": "Productboard",
    "categoria": "Gestão & ERP",
    "descricao": "Alinhamento e priorização de roadmap de produtos digitais baseado no feedback de usuários.",
    "url": "https://app.productboard.com",
    "icone": "https://www.google.com/s2/favicons?domain=productboard.com&sz=128",
    "tags": [
      "productboard",
      "roadmap",
      "produtos",
      "priorização"
    ]
  },
  {
    "id": "aha-io",
    "nome": "Aha! Roadmaps",
    "categoria": "Gestão & ERP",
    "descricao": "Plataforma para gerenciamento de estratégias, requisitos e roadmaps de produtos inovadores.",
    "url": "https://www.aha.io",
    "icone": "https://www.google.com/s2/favicons?domain=aha.io&sz=128",
    "tags": [
      "aha-io",
      "aha! roadmaps",
      "aha",
      "roadmap",
      "estratégia",
      "produtos"
    ]
  },
  {
    "id": "fibery",
    "nome": "Fibery Work & Knowledge",
    "categoria": "Gestão & ERP",
    "descricao": "Work OS conectado para equipes de produto, unindo documentos, gestão de tarefas e wikis.",
    "url": "https://fibery.io",
    "icone": "https://www.google.com/s2/favicons?domain=fibery.io&sz=128",
    "tags": [
      "fibery",
      "fibery work & knowledge",
      "wiki",
      "projetos",
      "workspace"
    ]
  },
  {
    "id": "taskworld",
    "nome": "Taskworld",
    "categoria": "Gestão & ERP",
    "descricao": "Gestão visual de projetos com quadros Kanban interativos, chat integrado e métricas de desempenho.",
    "url": "https://taskworld.com",
    "icone": "https://www.google.com/s2/favicons?domain=taskworld.com&sz=128",
    "tags": [
      "taskworld",
      "kanban",
      "chat",
      "tarefas"
    ]
  },
  {
    "id": "coda-io",
    "nome": "Coda Docs & Workflows",
    "categoria": "Gestão & ERP",
    "descricao": "Documentos interativos que conectam dados, planilhas e automações empresariais em um só lugar.",
    "url": "https://coda.io",
    "icone": "https://www.google.com/s2/favicons?domain=coda.io&sz=128",
    "tags": [
      "coda-io",
      "coda docs & workflows",
      "coda",
      "docs",
      "workflows",
      "automação"
    ]
  },
  {
    "id": "airtable",
    "nome": "Airtable Relational Platform",
    "categoria": "Gestão & ERP",
    "descricao": "Banco de dados relacional visual para equipes construírem fluxos de trabalho e apps no-code.",
    "url": "https://airtable.com/login",
    "icone": "https://www.google.com/s2/favicons?domain=airtable.com&sz=128",
    "tags": [
      "airtable",
      "airtable relational platform",
      "banco de dados",
      "no-code",
      "planilha"
    ]
  },
  {
    "id": "hive-projects",
    "nome": "Hive Project Management",
    "categoria": "Gestão & ERP",
    "descricao": "Plataforma de produtividade impulsionada por IA para colaboração e execução de projetos.",
    "url": "https://app.hive.com",
    "icone": "https://www.google.com/s2/favicons?domain=hive.com&sz=128",
    "tags": [
      "hive-projects",
      "hive project management",
      "hive",
      "projetos",
      "ia",
      "tarefas"
    ]
  },
  {
    "id": "paymo",
    "nome": "Paymo App",
    "categoria": "Gestão & ERP",
    "descricao": "Gestão de tarefas, timesheets automáticos e faturamento para agências e prestadores de serviços.",
    "url": "https://app.paymoapp.com",
    "icone": "https://www.google.com/s2/favicons?domain=paymoapp.com&sz=128",
    "tags": [
      "paymo",
      "paymo app",
      "timesheet",
      "faturamento",
      "agências"
    ]
  },
  {
    "id": "redmine",
    "nome": "Redmine Project Tracker",
    "categoria": "Gestão & ERP",
    "descricao": "Gerenciador de projetos flexível com rastreamento de tickets, suporte a múltiplos projetos e gráficos de Gantt.",
    "url": "https://www.redmine.org",
    "icone": "https://www.google.com/s2/favicons?domain=redmine.org&sz=128",
    "tags": [
      "redmine",
      "redmine project tracker",
      "projetos",
      "tickets",
      "gantt",
      "open-source"
    ]
  },
  {
    "id": "stripe-dashboard",
    "nome": "Stripe Dashboard",
    "categoria": "Administração & Finanças",
    "descricao": "Infraestrutura financeira global para pagamentos online, assinaturas e combate a fraudes.",
    "url": "https://dashboard.stripe.com",
    "icone": "https://www.google.com/s2/favicons?domain=stripe.com&sz=128",
    "tags": [
      "stripe-dashboard",
      "stripe dashboard",
      "stripe",
      "pagamentos",
      "assinaturas",
      "cartão",
      "gateway"
    ]
  },
  {
    "id": "paypal-business",
    "nome": "PayPal Business",
    "categoria": "Administração & Finanças",
    "descricao": "Recebimento e envio de pagamentos internacionais e nacionais para empresas.",
    "url": "https://www.paypal.com/signin",
    "icone": "https://www.google.com/s2/favicons?domain=paypal.com&sz=128",
    "tags": [
      "paypal-business",
      "paypal business",
      "paypal",
      "pagamentos",
      "checkout",
      "internacional"
    ]
  },
  {
    "id": "mercadopago-empresas",
    "nome": "Mercado Pago Empresas",
    "categoria": "Administração & Finanças",
    "descricao": "Solução completa de checkout, links de pagamento, Pix e maquininhas para negócios.",
    "url": "https://www.mercadopago.com.br",
    "icone": "https://www.google.com/s2/favicons?domain=mercadopago.com.br&sz=128",
    "tags": [
      "mercadopago-empresas",
      "mercado pago empresas",
      "mercadopago",
      "pix",
      "checkout",
      "pagamentos"
    ]
  },
  {
    "id": "pagseguro-pagbank",
    "nome": "PagBank PagSeguro PJ",
    "categoria": "Administração & Finanças",
    "descricao": "Conta digital empresarial, maquininhas de cartão, Pix e antecipação de recebíveis.",
    "url": "https://minhaconta.pagseguro.uol.com.br",
    "icone": "https://www.google.com/s2/favicons?domain=pagseguro.uol.com.br&sz=128",
    "tags": [
      "pagseguro-pagbank",
      "pagbank pagseguro pj",
      "pagseguro",
      "pagbank",
      "maquininha",
      "pix",
      "pj"
    ]
  },
  {
    "id": "cora-banco",
    "nome": "Cora Banco PJ",
    "categoria": "Administração & Finanças",
    "descricao": "Conta digital exclusiva para empresas com emissão ilimitada e gratuita de boletos e Pix.",
    "url": "https://app.cora.com.br",
    "icone": "https://www.google.com/s2/favicons?domain=cora.com.br&sz=128",
    "tags": [
      "cora-banco",
      "cora banco pj",
      "cora",
      "banco",
      "pj",
      "boletos",
      "pix"
    ]
  },
  {
    "id": "banco-inter-pj",
    "nome": "Inter Empresas",
    "categoria": "Administração & Finanças",
    "descricao": "Conta digital PJ completa com Pix gratuito, folha de pagamento, cobrança e investimentos.",
    "url": "https://cdpj.inter.co",
    "icone": "https://www.google.com/s2/favicons?domain=inter.co&sz=128",
    "tags": [
      "banco-inter-pj",
      "inter empresas",
      "inter",
      "banco",
      "pj",
      "pix",
      "folha"
    ]
  },
  {
    "id": "iugu-pagamentos",
    "nome": "Iugu Plataforma de Pagamentos",
    "categoria": "Administração & Finanças",
    "descricao": "Automação financeira com emissão de cobranças, carnês, Pix e conciliação bancária.",
    "url": "https://alia.iugu.com",
    "icone": "https://www.google.com/s2/favicons?domain=iugu.com&sz=128",
    "tags": [
      "iugu-pagamentos",
      "iugu plataforma de pagamentos",
      "iugu",
      "cobrança",
      "assinaturas",
      "gateway"
    ]
  },
  {
    "id": "pagar-me",
    "nome": "Pagar.me Stone Co.",
    "categoria": "Administração & Finanças",
    "descricao": "Tecnologia de pagamento digital robusta com alta conversão para e-commerces e SaaS.",
    "url": "https://dash.pagar.me",
    "icone": "https://www.google.com/s2/favicons?domain=pagar.me&sz=128",
    "tags": [
      "pagar-me",
      "pagar.me stone co.",
      "pagar.me",
      "stone",
      "gateway",
      "checkout"
    ]
  },
  {
    "id": "ramp-cards",
    "nome": "Ramp Corporate Cards",
    "categoria": "Administração & Finanças",
    "descricao": "Cartões corporativos inteligentes e automação de despesas com economia de tempo e custos.",
    "url": "https://ramp.com/login",
    "icone": "https://www.google.com/s2/favicons?domain=ramp.com&sz=128",
    "tags": [
      "ramp-cards",
      "ramp corporate cards",
      "ramp",
      "cartões",
      "despesas",
      "corporate"
    ]
  },
  {
    "id": "brex-finance",
    "nome": "Brex Financial Stack",
    "categoria": "Administração & Finanças",
    "descricao": "Conta global empresarial, cartões de crédito corporativos e gestão unificada de gastos.",
    "url": "https://accounts.brex.com",
    "icone": "https://www.google.com/s2/favicons?domain=brex.com&sz=128",
    "tags": [
      "brex-finance",
      "brex financial stack",
      "brex",
      "finanças",
      "cartões",
      "gastos"
    ]
  },
  {
    "id": "bill-com",
    "nome": "Bill.com AP & AR",
    "categoria": "Administração & Finanças",
    "descricao": "Automação de contas a pagar e receber com inteligência artificial e fluxos de aprovação.",
    "url": "https://app.bill.com",
    "icone": "https://www.google.com/s2/favicons?domain=bill.com&sz=128",
    "tags": [
      "bill-com",
      "bill.com ap & ar",
      "bill",
      "contas a pagar",
      "ap",
      "ar",
      "aprovação"
    ]
  },
  {
    "id": "tipalti",
    "nome": "Tipalti Global Payables",
    "categoria": "Administração & Finanças",
    "descricao": "Automação completa de pagamentos globais a fornecedores, conformidade fiscal e conciliação.",
    "url": "https://tipalti.com",
    "icone": "https://www.google.com/s2/favicons?domain=tipalti.com&sz=128",
    "tags": [
      "tipalti",
      "tipalti global payables",
      "fornecedores",
      "pagamentos",
      "fiscal"
    ]
  },
  {
    "id": "expensify",
    "nome": "Expensify Receipts",
    "categoria": "Administração & Finanças",
    "descricao": "Captura inteligente de recibos, prestação de contas de viagens e reembolso automatizado.",
    "url": "https://www.expensify.com",
    "icone": "https://www.google.com/s2/favicons?domain=expensify.com&sz=128",
    "tags": [
      "expensify",
      "expensify receipts",
      "reembolso",
      "recibos",
      "viagens"
    ]
  },
  {
    "id": "sap-concur",
    "nome": "SAP Concur",
    "categoria": "Administração & Finanças",
    "descricao": "Gestão corporativa de viagens, itinerários e despesas para grandes empresas.",
    "url": "https://www.concursolutions.com",
    "icone": "https://www.google.com/s2/favicons?domain=concur.com&sz=128",
    "tags": [
      "sap-concur",
      "sap concur",
      "concur",
      "sap",
      "viagens",
      "despesas"
    ]
  },
  {
    "id": "gusto-payroll",
    "nome": "Gusto HR & Payroll",
    "categoria": "Administração & Finanças",
    "descricao": "Folha de pagamento, benefícios e recursos humanos modernos para pequenas e médias empresas.",
    "url": "https://app.gusto.com",
    "icone": "https://www.google.com/s2/favicons?domain=gusto.com&sz=128",
    "tags": [
      "gusto-payroll",
      "gusto hr & payroll",
      "gusto",
      "payroll",
      "folha",
      "benefícios"
    ]
  },
  {
    "id": "rippling",
    "nome": "Rippling HR & IT",
    "categoria": "Administração & Finanças",
    "descricao": "Gerenciamento unificado de recursos humanos, folha de pagamento, TI e dispositivos dos colaboradores.",
    "url": "https://app.rippling.com",
    "icone": "https://www.google.com/s2/favicons?domain=rippling.com&sz=128",
    "tags": [
      "rippling",
      "rippling hr & it",
      "rh",
      "ti",
      "payroll",
      "dispositivos"
    ]
  },
  {
    "id": "adp-brasil",
    "nome": "ADP Expert Folha",
    "categoria": "Administração & Finanças",
    "descricao": "Líder mundial em serviços de folha de pagamento, eSocial e gestão do capital humano.",
    "url": "https://www.adp.com.br",
    "icone": "https://www.google.com/s2/favicons?domain=adp.com.br&sz=128",
    "tags": [
      "adp-brasil",
      "adp expert folha",
      "adp",
      "esocial",
      "folha",
      "rh"
    ]
  },
  {
    "id": "flash-beneficios",
    "nome": "Flash Benefícios Flexíveis",
    "categoria": "Administração & Finanças",
    "descricao": "Cartão de benefícios flexíveis para colaboradores com refeição, alimentação, saúde e cultura.",
    "url": "https://app.flashapp.com.br",
    "icone": "https://www.google.com/s2/favicons?domain=flashapp.com.br&sz=128",
    "tags": [
      "flash-beneficios",
      "flash benefícios flexíveis",
      "flash",
      "benefícios",
      "rh",
      "alimentação"
    ]
  },
  {
    "id": "caju-beneficios",
    "nome": "Caju Benefícios",
    "categoria": "Administração & Finanças",
    "descricao": "Gestão multibenefícios flexíveis com cartão bandeira Visa aceito em todo o país.",
    "url": "https://app.caju.com.br",
    "icone": "https://www.google.com/s2/favicons?domain=caju.com.br&sz=128",
    "tags": [
      "caju-beneficios",
      "caju benefícios",
      "caju",
      "benefícios",
      "cartão",
      "rh"
    ]
  },
  {
    "id": "swile-brasil",
    "nome": "Swile Brasil",
    "categoria": "Administração & Finanças",
    "descricao": "Smart card corporativo de benefícios, despesas e engajamento interno de equipes.",
    "url": "https://app.swile.com.br",
    "icone": "https://www.google.com/s2/favicons?domain=swile.com.br&sz=128",
    "tags": [
      "swile-brasil",
      "swile brasil",
      "swile",
      "benefícios",
      "rh",
      "cartão"
    ]
  },
  {
    "id": "gupy-recrutamento",
    "nome": "Gupy Recrutamento & Seleção",
    "categoria": "Administração & Finanças",
    "descricao": "Plataforma líder em admissão e triagem de talentos com inteligência artificial.",
    "url": "https://app.gupy.io",
    "icone": "https://www.google.com/s2/favicons?domain=gupy.io&sz=128",
    "tags": [
      "gupy-recrutamento",
      "gupy recrutamento & seleção",
      "gupy",
      "rh",
      "vagas",
      "recrutamento"
    ]
  },
  {
    "id": "solides-rh",
    "nome": "Sólides Gestão de Pessoas",
    "categoria": "Administração & Finanças",
    "descricao": "Software completo de RH com mapeamento comportamental Profiler, ponto e engajamento.",
    "url": "https://login.solides.com.br",
    "icone": "https://www.google.com/s2/favicons?domain=solides.com.br&sz=128",
    "tags": [
      "solides-rh",
      "sólides gestão de pessoas",
      "solides",
      "profiler",
      "rh",
      "ponto"
    ]
  },
  {
    "id": "feedz-engajamento",
    "nome": "Feedz by Totvs",
    "categoria": "Administração & Finanças",
    "descricao": "Plataforma de gestão de clima organizacional, pesquisas de pulso, 1:1 e avaliação de desempenho.",
    "url": "https://app.feedz.com.br",
    "icone": "https://www.google.com/s2/favicons?domain=feedz.com.br&sz=128",
    "tags": [
      "feedz-engajamento",
      "feedz by totvs",
      "feedz",
      "totvs",
      "clima",
      "rh",
      "1on1"
    ]
  },
  {
    "id": "convenia-rh",
    "nome": "Convenia RH em Nuvem",
    "categoria": "Administração & Finanças",
    "descricao": "Departamento pessoal automatizado com gestão de férias, admissão digital e holerites.",
    "url": "https://app.convenia.com.br",
    "icone": "https://www.google.com/s2/favicons?domain=convenia.com.br&sz=128",
    "tags": [
      "convenia-rh",
      "convenia rh em nuvem",
      "convenia",
      "dp",
      "rh",
      "férias",
      "holerite"
    ]
  },
  {
    "id": "pipedrive-crm",
    "nome": "Pipedrive CRM",
    "categoria": "Marketing & Vendas",
    "descricao": "CRM focado em vendas com pipeline visual de negócios, automação de e-mails e metas.",
    "url": "https://app.pipedrive.com",
    "icone": "https://www.google.com/s2/favicons?domain=pipedrive.com&sz=128",
    "tags": [
      "pipedrive-crm",
      "pipedrive crm",
      "pipedrive",
      "crm",
      "vendas",
      "pipeline",
      "negócios"
    ]
  },
  {
    "id": "salesforce-cloud",
    "nome": "Salesforce Sales Cloud",
    "categoria": "Marketing & Vendas",
    "descricao": "O CRM mais avançado do mundo para gestão de contas, oportunidades e atendimento.",
    "url": "https://login.salesforce.com",
    "icone": "https://www.google.com/s2/favicons?domain=salesforce.com&sz=128",
    "tags": [
      "salesforce-cloud",
      "salesforce sales cloud",
      "salesforce",
      "crm",
      "vendas",
      "leads"
    ]
  },
  {
    "id": "apollo-io",
    "nome": "Apollo.io B2B Sales",
    "categoria": "Marketing & Vendas",
    "descricao": "Base de dados B2B enriquecida com mais de 275 milhões de contatos e sequências frias de e-mails.",
    "url": "https://app.apollo.io",
    "icone": "https://www.google.com/s2/favicons?domain=apollo.io&sz=128",
    "tags": [
      "apollo-io",
      "apollo.io b2b sales",
      "apollo",
      "b2b",
      "leads",
      "prospecção",
      "cold mail"
    ]
  },
  {
    "id": "hunter-io",
    "nome": "Hunter.io Email Finder",
    "categoria": "Marketing & Vendas",
    "descricao": "Encontre e verifique e-mails profissionais de tomadores de decisão em segundos.",
    "url": "https://hunter.io",
    "icone": "https://www.google.com/s2/favicons?domain=hunter.io&sz=128",
    "tags": [
      "hunter-io",
      "hunter.io email finder",
      "hunter",
      "emails",
      "leads",
      "prospecção"
    ]
  },
  {
    "id": "zoominfo",
    "nome": "ZoomInfo Operating System",
    "categoria": "Marketing & Vendas",
    "descricao": "Inteligência de mercado e dados comerciais avançados para equipes de vendas corporativas.",
    "url": "https://login.zoominfo.com",
    "icone": "https://www.google.com/s2/favicons?domain=zoominfo.com&sz=128",
    "tags": [
      "zoominfo",
      "zoominfo operating system",
      "b2b",
      "prospecção",
      "inteligência"
    ]
  },
  {
    "id": "ahrefs",
    "nome": "Ahrefs SEO Tools",
    "categoria": "Marketing & Vendas",
    "descricao": "Análise aprofundada de backlinks, exploração de conteúdo e monitoramento de ranking orgânico.",
    "url": "https://app.ahrefs.com",
    "icone": "https://www.google.com/s2/favicons?domain=ahrefs.com&sz=128",
    "tags": [
      "ahrefs",
      "ahrefs seo tools",
      "seo",
      "backlinks",
      "ranking"
    ]
  },
  {
    "id": "google-tag-manager",
    "nome": "Google Tag Manager",
    "categoria": "Marketing & Vendas",
    "descricao": "Gerencie e instale tags de rastreamento, pixels do Facebook e scripts sem alterar código.",
    "url": "https://tagmanager.google.com",
    "icone": "https://www.google.com/s2/favicons?domain=google.com&sz=128",
    "tags": [
      "google-tag-manager",
      "google tag manager",
      "google",
      "gtm",
      "tags",
      "pixels",
      "analytics"
    ]
  },
  {
    "id": "hotjar",
    "nome": "Hotjar Heatmaps & Recordings",
    "categoria": "Marketing & Vendas",
    "descricao": "Mapas de calor e gravações reais das sessões de usuários para entender a experiência de navegação.",
    "url": "https://insights.hotjar.com",
    "icone": "https://www.google.com/s2/favicons?domain=hotjar.com&sz=128",
    "tags": [
      "hotjar",
      "hotjar heatmaps & recordings",
      "heatmaps",
      "ux",
      "cro",
      "gravações"
    ]
  },
  {
    "id": "mixpanel",
    "nome": "Mixpanel Product Analytics",
    "categoria": "Marketing & Vendas",
    "descricao": "Análise avançada de conversão em funis, retenção de cohort e jornada de produto.",
    "url": "https://mixpanel.com/login",
    "icone": "https://www.google.com/s2/favicons?domain=mixpanel.com&sz=128",
    "tags": [
      "mixpanel",
      "mixpanel product analytics",
      "analytics",
      "funil",
      "retenção",
      "métricas"
    ]
  },
  {
    "id": "amplitude",
    "nome": "Amplitude Analytics",
    "categoria": "Marketing & Vendas",
    "descricao": "Plataforma de inteligência de produto para otimizar jornadas e experiências digitais.",
    "url": "https://analytics.amplitude.com",
    "icone": "https://www.google.com/s2/favicons?domain=amplitude.com&sz=128",
    "tags": [
      "amplitude",
      "amplitude analytics",
      "analytics",
      "produtos",
      "jornada"
    ]
  },
  {
    "id": "brevo-sendinblue",
    "nome": "Brevo (ex-Sendinblue)",
    "categoria": "Marketing & Vendas",
    "descricao": "Plataforma all-in-one para automação de e-mails de marketing, SMS e mensagens WhatsApp.",
    "url": "https://app.brevo.com",
    "icone": "https://www.google.com/s2/favicons?domain=brevo.com&sz=128",
    "tags": [
      "brevo-sendinblue",
      "brevo (ex-sendinblue)",
      "brevo",
      "sendinblue",
      "email marketing",
      "sms",
      "whatsapp"
    ]
  },
  {
    "id": "klaviyo",
    "nome": "Klaviyo E-commerce Marketing",
    "categoria": "Marketing & Vendas",
    "descricao": "Automação de e-mail e SMS focada em e-commerce com segmentação preditiva avançada.",
    "url": "https://www.klaviyo.com/login",
    "icone": "https://www.google.com/s2/favicons?domain=klaviyo.com&sz=128",
    "tags": [
      "klaviyo",
      "klaviyo e-commerce marketing",
      "ecommerce",
      "email marketing",
      "segmentação"
    ]
  },
  {
    "id": "mailerlite",
    "nome": "MailerLite",
    "categoria": "Marketing & Vendas",
    "descricao": "Ferramenta intuitiva de e-mail marketing, criação de landing pages e newsletters.",
    "url": "https://www.mailerlite.com",
    "icone": "https://www.google.com/s2/favicons?domain=mailerlite.com&sz=128",
    "tags": [
      "mailerlite",
      "email marketing",
      "landing pages",
      "newsletters"
    ]
  },
  {
    "id": "convertkit",
    "nome": "Kit (ex-ConvertKit)",
    "categoria": "Marketing & Vendas",
    "descricao": "Plataforma de e-mail marketing e monetização feita para criadores de conteúdo e newsletters.",
    "url": "https://app.kit.com",
    "icone": "https://www.google.com/s2/favicons?domain=kit.com&sz=128",
    "tags": [
      "convertkit",
      "kit (ex-convertkit)",
      "kit",
      "newsletters",
      "criadores"
    ]
  },
  {
    "id": "moosend",
    "nome": "Moosend Marketing Automation",
    "categoria": "Marketing & Vendas",
    "descricao": "Automações visuais de e-mail marketing com rastreamento no site e relatórios em tempo real.",
    "url": "https://www.moosend.com",
    "icone": "https://www.google.com/s2/favicons?domain=moosend.com&sz=128",
    "tags": [
      "moosend",
      "moosend marketing automation",
      "email marketing",
      "automação"
    ]
  },
  {
    "id": "tiktok-ads",
    "nome": "TikTok Ads Manager",
    "categoria": "Marketing & Vendas",
    "descricao": "Crie e otimize campanhas de anúncios em vídeo na plataforma que mais cresce no mundo.",
    "url": "https://ads.tiktok.com",
    "icone": "https://www.google.com/s2/favicons?domain=tiktok.com&sz=128",
    "tags": [
      "tiktok-ads",
      "tiktok ads manager",
      "tiktok",
      "ads",
      "vídeo",
      "anúncios",
      "tráfego"
    ]
  },
  {
    "id": "leadlovers",
    "nome": "Leadlovers Automação",
    "categoria": "Marketing & Vendas",
    "descricao": "Plataforma brasileira de criação de páginas de captura, funis de e-mail e áreas de membros.",
    "url": "https://app.leadlovers.com",
    "icone": "https://www.google.com/s2/favicons?domain=leadlovers.com&sz=128",
    "tags": [
      "leadlovers",
      "leadlovers automação",
      "funis",
      "leads",
      "landing pages"
    ]
  },
  {
    "id": "exact-sales",
    "nome": "Exact Spotter (Exact Sales)",
    "categoria": "Marketing & Vendas",
    "descricao": "Qualificação avançada de leads e estruturação de pré-vendas (SDR) no modelo B2B.",
    "url": "https://app.exactsales.com.br",
    "icone": "https://www.google.com/s2/favicons?domain=exactsales.com.br&sz=128",
    "tags": [
      "exact-sales",
      "exact spotter (exact sales)",
      "exact sales",
      "sdr",
      "pré-vendas",
      "qualificação"
    ]
  },
  {
    "id": "reev-sales",
    "nome": "Reev Sales Engagement",
    "categoria": "Marketing & Vendas",
    "descricao": "Padronize e acelere o processo comercial com fluxos de cadência de ligações e e-mails.",
    "url": "https://app.reev.co",
    "icone": "https://www.google.com/s2/favicons?domain=reev.co&sz=128",
    "tags": [
      "reev-sales",
      "reev sales engagement",
      "reev",
      "cadência",
      "sdr",
      "outbound"
    ]
  },
  {
    "id": "intercom",
    "nome": "Intercom Engagement & Chat",
    "categoria": "Marketing & Vendas",
    "descricao": "Plataforma de mensagens ao cliente, onboarding interativo em produto e IA generativa Fin.",
    "url": "https://app.intercom.com",
    "icone": "https://www.google.com/s2/favicons?domain=intercom.com&sz=128",
    "tags": [
      "intercom",
      "intercom engagement & chat",
      "chat",
      "onboarding",
      "suporte",
      "ia"
    ]
  },
  {
    "id": "typeform",
    "nome": "Typeform",
    "categoria": "Marketing & Vendas",
    "descricao": "Formulários e pesquisas online conversacionais que garantem altíssima taxa de resposta.",
    "url": "https://admin.typeform.com",
    "icone": "https://www.google.com/s2/favicons?domain=typeform.com&sz=128",
    "tags": [
      "typeform",
      "formulários",
      "pesquisas",
      "conversão"
    ]
  },
  {
    "id": "chatgpt-openai",
    "nome": "ChatGPT Plus / Team",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Interface conversacional pioneira da OpenAI com modelos GPT-4o, geração de imagens e busca.",
    "url": "https://chatgpt.com",
    "icone": "https://www.google.com/s2/favicons?domain=openai.com&sz=128",
    "tags": [
      "chatgpt-openai",
      "chatgpt plus / team",
      "chatgpt",
      "openai",
      "gpt-4",
      "ia",
      "llm"
    ]
  },
  {
    "id": "claude-anthropic",
    "nome": "Claude AI",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Assistente de IA da Anthropic de última geração, excelente para análise textual e programação.",
    "url": "https://claude.ai",
    "icone": "https://www.google.com/s2/favicons?domain=anthropic.com&sz=128",
    "tags": [
      "claude-anthropic",
      "claude ai",
      "claude",
      "anthropic",
      "sonnet",
      "opus",
      "ia"
    ]
  },
  {
    "id": "google-gemini",
    "nome": "Google Gemini Advanced",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "IA multimodal do Google integrada ao ecossistema do Google Workspace com grande janela de contexto.",
    "url": "https://gemini.google.com",
    "icone": "https://www.google.com/s2/favicons?domain=google.com&sz=128",
    "tags": [
      "google-gemini",
      "google gemini advanced",
      "gemini",
      "google",
      "multimodal",
      "ia"
    ]
  },
  {
    "id": "microsoft-copilot",
    "nome": "Microsoft Copilot",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "IA corporativa integrada ao Windows, Edge e ferramentas do Microsoft 365.",
    "url": "https://copilot.microsoft.com",
    "icone": "https://www.google.com/s2/favicons?domain=microsoft.com&sz=128",
    "tags": [
      "microsoft-copilot",
      "microsoft copilot",
      "copilot",
      "microsoft",
      "ia",
      "office"
    ]
  },
  {
    "id": "perplexity-ai",
    "nome": "Perplexity AI Pro",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Mecanismo de resposta direta e busca impulsionado por IA com citações de fontes em tempo real.",
    "url": "https://www.perplexity.ai",
    "icone": "https://www.google.com/s2/favicons?domain=perplexity.ai&sz=128",
    "tags": [
      "perplexity-ai",
      "perplexity ai pro",
      "perplexity",
      "busca",
      "pesquisa",
      "ia"
    ]
  },
  {
    "id": "midjourney",
    "nome": "Midjourney Showcase",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Geração fotorrealista e conceitual de imagens artísticas via inteligência artificial generativa.",
    "url": "https://www.midjourney.com",
    "icone": "https://www.google.com/s2/favicons?domain=midjourney.com&sz=128",
    "tags": [
      "midjourney",
      "midjourney showcase",
      "imagens",
      "design",
      "ia"
    ]
  },
  {
    "id": "runway-gen",
    "nome": "Runway ML Gen-3",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Criação cinematográfica e edição avançada de vídeos com inteligência artificial generativa.",
    "url": "https://app.runwayml.com",
    "icone": "https://www.google.com/s2/favicons?domain=runwayml.com&sz=128",
    "tags": [
      "runway-gen",
      "runway ml gen-3",
      "runway",
      "vídeo",
      "gen-3",
      "ia"
    ]
  },
  {
    "id": "elevenlabs",
    "nome": "ElevenLabs Voice AI",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Vozes sintéticas hiper-realistas, clonagem de voz e conversão de texto em fala multilingue.",
    "url": "https://elevenlabs.io",
    "icone": "https://www.google.com/s2/favicons?domain=elevenlabs.io&sz=128",
    "tags": [
      "elevenlabs",
      "elevenlabs voice ai",
      "voz",
      "tts",
      "áudio",
      "ia"
    ]
  },
  {
    "id": "suno-ai",
    "nome": "Suno AI Music",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Geração de músicas completas com vocais, harmonia e instrumentos a partir de prompts de texto.",
    "url": "https://suno.com",
    "icone": "https://www.google.com/s2/favicons?domain=suno.com&sz=128",
    "tags": [
      "suno-ai",
      "suno ai music",
      "suno",
      "música",
      "áudio",
      "ia"
    ]
  },
  {
    "id": "synthesia",
    "nome": "Synthesia AI Avatars",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Criação de vídeos corporativos com avatares humanos realistas em mais de 120 idiomas.",
    "url": "https://app.synthesia.io",
    "icone": "https://www.google.com/s2/favicons?domain=synthesia.io&sz=128",
    "tags": [
      "synthesia",
      "synthesia ai avatars",
      "vídeo",
      "avatares",
      "treinamento"
    ]
  },
  {
    "id": "heygen",
    "nome": "HeyGen AI Video",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Produção de vídeos de vendas e localização de vídeos com sincronização labial perfeita.",
    "url": "https://app.heygen.com",
    "icone": "https://www.google.com/s2/favicons?domain=heygen.com&sz=128",
    "tags": [
      "heygen",
      "heygen ai video",
      "vídeo",
      "dublagem",
      "ia"
    ]
  },
  {
    "id": "huggingface",
    "nome": "Hugging Face Hub",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "A maior comunidade de modelos abertos de machine learning, datasets e demos interativos Space.",
    "url": "https://huggingface.co",
    "icone": "https://www.google.com/s2/favicons?domain=huggingface.co&sz=128",
    "tags": [
      "huggingface",
      "hugging face hub",
      "hugging face",
      "modelos",
      "open-source",
      "ia"
    ]
  },
  {
    "id": "github-copilot",
    "nome": "GitHub Copilot Hub",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Par de programação de IA que sugere linhas e blocos completos de código diretamente no IDE.",
    "url": "https://github.com/features/copilot",
    "icone": "https://www.google.com/s2/favicons?domain=github.com&sz=128",
    "tags": [
      "github-copilot",
      "github copilot hub",
      "github",
      "copilot",
      "código",
      "ia",
      "desenvolvimento"
    ]
  },
  {
    "id": "cursor-editor",
    "nome": "Cursor AI Editor",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "O editor de código feito para programação assistida por IA, baseado em VS Code.",
    "url": "https://www.cursor.com",
    "icone": "https://www.google.com/s2/favicons?domain=cursor.com&sz=128",
    "tags": [
      "cursor-editor",
      "cursor ai editor",
      "cursor",
      "editor",
      "ia",
      "código",
      "vscode"
    ]
  },
  {
    "id": "v0-dev",
    "nome": "v0 by Vercel",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Geração instantânea de interfaces web em React, Tailwind CSS e componentes modernos via IA.",
    "url": "https://v0.dev",
    "icone": "https://www.google.com/s2/favicons?domain=v0.dev&sz=128",
    "tags": [
      "v0-dev",
      "v0 by vercel",
      "v0",
      "vercel",
      "react",
      "tailwind",
      "ia"
    ]
  },
  {
    "id": "lovable-dev",
    "nome": "Lovable Dev",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Criação rápida de aplicações full-stack a partir de conversas e especificações em linguagem natural.",
    "url": "https://lovable.dev",
    "icone": "https://www.google.com/s2/favicons?domain=lovable.dev&sz=128",
    "tags": [
      "lovable-dev",
      "lovable dev",
      "lovable",
      "fullstack",
      "ia",
      "no-code"
    ]
  },
  {
    "id": "bolt-new",
    "nome": "Bolt.new StackBlitz",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Ambiente em navegador com containers WebContainers para criar, editar e rodar apps full-stack com IA.",
    "url": "https://bolt.new",
    "icone": "https://www.google.com/s2/favicons?domain=bolt.new&sz=128",
    "tags": [
      "bolt-new",
      "bolt.new stackblitz",
      "bolt",
      "stackblitz",
      "webcontainers",
      "ia"
    ]
  },
  {
    "id": "deepseek",
    "nome": "DeepSeek Chat",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Modelos de linguagem avançados com capacidades excepcionais em matemática, raciocínio e código.",
    "url": "https://chat.deepseek.com",
    "icone": "https://www.google.com/s2/favicons?domain=deepseek.com&sz=128",
    "tags": [
      "deepseek",
      "deepseek chat",
      "llm",
      "raciocínio",
      "código"
    ]
  },
  {
    "id": "mistral-chat",
    "nome": "Mistral Le Chat",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Interface oficial da Mistral AI com modelos eficientes e de código aberto como Mistral Large.",
    "url": "https://chat.mistral.ai",
    "icone": "https://www.google.com/s2/favicons?domain=mistral.ai&sz=128",
    "tags": [
      "mistral-chat",
      "mistral le chat",
      "mistral",
      "frança",
      "llm",
      "ia"
    ]
  },
  {
    "id": "groq-cloud",
    "nome": "Groq Cloud LPU",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Inferência de modelos de linguagem em altíssima velocidade em chips LPU dedicados.",
    "url": "https://console.groq.com",
    "icone": "https://www.google.com/s2/favicons?domain=groq.com&sz=128",
    "tags": [
      "groq-cloud",
      "groq cloud lpu",
      "groq",
      "lpu",
      "inferência",
      "rápido",
      "llm"
    ]
  },
  {
    "id": "replicate",
    "nome": "Replicate Cloud",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Execute modelos de IA open-source na nuvem através de uma API simples e escalável.",
    "url": "https://replicate.com",
    "icone": "https://www.google.com/s2/favicons?domain=replicate.com&sz=128",
    "tags": [
      "replicate",
      "replicate cloud",
      "api",
      "modelos",
      "nuvem"
    ]
  },
  {
    "id": "openrouter",
    "nome": "OpenRouter AI Hub",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Gateway unificado para acessar centenas de modelos de IA com roteamento inteligente de preços e quotas.",
    "url": "https://openrouter.ai",
    "icone": "https://www.google.com/s2/favicons?domain=openrouter.ai&sz=128",
    "tags": [
      "openrouter",
      "openrouter ai hub",
      "api",
      "gateway",
      "modelos"
    ]
  },
  {
    "id": "poe-quora",
    "nome": "Poe by Quora",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Acesse múltiplos bots e modelos líderes de IA (Claude, GPT-4, Mistral) em uma única assinatura.",
    "url": "https://poe.com",
    "icone": "https://www.google.com/s2/favicons?domain=poe.com&sz=128",
    "tags": [
      "poe-quora",
      "poe by quora",
      "poe",
      "quora",
      "bots",
      "multi-modelos"
    ]
  },
  {
    "id": "pinecone-console",
    "nome": "Pinecone Vector Database",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Banco de dados vetorial de alto desempenho para busca semântica e aplicações RAG com IA.",
    "url": "https://app.pinecone.io",
    "icone": "https://www.google.com/s2/favicons?domain=pinecone.io&sz=128",
    "tags": [
      "pinecone-console",
      "pinecone vector database",
      "pinecone",
      "vetorial",
      "rag",
      "embeddings"
    ]
  },
  {
    "id": "qdrant-cloud",
    "nome": "Qdrant Cloud",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Vector database open-source escrito em Rust para busca por similaridade ultrarrápida.",
    "url": "https://cloud.qdrant.io",
    "icone": "https://www.google.com/s2/favicons?domain=qdrant.tech&sz=128",
    "tags": [
      "qdrant-cloud",
      "qdrant cloud",
      "qdrant",
      "vetorial",
      "rust",
      "rag"
    ]
  },
  {
    "id": "weaviate-cloud",
    "nome": "Weaviate Cloud WCS",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Banco de dados vetorial nativo com suporte a busca híbrida (vetor + palavras-chave).",
    "url": "https://console.weaviate.cloud",
    "icone": "https://www.google.com/s2/favicons?domain=weaviate.io&sz=128",
    "tags": [
      "weaviate-cloud",
      "weaviate cloud wcs",
      "weaviate",
      "vetorial",
      "híbrido",
      "rag"
    ]
  },
  {
    "id": "langsmith",
    "nome": "LangSmith by LangChain",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Plataforma de depuração, testes, avaliação e monitoramento de agentes e pipelines de LLM.",
    "url": "https://smith.langchain.com",
    "icone": "https://www.google.com/s2/favicons?domain=langchain.com&sz=128",
    "tags": [
      "langsmith",
      "langsmith by langchain",
      "langchain",
      "agentes",
      "avaliação"
    ]
  },
  {
    "id": "wandb-ai",
    "nome": "Weights & Biases (W&B)",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Rastreamento de experimentos de machine learning, versionamento de datasets e avaliação de modelos.",
    "url": "https://wandb.ai/site",
    "icone": "https://www.google.com/s2/favicons?domain=wandb.ai&sz=128",
    "tags": [
      "wandb-ai",
      "weights & biases (w&b)",
      "wandb",
      "mlops",
      "experimentos",
      "treinamento"
    ]
  },
  {
    "id": "stability-ai",
    "nome": "Stability AI DreamStudio",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Console oficial para geração de mídia com modelos Stable Diffusion, SDXL e Stable Audio.",
    "url": "https://stability.ai",
    "icone": "https://www.google.com/s2/favicons?domain=stability.ai&sz=128",
    "tags": [
      "stability-ai",
      "stability ai dreamstudio",
      "stability",
      "stable diffusion",
      "imagens"
    ]
  },
  {
    "id": "krea-ai",
    "nome": "Krea AI Real-time",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Geração visual em tempo real e upscaling com inteligência artificial para designers e artistas.",
    "url": "https://www.krea.ai",
    "icone": "https://www.google.com/s2/favicons?domain=krea.ai&sz=128",
    "tags": [
      "krea-ai",
      "krea ai real-time",
      "krea",
      "tempo real",
      "upscale",
      "design"
    ]
  },
  {
    "id": "gamma-app",
    "nome": "Gamma App Presentations",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Crie apresentações de slides, páginas web e documentos profissionais gerados por IA em segundos.",
    "url": "https://gamma.app",
    "icone": "https://www.google.com/s2/favicons?domain=gamma.app&sz=128",
    "tags": [
      "gamma-app",
      "gamma app presentations",
      "gamma",
      "slides",
      "apresentações",
      "ia"
    ]
  },
  {
    "id": "tome-app",
    "nome": "Tome AI Storytelling",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Contação de histórias e criação de decks executivos dinâmicos impulsionados por inteligência artificial.",
    "url": "https://tome.app",
    "icone": "https://www.google.com/s2/favicons?domain=tome.app&sz=128",
    "tags": [
      "tome-app",
      "tome ai storytelling",
      "tome",
      "apresentações",
      "storytelling"
    ]
  },
  {
    "id": "descript-ai",
    "nome": "Descript Audio & Video",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Edite vídeos e podcasts tão facilmente quanto editar um documento de texto com IA.",
    "url": "https://web.descript.com",
    "icone": "https://www.google.com/s2/favicons?domain=descript.com&sz=128",
    "tags": [
      "descript-ai",
      "descript audio & video",
      "descript",
      "vídeo",
      "podcast",
      "transcrição"
    ]
  },
  {
    "id": "otter-ai",
    "nome": "Otter.ai Meeting Notes",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Transcrição automática de reuniões em tempo real, resumo de tópicos e planos de ação.",
    "url": "https://otter.ai",
    "icone": "https://www.google.com/s2/favicons?domain=otter.ai&sz=128",
    "tags": [
      "otter-ai",
      "otter.ai meeting notes",
      "otter",
      "reuniões",
      "transcrição",
      "atas"
    ]
  },
  {
    "id": "fireflies-ai",
    "nome": "Fireflies.ai Assistant",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Assistente de reunião que grava, transcreve e resume chamadas do Teams, Meet e Zoom.",
    "url": "https://app.fireflies.ai",
    "icone": "https://www.google.com/s2/favicons?domain=fireflies.ai&sz=128",
    "tags": [
      "fireflies-ai",
      "fireflies.ai assistant",
      "fireflies",
      "reuniões",
      "transcrição",
      "resumos"
    ]
  },
  {
    "id": "google-docs",
    "nome": "Google Documentos",
    "categoria": "Produtividade & Documentos",
    "descricao": "Crie e edite documentos de texto online com colaboração em tempo real e histórico de versões.",
    "url": "https://docs.google.com",
    "icone": "https://www.google.com/s2/favicons?domain=google.com&sz=128",
    "tags": [
      "google-docs",
      "google documentos",
      "google",
      "docs",
      "texto",
      "word",
      "documentos"
    ]
  },
  {
    "id": "google-sheets",
    "nome": "Google Planilhas",
    "categoria": "Produtividade & Documentos",
    "descricao": "Planilhas online colaborativas com fórmulas avançadas, gráficos dinâmicos e integrações.",
    "url": "https://sheets.google.com",
    "icone": "https://www.google.com/s2/favicons?domain=google.com&sz=128",
    "tags": [
      "google-sheets",
      "google planilhas",
      "google",
      "sheets",
      "planilhas",
      "excel",
      "dados"
    ]
  },
  {
    "id": "google-slides",
    "nome": "Google Apresentações",
    "categoria": "Produtividade & Documentos",
    "descricao": "Crie apresentações de slides modernas no navegador e compartilhe com sua equipe.",
    "url": "https://slides.google.com",
    "icone": "https://www.google.com/s2/favicons?domain=google.com&sz=128",
    "tags": [
      "google-slides",
      "google apresentações",
      "google",
      "slides",
      "apresentações",
      "powerpoint"
    ]
  },
  {
    "id": "google-forms",
    "nome": "Google Formulários",
    "categoria": "Produtividade & Documentos",
    "descricao": "Crie enquetes, pesquisas de satisfação e formulários de cadastro com respostas em planilhas.",
    "url": "https://forms.google.com",
    "icone": "https://www.google.com/s2/favicons?domain=google.com&sz=128",
    "tags": [
      "google-forms",
      "google formulários",
      "google",
      "forms",
      "pesquisas",
      "formulários"
    ]
  },
  {
    "id": "google-keep",
    "nome": "Google Keep Notas",
    "categoria": "Produtividade & Documentos",
    "descricao": "Capture pensamentos, listas de tarefas, fotos e áudios de forma rápida e sincronizada.",
    "url": "https://keep.google.com",
    "icone": "https://www.google.com/s2/favicons?domain=google.com&sz=128",
    "tags": [
      "google-keep",
      "google keep notas",
      "google",
      "keep",
      "notas",
      "lembretes"
    ]
  },
  {
    "id": "microsoft-word-web",
    "nome": "Microsoft Word Web",
    "categoria": "Produtividade & Documentos",
    "descricao": "O processador de texto padrão da indústria em versão moderna no navegador.",
    "url": "https://word.office.com",
    "icone": "https://www.google.com/s2/favicons?domain=office.com&sz=128",
    "tags": [
      "microsoft-word-web",
      "microsoft word web",
      "microsoft",
      "word",
      "documentos",
      "texto"
    ]
  },
  {
    "id": "microsoft-excel-web",
    "nome": "Microsoft Excel Web",
    "categoria": "Produtividade & Documentos",
    "descricao": "Cálculos matemáticos, tabelas dinâmicas e modelos financeiros complexos na nuvem.",
    "url": "https://excel.office.com",
    "icone": "https://www.google.com/s2/favicons?domain=office.com&sz=128",
    "tags": [
      "microsoft-excel-web",
      "microsoft excel web",
      "microsoft",
      "excel",
      "planilhas",
      "finanças"
    ]
  },
  {
    "id": "microsoft-powerpoint-web",
    "nome": "Microsoft PowerPoint Web",
    "categoria": "Produtividade & Documentos",
    "descricao": "Desenvolva apresentações visuais de impacto com modelos profissionais do Office.",
    "url": "https://powerpoint.office.com",
    "icone": "https://www.google.com/s2/favicons?domain=office.com&sz=128",
    "tags": [
      "microsoft-powerpoint-web",
      "microsoft powerpoint web",
      "microsoft",
      "powerpoint",
      "slides",
      "apresentação"
    ]
  },
  {
    "id": "microsoft-todo",
    "nome": "Microsoft To Do",
    "categoria": "Produtividade & Documentos",
    "descricao": "Planejador diário de tarefas com lista 'Meu Dia' integrado ao Outlook e Microsoft 365.",
    "url": "https://to-do.office.com",
    "icone": "https://www.google.com/s2/favicons?domain=office.com&sz=128",
    "tags": [
      "microsoft-todo",
      "microsoft to do",
      "microsoft",
      "todo",
      "tarefas",
      "planejador"
    ]
  },
  {
    "id": "microsoft-onenote",
    "nome": "Microsoft OneNote Web",
    "categoria": "Produtividade & Documentos",
    "descricao": "Caderno digital para organizar anotações, desenhos e atas de reuniões por seções.",
    "url": "https://www.onenote.com",
    "icone": "https://www.google.com/s2/favicons?domain=office.com&sz=128",
    "tags": [
      "microsoft-onenote",
      "microsoft onenote web",
      "microsoft",
      "onenote",
      "caderno",
      "anotações"
    ]
  },
  {
    "id": "miro-whiteboard",
    "nome": "Miro Collaborative Board",
    "categoria": "Produtividade & Documentos",
    "descricao": "Lousa digital infinita para brainstorming, diagramas de arquitetura, mapas mentais e workshops.",
    "url": "https://miro.com/login",
    "icone": "https://www.google.com/s2/favicons?domain=miro.com&sz=128",
    "tags": [
      "miro-whiteboard",
      "miro collaborative board",
      "miro",
      "whiteboard",
      "lousa",
      "brainstorm",
      "workshop"
    ]
  },
  {
    "id": "mural-co",
    "nome": "MURAL Collaboration",
    "categoria": "Produtividade & Documentos",
    "descricao": "Espaço de trabalho visual colaborativo para métodos ágeis, design thinking e dinâmicas.",
    "url": "https://app.mural.co",
    "icone": "https://www.google.com/s2/favicons?domain=mural.co&sz=128",
    "tags": [
      "mural-co",
      "mural collaboration",
      "mural",
      "whiteboard",
      "design thinking",
      "agile"
    ]
  },
  {
    "id": "lucidchart",
    "nome": "Lucidchart Diagrams",
    "categoria": "Produtividade & Documentos",
    "descricao": "Criação de fluxogramas profissionais, diagramas de rede, processos BPMN e wireframes.",
    "url": "https://lucid.app",
    "icone": "https://www.google.com/s2/favicons?domain=lucid.co&sz=128",
    "tags": [
      "lucidchart",
      "lucidchart diagrams",
      "fluxogramas",
      "diagramas",
      "processos"
    ]
  },
  {
    "id": "draw-io",
    "nome": "Diagrams.net (draw.io)",
    "categoria": "Produtividade & Documentos",
    "descricao": "Ferramenta gratuita e segura para desenhar diagramas e fluxos com salvamento no Google Drive ou local.",
    "url": "https://app.diagrams.net",
    "icone": "https://www.google.com/s2/favicons?domain=diagrams.net&sz=128",
    "tags": [
      "draw-io",
      "diagrams.net (draw.io)",
      "draw.io",
      "diagramas",
      "grátis",
      "redes"
    ]
  },
  {
    "id": "excalidraw",
    "nome": "Excalidraw Virtual Board",
    "categoria": "Produtividade & Documentos",
    "descricao": "Lousa virtual com estilo de desenho à mão livre para protótipos e diagramas rápidos.",
    "url": "https://excalidraw.com",
    "icone": "https://www.google.com/s2/favicons?domain=excalidraw.com&sz=128",
    "tags": [
      "excalidraw",
      "excalidraw virtual board",
      "whiteboard",
      "desenho",
      "diagramas"
    ]
  },
  {
    "id": "whimsical",
    "nome": "Whimsical Workspace",
    "categoria": "Produtividade & Documentos",
    "descricao": "Fluxogramas, wireframes, mapas mentais e documentos visuais com design limpo e rápido.",
    "url": "https://whimsical.com",
    "icone": "https://www.google.com/s2/favicons?domain=whimsical.com&sz=128",
    "tags": [
      "whimsical",
      "whimsical workspace",
      "wireframes",
      "mapas mentais",
      "fluxos"
    ]
  },
  {
    "id": "obsidian-sync",
    "nome": "Obsidian Web & Sync",
    "categoria": "Produtividade & Documentos",
    "descricao": "A base de conhecimento pessoal que constrói um segundo cérebro em arquivos Markdown.",
    "url": "https://obsidian.md",
    "icone": "https://www.google.com/s2/favicons?domain=obsidian.md&sz=128",
    "tags": [
      "obsidian-sync",
      "obsidian web & sync",
      "obsidian",
      "notas",
      "markdown",
      "segundo cérebro"
    ]
  },
  {
    "id": "evernote-web",
    "nome": "Evernote Web",
    "categoria": "Produtividade & Documentos",
    "descricao": "Lembre-se de tudo: salve notas, páginas da web, PDFs e documentos de trabalho importantes.",
    "url": "https://www.evernote.com/Login.action",
    "icone": "https://www.google.com/s2/favicons?domain=evernote.com&sz=128",
    "tags": [
      "evernote-web",
      "evernote web",
      "evernote",
      "notas",
      "documentos",
      "web clipper"
    ]
  },
  {
    "id": "todoist",
    "nome": "Todoist Task Manager",
    "categoria": "Produtividade & Documentos",
    "descricao": "Organize seu trabalho e sua vida com um dos gerenciadores de tarefas mais premiados do mundo.",
    "url": "https://app.todoist.com",
    "icone": "https://www.google.com/s2/favicons?domain=todoist.com&sz=128",
    "tags": [
      "todoist",
      "todoist task manager",
      "tarefas",
      "organização",
      "produtividade"
    ]
  },
  {
    "id": "ticktick",
    "nome": "TickTick Tasks & Habits",
    "categoria": "Produtividade & Documentos",
    "descricao": "Lista de tarefas, controle de hábitos e timer Pomodoro integrados para foco diário.",
    "url": "https://ticktick.com",
    "icone": "https://www.google.com/s2/favicons?domain=ticktick.com&sz=128",
    "tags": [
      "ticktick",
      "ticktick tasks & habits",
      "pomodoro",
      "hábitos",
      "tarefas"
    ]
  },
  {
    "id": "loom-video",
    "nome": "Loom Video Messaging",
    "categoria": "Produtividade & Documentos",
    "descricao": "Grave vídeos rápidos de tela e webcam para comunicação assíncrona com sua equipe e clientes.",
    "url": "https://www.loom.com/login",
    "icone": "https://www.google.com/s2/favicons?domain=loom.com&sz=128",
    "tags": [
      "loom-video",
      "loom video messaging",
      "loom",
      "vídeo",
      "gravação",
      "assíncrono"
    ]
  },
  {
    "id": "vidyard",
    "nome": "Vidyard Video for Business",
    "categoria": "Produtividade & Documentos",
    "descricao": "Vídeos personalizados de vendas, demonstrações de produtos e integração com CRM.",
    "url": "https://www.vidyard.com",
    "icone": "https://www.google.com/s2/favicons?domain=vidyard.com&sz=128",
    "tags": [
      "vidyard",
      "vidyard video for business",
      "vendas",
      "vídeo",
      "demo"
    ]
  },
  {
    "id": "pocket-save",
    "nome": "Pocket by Mozilla",
    "categoria": "Produtividade & Documentos",
    "descricao": "Salve artigos, notícias e tutoriais da internet para ler com tranquilidade quando quiser.",
    "url": "https://getpocket.com",
    "icone": "https://www.google.com/s2/favicons?domain=getpocket.com&sz=128",
    "tags": [
      "pocket-save",
      "pocket by mozilla",
      "pocket",
      "leitura",
      "artigos",
      "favoritos"
    ]
  },
  {
    "id": "feedly",
    "nome": "Feedly RSS News",
    "categoria": "Produtividade & Documentos",
    "descricao": "Acompanhe todos os blogs de tecnologia, notícias de segurança e tendências de mercado em um só feed.",
    "url": "https://feedly.com",
    "icone": "https://www.google.com/s2/favicons?domain=feedly.com&sz=128",
    "tags": [
      "feedly",
      "feedly rss news",
      "rss",
      "notícias",
      "feeds"
    ]
  },
  {
    "id": "craft-docs",
    "nome": "Craft Docs Workspace",
    "categoria": "Produtividade & Documentos",
    "descricao": "Editor de documentos visuais refinado para relatórios executivos e apresentações estruturadas.",
    "url": "https://craft.do",
    "icone": "https://www.google.com/s2/favicons?domain=craft.do&sz=128",
    "tags": [
      "craft-docs",
      "craft docs workspace",
      "craft",
      "docs",
      "documentos",
      "design"
    ]
  },
  {
    "id": "capacities-app",
    "nome": "Capacities Studio",
    "categoria": "Produtividade & Documentos",
    "descricao": "Gerenciamento de informações baseado em objetos para anotações contextuais e estruturadas.",
    "url": "https://capacities.io",
    "icone": "https://www.google.com/s2/favicons?domain=capacities.io&sz=128",
    "tags": [
      "capacities-app",
      "capacities studio",
      "capacities",
      "notas",
      "pkms",
      "objetos"
    ]
  },
  {
    "id": "logseq",
    "nome": "Logseq Knowledge Graph",
    "categoria": "Produtividade & Documentos",
    "descricao": "Plataforma focada em privacidade para diários reflexivos, outline e grafos de conhecimento.",
    "url": "https://logseq.com",
    "icone": "https://www.google.com/s2/favicons?domain=logseq.com&sz=128",
    "tags": [
      "logseq",
      "logseq knowledge graph",
      "grafo",
      "notas",
      "privacidade"
    ]
  },
  {
    "id": "freeconferencecall",
    "nome": "FreeConferenceCall",
    "categoria": "Produtividade & Documentos",
    "descricao": "Serviço de audioconferência e reuniões virtuais sem custo para grandes audiências.",
    "url": "https://www.freeconferencecall.com",
    "icone": "https://www.google.com/s2/favicons?domain=freeconferencecall.com&sz=128",
    "tags": [
      "freeconferencecall",
      "audioconferência",
      "chamadas",
      "reuniões"
    ]
  },
  {
    "id": "cal-com",
    "nome": "Cal.com Scheduling",
    "categoria": "Produtividade & Documentos",
    "descricao": "Infraestrutura de agendamento de reuniões open-source com links personalizáveis.",
    "url": "https://app.cal.com",
    "icone": "https://www.google.com/s2/favicons?domain=cal.com&sz=128",
    "tags": [
      "cal-com",
      "cal.com scheduling",
      "cal",
      "agendamento",
      "calendário",
      "reuniões"
    ]
  },
  {
    "id": "doodle-scheduling",
    "nome": "Doodle Polls",
    "categoria": "Produtividade & Documentos",
    "descricao": "Encontre rapidamente o melhor dia e horário comum para reuniões com vários participantes.",
    "url": "https://doodle.com",
    "icone": "https://www.google.com/s2/favicons?domain=doodle.com&sz=128",
    "tags": [
      "doodle-scheduling",
      "doodle polls",
      "doodle",
      "enquetes",
      "horários",
      "reuniões"
    ]
  },
  {
    "id": "figma-app",
    "nome": "Figma Design & Jam",
    "categoria": "Design & Criatividade",
    "descricao": "A ferramenta líder mundial em design de interfaces (UI), prototipagem e design systems colaborativos.",
    "url": "https://www.figma.com/login",
    "icone": "https://www.google.com/s2/favicons?domain=figma.com&sz=128",
    "tags": [
      "figma-app",
      "figma design & jam",
      "figma",
      "ui",
      "ux",
      "design",
      "prototipagem",
      "figjam"
    ]
  },
  {
    "id": "canva-pro",
    "nome": "Canva",
    "categoria": "Design & Criatividade",
    "descricao": "Plataforma intuitiva para criar artes para redes sociais, apresentações, folders e banners visuais.",
    "url": "https://www.canva.com/login",
    "icone": "https://www.google.com/s2/favicons?domain=canva.com&sz=128",
    "tags": [
      "canva-pro",
      "canva",
      "artes",
      "banners",
      "design",
      "redes"
    ]
  },
  {
    "id": "adobe-creative-cloud",
    "nome": "Adobe Creative Cloud",
    "categoria": "Design & Criatividade",
    "descricao": "Central de aplicativos Adobe: Photoshop, Illustrator, InDesign, Premiere Pro e After Effects.",
    "url": "https://creativecloud.adobe.com",
    "icone": "https://www.google.com/s2/favicons?domain=adobe.com&sz=128",
    "tags": [
      "adobe-creative-cloud",
      "adobe creative cloud",
      "adobe",
      "photoshop",
      "illustrator",
      "design"
    ]
  },
  {
    "id": "adobe-express",
    "nome": "Adobe Express",
    "categoria": "Design & Criatividade",
    "descricao": "Criação rápida de conteúdo multimídia com recursos do Photoshop e templates de alto nível.",
    "url": "https://express.adobe.com",
    "icone": "https://www.google.com/s2/favicons?domain=adobe.com&sz=128",
    "tags": [
      "adobe-express",
      "adobe express",
      "adobe",
      "express",
      "templates",
      "mídias"
    ]
  },
  {
    "id": "framer-web",
    "nome": "Framer Interactive Sites",
    "categoria": "Design & Criatividade",
    "descricao": "Construa sites interativos impressionantes com efeitos 3D e animações diretamente do canvas.",
    "url": "https://www.framer.com",
    "icone": "https://www.google.com/s2/favicons?domain=framer.com&sz=128",
    "tags": [
      "framer-web",
      "framer interactive sites",
      "framer",
      "sites",
      "landing pages",
      "design"
    ]
  },
  {
    "id": "webflow",
    "nome": "Webflow Visual Dev",
    "categoria": "Design & Criatividade",
    "descricao": "Desenvolvimento visual de sites com controle completo sobre HTML5, CSS3 e banco de dados CMS.",
    "url": "https://webflow.com/dashboard",
    "icone": "https://www.google.com/s2/favicons?domain=webflow.com&sz=128",
    "tags": [
      "webflow",
      "webflow visual dev",
      "cms",
      "sites",
      "no-code",
      "web"
    ]
  },
  {
    "id": "penpot",
    "nome": "Penpot Open Source Design",
    "categoria": "Design & Criatividade",
    "descricao": "A alternativa open-source ao Figma nativa em SVG para designers e desenvolvedores.",
    "url": "https://design.penpot.app",
    "icone": "https://www.google.com/s2/favicons?domain=penpot.app&sz=128",
    "tags": [
      "penpot",
      "penpot open source design",
      "svg",
      "open-source",
      "ui",
      "ux"
    ]
  },
  {
    "id": "spline-3d",
    "nome": "Spline 3D Design",
    "categoria": "Design & Criatividade",
    "descricao": "Criação e exportação de objetos e animações interativas 3D para páginas web modernas.",
    "url": "https://app.spline.design",
    "icone": "https://www.google.com/s2/favicons?domain=spline.design&sz=128",
    "tags": [
      "spline-3d",
      "spline 3d design",
      "spline",
      "3d",
      "animação",
      "web"
    ]
  },
  {
    "id": "sketch-cloud",
    "nome": "Sketch Cloud",
    "categoria": "Design & Criatividade",
    "descricao": "Espaço de trabalho na nuvem para colaboração em interfaces e componentes desenhados no Sketch.",
    "url": "https://www.sketch.com",
    "icone": "https://www.google.com/s2/favicons?domain=sketch.com&sz=128",
    "tags": [
      "sketch-cloud",
      "sketch cloud",
      "sketch",
      "ui",
      "design",
      "mac"
    ]
  },
  {
    "id": "dribbble",
    "nome": "Dribbble Inspiration",
    "categoria": "Design & Criatividade",
    "descricao": "A maior vitrine de inspiração de designers do mundo com portfólios de UI, ilustrações e branding.",
    "url": "https://dribbble.com",
    "icone": "https://www.google.com/s2/favicons?domain=dribbble.com&sz=128",
    "tags": [
      "dribbble",
      "dribbble inspiration",
      "portfólio",
      "inspiração",
      "ui",
      "design"
    ]
  },
  {
    "id": "behance",
    "nome": "Behance by Adobe",
    "categoria": "Design & Criatividade",
    "descricao": "Rede social global para compartilhar e descobrir projetos criativos de fotografia e design.",
    "url": "https://www.behance.net",
    "icone": "https://www.google.com/s2/favicons?domain=behance.net&sz=128",
    "tags": [
      "behance",
      "behance by adobe",
      "adobe",
      "portfólio",
      "criativo"
    ]
  },
  {
    "id": "unsplash",
    "nome": "Unsplash Stock Photos",
    "categoria": "Design & Criatividade",
    "descricao": "Biblioteca com milhões de fotografias de altíssima resolução gratuitas para uso comercial.",
    "url": "https://unsplash.com",
    "icone": "https://www.google.com/s2/favicons?domain=unsplash.com&sz=128",
    "tags": [
      "unsplash",
      "unsplash stock photos",
      "fotos",
      "stock",
      "imagens"
    ]
  },
  {
    "id": "pexels",
    "nome": "Pexels Free Stock",
    "categoria": "Design & Criatividade",
    "descricao": "Banco de fotos e vídeos gratuitos de alta qualidade fornecidos por criadores talentosos.",
    "url": "https://www.pexels.com",
    "icone": "https://www.google.com/s2/favicons?domain=pexels.com&sz=128",
    "tags": [
      "pexels",
      "pexels free stock",
      "vídeos",
      "fotos",
      "stock"
    ]
  },
  {
    "id": "freepik",
    "nome": "Freepik Vector Assets",
    "categoria": "Design & Criatividade",
    "descricao": "Milhões de vetores gráficos, fotos em alta, arquivos PSD e ilustrações para criativos.",
    "url": "https://www.freepik.com",
    "icone": "https://www.google.com/s2/favicons?domain=freepik.com&sz=128",
    "tags": [
      "freepik",
      "freepik vector assets",
      "vetores",
      "psd",
      "ilustrações"
    ]
  },
  {
    "id": "envato-elements",
    "nome": "Envato Elements",
    "categoria": "Design & Criatividade",
    "descricao": "Assinatura ilimitada de templates para vídeo, faixas de áudio, fontes e modelos 3D.",
    "url": "https://elements.envato.com",
    "icone": "https://www.google.com/s2/favicons?domain=envato.com&sz=128",
    "tags": [
      "envato-elements",
      "envato elements",
      "envato",
      "templates",
      "áudio",
      "fontes"
    ]
  },
  {
    "id": "flaticon",
    "nome": "Flaticon Vector Icons",
    "categoria": "Design & Criatividade",
    "descricao": "O maior banco de dados de ícones vetoriais personalizáveis em formatos SVG, PNG e EPS.",
    "url": "https://www.flaticon.com",
    "icone": "https://www.google.com/s2/favicons?domain=flaticon.com&sz=128",
    "tags": [
      "flaticon",
      "flaticon vector icons",
      "ícones",
      "svg",
      "vetores"
    ]
  },
  {
    "id": "font-awesome",
    "nome": "Font Awesome Icons",
    "categoria": "Design & Criatividade",
    "descricao": "O conjunto de ícones mais popular da web para desenvolvedores front-end e web designers.",
    "url": "https://fontawesome.com",
    "icone": "https://www.google.com/s2/favicons?domain=fontawesome.com&sz=128",
    "tags": [
      "font-awesome",
      "font awesome icons",
      "fontawesome",
      "ícones",
      "web",
      "css"
    ]
  },
  {
    "id": "google-fonts",
    "nome": "Google Fonts",
    "categoria": "Design & Criatividade",
    "descricao": "Biblioteca aberta de fontes tipográficas e ícones de interface otimizados para a web.",
    "url": "https://fonts.google.com",
    "icone": "https://www.google.com/s2/favicons?domain=google.com&sz=128",
    "tags": [
      "google-fonts",
      "google fonts",
      "google",
      "fontes",
      "tipografia",
      "design"
    ]
  },
  {
    "id": "coolors",
    "nome": "Coolors Palette Generator",
    "categoria": "Design & Criatividade",
    "descricao": "Gerador ultrarrápido de paletas de cores harmoniosas para marcas, sites e identidades visuais.",
    "url": "https://coolors.co",
    "icone": "https://www.google.com/s2/favicons?domain=coolors.co&sz=128",
    "tags": [
      "coolors",
      "coolors palette generator",
      "cores",
      "paleta",
      "design"
    ]
  },
  {
    "id": "mobbin-ui",
    "nome": "Mobbin Mobile Patterns",
    "categoria": "Design & Criatividade",
    "descricao": "A maior biblioteca de referências e fluxos reais de aplicativos iOS e Android do mundo.",
    "url": "https://mobbin.com",
    "icone": "https://www.google.com/s2/favicons?domain=mobbin.com&sz=128",
    "tags": [
      "mobbin-ui",
      "mobbin mobile patterns",
      "mobbin",
      "mobile",
      "patterns",
      "ui",
      "ux"
    ]
  },
  {
    "id": "lottiefiles",
    "nome": "LottieFiles Animations",
    "categoria": "Design & Criatividade",
    "descricao": "Plataforma de animações leves em formato JSON Lottie prontas para apps e páginas web.",
    "url": "https://lottiefiles.com",
    "icone": "https://www.google.com/s2/favicons?domain=lottiefiles.com&sz=128",
    "tags": [
      "lottiefiles",
      "lottiefiles animations",
      "lottie",
      "animações",
      "json",
      "mobile"
    ]
  },
  {
    "id": "capcut-web",
    "nome": "CapCut Video Editor Online",
    "categoria": "Design & Criatividade",
    "descricao": "Editor de vídeos no navegador com legendas automáticas, efeitos de transição e trilhas sonoras.",
    "url": "https://www.capcut.com",
    "icone": "https://www.google.com/s2/favicons?domain=capcut.com&sz=128",
    "tags": [
      "capcut-web",
      "capcut video editor online",
      "capcut",
      "vídeo",
      "edição",
      "reels",
      "tiktok"
    ]
  },
  {
    "id": "clipchamp-microsoft",
    "nome": "Microsoft Clipchamp",
    "categoria": "Design & Criatividade",
    "descricao": "Editor de vídeo intuitivo com gravação de tela e áudio inteligente integrado ao Windows.",
    "url": "https://app.clipchamp.com",
    "icone": "https://www.google.com/s2/favicons?domain=clipchamp.com&sz=128",
    "tags": [
      "clipchamp-microsoft",
      "microsoft clipchamp",
      "clipchamp",
      "microsoft",
      "vídeo",
      "edição"
    ]
  },
  {
    "id": "photopea",
    "nome": "Photopea Advanced Web Editor",
    "categoria": "Design & Criatividade",
    "descricao": "Editor gráfico gratuito no navegador compatível com arquivos Photoshop PSD, AI, XD e Sketch.",
    "url": "https://www.photopea.com",
    "icone": "https://www.google.com/s2/favicons?domain=photopea.com&sz=128",
    "tags": [
      "photopea",
      "photopea advanced web editor",
      "psd",
      "photoshop",
      "editor",
      "grátis"
    ]
  },
  {
    "id": "remove-bg",
    "nome": "remove.bg Background Eraser",
    "categoria": "Design & Criatividade",
    "descricao": "Remova o fundo de qualquer foto em 5 segundos automaticamente com inteligência artificial.",
    "url": "https://www.remove.bg",
    "icone": "https://www.google.com/s2/favicons?domain=remove.bg&sz=128",
    "tags": [
      "remove-bg",
      "remove.bg background eraser",
      "remove.bg",
      "remover fundo",
      "recorte",
      "fotos"
    ]
  },
  {
    "id": "tinypng",
    "nome": "TinyPNG Image Compressor",
    "categoria": "Design & Criatividade",
    "descricao": "Compressão inteligente de imagens WebP, PNG e JPEG para deixar sites mais rápidos.",
    "url": "https://tinypng.com",
    "icone": "https://www.google.com/s2/favicons?domain=tinypng.com&sz=128",
    "tags": [
      "tinypng",
      "tinypng image compressor",
      "otimização",
      "compressão",
      "imagens"
    ]
  },
  {
    "id": "vectorpea",
    "nome": "Vectorpea Vector Editor",
    "categoria": "Design & Criatividade",
    "descricao": "Editor vetorial gratuito no navegador para arquivos SVG e Illustrator AI sem instalação.",
    "url": "https://www.vectorpea.com",
    "icone": "https://www.google.com/s2/favicons?domain=vectorpea.com&sz=128",
    "tags": [
      "vectorpea",
      "vectorpea vector editor",
      "vetores",
      "svg",
      "ai"
    ]
  },
  {
    "id": "icons8",
    "nome": "Icons8 Graphics & Assets",
    "categoria": "Design & Criatividade",
    "descricao": "Pacotes consistentes de ícones, ilustrações 3D, fotos recortadas e músicas livres de royalties.",
    "url": "https://icons8.com",
    "icone": "https://www.google.com/s2/favicons?domain=icons8.com&sz=128",
    "tags": [
      "icons8",
      "icons8 graphics & assets",
      "ícones",
      "3d",
      "ilustrações"
    ]
  },
  {
    "id": "cleanpng",
    "nome": "CleanPNG Transparent Images",
    "categoria": "Design & Criatividade",
    "descricao": "Coleção de imagens em formato PNG com fundo transparente prontas para colagens e artes.",
    "url": "https://www.cleanpng.com",
    "icone": "https://www.google.com/s2/favicons?domain=cleanpng.com&sz=128",
    "tags": [
      "cleanpng",
      "cleanpng transparent images",
      "png",
      "transparente",
      "recortes",
      "imagens"
    ]
  },
  {
    "id": "screely",
    "nome": "Screely Mockups",
    "categoria": "Design & Criatividade",
    "descricao": "Transforme capturas de tela comuns em mockups atraentes com janelas de navegador elegantes.",
    "url": "https://www.screely.com",
    "icone": "https://www.google.com/s2/favicons?domain=screely.com&sz=128",
    "tags": [
      "screely",
      "screely mockups",
      "mockups",
      "prints",
      "telas"
    ]
  },
  {
    "id": "d4sign",
    "nome": "D4Sign Assinatura Digital",
    "categoria": "Jurídico & Compliance",
    "descricao": "Plataforma de gestão de documentos com autenticação via Pix, biometria e WhatsApp.",
    "url": "https://secure.d4sign.com.br",
    "icone": "https://www.google.com/s2/favicons?domain=d4sign.com.br&sz=128",
    "tags": [
      "d4sign",
      "d4sign assinatura digital",
      "assinatura",
      "documentos",
      "biometria"
    ]
  },
  {
    "id": "zapsign",
    "nome": "ZapSign Assinaturas",
    "categoria": "Jurídico & Compliance",
    "descricao": "Colete assinaturas em contratos diretamente pelo WhatsApp em menos de 1 minuto.",
    "url": "https://app.zapsign.co",
    "icone": "https://www.google.com/s2/favicons?domain=zapsign.co&sz=128",
    "tags": [
      "zapsign",
      "zapsign assinaturas",
      "whatsapp",
      "assinatura",
      "contratos"
    ]
  },
  {
    "id": "autentique",
    "nome": "Autentique Documentos",
    "categoria": "Jurídico & Compliance",
    "descricao": "Assinatura de contratos ilimitada com carimbo do tempo e segurança criptográfica.",
    "url": "https://www.autentique.com.br",
    "icone": "https://www.google.com/s2/favicons?domain=autentique.com.br&sz=128",
    "tags": [
      "autentique",
      "autentique documentos",
      "assinatura",
      "documentos",
      "grátis"
    ]
  },
  {
    "id": "contraktor",
    "nome": "Contraktor CLM",
    "categoria": "Jurídico & Compliance",
    "descricao": "Gestão do ciclo de vida de contratos (CLM) desde a minuta e negociação até o pós-assinatura.",
    "url": "https://app.contraktor.com.br",
    "icone": "https://www.google.com/s2/favicons?domain=contraktor.com.br&sz=128",
    "tags": [
      "contraktor",
      "contraktor clm",
      "clm",
      "contratos",
      "ciclo de vida"
    ]
  },
  {
    "id": "projuris-adv",
    "nome": "Projuris para Escritórios",
    "categoria": "Jurídico & Compliance",
    "descricao": "Software jurídico completo para controle de processos, prazos judiciais e honorários.",
    "url": "https://app.projuris.com.br",
    "icone": "https://www.google.com/s2/favicons?domain=projuris.com.br&sz=128",
    "tags": [
      "projuris-adv",
      "projuris para escritórios",
      "projuris",
      "processos",
      "prazos",
      "jurídico"
    ]
  },
  {
    "id": "projuris-empresas",
    "nome": "Projuris Empresas",
    "categoria": "Jurídico & Compliance",
    "descricao": "Gestão de departamentos jurídicos corporativos, contencioso de massa e governança.",
    "url": "https://www.projuris.com.br",
    "icone": "https://www.google.com/s2/favicons?domain=projuris.com.br&sz=128",
    "tags": [
      "projuris-empresas",
      "projuris empresas",
      "projuris",
      "corporativo",
      "contencioso",
      "compliance"
    ]
  },
  {
    "id": "astrea-aurum",
    "nome": "Astrea Software Jurídico",
    "categoria": "Jurídico & Compliance",
    "descricao": "Automação de publicações nos diários oficiais, agenda de audiências e alertas de prazos.",
    "url": "https://app.astrea.net.br",
    "icone": "https://www.google.com/s2/favicons?domain=astrea.net.br&sz=128",
    "tags": [
      "astrea-aurum",
      "astrea software jurídico",
      "astrea",
      "aurum",
      "diário oficial",
      "prazos",
      "processos"
    ]
  },
  {
    "id": "advbox",
    "nome": "ADVBOX Gestão Jurídica",
    "categoria": "Jurídico & Compliance",
    "descricao": "Software para escritórios de advocacia digitais com método Taskscore e produtividade jurídica.",
    "url": "https://app.advbox.com.br",
    "icone": "https://www.google.com/s2/favicons?domain=advbox.com.br&sz=128",
    "tags": [
      "advbox",
      "advbox gestão jurídica",
      "advocacia",
      "processos",
      "tarefas"
    ]
  },
  {
    "id": "saj-adv",
    "nome": "SAJ ADV",
    "categoria": "Jurídico & Compliance",
    "descricao": "Sistema de gestão para escritórios de advocacia com inteligência artificial para captura de intimações.",
    "url": "https://sajadv.com.br",
    "icone": "https://www.google.com/s2/favicons?domain=sajadv.com.br&sz=128",
    "tags": [
      "saj-adv",
      "saj adv",
      "intimações",
      "processos",
      "oab"
    ]
  },
  {
    "id": "jusbrasil-pro",
    "nome": "Jusbrasil Pro",
    "categoria": "Jurídico & Compliance",
    "descricao": "Monitoramento em tempo real de processos em todos os tribunais de justiça do Brasil.",
    "url": "https://www.jusbrasil.com.br/login",
    "icone": "https://www.google.com/s2/favicons?domain=jusbrasil.com.br&sz=128",
    "tags": [
      "jusbrasil-pro",
      "jusbrasil pro",
      "jusbrasil",
      "processos",
      "tribunais",
      "diários"
    ]
  },
  {
    "id": "onetrust-privacy",
    "nome": "OneTrust Privacy & LGPD",
    "categoria": "Jurídico & Compliance",
    "descricao": "Líder global em governança de privacidade, conformidade com LGPD/GDPR e gestão de cookies.",
    "url": "https://app.onetrust.com",
    "icone": "https://www.google.com/s2/favicons?domain=onetrust.com&sz=128",
    "tags": [
      "onetrust-privacy",
      "onetrust privacy & lgpd",
      "onetrust",
      "lgpd",
      "gdpr",
      "privacidade",
      "cookies"
    ]
  },
  {
    "id": "vanta-compliance",
    "nome": "Vanta Automated Security",
    "categoria": "Jurídico & Compliance",
    "descricao": "Automatize a conformidade contínua para certificações SOC 2, ISO 27001, HIPAA e PCI DSS.",
    "url": "https://app.vanta.com",
    "icone": "https://www.google.com/s2/favicons?domain=vanta.com&sz=128",
    "tags": [
      "vanta-compliance",
      "vanta automated security",
      "vanta",
      "soc 2",
      "iso 27001",
      "compliance"
    ]
  },
  {
    "id": "drata-compliance",
    "nome": "Drata Compliance Cloud",
    "categoria": "Jurídico & Compliance",
    "descricao": "Plataforma de segurança que automatiza evidências e auditorias de conformidade com SOC 2 e ISO.",
    "url": "https://app.drata.com",
    "icone": "https://www.google.com/s2/favicons?domain=drata.com&sz=128",
    "tags": [
      "drata-compliance",
      "drata compliance cloud",
      "drata",
      "auditoria",
      "soc 2",
      "iso 27001"
    ]
  },
  {
    "id": "secureframe",
    "nome": "Secureframe",
    "categoria": "Jurídico & Compliance",
    "descricao": "Automação completa de conformidade de segurança da informação e governança de riscos.",
    "url": "https://app.secureframe.com",
    "icone": "https://www.google.com/s2/favicons?domain=secureframe.com&sz=128",
    "tags": [
      "secureframe",
      "segurança",
      "compliance",
      "riscos"
    ]
  },
  {
    "id": "sprinto-compliance",
    "nome": "Sprinto Security Compliance",
    "categoria": "Jurídico & Compliance",
    "descricao": "Monitoramento contínuo de controles de segurança para empresas de tecnologia em nuvem.",
    "url": "https://app.sprinto.com",
    "icone": "https://www.google.com/s2/favicons?domain=sprinto.com&sz=128",
    "tags": [
      "sprinto-compliance",
      "sprinto security compliance",
      "sprinto",
      "soc 2",
      "iso",
      "cloud"
    ]
  },
  {
    "id": "ironclad-clm",
    "nome": "Ironclad Digital Contracting",
    "categoria": "Jurídico & Compliance",
    "descricao": "Plataforma moderna de gestão de contratos desenhada para departamentos jurídicos de ponta.",
    "url": "https://ironcladapp.com",
    "icone": "https://www.google.com/s2/favicons?domain=ironcladapp.com&sz=128",
    "tags": [
      "ironclad-clm",
      "ironclad digital contracting",
      "ironclad",
      "clm",
      "contratos",
      "jurídico"
    ]
  },
  {
    "id": "adobesign",
    "nome": "Adobe Acrobat Sign",
    "categoria": "Jurídico & Compliance",
    "descricao": "Solução corporativa confiável da Adobe para assinaturas digitais seguras e fluxos de aprovação.",
    "url": "https://secure.echosign.com",
    "icone": "https://www.google.com/s2/favicons?domain=adobe.com&sz=128",
    "tags": [
      "adobesign",
      "adobe acrobat sign",
      "adobe",
      "sign",
      "assinatura",
      "documentos"
    ]
  },
  {
    "id": "diligent-boards",
    "nome": "Diligent Board Governance",
    "categoria": "Jurídico & Compliance",
    "descricao": "Portal seguro para conselhos de administração, governança corporativa e governança ESG.",
    "url": "https://www.diligent.com",
    "icone": "https://www.google.com/s2/favicons?domain=diligent.com&sz=128",
    "tags": [
      "diligent-boards",
      "diligent board governance",
      "diligent",
      "conselho",
      "governança",
      "esg"
    ]
  },
  {
    "id": "onepassword",
    "nome": "1Password Business",
    "categoria": "Segurança & Senhas",
    "descricao": "Cofre de senhas corporativo seguro com autenticação de dois fatores e compartilhamento protegido.",
    "url": "https://my.1password.com",
    "icone": "https://www.google.com/s2/favicons?domain=1password.com&sz=128",
    "tags": [
      "onepassword",
      "1password business",
      "1password",
      "senhas",
      "cofre",
      "segurança",
      "2fa"
    ]
  },
  {
    "id": "dashlane-business",
    "nome": "Dashlane Business",
    "categoria": "Segurança & Senhas",
    "descricao": "Gerenciamento de senhas e dados confidenciais com monitoramento de vazamentos na dark web.",
    "url": "https://app.dashlane.com",
    "icone": "https://www.google.com/s2/favicons?domain=dashlane.com&sz=128",
    "tags": [
      "dashlane-business",
      "dashlane business",
      "dashlane",
      "senhas",
      "cofre",
      "dark web"
    ]
  },
  {
    "id": "keeper-security",
    "nome": "Keeper Security",
    "categoria": "Segurança & Senhas",
    "descricao": "Cofre cibernético zero-knowledge para proteção de senhas, chaves SSH e segredos corporativos.",
    "url": "https://keepersecurity.com",
    "icone": "https://www.google.com/s2/favicons?domain=keepersecurity.com&sz=128",
    "tags": [
      "keeper-security",
      "keeper security",
      "keeper",
      "senhas",
      "segredos",
      "ssh"
    ]
  },
  {
    "id": "nordpass-business",
    "nome": "NordPass Business",
    "categoria": "Segurança & Senhas",
    "descricao": "Gerenciador de senhas corporativo moderno com criptografia XChaCha20 de última geração.",
    "url": "https://nordpass.com",
    "icone": "https://www.google.com/s2/favicons?domain=nordpass.com&sz=128",
    "tags": [
      "nordpass-business",
      "nordpass business",
      "nordpass",
      "senhas",
      "nord",
      "segurança"
    ]
  },
  {
    "id": "auth0-dashboard",
    "nome": "Auth0 by Okta",
    "categoria": "Segurança & Senhas",
    "descricao": "Plataforma de autenticação universal, login social, MFA e Single Sign-On (SSO) para desenvolvedores.",
    "url": "https://manage.auth0.com",
    "icone": "https://www.google.com/s2/favicons?domain=auth0.com&sz=128",
    "tags": [
      "auth0-dashboard",
      "auth0 by okta",
      "auth0",
      "okta",
      "autenticação",
      "sso",
      "mfa"
    ]
  },
  {
    "id": "microsoft-entra",
    "nome": "Microsoft Entra ID (Azure AD)",
    "categoria": "Segurança & Senhas",
    "descricao": "Gerenciamento de identidades na nuvem, acesso condicional e controle de permissões corporativas.",
    "url": "https://entra.microsoft.com",
    "icone": "https://www.google.com/s2/favicons?domain=microsoft.com&sz=128",
    "tags": [
      "microsoft-entra",
      "microsoft entra id (azure ad)",
      "microsoft",
      "entra",
      "azure ad",
      "identidade",
      "sso"
    ]
  },
  {
    "id": "jumpcloud",
    "nome": "JumpCloud Open Directory",
    "categoria": "Segurança & Senhas",
    "descricao": "Diretório de identidades em nuvem para gerenciar usuários, computadores Mac/Windows e acessos.",
    "url": "https://console.jumpcloud.com",
    "icone": "https://www.google.com/s2/favicons?domain=jumpcloud.com&sz=128",
    "tags": [
      "jumpcloud",
      "jumpcloud open directory",
      "ldap",
      "radius",
      "mdm",
      "identidade"
    ]
  },
  {
    "id": "cyberark",
    "nome": "CyberArk Privilege Cloud",
    "categoria": "Segurança & Senhas",
    "descricao": "Líder mundial em proteção de contas privilegiadas (PAM) e defesa contra ameaças avançadas.",
    "url": "https://www.cyberark.com",
    "icone": "https://www.google.com/s2/favicons?domain=cyberark.com&sz=128",
    "tags": [
      "cyberark",
      "cyberark privilege cloud",
      "pam",
      "privilégios",
      "cofre"
    ]
  },
  {
    "id": "beyondtrust",
    "nome": "BeyondTrust Privileged Access",
    "categoria": "Segurança & Senhas",
    "descricao": "Gerenciamento de acessos privilegiados e segurança de credenciais para ambientes corporativos.",
    "url": "https://www.beyondtrust.com",
    "icone": "https://www.google.com/s2/favicons?domain=beyondtrust.com&sz=128",
    "tags": [
      "beyondtrust",
      "beyondtrust privileged access",
      "pam",
      "privilégios",
      "segurança"
    ]
  },
  {
    "id": "crowdstrike-falcon",
    "nome": "CrowdStrike Falcon Console",
    "categoria": "Segurança & Senhas",
    "descricao": "Proteção de endpoints e servidores nativa da nuvem com inteligência de ameaças em tempo real.",
    "url": "https://falcon.crowdstrike.com",
    "icone": "https://www.google.com/s2/favicons?domain=crowdstrike.com&sz=128",
    "tags": [
      "crowdstrike-falcon",
      "crowdstrike falcon console",
      "crowdstrike",
      "edr",
      "endpoint",
      "antivírus"
    ]
  },
  {
    "id": "sentinelone",
    "nome": "SentinelOne Singularity",
    "categoria": "Segurança & Senhas",
    "descricao": "Plataforma de cibersegurança autônoma com EDR e XDR impulsionados por inteligência artificial.",
    "url": "https://www.sentinelone.com",
    "icone": "https://www.google.com/s2/favicons?domain=sentinelone.com&sz=128",
    "tags": [
      "sentinelone",
      "sentinelone singularity",
      "edr",
      "xdr",
      "segurança"
    ]
  },
  {
    "id": "microsoft-defender-sec",
    "nome": "Microsoft Defender XDR",
    "categoria": "Segurança & Senhas",
    "descricao": "Console unificado de resposta a incidentes, proteção de e-mails, endpoints e nuvem.",
    "url": "https://security.microsoft.com",
    "icone": "https://www.google.com/s2/favicons?domain=microsoft.com&sz=128",
    "tags": [
      "microsoft-defender-sec",
      "microsoft defender xdr",
      "microsoft",
      "defender",
      "xdr",
      "soc"
    ]
  },
  {
    "id": "sophos-central",
    "nome": "Sophos Central Dashboard",
    "categoria": "Segurança & Senhas",
    "descricao": "Gerenciamento unificado de antivírus intercept X, firewalls e proteção sincronizada de redes.",
    "url": "https://central.sophos.com",
    "icone": "https://www.google.com/s2/favicons?domain=sophos.com&sz=128",
    "tags": [
      "sophos-central",
      "sophos central dashboard",
      "sophos",
      "central",
      "firewall",
      "antivírus"
    ]
  },
  {
    "id": "bitdefender-gravityzone",
    "nome": "Bitdefender GravityZone",
    "categoria": "Segurança & Senhas",
    "descricao": "Controle centralizado de segurança corporativa com análise de riscos de endpoints e patches.",
    "url": "https://gravityzone.bitdefender.com",
    "icone": "https://www.google.com/s2/favicons?domain=bitdefender.com&sz=128",
    "tags": [
      "bitdefender-gravityzone",
      "bitdefender gravityzone",
      "bitdefender",
      "gravityzone",
      "antivírus",
      "patches"
    ]
  },
  {
    "id": "trendmicro-vision",
    "nome": "Trend Micro Vision One",
    "categoria": "Segurança & Senhas",
    "descricao": "Plataforma de defesa cibernética multicamada para detecção de anomalias em nuvem e e-mail.",
    "url": "https://visionone.trendmicro.com",
    "icone": "https://www.google.com/s2/favicons?domain=trendmicro.com&sz=128",
    "tags": [
      "trendmicro-vision",
      "trend micro vision one",
      "trend micro",
      "xdr",
      "segurança",
      "nuvem"
    ]
  },
  {
    "id": "eset-protect",
    "nome": "ESET PROTECT Cloud",
    "categoria": "Segurança & Senhas",
    "descricao": "Console em nuvem para gerenciamento de proteção de computadores, smartphones e servidores.",
    "url": "https://protect.eset.com",
    "icone": "https://www.google.com/s2/favicons?domain=eset.com&sz=128",
    "tags": [
      "eset-protect",
      "eset protect cloud",
      "eset",
      "protect",
      "antivírus",
      "segurança"
    ]
  },
  {
    "id": "malwarebytes-nebula",
    "nome": "Malwarebytes Nebula",
    "categoria": "Segurança & Senhas",
    "descricao": "Remoção e proteção em tempo real contra malwares, malvertising e ransomwares.",
    "url": "https://nebula.malwarebytes.com",
    "icone": "https://www.google.com/s2/favicons?domain=malwarebytes.com&sz=128",
    "tags": [
      "malwarebytes-nebula",
      "malwarebytes nebula",
      "malwarebytes",
      "antivírus",
      "ransomware"
    ]
  },
  {
    "id": "snyk-security",
    "nome": "Snyk Developer Security",
    "categoria": "Segurança & Senhas",
    "descricao": "Identificação e correção automática de vulnerabilidades em dependências de código aberto e contêineres.",
    "url": "https://app.snyk.io",
    "icone": "https://www.google.com/s2/favicons?domain=snyk.io&sz=128",
    "tags": [
      "snyk-security",
      "snyk developer security",
      "snyk",
      "vulnerabilidades",
      "segurança",
      "código"
    ]
  },
  {
    "id": "sonarcloud",
    "nome": "SonarCloud Code Quality",
    "categoria": "Segurança & Senhas",
    "descricao": "Auditoria contínua de qualidade de código, bugs, vulnerabilidades de segurança e code smells.",
    "url": "https://sonarcloud.io",
    "icone": "https://www.google.com/s2/favicons?domain=sonarcloud.io&sz=128",
    "tags": [
      "sonarcloud",
      "sonarcloud code quality",
      "sonarqube",
      "qualidade",
      "segurança"
    ]
  },
  {
    "id": "tenable-nessus",
    "nome": "Tenable Nessus & Vulnerabilities",
    "categoria": "Segurança & Senhas",
    "descricao": "O scanner de vulnerabilidades de rede e sistemas mais amplamente utilizado do mundo.",
    "url": "https://cloud.tenable.com",
    "icone": "https://www.google.com/s2/favicons?domain=tenable.com&sz=128",
    "tags": [
      "tenable-nessus",
      "tenable nessus & vulnerabilities",
      "tenable",
      "nessus",
      "vulnerabilidades",
      "scanner"
    ]
  },
  {
    "id": "qualys-guard",
    "nome": "Qualys Cloud Platform",
    "categoria": "Segurança & Senhas",
    "descricao": "Gerenciamento contínuo de vulnerabilidades de TI e conformidade de configurações de servidores.",
    "url": "https://qualysguard.qualys.com",
    "icone": "https://www.google.com/s2/favicons?domain=qualys.com&sz=128",
    "tags": [
      "qualys-guard",
      "qualys cloud platform",
      "qualys",
      "vulnerabilidades",
      "auditoria",
      "segurança"
    ]
  },
  {
    "id": "rapid7-insight",
    "nome": "Rapid7 InsightVM",
    "categoria": "Segurança & Senhas",
    "descricao": "Gerenciamento de vulnerabilidades em tempo real e análise preditiva de prioridades de correção.",
    "url": "https://insight.rapid7.com",
    "icone": "https://www.google.com/s2/favicons?domain=rapid7.com&sz=128",
    "tags": [
      "rapid7-insight",
      "rapid7 insightvm",
      "rapid7",
      "insightvm",
      "vulnerabilidades"
    ]
  },
  {
    "id": "wiz-cloud-sec",
    "nome": "Wiz Cloud Security",
    "categoria": "Segurança & Senhas",
    "descricao": "Mapeamento sem agentes de riscos de segurança em arquiteturas multi-nuvem (AWS, Azure e GCP).",
    "url": "https://app.wiz.io",
    "icone": "https://www.google.com/s2/favicons?domain=wiz.io&sz=128",
    "tags": [
      "wiz-cloud-sec",
      "wiz cloud security",
      "wiz",
      "nuvem",
      "segurança",
      "aws",
      "azure"
    ]
  },
  {
    "id": "orca-security",
    "nome": "Orca Cloud Security",
    "categoria": "Segurança & Senhas",
    "descricao": "Segurança abrangente para cargas de trabalho em nuvem sem impacto no desempenho dos servidores.",
    "url": "https://app.orca.security",
    "icone": "https://www.google.com/s2/favicons?domain=orca.security&sz=128",
    "tags": [
      "orca-security",
      "orca cloud security",
      "orca",
      "nuvem",
      "segurança",
      "workloads"
    ]
  },
  {
    "id": "lacework-cloud",
    "nome": "Lacework Security",
    "categoria": "Segurança & Senhas",
    "descricao": "Detecção de intrusões e anomalias comportamentais orientada por dados em contêineres e nuvem.",
    "url": "https://www.lacework.com",
    "icone": "https://www.google.com/s2/favicons?domain=lacework.com&sz=128",
    "tags": [
      "lacework-cloud",
      "lacework security",
      "lacework",
      "nuvem",
      "anomalias",
      "contêineres"
    ]
  },
  {
    "id": "prisma-cloud",
    "nome": "Palo Alto Prisma Cloud",
    "categoria": "Segurança & Senhas",
    "descricao": "Plataforma de proteção de aplicações nativas em nuvem (CNAPP) da Palo Alto Networks.",
    "url": "https://www.paloaltonetworks.com/prisma/cloud",
    "icone": "https://www.google.com/s2/favicons?domain=paloaltonetworks.com&sz=128",
    "tags": [
      "prisma-cloud",
      "palo alto prisma cloud",
      "palo alto",
      "prisma",
      "cnapp",
      "nuvem"
    ]
  },
  {
    "id": "cloudflare-zero-trust",
    "nome": "Cloudflare Zero Trust",
    "categoria": "Segurança & Senhas",
    "descricao": "Substitua VPNs lentas por autenticação baseada em identidade e navegação segura isolada.",
    "url": "https://one.dash.cloudflare.com",
    "icone": "https://www.google.com/s2/favicons?domain=cloudflare.com&sz=128",
    "tags": [
      "cloudflare-zero-trust",
      "cloudflare zero trust",
      "cloudflare",
      "zero trust",
      "vpn",
      "segurança",
      "gateway"
    ]
  },
  {
    "id": "shodan-io",
    "nome": "Shodan Search Engine",
    "categoria": "Segurança & Senhas",
    "descricao": "Motor de busca para encontrar servidores expostos, portas abertas e dispositivos IoT conectados à internet.",
    "url": "https://www.shodan.io",
    "icone": "https://www.google.com/s2/favicons?domain=shodan.io&sz=128",
    "tags": [
      "shodan-io",
      "shodan search engine",
      "shodan",
      "scanner",
      "iot",
      "portas",
      "segurança"
    ]
  },
  {
    "id": "ibm-cloud",
    "nome": "IBM Cloud Console",
    "categoria": "Nuvem & Infraestrutura",
    "descricao": "Nuvem híbrida corporativa com foco em inteligência artificial Watson e segurança de dados.",
    "url": "https://cloud.ibm.com/login",
    "icone": "https://www.google.com/s2/favicons?domain=ibm.com&sz=128",
    "tags": [
      "ibm-cloud",
      "ibm cloud console",
      "ibm",
      "watson",
      "nuvem",
      "híbrida"
    ]
  },
  {
    "id": "linode-akamai",
    "nome": "Akamai Linode Cloud",
    "categoria": "Nuvem & Infraestrutura",
    "descricao": "Hospedagem em nuvem simples, confiável e acessível para desenvolvedores e empresas.",
    "url": "https://cloud.linode.com",
    "icone": "https://www.google.com/s2/favicons?domain=linode.com&sz=128",
    "tags": [
      "linode-akamai",
      "akamai linode cloud",
      "linode",
      "akamai",
      "vps",
      "linux",
      "nuvem"
    ]
  },
  {
    "id": "scaleway",
    "nome": "Scaleway Cloud",
    "categoria": "Nuvem & Infraestrutura",
    "descricao": "Provedor de infraestrutura em nuvem na Europa com instâncias dedicadas de GPUs e armazenamento.",
    "url": "https://console.scaleway.com",
    "icone": "https://www.google.com/s2/favicons?domain=scaleway.com&sz=128",
    "tags": [
      "scaleway",
      "scaleway cloud",
      "cloud",
      "gpu",
      "nuvem"
    ]
  },
  {
    "id": "equinix-metal",
    "nome": "Equinix Metal Bare Metal",
    "categoria": "Nuvem & Infraestrutura",
    "descricao": "Servidores bare metal automatizados integrados aos maiores pontos de troca de tráfego do mundo.",
    "url": "https://metal.equinix.com",
    "icone": "https://www.google.com/s2/favicons?domain=equinix.com&sz=128",
    "tags": [
      "equinix-metal",
      "equinix metal bare metal",
      "equinix",
      "metal",
      "datacenter",
      "interconexão"
    ]
  },
  {
    "id": "render-cloud",
    "nome": "Render Cloud Hosting",
    "categoria": "Nuvem & Infraestrutura",
    "descricao": "A nuvem moderna mais simples para rodar apps web, APIs, bancos PostgreSQL e cron jobs.",
    "url": "https://dashboard.render.com",
    "icone": "https://www.google.com/s2/favicons?domain=render.com&sz=128",
    "tags": [
      "render-cloud",
      "render cloud hosting",
      "render",
      "deploy",
      "apps",
      "postgresql",
      "nuvem"
    ]
  },
  {
    "id": "fly-io",
    "nome": "Fly.io Global Apps",
    "categoria": "Nuvem & Infraestrutura",
    "descricao": "Execute servidores de aplicações em containers leves próximos dos usuários finais em todo o mundo.",
    "url": "https://fly.io/dashboard",
    "icone": "https://www.google.com/s2/favicons?domain=fly.io&sz=128",
    "tags": [
      "fly-io",
      "fly.io global apps",
      "fly.io",
      "edge",
      "containers",
      "nuvem"
    ]
  },
  {
    "id": "railway-app",
    "nome": "Railway Cloud Platform",
    "categoria": "Nuvem & Infraestrutura",
    "descricao": "Plataforma de infraestrutura onde você desenvolve localmente e faz deploy sem esforço.",
    "url": "https://railway.app/dashboard",
    "icone": "https://www.google.com/s2/favicons?domain=railway.app&sz=128",
    "tags": [
      "railway-app",
      "railway cloud platform",
      "railway",
      "deploy",
      "infra",
      "postgres"
    ]
  },
  {
    "id": "supabase-cloud",
    "nome": "Supabase Platform",
    "categoria": "Nuvem & Infraestrutura",
    "descricao": "A alternativa open-source ao Firebase com banco PostgreSQL dedicado, autenticação e realtime.",
    "url": "https://supabase.com/dashboard",
    "icone": "https://www.google.com/s2/favicons?domain=supabase.com&sz=128",
    "tags": [
      "supabase-cloud",
      "supabase platform",
      "supabase",
      "postgres",
      "autenticação",
      "backend"
    ]
  },
  {
    "id": "firebase-console",
    "nome": "Firebase Console (Google)",
    "categoria": "Nuvem & Infraestrutura",
    "descricao": "Plataforma de desenvolvimento de apps do Google com Firestore, Auth e Cloud Functions.",
    "url": "https://console.firebase.google.com",
    "icone": "https://www.google.com/s2/favicons?domain=google.com&sz=128",
    "tags": [
      "firebase-console",
      "firebase console (google)",
      "firebase",
      "google",
      "firestore",
      "mobile"
    ]
  },
  {
    "id": "appwrite-cloud",
    "nome": "Appwrite Cloud Backend",
    "categoria": "Nuvem & Infraestrutura",
    "descricao": "Backend completo como serviço (BaaS) com banco de dados, storage, funções e autenticação.",
    "url": "https://cloud.appwrite.io",
    "icone": "https://www.google.com/s2/favicons?domain=appwrite.io&sz=128",
    "tags": [
      "appwrite-cloud",
      "appwrite cloud backend",
      "appwrite",
      "baas",
      "open-source",
      "backend"
    ]
  },
  {
    "id": "planetscale",
    "nome": "PlanetScale Serverless MySQL",
    "categoria": "Nuvem & Infraestrutura",
    "descricao": "Plataforma de banco de dados MySQL serverless com ramificação de esquema sem tempo de inatividade.",
    "url": "https://app.planetscale.com",
    "icone": "https://www.google.com/s2/favicons?domain=planetscale.com&sz=128",
    "tags": [
      "planetscale",
      "planetscale serverless mysql",
      "mysql",
      "serverless",
      "banco"
    ]
  },
  {
    "id": "neon-tech",
    "nome": "Neon Serverless Postgres",
    "categoria": "Nuvem & Infraestrutura",
    "descricao": "PostgreSQL totalmente gerenciado na nuvem com separação de computação e armazenamento e branching.",
    "url": "https://console.neon.tech",
    "icone": "https://www.google.com/s2/favicons?domain=neon.tech&sz=128",
    "tags": [
      "neon-tech",
      "neon serverless postgres",
      "neon",
      "postgres",
      "serverless",
      "nuvem"
    ]
  },
  {
    "id": "turso-tech",
    "nome": "Turso Edge Database",
    "categoria": "Nuvem & Infraestrutura",
    "descricao": "Banco de dados distribuído no edge baseado em libSQL (fork do SQLite) com latência milissegunda.",
    "url": "https://turso.tech",
    "icone": "https://www.google.com/s2/favicons?domain=turso.tech&sz=128",
    "tags": [
      "turso-tech",
      "turso edge database",
      "turso",
      "sqlite",
      "libsql",
      "edge"
    ]
  },
  {
    "id": "upstash-redis",
    "nome": "Upstash Serverless Data",
    "categoria": "Nuvem & Infraestrutura",
    "descricao": "Redis e Kafka serverless cobrados por requisição, perfeitos para arquiteturas serverless e edge.",
    "url": "https://console.upstash.com",
    "icone": "https://www.google.com/s2/favicons?domain=upstash.com&sz=128",
    "tags": [
      "upstash-redis",
      "upstash serverless data",
      "upstash",
      "redis",
      "kafka",
      "serverless"
    ]
  },
  {
    "id": "hasura-cloud",
    "nome": "Hasura Cloud GraphQL",
    "categoria": "Nuvem & Infraestrutura",
    "descricao": "Gere APIs GraphQL e REST instantâneas a partir de bancos de dados PostgreSQL e SQL Server.",
    "url": "https://cloud.hasura.io",
    "icone": "https://www.google.com/s2/favicons?domain=hasura.io&sz=128",
    "tags": [
      "hasura-cloud",
      "hasura cloud graphql",
      "hasura",
      "graphql",
      "api",
      "postgres"
    ]
  },
  {
    "id": "fastly-cdn",
    "nome": "Fastly Edge Cloud Platform",
    "categoria": "Nuvem & Infraestrutura",
    "descricao": "Rede de entrega de conteúdo (CDN) programável em tempo real com segurança e cache dinâmico.",
    "url": "https://manage.fastly.com",
    "icone": "https://www.google.com/s2/favicons?domain=fastly.com&sz=128",
    "tags": [
      "fastly-cdn",
      "fastly edge cloud platform",
      "fastly",
      "cdn",
      "edge",
      "cache"
    ]
  },
  {
    "id": "bunny-net",
    "nome": "Bunny.net CDN & Storage",
    "categoria": "Nuvem & Infraestrutura",
    "descricao": "CDN global de alta velocidade, armazenamento em nuvem e otimização de vídeo com excelente custo-benefício.",
    "url": "https://panel.bunny.net",
    "icone": "https://www.google.com/s2/favicons?domain=bunny.net&sz=128",
    "tags": [
      "bunny-net",
      "bunny.net cdn & storage",
      "bunny",
      "cdn",
      "storage",
      "streaming"
    ]
  },
  {
    "id": "wasabi-storage",
    "nome": "Wasabi Hot Cloud Storage",
    "categoria": "Nuvem & Infraestrutura",
    "descricao": "Armazenamento em nuvem compatível com Amazon S3 sem taxas de saída de dados (sem egress fees).",
    "url": "https://console.wasabisys.com",
    "icone": "https://www.google.com/s2/favicons?domain=wasabi.com&sz=128",
    "tags": [
      "wasabi-storage",
      "wasabi hot cloud storage",
      "wasabi",
      "s3",
      "storage",
      "backup",
      "nuvem"
    ]
  },
  {
    "id": "backblaze-b2",
    "nome": "Backblaze B2 Cloud Storage",
    "categoria": "Nuvem & Infraestrutura",
    "descricao": "Armazenamento de objetos na nuvem com custo acessível e alta disponibilidade para backups corporativos.",
    "url": "https://secure.backblaze.com",
    "icone": "https://www.google.com/s2/favicons?domain=backblaze.com&sz=128",
    "tags": [
      "backblaze-b2",
      "backblaze b2 cloud storage",
      "backblaze",
      "b2",
      "storage",
      "s3",
      "backup"
    ]
  },
  {
    "id": "cloudflare-r2",
    "nome": "Cloudflare R2 Object Storage",
    "categoria": "Nuvem & Infraestrutura",
    "descricao": "Armazenamento de arquivos compatível com S3 com zero taxa de transferência de dados.",
    "url": "https://dash.cloudflare.com",
    "icone": "https://www.google.com/s2/favicons?domain=cloudflare.com&sz=128",
    "tags": [
      "cloudflare-r2",
      "cloudflare r2 object storage",
      "cloudflare",
      "r2",
      "s3",
      "storage"
    ]
  },
  {
    "id": "resend-email",
    "nome": "Resend Developer Email",
    "categoria": "Nuvem & Infraestrutura",
    "descricao": "A melhor API para desenvolvedores enviarem e-mails transacionais com altíssima entregabilidade.",
    "url": "https://resend.com/login",
    "icone": "https://www.google.com/s2/favicons?domain=resend.com&sz=128",
    "tags": [
      "resend-email",
      "resend developer email",
      "resend",
      "email",
      "api",
      "transacional"
    ]
  },
  {
    "id": "postmark",
    "nome": "Postmark Transactional Email",
    "categoria": "Nuvem & Infraestrutura",
    "descricao": "Entrega confiável de e-mails de confirmação e redefinição de senhas com chegada instantânea na caixa de entrada.",
    "url": "https://account.postmarkapp.com",
    "icone": "https://www.google.com/s2/favicons?domain=postmarkapp.com&sz=128",
    "tags": [
      "postmark",
      "postmark transactional email",
      "transacional",
      "smtp",
      "email"
    ]
  },
  {
    "id": "mailgun",
    "nome": "Mailgun by Sinch",
    "categoria": "Nuvem & Infraestrutura",
    "descricao": "Serviço poderoso de envio e recebimento de e-mails em escala com validação avançada de caixas postais.",
    "url": "https://login.mailgun.com",
    "icone": "https://www.google.com/s2/favicons?domain=mailgun.com&sz=128",
    "tags": [
      "mailgun",
      "mailgun by sinch",
      "smtp",
      "email",
      "api"
    ]
  },
  {
    "id": "sendgrid-twilio",
    "nome": "Twilio SendGrid",
    "categoria": "Nuvem & Infraestrutura",
    "descricao": "Líder de mercado em envio de e-mails transacionais e campanhas com infraestrutura sólida.",
    "url": "https://app.sendgrid.com",
    "icone": "https://www.google.com/s2/favicons?domain=sendgrid.com&sz=128",
    "tags": [
      "sendgrid-twilio",
      "twilio sendgrid",
      "sendgrid",
      "twilio",
      "smtp",
      "transacional"
    ]
  },
  {
    "id": "ngrok",
    "nome": "ngrok Secure Tunnels",
    "categoria": "Nuvem & Infraestrutura",
    "descricao": "Túneis seguros para expor servidores locais à internet em segundos para testes de webhooks e APIs.",
    "url": "https://dashboard.ngrok.com",
    "icone": "https://www.google.com/s2/favicons?domain=ngrok.com&sz=128",
    "tags": [
      "ngrok",
      "ngrok secure tunnels",
      "túnel",
      "webhook",
      "desenvolvimento"
    ]
  },
  {
    "id": "localtunnel",
    "nome": "Localtunnel Web",
    "categoria": "Nuvem & Infraestrutura",
    "descricao": "Compartilhe facilmente seus serviços web locais sem precisar reconfigurar firewalls ou roteadores.",
    "url": "https://localtunnel.github.io/www",
    "icone": "https://www.google.com/s2/favicons?domain=github.io&sz=128",
    "tags": [
      "localtunnel",
      "localtunnel web",
      "túnel",
      "local",
      "dev"
    ]
  },
  {
    "id": "datadog-hq",
    "nome": "Datadog Cloud Monitoring",
    "categoria": "Monitoramento & Métricas",
    "descricao": "Observabilidade completa em nuvem unindo métricas, traces APM, logs e segurança.",
    "url": "https://app.datadoghq.com",
    "icone": "https://www.google.com/s2/favicons?domain=datadoghq.com&sz=128",
    "tags": [
      "datadog-hq",
      "datadog cloud monitoring",
      "datadog",
      "apm",
      "logs",
      "métricas",
      "observabilidade"
    ]
  },
  {
    "id": "dynatrace-apm",
    "nome": "Dynatrace Intelligence",
    "categoria": "Monitoramento & Métricas",
    "descricao": "Observabilidade corporativa automatizada com análise de causa raiz com inteligência Davis AI.",
    "url": "https://www.dynatrace.com",
    "icone": "https://www.google.com/s2/favicons?domain=dynatrace.com&sz=128",
    "tags": [
      "dynatrace-apm",
      "dynatrace intelligence",
      "dynatrace",
      "apm",
      "ia",
      "observabilidade"
    ]
  },
  {
    "id": "appdynamics",
    "nome": "Cisco AppDynamics",
    "categoria": "Monitoramento & Métricas",
    "descricao": "Monitoramento de desempenho de aplicações empresariais e correlação direta com transações de negócios.",
    "url": "https://www.appdynamics.com",
    "icone": "https://www.google.com/s2/favicons?domain=appdynamics.com&sz=128",
    "tags": [
      "appdynamics",
      "cisco appdynamics",
      "cisco",
      "apm",
      "transações"
    ]
  },
  {
    "id": "better-stack",
    "nome": "Better Stack (Better Uptime)",
    "categoria": "Monitoramento & Métricas",
    "descricao": "Monitoramento moderno de uptime, páginas de status públicas impecáveis e gerenciamento de incidentes.",
    "url": "https://betterstack.com",
    "icone": "https://www.google.com/s2/favicons?domain=betterstack.com&sz=128",
    "tags": [
      "better-stack",
      "better stack (better uptime)",
      "better stack",
      "uptime",
      "status",
      "incidentes"
    ]
  },
  {
    "id": "uptimerobot",
    "nome": "UptimeRobot",
    "categoria": "Monitoramento & Métricas",
    "descricao": "O serviço de monitoramento de disponibilidade mais popular da internet com alertas a cada 60 segundos.",
    "url": "https://uptimerobot.com/login",
    "icone": "https://www.google.com/s2/favicons?domain=uptimerobot.com&sz=128",
    "tags": [
      "uptimerobot",
      "ping",
      "uptime",
      "monitor"
    ]
  },
  {
    "id": "pingdom-solarwinds",
    "nome": "SolarWinds Pingdom",
    "categoria": "Monitoramento & Métricas",
    "descricao": "Testes de velocidade de carregamento de páginas web, monitoramento sintético e alertas de queda.",
    "url": "https://my.pingdom.com",
    "icone": "https://www.google.com/s2/favicons?domain=pingdom.com&sz=128",
    "tags": [
      "pingdom-solarwinds",
      "solarwinds pingdom",
      "pingdom",
      "solarwinds",
      "uptime",
      "velocidade"
    ]
  },
  {
    "id": "statuspage-io",
    "nome": "Atlassian Statuspage",
    "categoria": "Monitoramento & Métricas",
    "descricao": "Comunique transparentemente o status e paradas programadas de serviços para clientes e equipe.",
    "url": "https://manage.statuspage.io",
    "icone": "https://www.google.com/s2/favicons?domain=statuspage.io&sz=128",
    "tags": [
      "statuspage-io",
      "atlassian statuspage",
      "statuspage",
      "atlassian",
      "incidentes",
      "status"
    ]
  },
  {
    "id": "incident-io",
    "nome": "incident.io Response",
    "categoria": "Monitoramento & Métricas",
    "descricao": "Coordenação e gestão de incidentes críticos diretamente pelo Slack com retrospectivas automáticas.",
    "url": "https://app.incident.io",
    "icone": "https://www.google.com/s2/favicons?domain=incident.io&sz=128",
    "tags": [
      "incident-io",
      "incident.io response",
      "incident",
      "slack",
      "crítico",
      "oncall"
    ]
  },
  {
    "id": "pagerduty",
    "nome": "PagerDuty Operations Cloud",
    "categoria": "Monitoramento & Métricas",
    "descricao": "Escala de plantão de engenharia (on-call), roteamento inteligente de incidentes e notificações urgentes.",
    "url": "https://app.pagerduty.com",
    "icone": "https://www.google.com/s2/favicons?domain=pagerduty.com&sz=128",
    "tags": [
      "pagerduty",
      "pagerduty operations cloud",
      "oncall",
      "plantão",
      "incidentes",
      "alertas"
    ]
  },
  {
    "id": "opsgenie-atlassian",
    "nome": "Opsgenie by Atlassian",
    "categoria": "Monitoramento & Métricas",
    "descricao": "Alertas corporativos e gestão de plantões on-call para nunca perder um incidente crítico.",
    "url": "https://app.opsgenie.com",
    "icone": "https://www.google.com/s2/favicons?domain=opsgenie.com&sz=128",
    "tags": [
      "opsgenie-atlassian",
      "opsgenie by atlassian",
      "opsgenie",
      "atlassian",
      "alertas",
      "oncall"
    ]
  },
  {
    "id": "sentry-io",
    "nome": "Sentry Error Tracking",
    "categoria": "Monitoramento & Métricas",
    "descricao": "Rastreamento e diagnóstico de erros e falhas de software em tempo real em mais de 30 linguagens.",
    "url": "https://sentry.io/auth/login",
    "icone": "https://www.google.com/s2/favicons?domain=sentry.io&sz=128",
    "tags": [
      "sentry-io",
      "sentry error tracking",
      "sentry",
      "erros",
      "bugs",
      "rastreamento",
      "código"
    ]
  },
  {
    "id": "bugsnag-smartbear",
    "nome": "SmartBear Bugsnag",
    "categoria": "Monitoramento & Métricas",
    "descricao": "Monitoramento de estabilidade de aplicações móveis e web com priorização inteligente de correções.",
    "url": "https://app.bugsnag.com",
    "icone": "https://www.google.com/s2/favicons?domain=bugsnag.com&sz=128",
    "tags": [
      "bugsnag-smartbear",
      "smartbear bugsnag",
      "bugsnag",
      "mobile",
      "erros",
      "estabilidade"
    ]
  },
  {
    "id": "rollbar",
    "nome": "Rollbar Real-time Erros",
    "categoria": "Monitoramento & Métricas",
    "descricao": "Detecção instantânea de exceções e erros de código com contexto completo de variáveis e stack traces.",
    "url": "https://rollbar.com",
    "icone": "https://www.google.com/s2/favicons?domain=rollbar.com&sz=128",
    "tags": [
      "rollbar",
      "rollbar real-time erros",
      "exceções",
      "erros",
      "debug"
    ]
  },
  {
    "id": "signoz-io",
    "nome": "SigNoz Open Source APM",
    "categoria": "Monitoramento & Métricas",
    "descricao": "Alternativa de código aberto ao Datadog baseada em OpenTelemetry para logs, traces e métricas.",
    "url": "https://signoz.io",
    "icone": "https://www.google.com/s2/favicons?domain=signoz.io&sz=128",
    "tags": [
      "signoz-io",
      "signoz open source apm",
      "signoz",
      "opentelemetry",
      "apm",
      "open-source"
    ]
  },
  {
    "id": "jaeger-tracing",
    "nome": "Jaeger Distributed Tracing",
    "categoria": "Monitoramento & Métricas",
    "descricao": "Rastreamento distribuído de requisições em arquiteturas de microsserviços de grande porte.",
    "url": "https://www.jaegertracing.io",
    "icone": "https://www.google.com/s2/favicons?domain=jaegertracing.io&sz=128",
    "tags": [
      "jaeger-tracing",
      "jaeger distributed tracing",
      "jaeger",
      "tracing",
      "microsserviços"
    ]
  },
  {
    "id": "prometheus-hub",
    "nome": "Prometheus Monitoring",
    "categoria": "Monitoramento & Métricas",
    "descricao": "Sistema líder de monitoramento e alertas baseado em métricas de séries temporais para Kubernetes.",
    "url": "https://prometheus.io",
    "icone": "https://www.google.com/s2/favicons?domain=prometheus.io&sz=128",
    "tags": [
      "prometheus-hub",
      "prometheus monitoring",
      "prometheus",
      "métricas",
      "kubernetes"
    ]
  },
  {
    "id": "victoriametrics",
    "nome": "VictoriaMetrics Cloud",
    "categoria": "Monitoramento & Métricas",
    "descricao": "Armazenamento e consulta de séries temporais de alta eficiência com compatibilidade Prometheus.",
    "url": "https://victoriametrics.com",
    "icone": "https://www.google.com/s2/favicons?domain=victoriametrics.com&sz=128",
    "tags": [
      "victoriametrics",
      "victoriametrics cloud",
      "métricas",
      "séries temporais"
    ]
  },
  {
    "id": "graylog",
    "nome": "Graylog Enterprise",
    "categoria": "Monitoramento & Métricas",
    "descricao": "Gerenciamento centralizado de logs corporativos para auditoria de segurança e diagnóstico rápido.",
    "url": "https://www.graylog.org",
    "icone": "https://www.google.com/s2/favicons?domain=graylog.org&sz=128",
    "tags": [
      "graylog",
      "graylog enterprise",
      "logs",
      "auditoria",
      "siem"
    ]
  },
  {
    "id": "logz-io",
    "nome": "Logz.io Open 360",
    "categoria": "Monitoramento & Métricas",
    "descricao": "Plataforma de observabilidade em nuvem gerenciada baseada em ELK Stack e OpenTelemetry.",
    "url": "https://app.logz.io",
    "icone": "https://www.google.com/s2/favicons?domain=logz.io&sz=128",
    "tags": [
      "logz-io",
      "logz.io open 360",
      "logz",
      "elk",
      "logs",
      "opentelemetry"
    ]
  },
  {
    "id": "netdata-cloud",
    "nome": "Netdata Cloud Real-time",
    "categoria": "Monitoramento & Métricas",
    "descricao": "Monitoramento de infraestrutura em tempo real a cada segundo com zero configuração necessária.",
    "url": "https://app.netdata.cloud",
    "icone": "https://www.google.com/s2/favicons?domain=netdata.cloud&sz=128",
    "tags": [
      "netdata-cloud",
      "netdata cloud real-time",
      "netdata",
      "tempo real",
      "servidores",
      "métricas"
    ]
  },
  {
    "id": "checkmk",
    "nome": "Checkmk IT Monitoring",
    "categoria": "Monitoramento & Métricas",
    "descricao": "Monitoramento completo de redes, servidores e aplicações com suporte a milhares de dispositivos.",
    "url": "https://checkmk.com",
    "icone": "https://www.google.com/s2/favicons?domain=checkmk.com&sz=128",
    "tags": [
      "checkmk",
      "checkmk it monitoring",
      "servidores",
      "redes",
      "snmp"
    ]
  },
  {
    "id": "prtg-paessler",
    "nome": "Paessler PRTG Network Monitor",
    "categoria": "Monitoramento & Métricas",
    "descricao": "Supervisão total de infraestrutura de TI, tráfego de rede, largura de banda e servidores.",
    "url": "https://www.paessler.com/prtg",
    "icone": "https://www.google.com/s2/favicons?domain=paessler.com&sz=128",
    "tags": [
      "prtg-paessler",
      "paessler prtg network monitor",
      "prtg",
      "paessler",
      "redes",
      "snmp",
      "tráfego"
    ]
  },
  {
    "id": "zabbix-official",
    "nome": "Zabbix Enterprise Hub",
    "categoria": "Monitoramento & Métricas",
    "descricao": "A maior plataforma de monitoramento corporativo open-source de servidores, ativos de rede e NOC.",
    "url": "https://www.zabbix.com",
    "icone": "https://www.google.com/s2/favicons?domain=zabbix.com&sz=128",
    "tags": [
      "zabbix-official",
      "zabbix enterprise hub",
      "zabbix",
      "noc",
      "servidores",
      "snmp",
      "agente"
    ]
  },
  {
    "id": "grafana-cloud",
    "nome": "Grafana Cloud Dashboards",
    "categoria": "Monitoramento & Métricas",
    "descricao": "Criação de cockpits visuais espetaculares conectando dezenas de fontes de dados e telemetrias.",
    "url": "https://grafana.com",
    "icone": "https://www.google.com/s2/favicons?domain=grafana.com&sz=128",
    "tags": [
      "grafana-cloud",
      "grafana cloud dashboards",
      "grafana",
      "dashboards",
      "telemetria",
      "kpis"
    ]
  },
  {
    "id": "splashtop-business",
    "nome": "Splashtop Business Remote",
    "categoria": "Acesso Remoto & Suporte",
    "descricao": "Acesso remoto de alto desempenho com transmissão fluida em 4K e som de alta definição.",
    "url": "https://my.splashtop.com",
    "icone": "https://www.google.com/s2/favicons?domain=splashtop.com&sz=128",
    "tags": [
      "splashtop-business",
      "splashtop business remote",
      "splashtop",
      "remoto",
      "suporte",
      "4k"
    ]
  },
  {
    "id": "screenconnect",
    "nome": "ConnectWise ScreenConnect",
    "categoria": "Acesso Remoto & Suporte",
    "descricao": "Solução profissional para atendimento remoto a usuários e suporte técnico de TI sem complicações.",
    "url": "https://cloud.screenconnect.com",
    "icone": "https://www.google.com/s2/favicons?domain=screenconnect.com&sz=128",
    "tags": [
      "screenconnect",
      "connectwise screenconnect",
      "connectwise",
      "suporte",
      "remoto"
    ]
  },
  {
    "id": "ninjaone-rmm",
    "nome": "NinjaOne RMM Platform",
    "categoria": "Acesso Remoto & Suporte",
    "descricao": "Gerenciamento unificado de TI, instalação de patches, inventário de ativos e suporte remoto.",
    "url": "https://app.ninjarmm.com",
    "icone": "https://www.google.com/s2/favicons?domain=ninjaone.com&sz=128",
    "tags": [
      "ninjaone-rmm",
      "ninjaone rmm platform",
      "ninjaone",
      "rmm",
      "patches",
      "ti",
      "suporte"
    ]
  },
  {
    "id": "atera-rmm",
    "nome": "Atera All-in-One IT",
    "categoria": "Acesso Remoto & Suporte",
    "descricao": "Plataforma completa para MSPs e equipes de TI com precificação fixa por técnico ilimitado.",
    "url": "https://app.atera.com",
    "icone": "https://www.google.com/s2/favicons?domain=atera.com&sz=128",
    "tags": [
      "atera-rmm",
      "atera all-in-one it",
      "atera",
      "rmm",
      "helpdesk",
      "msp"
    ]
  },
  {
    "id": "syncromsp",
    "nome": "Syncro MSP Platform",
    "categoria": "Acesso Remoto & Suporte",
    "descricao": "RMM e PSA integrados com automação de faturamento, tickets e monitoramento de clientes.",
    "url": "https://syncromsp.com",
    "icone": "https://www.google.com/s2/favicons?domain=syncromsp.com&sz=128",
    "tags": [
      "syncromsp",
      "syncro msp platform",
      "syncro",
      "rmm",
      "psa",
      "msp",
      "faturamento"
    ]
  },
  {
    "id": "kaseya-vsa",
    "nome": "Kaseya VSA",
    "categoria": "Acesso Remoto & Suporte",
    "descricao": "Gerenciamento automatizado de endpoints corporativos com recursos profundos de correção e scripts.",
    "url": "https://www.kaseya.com",
    "icone": "https://www.google.com/s2/favicons?domain=kaseya.com&sz=128",
    "tags": [
      "kaseya-vsa",
      "kaseya vsa",
      "kaseya",
      "vsa",
      "rmm",
      "endpoints"
    ]
  },
  {
    "id": "n-able-nsight",
    "nome": "N-able N-sight RMM",
    "categoria": "Acesso Remoto & Suporte",
    "descricao": "Acesso remoto rápido, antivírus gerenciado e relatórios executivos para provedores de serviços.",
    "url": "https://www.n-able.com",
    "icone": "https://www.google.com/s2/favicons?domain=n-able.com&sz=128",
    "tags": [
      "n-able-nsight",
      "n-able n-sight rmm",
      "n-able",
      "rmm",
      "nsight",
      "suporte"
    ]
  },
  {
    "id": "action1-rmm",
    "nome": "Action1 Cloud Patch Management",
    "categoria": "Acesso Remoto & Suporte",
    "descricao": "Gerenciamento de patches de segurança e inventário de software corporativo em nuvem.",
    "url": "https://app.action1.com",
    "icone": "https://www.google.com/s2/favicons?domain=action1.com&sz=128",
    "tags": [
      "action1-rmm",
      "action1 cloud patch management",
      "action1",
      "patches",
      "vulnerabilidades",
      "rmm"
    ]
  },
  {
    "id": "parsec-remote",
    "nome": "Parsec for Teams",
    "categoria": "Acesso Remoto & Suporte",
    "descricao": "Conexão remota com ultrabaixa latência (60 FPS) ideal para designers, arquitetos e editores de vídeo.",
    "url": "https://parsec.app",
    "icone": "https://www.google.com/s2/favicons?domain=parsec.app&sz=128",
    "tags": [
      "parsec-remote",
      "parsec for teams",
      "parsec",
      "baixa latência",
      "games",
      "edição"
    ]
  },
  {
    "id": "jump-desktop",
    "nome": "Jump Desktop Connect",
    "categoria": "Acesso Remoto & Suporte",
    "descricao": "Cliente de acesso remoto fluido compatível com RDP e VNC com controle fluido de teclado e mouse.",
    "url": "https://jumpdesktop.com",
    "icone": "https://www.google.com/s2/favicons?domain=jumpdesktop.com&sz=128",
    "tags": [
      "jump-desktop",
      "jump desktop connect",
      "jump desktop",
      "rdp",
      "vnc",
      "remoto"
    ]
  },
  {
    "id": "guacamole-apache",
    "nome": "Apache Guacamole Gateway",
    "categoria": "Acesso Remoto & Suporte",
    "descricao": "Gateway de acesso remoto sem cliente que permite controlar desktops via RDP, VNC e SSH no navegador.",
    "url": "https://guacamole.apache.org",
    "icone": "https://www.google.com/s2/favicons?domain=apache.org&sz=128",
    "tags": [
      "guacamole-apache",
      "apache guacamole gateway",
      "guacamole",
      "rdp",
      "ssh",
      "vnc",
      "navegador"
    ]
  },
  {
    "id": "dwservice-net",
    "nome": "DWService Remote Access",
    "categoria": "Acesso Remoto & Suporte",
    "descricao": "Acesso e controle remoto a sistemas operacionais Windows, Linux e Mac através de um link web simples.",
    "url": "https://www.dwservice.net",
    "icone": "https://www.google.com/s2/favicons?domain=dwservice.net&sz=128",
    "tags": [
      "dwservice-net",
      "dwservice remote access",
      "dwservice",
      "remoto",
      "web",
      "grátis"
    ]
  },
  {
    "id": "logmein-pro",
    "nome": "LogMeIn Pro",
    "categoria": "Acesso Remoto & Suporte",
    "descricao": "Acesso remoto confiável e seguro aos seus arquivos e programas de qualquer lugar.",
    "url": "https://secure.logmein.com",
    "icone": "https://www.google.com/s2/favicons?domain=logmein.com&sz=128",
    "tags": [
      "logmein-pro",
      "logmein pro",
      "logmein",
      "remoto",
      "arquivos"
    ]
  },
  {
    "id": "realvnc-connect",
    "nome": "RealVNC Connect",
    "categoria": "Acesso Remoto & Suporte",
    "descricao": "Software original de controle remoto de computadores baseado no protocolo VNC.",
    "url": "https://www.realvnc.com",
    "icone": "https://www.google.com/s2/favicons?domain=realvnc.com&sz=128",
    "tags": [
      "realvnc-connect",
      "realvnc connect",
      "realvnc",
      "vnc",
      "remoto"
    ]
  },
  {
    "id": "tightvnc",
    "nome": "TightVNC Software",
    "categoria": "Acesso Remoto & Suporte",
    "descricao": "Pacote gratuito de software de controle remoto leve e rápido para administração de sistemas.",
    "url": "https://www.tightvnc.com",
    "icone": "https://www.google.com/s2/favicons?domain=tightvnc.com&sz=128",
    "tags": [
      "tightvnc",
      "tightvnc software",
      "vnc",
      "grátis",
      "administração"
    ]
  },
  {
    "id": "remmina",
    "nome": "Remmina Remote Desktop Client",
    "categoria": "Acesso Remoto & Suporte",
    "descricao": "O cliente de área de trabalho remota mais poderoso e querido para sistemas Linux.",
    "url": "https://remmina.org",
    "icone": "https://www.google.com/s2/favicons?domain=remmina.org&sz=128",
    "tags": [
      "remmina",
      "remmina remote desktop client",
      "linux",
      "rdp",
      "ssh",
      "vnc"
    ]
  },
  {
    "id": "nomachine",
    "nome": "NoMachine Remote Desktop",
    "categoria": "Acesso Remoto & Suporte",
    "descricao": "Acesso remoto rápido e fácil de usar para trabalhar ou assistir mídia em computadores distantes.",
    "url": "https://www.nomachine.com",
    "icone": "https://www.google.com/s2/favicons?domain=nomachine.com&sz=128",
    "tags": [
      "nomachine",
      "nomachine remote desktop",
      "remoto",
      "vídeo",
      "streaming"
    ]
  },
  {
    "id": "meshcentral",
    "nome": "MeshCentral Web Remote",
    "categoria": "Acesso Remoto & Suporte",
    "descricao": "Servidor open-source completo para gerenciamento remoto web com suporte a Intel AMT e KVM.",
    "url": "https://meshcentral.com",
    "icone": "https://www.google.com/s2/favicons?domain=meshcentral.com&sz=128",
    "tags": [
      "meshcentral",
      "meshcentral web remote",
      "kvm",
      "intel amt",
      "open-source"
    ]
  },
  {
    "id": "zerotier-central",
    "nome": "ZeroTier Central",
    "categoria": "Redes, VPN & Firewall",
    "descricao": "Crie redes virtuais globais criptografadas de ponta a ponta que funcionam como se estivessem no mesmo switch.",
    "url": "https://my.zerotier.com",
    "icone": "https://www.google.com/s2/favicons?domain=zerotier.com&sz=128",
    "tags": [
      "zerotier-central",
      "zerotier central",
      "zerotier",
      "vpn",
      "sdn",
      "redes"
    ]
  },
  {
    "id": "wireguard-official",
    "nome": "WireGuard Protocol",
    "categoria": "Redes, VPN & Firewall",
    "descricao": "Protocolo de VPN moderno, extremamente rápido e com código enxuto e auditado.",
    "url": "https://www.wireguard.com",
    "icone": "https://www.google.com/s2/favicons?domain=wireguard.com&sz=128",
    "tags": [
      "wireguard-official",
      "wireguard protocol",
      "wireguard",
      "vpn",
      "segurança",
      "criptografia"
    ]
  },
  {
    "id": "openvpn-cloud",
    "nome": "OpenVPN CloudConnexa",
    "categoria": "Redes, VPN & Firewall",
    "descricao": "Conectividade segura de rede corporativa como serviço (NaaS) para empresas distribuídas.",
    "url": "https://openvpn.net/cloud-vpn",
    "icone": "https://www.google.com/s2/favicons?domain=openvpn.net&sz=128",
    "tags": [
      "openvpn-cloud",
      "openvpn cloudconnexa",
      "openvpn",
      "vpn",
      "remoto",
      "segurança"
    ]
  },
  {
    "id": "nordlayer-vpn",
    "nome": "NordLayer Business VPN",
    "categoria": "Redes, VPN & Firewall",
    "descricao": "Solução de segurança de acesso remoto corporativo com IP dedicado e autenticação 2FA.",
    "url": "https://nordlayer.com",
    "icone": "https://www.google.com/s2/favicons?domain=nordlayer.com&sz=128",
    "tags": [
      "nordlayer-vpn",
      "nordlayer business vpn",
      "nordlayer",
      "vpn",
      "nord",
      "ip dedicado"
    ]
  },
  {
    "id": "pfsense-netgate",
    "nome": "pfSense by Netgate",
    "categoria": "Redes, VPN & Firewall",
    "descricao": "O sistema operacional de firewall e roteamento open-source mais confiável do mundo corporativo.",
    "url": "https://www.pfsense.org",
    "icone": "https://www.google.com/s2/favicons?domain=pfsense.org&sz=128",
    "tags": [
      "pfsense-netgate",
      "pfsense by netgate",
      "pfsense",
      "firewall",
      "roteador",
      "vpn"
    ]
  },
  {
    "id": "opnsense",
    "nome": "OPNsense Firewall",
    "categoria": "Redes, VPN & Firewall",
    "descricao": "Firewall open-source de alta performance com interface web moderna, IPS e inspeção profunda de pacotes.",
    "url": "https://opnsense.org",
    "icone": "https://www.google.com/s2/favicons?domain=opnsense.org&sz=128",
    "tags": [
      "opnsense",
      "opnsense firewall",
      "firewall",
      "ips",
      "open-source"
    ]
  },
  {
    "id": "fortinet-cloud",
    "nome": "FortiCloud Portal",
    "categoria": "Redes, VPN & Firewall",
    "descricao": "Gerenciamento unificado em nuvem de firewalls FortiGate, switches e pontos de acesso Wi-Fi.",
    "url": "https://www.forticloud.com",
    "icone": "https://www.google.com/s2/favicons?domain=forticloud.com&sz=128",
    "tags": [
      "fortinet-cloud",
      "forticloud portal",
      "fortinet",
      "fortigate",
      "firewall",
      "forticloud"
    ]
  },
  {
    "id": "sonicwall-capture",
    "nome": "SonicWall Capture Security",
    "categoria": "Redes, VPN & Firewall",
    "descricao": "Console de gerenciamento e proteção contra ameaças avançadas para firewalls SonicWall.",
    "url": "https://cloud.sonicwall.com",
    "icone": "https://www.google.com/s2/favicons?domain=sonicwall.com&sz=128",
    "tags": [
      "sonicwall-capture",
      "sonicwall capture security",
      "sonicwall",
      "firewall",
      "segurança"
    ]
  },
  {
    "id": "ubiquiti-unifi",
    "nome": "Ubiquiti UniFi Site Manager",
    "categoria": "Redes, VPN & Firewall",
    "descricao": "Gerenciamento centralizado de roteadores Dream Machine, switches e access points UniFi.",
    "url": "https://unifi.ui.com",
    "icone": "https://www.google.com/s2/favicons?domain=ui.com&sz=128",
    "tags": [
      "ubiquiti-unifi",
      "ubiquiti unifi site manager",
      "ubiquiti",
      "unifi",
      "wifi",
      "switches",
      "roteadores"
    ]
  },
  {
    "id": "mikrotik-routeros",
    "nome": "MikroTik RouterOS",
    "categoria": "Redes, VPN & Firewall",
    "descricao": "Roteamento avançado, MPLS, VPNs, BGP e controle de banda profissional para ISPs e empresas.",
    "url": "https://mikrotik.com",
    "icone": "https://www.google.com/s2/favicons?domain=mikrotik.com&sz=128",
    "tags": [
      "mikrotik-routeros",
      "mikrotik routeros",
      "mikrotik",
      "routeros",
      "bgp",
      "isp",
      "redes"
    ]
  },
  {
    "id": "tplink-omada",
    "nome": "TP-Link Omada Cloud",
    "categoria": "Redes, VPN & Firewall",
    "descricao": "Gerenciamento em nuvem de redes empresariais de custo competitivo com gateways e APs.",
    "url": "https://omada.tplinkcloud.com",
    "icone": "https://www.google.com/s2/favicons?domain=tplinkcloud.com&sz=128",
    "tags": [
      "tplink-omada",
      "tp-link omada cloud",
      "omada",
      "tplink",
      "redes",
      "wifi"
    ]
  },
  {
    "id": "aruba-central",
    "nome": "HPE Aruba Central",
    "categoria": "Redes, VPN & Firewall",
    "descricao": "Operações de rede com inteligência artificial para switches, Wi-Fi e SD-WAN da Aruba Networks.",
    "url": "https://common.cloud.hpe.com",
    "icone": "https://www.google.com/s2/favicons?domain=arubanetworks.com&sz=128",
    "tags": [
      "aruba-central",
      "hpe aruba central",
      "aruba",
      "hpe",
      "wifi",
      "switches",
      "sd-wan"
    ]
  },
  {
    "id": "pihole-network",
    "nome": "Pi-hole Network Ad-blocker",
    "categoria": "Redes, VPN & Firewall",
    "descricao": "Servidor DNS local que bloqueia anúncios, rastreadores e ameaças para todos os dispositivos da rede.",
    "url": "https://pi-hole.net",
    "icone": "https://www.google.com/s2/favicons?domain=pi-hole.net&sz=128",
    "tags": [
      "pihole-network",
      "pi-hole network ad-blocker",
      "pi-hole",
      "dns",
      "bloqueador",
      "anúncios"
    ]
  },
  {
    "id": "adguard-home",
    "nome": "AdGuard Home DNS",
    "categoria": "Redes, VPN & Firewall",
    "descricao": "Software de bloqueio de anúncios e rastreamento em nível de rede com controle parental integrado.",
    "url": "https://adguard.com/adguard-home.html",
    "icone": "https://www.google.com/s2/favicons?domain=adguard.com&sz=128",
    "tags": [
      "adguard-home",
      "adguard home dns",
      "adguard",
      "dns",
      "privacidade"
    ]
  },
  {
    "id": "nextdns",
    "nome": "NextDNS Cloud Firewall",
    "categoria": "Redes, VPN & Firewall",
    "descricao": "Serviço de DNS seguro na nuvem com bloqueio de malwares, filtros de conteúdo e logs detalhados.",
    "url": "https://my.nextdns.io",
    "icone": "https://www.google.com/s2/favicons?domain=nextdns.io&sz=128",
    "tags": [
      "nextdns",
      "nextdns cloud firewall",
      "dns",
      "segurança",
      "nuvem"
    ]
  },
  {
    "id": "cloudflare-dns",
    "nome": "Cloudflare 1.1.1.1 DNS",
    "categoria": "Redes, VPN & Firewall",
    "descricao": "O resolvedor de DNS público mais rápido do mundo com proteção estrita de privacidade.",
    "url": "https://1.1.1.1",
    "icone": "https://www.google.com/s2/favicons?domain=cloudflare.com&sz=128",
    "tags": [
      "cloudflare-dns",
      "cloudflare 1.1.1.1 dns",
      "1.1.1.1",
      "cloudflare",
      "dns",
      "rápido"
    ]
  },
  {
    "id": "wireshark-org",
    "nome": "Wireshark Packet Analyzer",
    "categoria": "Redes, VPN & Firewall",
    "descricao": "O analisador de protocolos de rede mais famoso do planeta para diagnóstico e segurança.",
    "url": "https://www.wireshark.org",
    "icone": "https://www.google.com/s2/favicons?domain=wireshark.org&sz=128",
    "tags": [
      "wireshark-org",
      "wireshark packet analyzer",
      "wireshark",
      "pacotes",
      "análise",
      "redes"
    ]
  },
  {
    "id": "speedtest-ookla",
    "nome": "Speedtest by Ookla",
    "categoria": "Redes, VPN & Firewall",
    "descricao": "Teste a velocidade de download, upload, jitter e ping da sua conexão de internet.",
    "url": "https://www.speedtest.net",
    "icone": "https://www.google.com/s2/favicons?domain=speedtest.net&sz=128",
    "tags": [
      "speedtest-ookla",
      "speedtest by ookla",
      "speedtest",
      "velocidade",
      "internet",
      "ping"
    ]
  },
  {
    "id": "fast-com",
    "nome": "Fast.com by Netflix",
    "categoria": "Redes, VPN & Firewall",
    "descricao": "Teste ultrarrápido e limpo de velocidade de internet desenvolvido pela infraestrutura da Netflix.",
    "url": "https://fast.com",
    "icone": "https://www.google.com/s2/favicons?domain=fast.com&sz=128",
    "tags": [
      "fast-com",
      "fast.com by netflix",
      "fast",
      "netflix",
      "velocidade",
      "internet"
    ]
  },
  {
    "id": "ipinfo-io",
    "nome": "IPinfo.io Geolocation",
    "categoria": "Redes, VPN & Firewall",
    "descricao": "Descubra localização geográfica de IP, provedor ASN, operadora e detalhes de conexão.",
    "url": "https://ipinfo.io",
    "icone": "https://www.google.com/s2/favicons?domain=ipinfo.io&sz=128",
    "tags": [
      "ipinfo-io",
      "ipinfo.io geolocation",
      "ipinfo",
      "ip",
      "asn",
      "geolocalização"
    ]
  },
  {
    "id": "dnschecker-org",
    "nome": "DNS Checker Global",
    "categoria": "Redes, VPN & Firewall",
    "descricao": "Verifique a propagação global de registros DNS (A, CNAME, MX, TXT) em múltiplos servidores.",
    "url": "https://dnschecker.org",
    "icone": "https://www.google.com/s2/favicons?domain=dnschecker.org&sz=128",
    "tags": [
      "dnschecker-org",
      "dns checker global",
      "dnschecker",
      "dns",
      "propagação",
      "mx"
    ]
  },
  {
    "id": "bgpview-io",
    "nome": "BGPView Global Routing",
    "categoria": "Redes, VPN & Firewall",
    "descricao": "Explorador e visualizador de roteamento BGP mundial, prefixos de rede e dados de ASN.",
    "url": "https://bgpview.io",
    "icone": "https://www.google.com/s2/favicons?domain=bgpview.io&sz=128",
    "tags": [
      "bgpview-io",
      "bgpview global routing",
      "bgp",
      "asn",
      "roteamento",
      "internet"
    ]
  },
  {
    "id": "zendesk-support",
    "nome": "Zendesk Support Suite",
    "categoria": "Help Desk & Chamados",
    "descricao": "Plataforma líder em atendimento ao cliente multicanal, base de conhecimento e tickets.",
    "url": "https://www.zendesk.com.br/login",
    "icone": "https://www.google.com/s2/favicons?domain=zendesk.com&sz=128",
    "tags": [
      "zendesk-support",
      "zendesk support suite",
      "zendesk",
      "suporte",
      "helpdesk",
      "tickets"
    ]
  },
  {
    "id": "freshdesk-support",
    "nome": "Freshdesk by Freshworks",
    "categoria": "Help Desk & Chamados",
    "descricao": "Software de atendimento ao cliente intuitivo com automação de tickets e portal de autoatendimento.",
    "url": "https://freshdesk.com/login",
    "icone": "https://www.google.com/s2/favicons?domain=freshdesk.com&sz=128",
    "tags": [
      "freshdesk-support",
      "freshdesk by freshworks",
      "freshdesk",
      "freshworks",
      "tickets",
      "helpdesk"
    ]
  },
  {
    "id": "servicenow-itsm",
    "nome": "ServiceNow Enterprise",
    "categoria": "Help Desk & Chamados",
    "descricao": "A plataforma corporativa líder mundial em automação de fluxos de trabalho de TI e gestão de ativos.",
    "url": "https://www.servicenow.com",
    "icone": "https://www.google.com/s2/favicons?domain=servicenow.com&sz=128",
    "tags": [
      "servicenow-itsm",
      "servicenow enterprise",
      "servicenow",
      "itsm",
      "itil",
      "corporativo"
    ]
  },
  {
    "id": "glpi-cloud",
    "nome": "GLPI Network Cloud",
    "categoria": "Help Desk & Chamados",
    "descricao": "Gerenciador open-source completo de parque de informática, inventário de ativos e helpdesk.",
    "url": "https://glpi-project.org",
    "icone": "https://www.google.com/s2/favicons?domain=glpi-project.org&sz=128",
    "tags": [
      "glpi-cloud",
      "glpi network cloud",
      "glpi",
      "inventário",
      "chamados",
      "ti",
      "open-source"
    ]
  },
  {
    "id": "movidesk",
    "nome": "Movidesk Central de Atendimento",
    "categoria": "Help Desk & Chamados",
    "descricao": "Software brasileiro de help desk e service desk com relatórios avançados de SLA e pesquisas CSAT.",
    "url": "https://app.movidesk.com",
    "icone": "https://www.google.com/s2/favicons?domain=movidesk.com&sz=128",
    "tags": [
      "movidesk",
      "movidesk central de atendimento",
      "chamados",
      "sla",
      "helpdesk",
      "csat"
    ]
  },
  {
    "id": "tiflux-helpdesk",
    "nome": "Tiflux Service Desk",
    "categoria": "Help Desk & Chamados",
    "descricao": "Service desk com catálogo de serviços, controle de SLA e automação para equipes de TI e MSPs.",
    "url": "https://app.tiflux.com.br",
    "icone": "https://www.google.com/s2/favicons?domain=tiflux.com.br&sz=128",
    "tags": [
      "tiflux-helpdesk",
      "tiflux service desk",
      "tiflux",
      "sla",
      "service desk",
      "chamados"
    ]
  },
  {
    "id": "milldesk",
    "nome": "Milldesk Help Desk",
    "categoria": "Help Desk & Chamados",
    "descricao": "Sistema de gerenciamento de chamados baseado nas melhores práticas da biblioteca ITIL.",
    "url": "https://app.milldesk.com",
    "icone": "https://www.google.com/s2/favicons?domain=milldesk.com.br&sz=128",
    "tags": [
      "milldesk",
      "milldesk help desk",
      "itil",
      "tickets",
      "suporte"
    ]
  },
  {
    "id": "tomticket",
    "nome": "TomTicket Help Desk",
    "categoria": "Help Desk & Chamados",
    "descricao": "Gestão de chamados, chat online e base de conhecimento acessível para pequenas e médias empresas.",
    "url": "https://www.tomticket.com",
    "icone": "https://www.google.com/s2/favicons?domain=tomticket.com&sz=128",
    "tags": [
      "tomticket",
      "tomticket help desk",
      "chamados",
      "chat",
      "suporte"
    ]
  },
  {
    "id": "helpscout",
    "nome": "Help Scout Shared Inbox",
    "categoria": "Help Desk & Chamados",
    "descricao": "Caixa de entrada compartilhada e base de artigos que faz o suporte parecer pessoal e humano.",
    "url": "https://secure.helpscout.net/members/login",
    "icone": "https://www.google.com/s2/favicons?domain=helpscout.com&sz=128",
    "tags": [
      "helpscout",
      "help scout shared inbox",
      "inbox",
      "suporte",
      "tickets"
    ]
  },
  {
    "id": "front-app",
    "nome": "Front Customer Operations",
    "categoria": "Help Desk & Chamados",
    "descricao": "Plataforma de colaboração em equipe para gerenciar e-mails compartilhados e mensagens de clientes.",
    "url": "https://app.frontapp.com",
    "icone": "https://www.google.com/s2/favicons?domain=front.com&sz=128",
    "tags": [
      "front-app",
      "front customer operations",
      "front",
      "inbox",
      "equipe",
      "atendimento"
    ]
  },
  {
    "id": "gorgias-ecommerce",
    "nome": "Gorgias E-commerce Support",
    "categoria": "Help Desk & Chamados",
    "descricao": "Helpdesk especializado em lojas virtuais Shopify e VTEX com dados de pedidos integrados.",
    "url": "https://app.gorgias.com",
    "icone": "https://www.google.com/s2/favicons?domain=gorgias.com&sz=128",
    "tags": [
      "gorgias-ecommerce",
      "gorgias e-commerce support",
      "gorgias",
      "shopify",
      "vtex",
      "ecommerce"
    ]
  },
  {
    "id": "zoho-desk",
    "nome": "Zoho Desk",
    "categoria": "Help Desk & Chamados",
    "descricao": "Central de ajuda com inteligência artificial para atendimento omnicanal contextualizado.",
    "url": "https://desk.zoho.com",
    "icone": "https://www.google.com/s2/favicons?domain=zoho.com&sz=128",
    "tags": [
      "zoho-desk",
      "zoho desk",
      "zoho",
      "chamados",
      "suporte"
    ]
  },
  {
    "id": "liveagent",
    "nome": "LiveAgent Help Desk",
    "categoria": "Help Desk & Chamados",
    "descricao": "Software com chat ao vivo ultrarrápido, central de chamadas e gerenciamento unificado de tickets.",
    "url": "https://www.liveagent.com",
    "icone": "https://www.google.com/s2/favicons?domain=liveagent.com&sz=128",
    "tags": [
      "liveagent",
      "liveagent help desk",
      "chat",
      "chamadas",
      "tickets"
    ]
  },
  {
    "id": "happyfox",
    "nome": "HappyFox Help Desk",
    "categoria": "Help Desk & Chamados",
    "descricao": "Software de tickets prático com automação de fluxos de trabalho e suporte a múltiplos canais.",
    "url": "https://www.happyfox.com",
    "icone": "https://www.google.com/s2/favicons?domain=happyfox.com&sz=128",
    "tags": [
      "happyfox",
      "happyfox help desk",
      "tickets",
      "suporte",
      "automação"
    ]
  },
  {
    "id": "crisp-chat",
    "nome": "Crisp Customer Messaging",
    "categoria": "Help Desk & Chamados",
    "descricao": "Plataforma de mensagens completa com chat ao vivo, co-browsing e base de conhecimento moderna.",
    "url": "https://app.crisp.chat",
    "icone": "https://www.google.com/s2/favicons?domain=crisp.chat&sz=128",
    "tags": [
      "crisp-chat",
      "crisp customer messaging",
      "crisp",
      "chat",
      "suporte",
      "mensagens"
    ]
  },
  {
    "id": "chatwoot-open",
    "nome": "Chatwoot Open Source",
    "categoria": "Help Desk & Chamados",
    "descricao": "A melhor alternativa open-source ao Intercom para atendimento ao cliente via WhatsApp e redes.",
    "url": "https://app.chatwoot.com",
    "icone": "https://www.google.com/s2/favicons?domain=chatwoot.com&sz=128",
    "tags": [
      "chatwoot-open",
      "chatwoot open source",
      "chatwoot",
      "open-source",
      "whatsapp",
      "omnichannel"
    ]
  },
  {
    "id": "osticket",
    "nome": "osTicket Support System",
    "categoria": "Help Desk & Chamados",
    "descricao": "Sistema de chamados open-source confiável e amplamente instalado em servidores corporativos.",
    "url": "https://osticket.com",
    "icone": "https://www.google.com/s2/favicons?domain=osticket.com&sz=128",
    "tags": [
      "osticket",
      "osticket support system",
      "open-source",
      "tickets",
      "grátis"
    ]
  },
  {
    "id": "hesk-helpdesk",
    "nome": "Hesk Help Desk",
    "categoria": "Help Desk & Chamados",
    "descricao": "Software de tickets leve e descomplicado para equipes que precisam de agilidade no atendimento.",
    "url": "https://www.hesk.com",
    "icone": "https://www.google.com/s2/favicons?domain=hesk.com&sz=128",
    "tags": [
      "hesk-helpdesk",
      "hesk help desk",
      "hesk",
      "suporte",
      "chamados",
      "tickets"
    ]
  },
  {
    "id": "spiceworks-helpdesk",
    "nome": "Spiceworks Cloud Help Desk",
    "categoria": "Help Desk & Chamados",
    "descricao": "Help desk em nuvem 100% gratuito projetado especificamente para administradores de TI.",
    "url": "https://www.spiceworks.com/free-help-desk-software",
    "icone": "https://www.google.com/s2/favicons?domain=spiceworks.com&sz=128",
    "tags": [
      "spiceworks-helpdesk",
      "spiceworks cloud help desk",
      "spiceworks",
      "grátis",
      "ti",
      "chamados"
    ]
  },
  {
    "id": "invgate-service",
    "nome": "InvGate Service Desk",
    "categoria": "Help Desk & Chamados",
    "descricao": "Solução intuitiva de ITSM certificada pela ITIL com automação sem código e relatórios ágeis.",
    "url": "https://invgate.com",
    "icone": "https://www.google.com/s2/favicons?domain=invgate.com&sz=128",
    "tags": [
      "invgate-service",
      "invgate service desk",
      "invgate",
      "itsm",
      "itil",
      "tickets"
    ]
  },
  {
    "id": "solarwinds-servicedesk",
    "nome": "SolarWinds Service Desk",
    "categoria": "Help Desk & Chamados",
    "descricao": "Gerenciamento moderno de serviços de TI e ativos de hardware e software (ITAM).",
    "url": "https://www.solarwinds.com/service-desk",
    "icone": "https://www.google.com/s2/favicons?domain=solarwinds.com&sz=128",
    "tags": [
      "solarwinds-servicedesk",
      "solarwinds service desk",
      "solarwinds",
      "itsm",
      "itam",
      "ativos"
    ]
  },
  {
    "id": "manageengine-servicedesk",
    "nome": "ManageEngine ServiceDesk Plus",
    "categoria": "Help Desk & Chamados",
    "descricao": "Software abrangente de helpdesk e ITIL para controle de chamados, mudanças e contratos de TI.",
    "url": "https://www.manageengine.com/products/service-desk",
    "icone": "https://www.google.com/s2/favicons?domain=manageengine.com&sz=128",
    "tags": [
      "manageengine-servicedesk",
      "manageengine servicedesk plus",
      "manageengine",
      "servicedesk",
      "itil",
      "ativos"
    ]
  },
  {
    "id": "octadesk",
    "nome": "Octadesk Help Desk",
    "categoria": "Help Desk & Chamados",
    "descricao": "Plataforma brasileira de chat, WhatsApp, e-mail e help desk para times de suporte e vendas.",
    "url": "https://app.octadesk.com",
    "icone": "https://www.google.com/s2/favicons?domain=octadesk.com&sz=128",
    "tags": [
      "octadesk",
      "octadesk help desk",
      "whatsapp",
      "chat",
      "suporte"
    ]
  },
  {
    "id": "tawk-to",
    "nome": "tawk.to 100% Free Chat",
    "categoria": "Help Desk & Chamados",
    "descricao": "O aplicativo de chat ao vivo mais usado do mundo, totalmente gratuito e sem limites de operadores.",
    "url": "https://dashboard.tawk.to",
    "icone": "https://www.google.com/s2/favicons?domain=tawk.to&sz=128",
    "tags": [
      "tawk-to",
      "tawk.to 100% free chat",
      "tawk.to",
      "chat",
      "grátis",
      "atendimento"
    ]
  },
  {
    "id": "commvault-cloud",
    "nome": "Commvault Cloud",
    "categoria": "Backup & Armazenamento",
    "descricao": "Resiliência cibernética corporativa e proteção de dados em ambientes híbridos e multi-nuvem.",
    "url": "https://www.commvault.com",
    "icone": "https://www.google.com/s2/favicons?domain=commvault.com&sz=128",
    "tags": [
      "commvault-cloud",
      "commvault cloud",
      "commvault",
      "backup",
      "nuvem",
      "híbrido"
    ]
  },
  {
    "id": "rubrik-security",
    "nome": "Rubrik Zero Trust Data",
    "categoria": "Backup & Armazenamento",
    "descricao": "Segurança de dados e recuperação instantânea contra ataques de ransomware com backups imutáveis.",
    "url": "https://www.rubrik.com",
    "icone": "https://www.google.com/s2/favicons?domain=rubrik.com&sz=128",
    "tags": [
      "rubrik-security",
      "rubrik zero trust data",
      "rubrik",
      "imutável",
      "ransomware",
      "backup"
    ]
  },
  {
    "id": "cohesity-data",
    "nome": "Cohesity Data Cloud",
    "categoria": "Backup & Armazenamento",
    "descricao": "Gerenciamento unificado de dados secundários, backup corporativo e análise de segurança.",
    "url": "https://www.cohesity.com",
    "icone": "https://www.google.com/s2/favicons?domain=cohesity.com&sz=128",
    "tags": [
      "cohesity-data",
      "cohesity data cloud",
      "cohesity",
      "backup",
      "segurança",
      "nuvem"
    ]
  },
  {
    "id": "datto-backup",
    "nome": "Datto Continuity",
    "categoria": "Backup & Armazenamento",
    "descricao": "Aparelhos BCDR híbridos com virtualização instantânea na nuvem para continuidade de negócios.",
    "url": "https://www.datto.com",
    "icone": "https://www.google.com/s2/favicons?domain=datto.com&sz=128",
    "tags": [
      "datto-backup",
      "datto continuity",
      "datto",
      "bcdr",
      "backup",
      "continuidade"
    ]
  },
  {
    "id": "carbonite-backup",
    "nome": "Carbonite / OpenText",
    "categoria": "Backup & Armazenamento",
    "descricao": "Proteção automática e contínua de arquivos e bancos de dados para pequenas e médias empresas.",
    "url": "https://account.carbonite.com",
    "icone": "https://www.google.com/s2/favicons?domain=carbonite.com&sz=128",
    "tags": [
      "carbonite-backup",
      "carbonite / opentext",
      "carbonite",
      "backup",
      "nuvem",
      "arquivos"
    ]
  },
  {
    "id": "crashplan-pro",
    "nome": "CrashPlan for Business",
    "categoria": "Backup & Armazenamento",
    "descricao": "Backup automático em nuvem com retenção ilimitada de versões de arquivos de computadores.",
    "url": "https://www.crashplan.com",
    "icone": "https://www.google.com/s2/favicons?domain=crashplan.com&sz=128",
    "tags": [
      "crashplan-pro",
      "crashplan for business",
      "crashplan",
      "backup",
      "versões",
      "endpoints"
    ]
  },
  {
    "id": "synology-quickconnect",
    "nome": "Synology DSM NAS",
    "categoria": "Backup & Armazenamento",
    "descricao": "Sistema operacional para storages NAS Synology com nuvem privada, backups e compartilhamento.",
    "url": "https://quickconnect.to",
    "icone": "https://www.google.com/s2/favicons?domain=synology.com&sz=128",
    "tags": [
      "synology-quickconnect",
      "synology dsm nas",
      "synology",
      "nas",
      "storage",
      "nuvem privada"
    ]
  },
  {
    "id": "qnap-qts",
    "nome": "QNAP QTS Cloud Portal",
    "categoria": "Backup & Armazenamento",
    "descricao": "Gerenciamento de storages de rede QNAP para armazenamento de alto desempenho e snapshots.",
    "url": "https://www.qnap.com",
    "icone": "https://www.google.com/s2/favicons?domain=qnap.com&sz=128",
    "tags": [
      "qnap-qts",
      "qnap qts cloud portal",
      "qnap",
      "nas",
      "storage",
      "snapshots"
    ]
  },
  {
    "id": "truenas-scale",
    "nome": "TrueNAS CORE / SCALE",
    "categoria": "Backup & Armazenamento",
    "descricao": "O sistema operacional de armazenamento open-source líder mundial baseado no robusto sistema ZFS.",
    "url": "https://www.truenas.com",
    "icone": "https://www.google.com/s2/favicons?domain=truenas.com&sz=128",
    "tags": [
      "truenas-scale",
      "truenas core / scale",
      "truenas",
      "zfs",
      "nas",
      "storage",
      "open-source"
    ]
  },
  {
    "id": "nextcloud-hub",
    "nome": "Nextcloud Hub",
    "categoria": "Backup & Armazenamento",
    "descricao": "A suíte de colaboração e produtividade auto-hospedada mais segura para controle total dos seus dados.",
    "url": "https://nextcloud.com",
    "icone": "https://www.google.com/s2/favicons?domain=nextcloud.com&sz=128",
    "tags": [
      "nextcloud-hub",
      "nextcloud hub",
      "nextcloud",
      "nuvem privada",
      "arquivos",
      "colaboração"
    ]
  },
  {
    "id": "owncloud-infinite",
    "nome": "ownCloud Infinite Scale",
    "categoria": "Backup & Armazenamento",
    "descricao": "Plataforma corporativa de sincronização e compartilhamento de arquivos com governança rígida.",
    "url": "https://owncloud.com",
    "icone": "https://www.google.com/s2/favicons?domain=owncloud.com&sz=128",
    "tags": [
      "owncloud-infinite",
      "owncloud infinite scale",
      "owncloud",
      "armazenamento",
      "sincronização"
    ]
  },
  {
    "id": "seafile-sync",
    "nome": "Seafile Cloud Storage",
    "categoria": "Backup & Armazenamento",
    "descricao": "Sistema de hospedagem de arquivos open-source ultrarrápido com sincronização em nível de bloco.",
    "url": "https://www.seafile.com",
    "icone": "https://www.google.com/s2/favicons?domain=seafile.com&sz=128",
    "tags": [
      "seafile-sync",
      "seafile cloud storage",
      "seafile",
      "sincronização",
      "armazenamento",
      "arquivos"
    ]
  },
  {
    "id": "rclone-org",
    "nome": "Rclone Cloud Sync",
    "categoria": "Backup & Armazenamento",
    "descricao": "O 'canivete suíço' em linha de comando para sincronizar arquivos com mais de 40 provedores de nuvem.",
    "url": "https://rclone.org",
    "icone": "https://www.google.com/s2/favicons?domain=rclone.org&sz=128",
    "tags": [
      "rclone-org",
      "rclone cloud sync",
      "rclone",
      "sincronização",
      "s3",
      "backup",
      "nuvem"
    ]
  },
  {
    "id": "duplicati-backup",
    "nome": "Duplicati Cloud Backup",
    "categoria": "Backup & Armazenamento",
    "descricao": "Software gratuito de backup com criptografia forte AES-256 e suporte a Google Drive, S3 e SSH.",
    "url": "https://www.duplicati.com",
    "icone": "https://www.google.com/s2/favicons?domain=duplicati.com&sz=128",
    "tags": [
      "duplicati-backup",
      "duplicati cloud backup",
      "duplicati",
      "backup",
      "criptografia",
      "grátis"
    ]
  },
  {
    "id": "borgbackup",
    "nome": "BorgBackup Deduplicating",
    "categoria": "Backup & Armazenamento",
    "descricao": "Programa de backup com desduplicação eficiente de dados, compressão e criptografia autenticada.",
    "url": "https://www.borgbackup.org",
    "icone": "https://www.google.com/s2/favicons?domain=borgbackup.org&sz=128",
    "tags": [
      "borgbackup",
      "borgbackup deduplicating",
      "borg",
      "backup",
      "desduplicação",
      "linux"
    ]
  },
  {
    "id": "urbackup",
    "nome": "UrBackup Client/Server",
    "categoria": "Backup & Armazenamento",
    "descricao": "Sistema cliente/servidor open-source para backup de imagens de disco completas e arquivos em rede.",
    "url": "https://www.urbackup.org",
    "icone": "https://www.google.com/s2/favicons?domain=urbackup.org&sz=128",
    "tags": [
      "urbackup",
      "urbackup client/server",
      "imagem",
      "disco",
      "redes"
    ]
  },
  {
    "id": "proxmox-backup",
    "nome": "Proxmox Backup Server",
    "categoria": "Backup & Armazenamento",
    "descricao": "Solução corporativa de backup para máquinas virtuais e containers com suporte a desduplicação.",
    "url": "https://www.proxmox.com/en/proxmox-backup-server",
    "icone": "https://www.google.com/s2/favicons?domain=proxmox.com&sz=128",
    "tags": [
      "proxmox-backup",
      "proxmox backup server",
      "proxmox",
      "pbs",
      "backup",
      "vms",
      "containers"
    ]
  },
  {
    "id": "dropbox-business",
    "nome": "Dropbox Business",
    "categoria": "Backup & Armazenamento",
    "descricao": "Sincronização de arquivos veloz, compartilhamento seguro e integração com ferramentas corporativas.",
    "url": "https://www.dropbox.com/login",
    "icone": "https://www.google.com/s2/favicons?domain=dropbox.com&sz=128",
    "tags": [
      "dropbox-business",
      "dropbox business",
      "dropbox",
      "arquivos",
      "sincronização",
      "nuvem"
    ]
  },
  {
    "id": "box-enterprise",
    "nome": "Box.com Secure Cloud",
    "categoria": "Backup & Armazenamento",
    "descricao": "Gestão segura de conteúdo corporativo com conformidade avançada, criptografia e fluxos de trabalho.",
    "url": "https://account.box.com/login",
    "icone": "https://www.google.com/s2/favicons?domain=box.com&sz=128",
    "tags": [
      "box-enterprise",
      "box.com secure cloud",
      "box",
      "conteúdo",
      "armazenamento",
      "compliance"
    ]
  },
  {
    "id": "github-hub",
    "nome": "GitHub Enterprise",
    "categoria": "DevOps & Contêineres",
    "descricao": "A maior plataforma de hospedagem de código-fonte, revisão de pull requests e colaboração do mundo.",
    "url": "https://github.com/login",
    "icone": "https://www.google.com/s2/favicons?domain=github.com&sz=128",
    "tags": [
      "github-hub",
      "github enterprise",
      "github",
      "git",
      "código",
      "repositório",
      "pr"
    ]
  },
  {
    "id": "gitlab-cloud",
    "nome": "GitLab DevOps Platform",
    "categoria": "DevOps & Contêineres",
    "descricao": "Plataforma completa de DevSecOps em um único aplicativo cobrindo todo o ciclo de vida do software.",
    "url": "https://gitlab.com/users/sign_in",
    "icone": "https://www.google.com/s2/favicons?domain=gitlab.com&sz=128",
    "tags": [
      "gitlab-cloud",
      "gitlab devops platform",
      "gitlab",
      "git",
      "ci/cd",
      "devops"
    ]
  },
  {
    "id": "bitbucket-atlassian",
    "nome": "Bitbucket by Atlassian",
    "categoria": "DevOps & Contêineres",
    "descricao": "Gerenciamento de repositórios Git com integração profunda ao Jira Software e pipelines integrados.",
    "url": "https://bitbucket.org/account/signin",
    "icone": "https://www.google.com/s2/favicons?domain=bitbucket.org&sz=128",
    "tags": [
      "bitbucket-atlassian",
      "bitbucket by atlassian",
      "bitbucket",
      "atlassian",
      "git",
      "pipelines"
    ]
  },
  {
    "id": "docker-desktop",
    "nome": "Docker Desktop Hub",
    "categoria": "DevOps & Contêineres",
    "descricao": "Ambiente de desenvolvimento para criar, compartilhar e rodar aplicações em contêineres no Mac/Windows.",
    "url": "https://www.docker.com",
    "icone": "https://www.google.com/s2/favicons?domain=docker.com&sz=128",
    "tags": [
      "docker-desktop",
      "docker desktop hub",
      "docker",
      "desktop",
      "containers",
      "desenvolvimento"
    ]
  },
  {
    "id": "kubernetes-dashboard",
    "nome": "Kubernetes Dashboard",
    "categoria": "DevOps & Contêineres",
    "descricao": "Interface web oficial para gerenciar clusters, pods, deployments e serviços do Kubernetes.",
    "url": "https://kubernetes.io",
    "icone": "https://www.google.com/s2/favicons?domain=kubernetes.io&sz=128",
    "tags": [
      "kubernetes-dashboard",
      "kubernetes dashboard",
      "kubernetes",
      "k8s",
      "clusters",
      "pods",
      "deployments"
    ]
  },
  {
    "id": "openshift-redhat",
    "nome": "Red Hat OpenShift",
    "categoria": "DevOps & Contêineres",
    "descricao": "Plataforma empresarial de Kubernetes líder da indústria para inovação em nuvem híbrida.",
    "url": "https://cloud.redhat.com",
    "icone": "https://www.google.com/s2/favicons?domain=redhat.com&sz=128",
    "tags": [
      "openshift-redhat",
      "red hat openshift",
      "redhat",
      "openshift",
      "kubernetes",
      "corporativo"
    ]
  },
  {
    "id": "rancher-manager",
    "nome": "SUSE Rancher",
    "categoria": "DevOps & Contêineres",
    "descricao": "Gerenciamento centralizado de múltiplos clusters Kubernetes em qualquer provedor de nuvem.",
    "url": "https://www.rancher.com",
    "icone": "https://www.google.com/s2/favicons?domain=rancher.com&sz=128",
    "tags": [
      "rancher-manager",
      "suse rancher",
      "rancher",
      "suse",
      "kubernetes",
      "clusters"
    ]
  },
  {
    "id": "portainer-io",
    "nome": "Portainer Container Manager",
    "categoria": "DevOps & Contêineres",
    "descricao": "Painel web simplificado para implantar e monitorar contêineres Docker, Docker Swarm e Kubernetes.",
    "url": "https://www.portainer.io",
    "icone": "https://www.google.com/s2/favicons?domain=portainer.io&sz=128",
    "tags": [
      "portainer-io",
      "portainer container manager",
      "portainer",
      "docker",
      "containers",
      "painel"
    ]
  },
  {
    "id": "terraform-cloud",
    "nome": "HashiCorp Terraform Cloud",
    "categoria": "DevOps & Contêineres",
    "descricao": "Infraestrutura como Código (IaC) para provisionar e gerenciar recursos em qualquer nuvem de forma declarativa.",
    "url": "https://app.terraform.io",
    "icone": "https://www.google.com/s2/favicons?domain=terraform.io&sz=128",
    "tags": [
      "terraform-cloud",
      "hashicorp terraform cloud",
      "terraform",
      "iac",
      "hashicorp",
      "infraestrutura"
    ]
  },
  {
    "id": "hashicorp-vault",
    "nome": "HashiCorp Vault",
    "categoria": "DevOps & Contêineres",
    "descricao": "Gerenciamento seguro de segredos corporativos, certificados SSL, senhas e chaves de criptografia.",
    "url": "https://www.vaultproject.io",
    "icone": "https://www.google.com/s2/favicons?domain=vaultproject.io&sz=128",
    "tags": [
      "hashicorp-vault",
      "hashicorp vault",
      "vault",
      "segredos",
      "certificados",
      "segurança"
    ]
  },
  {
    "id": "hashicorp-consul",
    "nome": "HashiCorp Consul",
    "categoria": "DevOps & Contêineres",
    "descricao": "Descoberta de serviços e malha de serviços (service mesh) segura para ambientes distribuídos.",
    "url": "https://www.consul.io",
    "icone": "https://www.google.com/s2/favicons?domain=consul.io&sz=128",
    "tags": [
      "hashicorp-consul",
      "hashicorp consul",
      "consul",
      "service mesh",
      "redes",
      "microsserviços"
    ]
  },
  {
    "id": "ansible-automation",
    "nome": "Red Hat Ansible Automation",
    "categoria": "DevOps & Contêineres",
    "descricao": "Automação sem agentes para configuração de sistemas, implantação de software e orquestração de TI.",
    "url": "https://www.ansible.com",
    "icone": "https://www.google.com/s2/favicons?domain=ansible.com&sz=128",
    "tags": [
      "ansible-automation",
      "red hat ansible automation",
      "ansible",
      "playbooks",
      "automação",
      "redhat"
    ]
  },
  {
    "id": "jenkins-ci",
    "nome": "Jenkins Automation Server",
    "categoria": "DevOps & Contêineres",
    "descricao": "O servidor de automação open-source mais tradicional para pipelines de Integração e Entrega Contínua (CI/CD).",
    "url": "https://www.jenkins.io",
    "icone": "https://www.google.com/s2/favicons?domain=jenkins.io&sz=128",
    "tags": [
      "jenkins-ci",
      "jenkins automation server",
      "jenkins",
      "ci",
      "cd",
      "pipelines",
      "automação"
    ]
  },
  {
    "id": "circleci",
    "nome": "CircleCI Cloud",
    "categoria": "DevOps & Contêineres",
    "descricao": "Pipelines de CI/CD em nuvem ultrarrápidos para testar e lançar software com confiança.",
    "url": "https://circleci.com/vcs-authorize",
    "icone": "https://www.google.com/s2/favicons?domain=circleci.com&sz=128",
    "tags": [
      "circleci",
      "circleci cloud",
      "ci",
      "cd",
      "deploy"
    ]
  },
  {
    "id": "travis-ci",
    "nome": "Travis CI",
    "categoria": "DevOps & Contêineres",
    "descricao": "Plataforma de integração contínua na nuvem para construir e testar projetos de software.",
    "url": "https://app.travis-ci.com",
    "icone": "https://www.google.com/s2/favicons?domain=travis-ci.com&sz=128",
    "tags": [
      "travis-ci",
      "travis ci",
      "travis",
      "ci",
      "testes",
      "builds"
    ]
  },
  {
    "id": "argocd",
    "nome": "Argo CD GitOps",
    "categoria": "DevOps & Contêineres",
    "descricao": "Ferramenta declarativa de GitOps para Entrega Contínua automatizada no Kubernetes.",
    "url": "https://argoproj.github.io/cd",
    "icone": "https://www.google.com/s2/favicons?domain=github.io&sz=128",
    "tags": [
      "argocd",
      "argo cd gitops",
      "gitops",
      "kubernetes",
      "cd"
    ]
  },
  {
    "id": "fluxcd",
    "nome": "Flux CD GitOps",
    "categoria": "DevOps & Contêineres",
    "descricao": "Conjunto de operadores contínuos para manter clusters Kubernetes em sincronia com repositórios Git.",
    "url": "https://fluxcd.io",
    "icone": "https://www.google.com/s2/favicons?domain=fluxcd.io&sz=128",
    "tags": [
      "fluxcd",
      "flux cd gitops",
      "flux",
      "gitops",
      "kubernetes"
    ]
  },
  {
    "id": "pulumi-cloud",
    "nome": "Pulumi Infrastructure as Code",
    "categoria": "DevOps & Contêineres",
    "descricao": "Construa infraestrutura em nuvem usando linguagens reais de programação como TypeScript, Python e Go.",
    "url": "https://app.pulumi.com",
    "icone": "https://www.google.com/s2/favicons?domain=pulumi.com&sz=128",
    "tags": [
      "pulumi-cloud",
      "pulumi infrastructure as code",
      "pulumi",
      "iac",
      "typescript",
      "python"
    ]
  },
  {
    "id": "helm-sh",
    "nome": "Helm Kubernetes Package",
    "categoria": "DevOps & Contêineres",
    "descricao": "O gerenciador de pacotes padrão para o Kubernetes para instalar aplicações complexas com charts.",
    "url": "https://helm.sh",
    "icone": "https://www.google.com/s2/favicons?domain=helm.sh&sz=128",
    "tags": [
      "helm-sh",
      "helm kubernetes package",
      "helm",
      "charts",
      "kubernetes",
      "pacotes"
    ]
  },
  {
    "id": "sonatype-nexus",
    "nome": "Sonatype Nexus Repository",
    "categoria": "DevOps & Contêineres",
    "descricao": "Gerenciamento centralizado de binários e dependências Maven, npm, PyPI e imagens Docker.",
    "url": "https://www.sonatype.com/products/sonatype-nexus-repository",
    "icone": "https://www.google.com/s2/favicons?domain=sonatype.com&sz=128",
    "tags": [
      "sonatype-nexus",
      "sonatype nexus repository",
      "nexus",
      "repositório",
      "binários",
      "npm",
      "maven"
    ]
  },
  {
    "id": "jfrog-artifactory",
    "nome": "JFrog Artifactory",
    "categoria": "DevOps & Contêineres",
    "descricao": "A espinha dorsal universal de DevOps para gerenciar todos os seus pacotes, artefatos e builds.",
    "url": "https://jfrog.com/artifactory",
    "icone": "https://www.google.com/s2/favicons?domain=jfrog.com&sz=128",
    "tags": [
      "jfrog-artifactory",
      "jfrog artifactory",
      "jfrog",
      "artifactory",
      "artefatos",
      "devops"
    ]
  },
  {
    "id": "trivy-security",
    "nome": "Aqua Trivy Scanner",
    "categoria": "DevOps & Contêineres",
    "descricao": "Scanner de vulnerabilidades abrangente para contêineres, repositórios Git e arquivos de configuração.",
    "url": "https://trivy.dev",
    "icone": "https://www.google.com/s2/favicons?domain=trivy.dev&sz=128",
    "tags": [
      "trivy-security",
      "aqua trivy scanner",
      "trivy",
      "vulnerabilidades",
      "containers",
      "segurança"
    ]
  },
  {
    "id": "datadog-ci",
    "nome": "Datadog CI Visibility",
    "categoria": "DevOps & Contêineres",
    "descricao": "Monitore o desempenho de pipelines de build e testes unitários para acelerar o desenvolvimento.",
    "url": "https://www.datadoghq.com/product/ci-cd",
    "icone": "https://www.google.com/s2/favicons?domain=datadoghq.com&sz=128",
    "tags": [
      "datadog-ci",
      "datadog ci visibility",
      "datadog",
      "ci",
      "pipelines",
      "testes"
    ]
  },
  {
    "id": "launchdarkly",
    "nome": "LaunchDarkly Feature Flags",
    "categoria": "DevOps & Contêineres",
    "descricao": "Gerenciamento de feature flags em escala para lançar novos recursos para usuários gradualmente sem deploys.",
    "url": "https://app.launchdarkly.com",
    "icone": "https://www.google.com/s2/favicons?domain=launchdarkly.com&sz=128",
    "tags": [
      "launchdarkly",
      "launchdarkly feature flags",
      "feature flags",
      "deploys",
      "testes"
    ]
  },
  {
    "id": "postman-devops",
    "nome": "Postman API Platform",
    "categoria": "DevOps & Contêineres",
    "descricao": "A plataforma de APIs mais usada do mundo para projetar, testar, documentar e monitorar endpoints.",
    "url": "https://web.postman.co",
    "icone": "https://www.google.com/s2/favicons?domain=postman.com&sz=128",
    "tags": [
      "postman-devops",
      "postman api platform",
      "postman",
      "api",
      "rest",
      "testes",
      "documentação"
    ]
  },
  {
    "id": "insomnia-rest",
    "nome": "Insomnia REST Client",
    "categoria": "DevOps & Contêineres",
    "descricao": "Cliente de API moderno e elegante da Kong para depurar requisições GraphQL, REST e gRPC.",
    "url": "https://insomnia.rest",
    "icone": "https://www.google.com/s2/favicons?domain=insomnia.rest&sz=128",
    "tags": [
      "insomnia-rest",
      "insomnia rest client",
      "insomnia",
      "api",
      "graphql",
      "grpc",
      "rest"
    ]
  },
  {
    "id": "swaggerhub",
    "nome": "SwaggerHub by SmartBear",
    "categoria": "DevOps & Contêineres",
    "descricao": "Design e documentação padronizada de APIs com a especificação OpenAPI (Swagger).",
    "url": "https://app.swaggerhub.com",
    "icone": "https://www.google.com/s2/favicons?domain=swagger.io&sz=128",
    "tags": [
      "swaggerhub",
      "swaggerhub by smartbear",
      "swagger",
      "openapi",
      "api",
      "documentação"
    ]
  },
  {
    "id": "hoppscotch",
    "nome": "Hoppscotch Open API Client",
    "categoria": "DevOps & Contêineres",
    "descricao": "O cliente de desenvolvimento de APIs open-source baseado na web mais leve e rápido da atualidade.",
    "url": "https://hoppscotch.io",
    "icone": "https://www.google.com/s2/favicons?domain=hoppscotch.io&sz=128",
    "tags": [
      "hoppscotch",
      "hoppscotch open api client",
      "api",
      "open-source",
      "web"
    ]
  },
  {
    "id": "usebruno",
    "nome": "Bruno API Client",
    "categoria": "DevOps & Contêineres",
    "descricao": "Cliente de API offline-first que armazena suas coleções em pastas normais versionáveis via Git.",
    "url": "https://www.usebruno.com",
    "icone": "https://www.google.com/s2/favicons?domain=usebruno.com&sz=128",
    "tags": [
      "usebruno",
      "bruno api client",
      "bruno",
      "api",
      "offline",
      "git"
    ]
  },
  {
    "id": "postgresql-org",
    "nome": "PostgreSQL Official Hub",
    "categoria": "Bancos de Dados & Analytics",
    "descricao": "O banco de dados relacional de código aberto mais avançado e confiável do mundo.",
    "url": "https://www.postgresql.org",
    "icone": "https://www.google.com/s2/favicons?domain=postgresql.org&sz=128",
    "tags": [
      "postgresql-org",
      "postgresql official hub",
      "postgresql",
      "postgres",
      "sql",
      "banco"
    ]
  },
  {
    "id": "mysql-community",
    "nome": "MySQL Database",
    "categoria": "Bancos de Dados & Analytics",
    "descricao": "O sistema de gerenciamento de banco de dados SQL open-source mais popular da internet.",
    "url": "https://www.mysql.com",
    "icone": "https://www.google.com/s2/favicons?domain=mysql.com&sz=128",
    "tags": [
      "mysql-community",
      "mysql database",
      "mysql",
      "sql",
      "banco",
      "relacional"
    ]
  },
  {
    "id": "mongodb-atlas",
    "nome": "MongoDB Atlas Cloud",
    "categoria": "Bancos de Dados & Analytics",
    "descricao": "Banco de dados orientado a documentos NoSQL totalmente gerenciado na nuvem com escalabilidade elástica.",
    "url": "https://cloud.mongodb.com",
    "icone": "https://www.google.com/s2/favicons?domain=mongodb.com&sz=128",
    "tags": [
      "mongodb-atlas",
      "mongodb atlas cloud",
      "mongodb",
      "nosql",
      "atlas",
      "documentos"
    ]
  },
  {
    "id": "redis-cloud",
    "nome": "Redis Cloud Enterprise",
    "categoria": "Bancos de Dados & Analytics",
    "descricao": "Armazenamento em memória ultrarrápido para cache, sessões, filas e mensageria pub/sub.",
    "url": "https://app.redislabs.com",
    "icone": "https://www.google.com/s2/favicons?domain=redis.io&sz=128",
    "tags": [
      "redis-cloud",
      "redis cloud enterprise",
      "redis",
      "cache",
      "memória",
      "banco"
    ]
  },
  {
    "id": "snowflake-cloud",
    "nome": "Snowflake Data Cloud",
    "categoria": "Bancos de Dados & Analytics",
    "descricao": "Data warehouse em nuvem líder para análise de dados, machine learning e inteligência de negócios.",
    "url": "https://app.snowflake.com",
    "icone": "https://www.google.com/s2/favicons?domain=snowflake.com&sz=128",
    "tags": [
      "snowflake-cloud",
      "snowflake data cloud",
      "snowflake",
      "data warehouse",
      "analytics",
      "sql"
    ]
  },
  {
    "id": "databricks-workspace",
    "nome": "Databricks Lakehouse",
    "categoria": "Bancos de Dados & Analytics",
    "descricao": "Plataforma unificada para engenharia de dados, Apache Spark, governança e modelos de machine learning.",
    "url": "https://accounts.cloud.databricks.com",
    "icone": "https://www.google.com/s2/favicons?domain=databricks.com&sz=128",
    "tags": [
      "databricks-workspace",
      "databricks lakehouse",
      "databricks",
      "spark",
      "lakehouse",
      "dados"
    ]
  },
  {
    "id": "google-bigquery",
    "nome": "Google BigQuery Console",
    "categoria": "Bancos de Dados & Analytics",
    "descricao": "Data warehouse serverless altamente escalável para executar consultas SQL em petabytes de dados.",
    "url": "https://console.cloud.google.com/bigquery",
    "icone": "https://www.google.com/s2/favicons?domain=google.com&sz=128",
    "tags": [
      "google-bigquery",
      "google bigquery console",
      "bigquery",
      "google",
      "data warehouse",
      "sql"
    ]
  },
  {
    "id": "amazon-redshift",
    "nome": "Amazon Redshift",
    "categoria": "Bancos de Dados & Analytics",
    "descricao": "Data warehouse em nuvem rápido, simples e econômico para análise analítica corporativa.",
    "url": "https://aws.amazon.com/redshift",
    "icone": "https://www.google.com/s2/favicons?domain=amazon.com&sz=128",
    "tags": [
      "amazon-redshift",
      "amazon redshift",
      "redshift",
      "aws",
      "data warehouse",
      "analytics"
    ]
  },
  {
    "id": "clickhouse-cloud",
    "nome": "ClickHouse Cloud",
    "categoria": "Bancos de Dados & Analytics",
    "descricao": "Banco de dados colunar orientado a processamento analítico online (OLAP) em tempo real.",
    "url": "https://clickhouse.cloud",
    "icone": "https://www.google.com/s2/favicons?domain=clickhouse.com&sz=128",
    "tags": [
      "clickhouse-cloud",
      "clickhouse cloud",
      "clickhouse",
      "olap",
      "colunar",
      "tempo real"
    ]
  },
  {
    "id": "cockroachdb-cloud",
    "nome": "CockroachDB Serverless",
    "categoria": "Bancos de Dados & Analytics",
    "descricao": "Banco de dados SQL distribuído globalmente com consistência ACID e tolerância a falhas extremas.",
    "url": "https://cockroachlabs.cloud",
    "icone": "https://www.google.com/s2/favicons?domain=cockroachlabs.com&sz=128",
    "tags": [
      "cockroachdb-cloud",
      "cockroachdb serverless",
      "cockroachdb",
      "sql",
      "distribuído",
      "acid"
    ]
  },
  {
    "id": "neo4j-aura",
    "nome": "Neo4j AuraDB Graph",
    "categoria": "Bancos de Dados & Analytics",
    "descricao": "O banco de dados em grafo mais popular do mundo para mapear relações complexas e redes sociais.",
    "url": "https://console.neo4j.io",
    "icone": "https://www.google.com/s2/favicons?domain=neo4j.com&sz=128",
    "tags": [
      "neo4j-aura",
      "neo4j auradb graph",
      "neo4j",
      "grafos",
      "banco",
      "relacionamentos"
    ]
  },
  {
    "id": "elasticsearch-cloud",
    "nome": "Elasticsearch & Kibana Cloud",
    "categoria": "Bancos de Dados & Analytics",
    "descricao": "Motor distribuído de busca de texto completo, análise de dados e painéis do Kibana.",
    "url": "https://cloud.elastic.co",
    "icone": "https://www.google.com/s2/favicons?domain=elastic.co&sz=128",
    "tags": [
      "elasticsearch-cloud",
      "elasticsearch & kibana cloud",
      "elasticsearch",
      "kibana",
      "busca",
      "logs"
    ]
  },
  {
    "id": "influxdb-cloud",
    "nome": "InfluxDB Cloud TSDB",
    "categoria": "Bancos de Dados & Analytics",
    "descricao": "Banco de dados otimizado para métricas de sensores IoT, telemetria de redes e séries temporais.",
    "url": "https://cloud2.influxdata.com",
    "icone": "https://www.google.com/s2/favicons?domain=influxdata.com&sz=128",
    "tags": [
      "influxdb-cloud",
      "influxdb cloud tsdb",
      "influxdb",
      "iot",
      "séries temporais",
      "telemetria"
    ]
  },
  {
    "id": "metabase-bi",
    "nome": "Metabase Business Intelligence",
    "categoria": "Bancos de Dados & Analytics",
    "descricao": "A ferramenta de BI open-source mais simples para criar dashboards interativos sem precisar saber SQL.",
    "url": "https://www.metabase.com",
    "icone": "https://www.google.com/s2/favicons?domain=metabase.com&sz=128",
    "tags": [
      "metabase-bi",
      "metabase business intelligence",
      "metabase",
      "bi",
      "dashboards",
      "gráficos",
      "sql"
    ]
  },
  {
    "id": "superset-apache",
    "nome": "Apache Superset",
    "categoria": "Bancos de Dados & Analytics",
    "descricao": "Plataforma corporativa de exploração e visualização de dados moderna capaz de processar petabytes.",
    "url": "https://superset.apache.org",
    "icone": "https://www.google.com/s2/favicons?domain=apache.org&sz=128",
    "tags": [
      "superset-apache",
      "apache superset",
      "superset",
      "apache",
      "bi",
      "dashboards"
    ]
  },
  {
    "id": "powerbi-microsoft",
    "nome": "Microsoft Power BI",
    "categoria": "Bancos de Dados & Analytics",
    "descricao": "Líder global em inteligência de negócios para modelagem de dados, relatórios e dashboards executivos.",
    "url": "https://app.powerbi.com",
    "icone": "https://www.google.com/s2/favicons?domain=microsoft.com&sz=128",
    "tags": [
      "powerbi-microsoft",
      "microsoft power bi",
      "power bi",
      "microsoft",
      "bi",
      "relatórios",
      "dashboards"
    ]
  },
  {
    "id": "tableau-cloud",
    "nome": "Tableau Cloud",
    "categoria": "Bancos de Dados & Analytics",
    "descricao": "Visualização de dados analíticos poderosa da Salesforce para transformar dados brutos em insights.",
    "url": "https://online.tableau.com",
    "icone": "https://www.google.com/s2/favicons?domain=tableau.com&sz=128",
    "tags": [
      "tableau-cloud",
      "tableau cloud",
      "tableau",
      "salesforce",
      "bi",
      "analytics"
    ]
  },
  {
    "id": "looker-studio",
    "nome": "Looker Studio (Google)",
    "categoria": "Bancos de Dados & Analytics",
    "descricao": "Crie relatórios e painéis dinâmicos integrando dados do Google Ads, Analytics, BigQuery e planilhas.",
    "url": "https://lookerstudio.google.com",
    "icone": "https://www.google.com/s2/favicons?domain=google.com&sz=128",
    "tags": [
      "looker-studio",
      "looker studio (google)",
      "looker",
      "google",
      "dashboards",
      "relatórios"
    ]
  },
  {
    "id": "dbt-cloud",
    "nome": "dbt Cloud (data build tool)",
    "categoria": "Bancos de Dados & Analytics",
    "descricao": "Transforme e modele dados brutos dentro do seu data warehouse usando apenas comandos SQL padrão.",
    "url": "https://cloud.getdbt.com",
    "icone": "https://www.google.com/s2/favicons?domain=getdbt.com&sz=128",
    "tags": [
      "dbt-cloud",
      "dbt cloud (data build tool)",
      "dbt",
      "sql",
      "transformação",
      "data warehouse"
    ]
  },
  {
    "id": "cube-dev",
    "nome": "Cube Semantic Layer",
    "categoria": "Bancos de Dados & Analytics",
    "descricao": "Camada semântica universal para gerenciar métricas e alimentar qualquer ferramenta de BI e apps.",
    "url": "https://cube.dev",
    "icone": "https://www.google.com/s2/favicons?domain=cube.dev&sz=128",
    "tags": [
      "cube-dev",
      "cube semantic layer",
      "cube",
      "semântica",
      "métricas",
      "bi"
    ]
  },
  {
    "id": "dbeaver",
    "nome": "DBeaver Database Tool",
    "categoria": "Bancos de Dados & Analytics",
    "descricao": "Gerenciador universal de bancos de dados compatível com PostgreSQL, MySQL, Oracle, SQLite e SQL Server.",
    "url": "https://dbeaver.io",
    "icone": "https://www.google.com/s2/favicons?domain=dbeaver.io&sz=128",
    "tags": [
      "dbeaver",
      "dbeaver database tool",
      "sql",
      "gerenciador",
      "banco"
    ]
  },
  {
    "id": "tableplus",
    "nome": "TablePlus Modern GUI",
    "categoria": "Bancos de Dados & Analytics",
    "descricao": "Cliente nativo elegante e rápido para gerenciar bancos relacionais com interface limpa.",
    "url": "https://tableplus.com",
    "icone": "https://www.google.com/s2/favicons?domain=tableplus.com&sz=128",
    "tags": [
      "tableplus",
      "tableplus modern gui",
      "sql",
      "gui",
      "postgres"
    ]
  },
  {
    "id": "pgadmin-org",
    "nome": "pgAdmin for PostgreSQL",
    "categoria": "Bancos de Dados & Analytics",
    "descricao": "A ferramenta oficial de administração e desenvolvimento mais popular para o PostgreSQL.",
    "url": "https://www.pgadmin.org",
    "icone": "https://www.google.com/s2/favicons?domain=pgadmin.org&sz=128",
    "tags": [
      "pgadmin-org",
      "pgadmin for postgresql",
      "pgadmin",
      "postgresql",
      "postgres",
      "sql"
    ]
  },
  {
    "id": "mariadb-cloud",
    "nome": "MariaDB SkySQL",
    "categoria": "Bancos de Dados & Analytics",
    "descricao": "O banco de dados relacional de alto desempenho criado pelos desenvolvedores originais do MySQL.",
    "url": "https://mariadb.com/products/skysql",
    "icone": "https://www.google.com/s2/favicons?domain=mariadb.com&sz=128",
    "tags": [
      "mariadb-cloud",
      "mariadb skysql",
      "mariadb",
      "mysql",
      "sql",
      "banco"
    ]
  },
  {
    "id": "scylladb",
    "nome": "ScyllaDB NoSQL",
    "categoria": "Bancos de Dados & Analytics",
    "descricao": "Banco de dados distribuído de altíssimo rendimento compatível com Cassandra e DynamoDB escrito em C++.",
    "url": "https://cloud.scylladb.com",
    "icone": "https://www.google.com/s2/favicons?domain=scylladb.com&sz=128",
    "tags": [
      "scylladb",
      "scylladb nosql",
      "nosql",
      "cassandra",
      "c++"
    ]
  },
  {
    "id": "couchbase-capella",
    "nome": "Couchbase Capella",
    "categoria": "Bancos de Dados & Analytics",
    "descricao": "Banco de dados NoSQL como serviço com suporte nativo a cache de memória e consultas SQL++.",
    "url": "https://cloud.couchbase.com",
    "icone": "https://www.google.com/s2/favicons?domain=couchbase.com&sz=128",
    "tags": [
      "couchbase-capella",
      "couchbase capella",
      "couchbase",
      "nosql",
      "json",
      "banco"
    ]
  },
  {
    "id": "airbyte",
    "nome": "Airbyte Data Integration",
    "categoria": "Bancos de Dados & Analytics",
    "descricao": "A principal plataforma open-source para pipelines de sincronização de dados (ELT) entre sistemas.",
    "url": "https://cloud.airbyte.com",
    "icone": "https://www.google.com/s2/favicons?domain=airbyte.com&sz=128",
    "tags": [
      "airbyte",
      "airbyte data integration",
      "elt",
      "etl",
      "dados",
      "integração"
    ]
  },
  {
    "id": "fivetran",
    "nome": "Fivetran Automated Movement",
    "categoria": "Bancos de Dados & Analytics",
    "descricao": "Conectores automatizados para carregar dados de dezenas de fontes em data warehouses corporativos.",
    "url": "https://fivetran.com/login",
    "icone": "https://www.google.com/s2/favicons?domain=fivetran.com&sz=128",
    "tags": [
      "fivetran",
      "fivetran automated movement",
      "etl",
      "data warehouse",
      "dados"
    ]
  },
  {
    "id": "meltano",
    "nome": "Meltano DataOps OS",
    "categoria": "Bancos de Dados & Analytics",
    "descricao": "Plataforma aberta para pipelines de dados declarativos baseada nos padrões do protocolo Singer.",
    "url": "https://meltano.com",
    "icone": "https://www.google.com/s2/favicons?domain=meltano.com&sz=128",
    "tags": [
      "meltano",
      "meltano dataops os",
      "elt",
      "dataops",
      "open-source"
    ]
  },
  {
    "id": "apache-kafka",
    "nome": "Apache Kafka Hub",
    "categoria": "Bancos de Dados & Analytics",
    "descricao": "A espinha dorsal de streaming de eventos em tempo real para conectar sistemas de missão crítica.",
    "url": "https://kafka.apache.org",
    "icone": "https://www.google.com/s2/favicons?domain=apache.org&sz=128",
    "tags": [
      "apache-kafka",
      "apache kafka hub",
      "kafka",
      "streaming",
      "eventos",
      "mensageria"
    ]
  },
  {
    "id": "vscode-dev",
    "nome": "Visual Studio Code for the Web",
    "categoria": "Desenvolvimento & APIs",
    "descricao": "Execute o editor de código mais amado do mundo diretamente em qualquer navegador sem instalar nada.",
    "url": "https://vscode.dev",
    "icone": "https://www.google.com/s2/favicons?domain=vscode.dev&sz=128",
    "tags": [
      "vscode-dev",
      "visual studio code for the web",
      "vscode",
      "código",
      "editor",
      "web",
      "microsoft"
    ]
  },
  {
    "id": "stackblitz",
    "nome": "StackBlitz Online IDE",
    "categoria": "Desenvolvimento & APIs",
    "descricao": "Ambiente de desenvolvimento web instantâneo alimentado por contêineres WebAssembly no navegador.",
    "url": "https://stackblitz.com",
    "icone": "https://www.google.com/s2/favicons?domain=stackblitz.com&sz=128",
    "tags": [
      "stackblitz",
      "stackblitz online ide",
      "ide",
      "webassembly",
      "nodejs"
    ]
  },
  {
    "id": "codesandbox",
    "nome": "CodeSandbox Cloud IDE",
    "categoria": "Desenvolvimento & APIs",
    "descricao": "Prototipagem rápida e colaboração em código em tempo real para projetos em JavaScript, Vue e React.",
    "url": "https://codesandbox.io",
    "icone": "https://www.google.com/s2/favicons?domain=codesandbox.io&sz=128",
    "tags": [
      "codesandbox",
      "codesandbox cloud ide",
      "react",
      "javascript",
      "ide"
    ]
  },
  {
    "id": "gitpod-io",
    "nome": "Gitpod Automated Workspaces",
    "categoria": "Desenvolvimento & APIs",
    "descricao": "Ambientes de desenvolvimento prontos para codificar com um único clique a partir de qualquer repositório.",
    "url": "https://gitpod.io/login",
    "icone": "https://www.google.com/s2/favicons?domain=gitpod.io&sz=128",
    "tags": [
      "gitpod-io",
      "gitpod automated workspaces",
      "gitpod",
      "dev environments",
      "vscode",
      "nuvem"
    ]
  },
  {
    "id": "replit-ide",
    "nome": "Replit Collaborative Coding",
    "categoria": "Desenvolvimento & APIs",
    "descricao": "Escreva, compile e hospede aplicações em mais de 50 linguagens diretamente pelo navegador.",
    "url": "https://replit.com/login",
    "icone": "https://www.google.com/s2/favicons?domain=replit.com&sz=128",
    "tags": [
      "replit-ide",
      "replit collaborative coding",
      "replit",
      "programação",
      "python",
      "nodejs",
      "ide"
    ]
  },
  {
    "id": "glitch-com",
    "nome": "Glitch by Fastly",
    "categoria": "Desenvolvimento & APIs",
    "descricao": "A comunidade acolhedora onde desenvolvedores criam e remixam aplicativos web ao vivo.",
    "url": "https://glitch.com",
    "icone": "https://www.google.com/s2/favicons?domain=glitch.com&sz=128",
    "tags": [
      "glitch-com",
      "glitch by fastly",
      "glitch",
      "web",
      "node",
      "remix"
    ]
  },
  {
    "id": "npmjs-registry",
    "nome": "npm Package Registry",
    "categoria": "Desenvolvimento & APIs",
    "descricao": "O maior repositório de módulos e bibliotecas de código aberto do ecossistema JavaScript e Node.js.",
    "url": "https://www.npmjs.com",
    "icone": "https://www.google.com/s2/favicons?domain=npmjs.com&sz=128",
    "tags": [
      "npmjs-registry",
      "npm package registry",
      "npm",
      "javascript",
      "node",
      "pacotes"
    ]
  },
  {
    "id": "pypi-org",
    "nome": "PyPI - The Python Package Index",
    "categoria": "Desenvolvimento & APIs",
    "descricao": "O repositório oficial de pacotes de software criados para a linguagem de programação Python.",
    "url": "https://pypi.org",
    "icone": "https://www.google.com/s2/favicons?domain=pypi.org&sz=128",
    "tags": [
      "pypi-org",
      "pypi - the python package index",
      "pypi",
      "python",
      "pacotes",
      "pip"
    ]
  },
  {
    "id": "crates-io",
    "nome": "crates.io Rust Registry",
    "categoria": "Desenvolvimento & APIs",
    "descricao": "O registro oficial de bibliotecas e ferramentas da comunidade da linguagem Rust.",
    "url": "https://crates.io",
    "icone": "https://www.google.com/s2/favicons?domain=crates.io&sz=128",
    "tags": [
      "crates-io",
      "crates.io rust registry",
      "rust",
      "cargo",
      "crates",
      "pacotes"
    ]
  },
  {
    "id": "pkg-go-dev",
    "nome": "Go Packages & Modules",
    "categoria": "Desenvolvimento & APIs",
    "descricao": "Descubra documentação e bibliotecas oficiais mantidas pela comunidade da linguagem Go.",
    "url": "https://pkg.go.dev",
    "icone": "https://www.google.com/s2/favicons?domain=go.dev&sz=128",
    "tags": [
      "pkg-go-dev",
      "go packages & modules",
      "go",
      "golang",
      "pacotes",
      "documentação"
    ]
  },
  {
    "id": "logrocket",
    "nome": "LogRocket Frontend Monitoring",
    "categoria": "Desenvolvimento & APIs",
    "descricao": "Gravação completa de sessões de usuário, reprodução de erros no console e análise de desempenho web.",
    "url": "https://app.logrocket.com",
    "icone": "https://www.google.com/s2/favicons?domain=logrocket.com&sz=128",
    "tags": [
      "logrocket",
      "logrocket frontend monitoring",
      "sessões",
      "frontend",
      "ux",
      "erros"
    ]
  },
  {
    "id": "cypress-cloud",
    "nome": "Cypress Cloud Testing",
    "categoria": "Desenvolvimento & APIs",
    "descricao": "Testes automatizados ponta a ponta (E2E) rápidos e confiáveis para qualquer aplicação web moderna.",
    "url": "https://cloud.cypress.io",
    "icone": "https://www.google.com/s2/favicons?domain=cypress.io&sz=128",
    "tags": [
      "cypress-cloud",
      "cypress cloud testing",
      "cypress",
      "testes",
      "e2e",
      "qa"
    ]
  },
  {
    "id": "playwright-dev",
    "nome": "Playwright by Microsoft",
    "categoria": "Desenvolvimento & APIs",
    "descricao": "Automação de testes em navegadores Chromium, Firefox e WebKit com uma única API unificada.",
    "url": "https://playwright.dev",
    "icone": "https://www.google.com/s2/favicons?domain=playwright.dev&sz=128",
    "tags": [
      "playwright-dev",
      "playwright by microsoft",
      "playwright",
      "testes",
      "e2e",
      "automação",
      "microsoft"
    ]
  },
  {
    "id": "browserstack",
    "nome": "BrowserStack Real Devices",
    "categoria": "Desenvolvimento & APIs",
    "descricao": "Testes em mais de 3.000 dispositivos móveis e navegadores reais na nuvem sem precisar de laboratório físico.",
    "url": "https://live.browserstack.com",
    "icone": "https://www.google.com/s2/favicons?domain=browserstack.com&sz=128",
    "tags": [
      "browserstack",
      "browserstack real devices",
      "testes",
      "mobile",
      "dispositivos",
      "browsers"
    ]
  },
  {
    "id": "sauce-labs",
    "nome": "Sauce Labs Continuous Testing",
    "categoria": "Desenvolvimento & APIs",
    "descricao": "Plataforma corporativa de testes para garantir que aplicações web e mobile funcionem perfeitamente.",
    "url": "https://app.saucelabs.com",
    "icone": "https://www.google.com/s2/favicons?domain=saucelabs.com&sz=128",
    "tags": [
      "sauce-labs",
      "sauce labs continuous testing",
      "sauce labs",
      "testes",
      "qa",
      "mobile"
    ]
  },
  {
    "id": "codecov-io",
    "nome": "Codecov Test Coverage",
    "categoria": "Desenvolvimento & APIs",
    "descricao": "Relatórios e métricas de cobertura de código automatizados diretamente nos pull requests do GitHub.",
    "url": "https://app.codecov.io",
    "icone": "https://www.google.com/s2/favicons?domain=codecov.io&sz=128",
    "tags": [
      "codecov-io",
      "codecov test coverage",
      "codecov",
      "cobertura",
      "testes",
      "qualidade"
    ]
  },
  {
    "id": "renovate-bot",
    "nome": "Renovate Automated Dependencies",
    "categoria": "Desenvolvimento & APIs",
    "descricao": "Atualização automatizada de dependências e bibliotecas em repositórios de código com PRs inteligentes.",
    "url": "https://github.com/renovatebot/renovate",
    "icone": "https://www.google.com/s2/favicons?domain=renovatebot.com&sz=128",
    "tags": [
      "renovate-bot",
      "renovate automated dependencies",
      "renovate",
      "dependências",
      "automação",
      "segurança"
    ]
  },
  {
    "id": "stoplight-io",
    "nome": "Stoplight API Design",
    "categoria": "Desenvolvimento & APIs",
    "descricao": "Design visual de contratos de APIs OpenAPI com validação de consistência e simulação (mocking).",
    "url": "https://stoplight.io",
    "icone": "https://www.google.com/s2/favicons?domain=stoplight.io&sz=128",
    "tags": [
      "stoplight-io",
      "stoplight api design",
      "stoplight",
      "api",
      "openapi",
      "design"
    ]
  },
  {
    "id": "json-editor-online",
    "nome": "JSON Editor Online",
    "categoria": "Desenvolvimento & APIs",
    "descricao": "Visualize, edite, formate, compare e valide estruturas de dados em JSON no navegador.",
    "url": "https://jsoneditoronline.org",
    "icone": "https://www.google.com/s2/favicons?domain=jsoneditoronline.org&sz=128",
    "tags": [
      "json-editor-online",
      "json editor online",
      "json",
      "formatador",
      "editor",
      "dados"
    ]
  },
  {
    "id": "regex101",
    "nome": "Regex101 Regular Expressions",
    "categoria": "Desenvolvimento & APIs",
    "descricao": "Teste, depure e entenda expressões regulares (Regex) em tempo real com explicações passo a passo.",
    "url": "https://regex101.com",
    "icone": "https://www.google.com/s2/favicons?domain=regex101.com&sz=128",
    "tags": [
      "regex101",
      "regex101 regular expressions",
      "regex",
      "expressões regulares",
      "teste",
      "debug"
    ]
  },
  {
    "id": "jwt-io",
    "nome": "JWT.io Token Debugger",
    "categoria": "Desenvolvimento & APIs",
    "descricao": "Decodifique, verifique e assine tokens JSON Web Token (JWT) com suporte a algoritmos seguros.",
    "url": "https://jwt.io",
    "icone": "https://www.google.com/s2/favicons?domain=jwt.io&sz=128",
    "tags": [
      "jwt-io",
      "jwt.io token debugger",
      "jwt",
      "token",
      "autenticação",
      "debug"
    ]
  },
  {
    "id": "crontab-guru",
    "nome": "Crontab Guru Editor",
    "categoria": "Desenvolvimento & APIs",
    "descricao": "O editor e explicador visual rápido para decodificar e programar expressões de agendamento cron.",
    "url": "https://crontab.guru",
    "icone": "https://www.google.com/s2/favicons?domain=crontab.guru&sz=128",
    "tags": [
      "crontab-guru",
      "crontab guru editor",
      "cron",
      "agendamento",
      "linux",
      "servidores"
    ]
  },
  {
    "id": "devdocs-io",
    "nome": "DevDocs API Documentation",
    "categoria": "Desenvolvimento & APIs",
    "descricao": "Todas as documentações de desenvolvimento em uma interface rápida, organizada e que funciona offline.",
    "url": "https://devdocs.io",
    "icone": "https://www.google.com/s2/favicons?domain=devdocs.io&sz=128",
    "tags": [
      "devdocs-io",
      "devdocs api documentation",
      "devdocs",
      "documentação",
      "offline",
      "programação"
    ]
  },
  {
    "id": "roadmap-sh",
    "nome": "roadmap.sh Developer Paths",
    "categoria": "Desenvolvimento & APIs",
    "descricao": "Mapas de carreira e trilhas de estudo visuais para desenvolvedores Frontend, Backend, DevOps e IA.",
    "url": "https://roadmap.sh",
    "icone": "https://www.google.com/s2/favicons?domain=roadmap.sh&sz=128",
    "tags": [
      "roadmap-sh",
      "roadmap.sh developer paths",
      "roadmap",
      "estudo",
      "desenvolvimento",
      "carreira"
    ]
  },
  {
    "id": "bundlephobia",
    "nome": "Bundlephobia Package Size",
    "categoria": "Desenvolvimento & APIs",
    "descricao": "Descubra o impacto em bytes e tempo de download que uma dependência npm causará no seu bundle.",
    "url": "https://bundlephobia.com",
    "icone": "https://www.google.com/s2/favicons?domain=bundlephobia.com&sz=128",
    "tags": [
      "bundlephobia",
      "bundlephobia package size",
      "npm",
      "performance",
      "bundle"
    ]
  },
  {
    "id": "bundle-analyzer",
    "nome": "Webpack Bundle Analyzer",
    "categoria": "Desenvolvimento & APIs",
    "descricao": "Represente graficamente o tamanho e dependências dos seus pacotes de build de produção.",
    "url": "https://github.com/webpack-contrib/webpack-bundle-analyzer",
    "icone": "https://www.google.com/s2/favicons?domain=github.com&sz=128",
    "tags": [
      "bundle-analyzer",
      "webpack bundle analyzer",
      "webpack",
      "bundle",
      "otimização"
    ]
  },
  {
    "id": "semver-tool",
    "nome": "Semver Semantic Versioning",
    "categoria": "Desenvolvimento & APIs",
    "descricao": "Calculadora oficial para entender regras de versionamento semântico de pacotes e dependências.",
    "url": "https://semver.npmjs.com",
    "icone": "https://www.google.com/s2/favicons?domain=npmjs.com&sz=128",
    "tags": [
      "semver-tool",
      "semver semantic versioning",
      "semver",
      "versão",
      "npm"
    ]
  },
  {
    "id": "can-i-use",
    "nome": "Can I Use Browser Support",
    "categoria": "Desenvolvimento & APIs",
    "descricao": "Tabelas atualizadas de suporte de recursos HTML5, CSS e JavaScript nos navegadores móveis e desktop.",
    "url": "https://caniuse.com",
    "icone": "https://www.google.com/s2/favicons?domain=caniuse.com&sz=128",
    "tags": [
      "can-i-use",
      "can i use browser support",
      "caniuse",
      "css",
      "html",
      "compatibilidade"
    ]
  },
  {
    "id": "diffchecker",
    "nome": "Diffchecker Text & Code",
    "categoria": "Desenvolvimento & APIs",
    "descricao": "Compare dois blocos de texto, código ou arquivos para identificar diferenças e alterações instantaneamente.",
    "url": "https://www.diffchecker.com",
    "icone": "https://www.google.com/s2/favicons?domain=diffchecker.com&sz=128",
    "tags": [
      "diffchecker",
      "diffchecker text & code",
      "diff",
      "comparador",
      "código",
      "texto"
    ]
  },
  {
    "id": "url-encoder-decoder",
    "nome": "URL Encode Decode",
    "categoria": "Desenvolvimento & APIs",
    "descricao": "Codifique e decodifique parâmetros de URLs e strings no padrão Percent-Encoding para APIs web.",
    "url": "https://www.urldecoder.org",
    "icone": "https://www.google.com/s2/favicons?domain=urldecoder.org&sz=128",
    "tags": [
      "url-encoder-decoder",
      "url encode decode",
      "url",
      "encode",
      "decode",
      "api"
    ]
  },
  {
    "id": "slack-workspace",
    "nome": "Slack Enterprise Grid",
    "categoria": "Comunicação & Omnichannel",
    "descricao": "A plataforma de comunicação e canais corporativos onde equipes se conectam e trabalham juntas.",
    "url": "https://slack.com/signin",
    "icone": "https://www.google.com/s2/favicons?domain=slack.com&sz=128",
    "tags": [
      "slack-workspace",
      "slack enterprise grid",
      "slack",
      "chat",
      "canais",
      "comunicação",
      "mensagens"
    ]
  },
  {
    "id": "microsoft-teams-web",
    "nome": "Microsoft Teams Web",
    "categoria": "Comunicação & Omnichannel",
    "descricao": "Reuniões em vídeo, chamadas de voz, chat corporativo e colaboração do ecossistema Microsoft.",
    "url": "https://teams.microsoft.com",
    "icone": "https://www.google.com/s2/favicons?domain=microsoft.com&sz=128",
    "tags": [
      "microsoft-teams-web",
      "microsoft teams web",
      "microsoft",
      "teams",
      "reuniões",
      "vídeo",
      "chat"
    ]
  },
  {
    "id": "discord-app",
    "nome": "Discord Workspace",
    "categoria": "Comunicação & Omnichannel",
    "descricao": "Canais de voz, texto e vídeo de altíssima fidelidade para comunidades, desenvolvedores e equipes de produto.",
    "url": "https://discord.com/app",
    "icone": "https://www.google.com/s2/favicons?domain=discord.com&sz=128",
    "tags": [
      "discord-app",
      "discord workspace",
      "discord",
      "chat",
      "comunidades",
      "voz"
    ]
  },
  {
    "id": "signal-messenger",
    "nome": "Signal Private Messenger",
    "categoria": "Comunicação & Omnichannel",
    "descricao": "Mensagens criptografadas de ponta a ponta com privacidade absoluta e sem coleta de metadados.",
    "url": "https://signal.org",
    "icone": "https://www.google.com/s2/favicons?domain=signal.org&sz=128",
    "tags": [
      "signal-messenger",
      "signal private messenger",
      "signal",
      "privacidade",
      "criptografia",
      "segurança"
    ]
  },
  {
    "id": "zoom-meetings",
    "nome": "Zoom Video Communications",
    "categoria": "Comunicação & Omnichannel",
    "descricao": "Plataforma líder mundial em videochamadas corporativas, webinars e salas de reunião virtuais.",
    "url": "https://zoom.us/signin",
    "icone": "https://www.google.com/s2/favicons?domain=zoom.us&sz=128",
    "tags": [
      "zoom-meetings",
      "zoom video communications",
      "zoom",
      "reuniões",
      "videochamada",
      "webinar"
    ]
  },
  {
    "id": "cisco-webex",
    "nome": "Cisco Webex Meetings",
    "categoria": "Comunicação & Omnichannel",
    "descricao": "Videoconferências corporativas com cancelamento inteligente de ruído e segurança de dados.",
    "url": "https://web.webex.com",
    "icone": "https://www.google.com/s2/favicons?domain=webex.com&sz=128",
    "tags": [
      "cisco-webex",
      "cisco webex meetings",
      "webex",
      "cisco",
      "reuniões",
      "vídeo"
    ]
  },
  {
    "id": "goto-meeting",
    "nome": "GoTo Meeting Suite",
    "categoria": "Comunicação & Omnichannel",
    "descricao": "Solução profissional de conferência na nuvem para treinamentos online e reuniões de negócios.",
    "url": "https://app.goto.com",
    "icone": "https://www.google.com/s2/favicons?domain=goto.com&sz=128",
    "tags": [
      "goto-meeting",
      "goto meeting suite",
      "goto",
      "gotomeeting",
      "reuniões",
      "webinar"
    ]
  },
  {
    "id": "twilio-console",
    "nome": "Twilio Cloud Communications",
    "categoria": "Comunicação & Omnichannel",
    "descricao": "APIs programáveis para envio global de SMS, mensagens de WhatsApp, chamadas de voz e verificação.",
    "url": "https://console.twilio.com",
    "icone": "https://www.google.com/s2/favicons?domain=twilio.com&sz=128",
    "tags": [
      "twilio-console",
      "twilio cloud communications",
      "twilio",
      "sms",
      "whatsapp",
      "voz",
      "api"
    ]
  },
  {
    "id": "bird-messagebird",
    "nome": "Bird (ex-MessageBird)",
    "categoria": "Comunicação & Omnichannel",
    "descricao": "Comunicação omnicanal com clientes unindo SMS, e-mail, WhatsApp e automações de marketing.",
    "url": "https://dashboard.bird.com",
    "icone": "https://www.google.com/s2/favicons?domain=bird.com&sz=128",
    "tags": [
      "bird-messagebird",
      "bird (ex-messagebird)",
      "bird",
      "messagebird",
      "sms",
      "whatsapp",
      "omnichannel"
    ]
  },
  {
    "id": "zenvia-cloud",
    "nome": "Zenvia Customer Cloud",
    "categoria": "Comunicação & Omnichannel",
    "descricao": "Acelerador brasileiro de comunicação via SMS, WhatsApp oficial, RCS e voz com clientes.",
    "url": "https://app.zenvia.com",
    "icone": "https://www.google.com/s2/favicons?domain=zenvia.com&sz=128",
    "tags": [
      "zenvia-cloud",
      "zenvia customer cloud",
      "zenvia",
      "sms",
      "whatsapp",
      "comunicação"
    ]
  },
  {
    "id": "take-blip",
    "nome": "Take Blip Platform",
    "categoria": "Comunicação & Omnichannel",
    "descricao": "Crie chatbots inteligentes, automatize atendimentos e converta vendas no WhatsApp de forma escalável.",
    "url": "https://portal.blip.ai",
    "icone": "https://www.google.com/s2/favicons?domain=blip.ai&sz=128",
    "tags": [
      "take-blip",
      "take blip platform",
      "take",
      "blip",
      "chatbots",
      "whatsapp",
      "ia"
    ]
  },
  {
    "id": "typebot-io",
    "nome": "Typebot Conversational Apps",
    "categoria": "Comunicação & Omnichannel",
    "descricao": "Construtor visual e open-source de fluxos de chat conversacionais com integração ao WhatsApp e CRM.",
    "url": "https://app.typebot.io",
    "icone": "https://www.google.com/s2/favicons?domain=typebot.io&sz=128",
    "tags": [
      "typebot-io",
      "typebot conversational apps",
      "typebot",
      "chatbots",
      "open-source",
      "fluxos"
    ]
  },
  {
    "id": "manychat",
    "nome": "ManyChat Chat Marketing",
    "categoria": "Comunicação & Omnichannel",
    "descricao": "Automatize conversas e vendas interativas no Instagram Direct, WhatsApp e Facebook Messenger.",
    "url": "https://manychat.com",
    "icone": "https://www.google.com/s2/favicons?domain=manychat.com&sz=128",
    "tags": [
      "manychat",
      "manychat chat marketing",
      "instagram",
      "direct",
      "automação"
    ]
  },
  {
    "id": "jivochat-brasil",
    "nome": "JivoChat Brasil",
    "categoria": "Comunicação & Omnichannel",
    "descricao": "Chat corporativo integrado para atender visitantes do site, WhatsApp, Instagram e e-mails no mesmo painel.",
    "url": "https://app.jivochat.com",
    "icone": "https://www.google.com/s2/favicons?domain=jivochat.com.br&sz=128",
    "tags": [
      "jivochat-brasil",
      "jivochat brasil",
      "jivochat",
      "chat",
      "atendimento",
      "omnichannel"
    ]
  },
  {
    "id": "mattermost-team",
    "nome": "Mattermost Collaboration",
    "categoria": "Comunicação & Omnichannel",
    "descricao": "A plataforma de colaboração segura e auto-hospedada preferida por equipes de defesa e tecnologia.",
    "url": "https://mattermost.com",
    "icone": "https://www.google.com/s2/favicons?domain=mattermost.com&sz=128",
    "tags": [
      "mattermost-team",
      "mattermost collaboration",
      "mattermost",
      "slack",
      "chat",
      "segurança",
      "open-source"
    ]
  },
  {
    "id": "element-matrix",
    "nome": "Element by Matrix",
    "categoria": "Comunicação & Omnichannel",
    "descricao": "Comunicação descentralizada e federada segura construída sobre o protocolo aberto Matrix.",
    "url": "https://app.element.io",
    "icone": "https://www.google.com/s2/favicons?domain=element.io&sz=128",
    "tags": [
      "element-matrix",
      "element by matrix",
      "element",
      "matrix",
      "descentralizado",
      "segurança"
    ]
  },
  {
    "id": "rock-chat",
    "nome": "Rocket.Chat Workspace",
    "categoria": "Comunicação & Omnichannel",
    "descricao": "Plataforma de mensagens e omnichannel open-source com controle estrito sobre soberania de dados.",
    "url": "https://cloud.rocket.chat",
    "icone": "https://www.google.com/s2/favicons?domain=rocket.chat&sz=128",
    "tags": [
      "rock-chat",
      "rocket.chat workspace",
      "rocketchat",
      "chat",
      "open-source",
      "omnichannel"
    ]
  },
  {
    "id": "dialpad",
    "nome": "Dialpad AI Powered Communications",
    "categoria": "Comunicação & Omnichannel",
    "descricao": "Telefonia em nuvem (VoIP), transcrição de chamadas em tempo real e atendimento inteligente.",
    "url": "https://dialpad.com",
    "icone": "https://www.google.com/s2/favicons?domain=dialpad.com&sz=128",
    "tags": [
      "dialpad",
      "dialpad ai powered communications",
      "voip",
      "telefonia",
      "ia"
    ]
  },
  {
    "id": "aircall-io",
    "nome": "Aircall Cloud Phone",
    "categoria": "Comunicação & Omnichannel",
    "descricao": "Sistema de telefonia comercial em nuvem integrado aos CRMs HubSpot, Salesforce e Pipedrive.",
    "url": "https://dashboard.aircall.io",
    "icone": "https://www.google.com/s2/favicons?domain=aircall.io&sz=128",
    "tags": [
      "aircall-io",
      "aircall cloud phone",
      "aircall",
      "voip",
      "crm",
      "telefone"
    ]
  },
  {
    "id": "ringcentral",
    "nome": "RingCentral MVP",
    "categoria": "Comunicação & Omnichannel",
    "descricao": "Solução completa de comunicação corporativa com chamadas, vídeo e mensagens na nuvem.",
    "url": "https://service.ringcentral.com",
    "icone": "https://www.google.com/s2/favicons?domain=ringcentral.com&sz=128",
    "tags": [
      "ringcentral",
      "ringcentral mvp",
      "voip",
      "telefonia",
      "reuniões"
    ]
  },
  {
    "id": "loom-chat",
    "nome": "Loom Video Communication",
    "categoria": "Comunicação & Omnichannel",
    "descricao": "Comunique atualizações de projetos e feedbacks através de mensagens de vídeo rápidas e leves.",
    "url": "https://www.loom.com",
    "icone": "https://www.google.com/s2/favicons?domain=loom.com&sz=128",
    "tags": [
      "loom-chat",
      "loom video communication",
      "loom",
      "vídeo",
      "mensagens",
      "comunicação"
    ]
  },
  {
    "id": "loom-enterprise",
    "nome": "Around Video Collaboration",
    "categoria": "Comunicação & Omnichannel",
    "descricao": "Chamadas de vídeo leves e elegantes com círculos flutuantes perfeitas para sessões de design.",
    "url": "https://www.around.co",
    "icone": "https://www.google.com/s2/favicons?domain=around.co&sz=128",
    "tags": [
      "loom-enterprise",
      "around video collaboration",
      "around",
      "vídeo",
      "reuniões",
      "colaboração"
    ]
  },
  {
    "id": "cpanel-whm",
    "nome": "cPanel & WHM Control",
    "categoria": "Servidores & Web",
    "descricao": "O painel líder do setor para gerenciamento de servidores web, contas de e-mail e hospedagem de sites.",
    "url": "https://cpanel.net",
    "icone": "https://www.google.com/s2/favicons?domain=cpanel.net&sz=128",
    "tags": [
      "cpanel-whm",
      "cpanel & whm control",
      "cpanel",
      "whm",
      "hospedagem",
      "servidores",
      "dns"
    ]
  },
  {
    "id": "plesk-control",
    "nome": "Plesk WebHost Edition",
    "categoria": "Servidores & Web",
    "descricao": "Painel profissional para administração de servidores web Windows e Linux, WordPress e Docker.",
    "url": "https://www.plesk.com",
    "icone": "https://www.google.com/s2/favicons?domain=plesk.com&sz=128",
    "tags": [
      "plesk-control",
      "plesk webhost edition",
      "plesk",
      "servidores",
      "hospedagem",
      "wordpress"
    ]
  },
  {
    "id": "cyberpanel",
    "nome": "CyberPanel OpenLiteSpeed",
    "categoria": "Servidores & Web",
    "descricao": "Painel de controle com servidor OpenLiteSpeed para carregamento ultrarrápido de sites com cache LSCache.",
    "url": "https://cyberpanel.net",
    "icone": "https://www.google.com/s2/favicons?domain=cyberpanel.net&sz=128",
    "tags": [
      "cyberpanel",
      "cyberpanel openlitespeed",
      "litespeed",
      "hospedagem",
      "painel"
    ]
  },
  {
    "id": "directadmin",
    "nome": "DirectAdmin Web Control",
    "categoria": "Servidores & Web",
    "descricao": "Painel de hospedagem web leve, rápido e com baixo consumo de memória RAM para servidores Linux.",
    "url": "https://www.directadmin.com",
    "icone": "https://www.google.com/s2/favicons?domain=directadmin.com&sz=128",
    "tags": [
      "directadmin",
      "directadmin web control",
      "servidores",
      "painel",
      "linux"
    ]
  },
  {
    "id": "webmin-admin",
    "nome": "Webmin System Administration",
    "categoria": "Servidores & Web",
    "descricao": "Interface web clássica para administração completa de sistemas Unix/Linux, usuários e serviços.",
    "url": "https://www.webmin.com",
    "icone": "https://www.google.com/s2/favicons?domain=webmin.com&sz=128",
    "tags": [
      "webmin-admin",
      "webmin system administration",
      "webmin",
      "linux",
      "administração",
      "servidores"
    ]
  },
  {
    "id": "vmware-vsphere",
    "nome": "VMware vSphere Client",
    "categoria": "Servidores & Web",
    "descricao": "A plataforma de virtualização de infraestrutura de TI mais utilizada por datacenters corporativos.",
    "url": "https://www.vmware.com",
    "icone": "https://www.google.com/s2/favicons?domain=vmware.com&sz=128",
    "tags": [
      "vmware-vsphere",
      "vmware vsphere client",
      "vmware",
      "vsphere",
      "esxi",
      "virtualização"
    ]
  },
  {
    "id": "xcp-ng-xen",
    "nome": "XCP-ng Virtualization",
    "categoria": "Servidores & Web",
    "descricao": "Hipervisor open-source baseado no ecossistema Xen com gerenciamento avançado via Xen Orchestra.",
    "url": "https://xcp-ng.org",
    "icone": "https://www.google.com/s2/favicons?domain=xcp-ng.org&sz=128",
    "tags": [
      "xcp-ng-xen",
      "xcp-ng virtualization",
      "xcp-ng",
      "xen",
      "virtualização",
      "open-source"
    ]
  },
  {
    "id": "nginx-org",
    "nome": "Nginx Web Server Hub",
    "categoria": "Servidores & Web",
    "descricao": "Servidor web HTTP de altíssima performance, balanceador de carga e proxy reverso de alta concorrência.",
    "url": "https://nginx.org",
    "icone": "https://www.google.com/s2/favicons?domain=nginx.org&sz=128",
    "tags": [
      "nginx-org",
      "nginx web server hub",
      "nginx",
      "servidor",
      "proxy",
      "balanceador",
      "web"
    ]
  },
  {
    "id": "apache-httpd",
    "nome": "Apache HTTP Server",
    "categoria": "Servidores & Web",
    "descricao": "O servidor web mais tradicional do mundo, responsável pelo surgimento da internet moderna.",
    "url": "https://httpd.apache.org",
    "icone": "https://www.google.com/s2/favicons?domain=apache.org&sz=128",
    "tags": [
      "apache-httpd",
      "apache http server",
      "apache",
      "httpd",
      "servidor",
      "web"
    ]
  },
  {
    "id": "caddy-server",
    "nome": "Caddy Web Server",
    "categoria": "Servidores & Web",
    "descricao": "Servidor web corporativo poderoso escrito em Go com certificados SSL/TLS automáticos HTTPS nativos.",
    "url": "https://caddyserver.com",
    "icone": "https://www.google.com/s2/favicons?domain=caddyserver.com&sz=128",
    "tags": [
      "caddy-server",
      "caddy web server",
      "caddy",
      "https",
      "ssl",
      "servidor",
      "go"
    ]
  },
  {
    "id": "traefik-proxy",
    "nome": "Traefik Cloud Native Proxy",
    "categoria": "Servidores & Web",
    "descricao": "O proxy reverso e balanceador de carga que detecta microsserviços e contêineres Docker dinamicamente.",
    "url": "https://traefik.io",
    "icone": "https://www.google.com/s2/favicons?domain=traefik.io&sz=128",
    "tags": [
      "traefik-proxy",
      "traefik cloud native proxy",
      "traefik",
      "proxy",
      "docker",
      "kubernetes",
      "microsserviços"
    ]
  },
  {
    "id": "haproxy-org",
    "nome": "HAProxy Technologies",
    "categoria": "Servidores & Web",
    "descricao": "O balanceador de carga TCP/HTTP mais rápido e confiável do mercado para alta disponibilidade.",
    "url": "https://www.haproxy.org",
    "icone": "https://www.google.com/s2/favicons?domain=haproxy.org&sz=128",
    "tags": [
      "haproxy-org",
      "haproxy technologies",
      "haproxy",
      "balanceador",
      "alta disponibilidade",
      "tcp"
    ]
  },
  {
    "id": "wordpress-org",
    "nome": "WordPress.org CMS",
    "categoria": "Servidores & Web",
    "descricao": "A plataforma de publicação de conteúdo (CMS) open-source que alimenta mais de 43% de todos os sites da web.",
    "url": "https://wordpress.org",
    "icone": "https://www.google.com/s2/favicons?domain=wordpress.org&sz=128",
    "tags": [
      "wordpress-org",
      "wordpress.org cms",
      "wordpress",
      "cms",
      "blogs",
      "sites"
    ]
  },
  {
    "id": "ghost-cms",
    "nome": "Ghost Publishing Platform",
    "categoria": "Servidores & Web",
    "descricao": "Plataforma profissional para criadores de conteúdo e jornalismo com newsletters e assinaturas nativas.",
    "url": "https://ghost.org/login",
    "icone": "https://www.google.com/s2/favicons?domain=ghost.org&sz=128",
    "tags": [
      "ghost-cms",
      "ghost publishing platform",
      "ghost",
      "cms",
      "newsletters",
      "blog"
    ]
  },
  {
    "id": "strapi-cms",
    "nome": "Strapi Headless CMS",
    "categoria": "Servidores & Web",
    "descricao": "O CMS headless open-source líder em Node.js com painel administrativo personalizável e APIs REST/GraphQL.",
    "url": "https://strapi.io",
    "icone": "https://www.google.com/s2/favicons?domain=strapi.io&sz=128",
    "tags": [
      "strapi-cms",
      "strapi headless cms",
      "strapi",
      "headless",
      "cms",
      "api"
    ]
  },
  {
    "id": "sanity-io",
    "nome": "Sanity.io Composable Content",
    "categoria": "Servidores & Web",
    "descricao": "Plataforma de conteúdo estruturado em tempo real para alimentar sites, aplicativos e e-commerces modernos.",
    "url": "https://www.sanity.io",
    "icone": "https://www.google.com/s2/favicons?domain=sanity.io&sz=128",
    "tags": [
      "sanity-io",
      "sanity.io composable content",
      "sanity",
      "cms",
      "headless",
      "conteúdo"
    ]
  },
  {
    "id": "contentful",
    "nome": "Contentful Composable Platform",
    "categoria": "Servidores & Web",
    "descricao": "Infraestrutura de conteúdo corporativa para orquestrar experiências digitais globais em escala.",
    "url": "https://app.contentful.com",
    "icone": "https://www.google.com/s2/favicons?domain=contentful.com&sz=128",
    "tags": [
      "contentful",
      "contentful composable platform",
      "headless",
      "cms",
      "corporativo"
    ]
  },
  {
    "id": "drupal-org",
    "nome": "Drupal Enterprise CMS",
    "categoria": "Servidores & Web",
    "descricao": "Sistema de gerenciamento de conteúdo flexível e seguro para portais governamentais e grandes corporações.",
    "url": "https://www.drupal.org",
    "icone": "https://www.google.com/s2/favicons?domain=drupal.org&sz=128",
    "tags": [
      "drupal-org",
      "drupal enterprise cms",
      "drupal",
      "cms",
      "portais",
      "open-source"
    ]
  },
  {
    "id": "shopify-admin",
    "nome": "Shopify Store Admin",
    "categoria": "Servidores & Web",
    "descricao": "A plataforma líder de comércio eletrônico para criar, gerenciar e escalar lojas virtuais em todo o mundo.",
    "url": "https://accounts.shopify.com",
    "icone": "https://www.google.com/s2/favicons?domain=shopify.com&sz=128",
    "tags": [
      "shopify-admin",
      "shopify store admin",
      "shopify",
      "ecommerce",
      "loja",
      "vendas"
    ]
  },
  {
    "id": "nuvemshop-admin",
    "nome": "Nuvemshop Painel de Controle",
    "categoria": "Servidores & Web",
    "descricao": "A plataforma de e-commerce líder na América Latina para pequenas, médias e grandes marcas.",
    "url": "https://www.nuvemshop.com.br/login",
    "icone": "https://www.google.com/s2/favicons?domain=nuvemshop.com.br&sz=128",
    "tags": [
      "nuvemshop-admin",
      "nuvemshop painel de controle",
      "nuvemshop",
      "ecommerce",
      "loja virtual",
      "vendas"
    ]
  },
  {
    "id": "vtex-admin",
    "nome": "VTEX Digital Commerce",
    "categoria": "Servidores & Web",
    "descricao": "Plataforma global de comércio digital composable para grandes empresas e redes de varejo.",
    "url": "https://vtex.com",
    "icone": "https://www.google.com/s2/favicons?domain=vtex.com&sz=128",
    "tags": [
      "vtex-admin",
      "vtex digital commerce",
      "vtex",
      "ecommerce",
      "varejo",
      "enterprise"
    ]
  },
  {
    "id": "woocommerce",
    "nome": "WooCommerce for WordPress",
    "categoria": "Servidores & Web",
    "descricao": "A solução de e-commerce open-source mais personalizável do mundo construída sobre o WordPress.",
    "url": "https://woocommerce.com",
    "icone": "https://www.google.com/s2/favicons?domain=woocommerce.com&sz=128",
    "tags": [
      "woocommerce",
      "woocommerce for wordpress",
      "wordpress",
      "ecommerce",
      "loja"
    ]
  },
  {
    "id": "magento-adobe",
    "nome": "Adobe Commerce (Magento)",
    "categoria": "Servidores & Web",
    "descricao": "Plataforma robusta para operações complexas de comércio eletrônico B2B e B2C de grande porte.",
    "url": "https://business.adobe.com/products/magento/magento-commerce.html",
    "icone": "https://www.google.com/s2/favicons?domain=adobe.com&sz=128",
    "tags": [
      "magento-adobe",
      "adobe commerce (magento)",
      "magento",
      "adobe",
      "ecommerce",
      "b2b"
    ]
  },
  {
    "id": "sslshopper",
    "nome": "SSL Shopper Checker",
    "categoria": "Servidores & Web",
    "descricao": "Verifique a validade de certificados SSL/TLS, cadeia de certificação e diagnósticos de criptografia.",
    "url": "https://www.sslshopper.com/ssl-checker.html",
    "icone": "https://www.google.com/s2/favicons?domain=sslshopper.com&sz=128",
    "tags": [
      "sslshopper",
      "ssl shopper checker",
      "ssl",
      "tls",
      "certificados",
      "segurança"
    ]
  },
  {
    "id": "character-ai",
    "nome": "Character.ai",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Plataforma de agentes conversacionais inteligentes com personalidades interativas e suporte a múltiplos papéis.",
    "url": "https://character.ai",
    "icone": "https://www.google.com/s2/favicons?domain=character.ai&sz=128",
    "tags": [
      "character-ai",
      "character.ai",
      "character",
      "ia",
      "chat",
      "agentes",
      "conversas"
    ]
  },
  {
    "id": "phind-search",
    "nome": "Phind Developer Search",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Mecanismo de busca com IA generativa otimizado especificamente para desenvolvedores e engenharia de software.",
    "url": "https://www.phind.com",
    "icone": "https://www.google.com/s2/favicons?domain=phind.com&sz=128",
    "tags": [
      "phind-search",
      "phind developer search",
      "phind",
      "busca",
      "desenvolvedores",
      "ia",
      "código"
    ]
  },
  {
    "id": "you-com-ai",
    "nome": "You.com Smart Search",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Buscador multimodal com assistentes de IA, pesquisa de documentos acadêmicos e resumo instantâneo.",
    "url": "https://you.com",
    "icone": "https://www.google.com/s2/favicons?domain=you.com&sz=128",
    "tags": [
      "you-com-ai",
      "you.com smart search",
      "you",
      "busca",
      "ia",
      "pesquisa"
    ]
  },
  {
    "id": "kagi-search",
    "nome": "Kagi Search Fast",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Mecanismo de busca premium sem anúncios, com privacidade total e assistente Kagi Assistant integrado.",
    "url": "https://kagi.com",
    "icone": "https://www.google.com/s2/favicons?domain=kagi.com&sz=128",
    "tags": [
      "kagi-search",
      "kagi search fast",
      "kagi",
      "busca",
      "privacidade",
      "ia"
    ]
  },
  {
    "id": "coze-ai",
    "nome": "Coze AI Bot Platform",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Crie chatbots de última geração e agentes de IA autônomos sem precisar programar (da ByteDance).",
    "url": "https://www.coze.com",
    "icone": "https://www.google.com/s2/favicons?domain=coze.com&sz=128",
    "tags": [
      "coze-ai",
      "coze ai bot platform",
      "coze",
      "bytedance",
      "bots",
      "agentes",
      "ia"
    ]
  },
  {
    "id": "dify-ai",
    "nome": "Dify.ai LLMOps Platform",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Plataforma de orquestração de aplicações de IA generativa com RAG avançado e fluxos visuais.",
    "url": "https://dify.ai",
    "icone": "https://www.google.com/s2/favicons?domain=dify.ai&sz=128",
    "tags": [
      "dify-ai",
      "dify.ai llmops platform",
      "dify",
      "rag",
      "llmops",
      "agentes",
      "open-source"
    ]
  },
  {
    "id": "flowise-ai",
    "nome": "Flowise AI Drag & Drop",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Interface visual drag-and-drop para criar agentes conversacionais LangChain e pipelines RAG.",
    "url": "https://flowiseai.com",
    "icone": "https://www.google.com/s2/favicons?domain=flowiseai.com&sz=128",
    "tags": [
      "flowise-ai",
      "flowise ai drag & drop",
      "flowise",
      "langchain",
      "drag and drop",
      "rag",
      "ia"
    ]
  },
  {
    "id": "langflow",
    "nome": "Langflow Visual Studio",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Ambiente de desenvolvimento visual para prototipar e lançar aplicações de IA multimodais.",
    "url": "https://www.langflow.org",
    "icone": "https://www.google.com/s2/favicons?domain=langflow.org&sz=128",
    "tags": [
      "langflow",
      "langflow visual studio",
      "ia",
      "agentes",
      "langchain",
      "fluxos"
    ]
  },
  {
    "id": "jan-ai",
    "nome": "Jan.ai Local Assistant",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Execute modelos de IA generativa (Llama 3, Mistral, Gemma) 100% offline no seu próprio computador.",
    "url": "https://jan.ai",
    "icone": "https://www.google.com/s2/favicons?domain=jan.ai&sz=128",
    "tags": [
      "jan-ai",
      "jan.ai local assistant",
      "jan",
      "local",
      "offline",
      "llama",
      "ia"
    ]
  },
  {
    "id": "lm-studio",
    "nome": "LM Studio Desktop",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Descubra, baixe e execute modelos de linguagem abertos localmente no seu Mac ou Windows.",
    "url": "https://lmstudio.ai",
    "icone": "https://www.google.com/s2/favicons?domain=lmstudio.ai&sz=128",
    "tags": [
      "lm-studio",
      "lm studio desktop",
      "lm studio",
      "local",
      "modelos",
      "huggingface"
    ]
  },
  {
    "id": "ollama-hub",
    "nome": "Ollama Models Hub",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Execute os modelos de IA mais recentes com um único comando no terminal e integre via API local.",
    "url": "https://ollama.com",
    "icone": "https://www.google.com/s2/favicons?domain=ollama.com&sz=128",
    "tags": [
      "ollama-hub",
      "ollama models hub",
      "ollama",
      "terminal",
      "modelos",
      "local",
      "api"
    ]
  },
  {
    "id": "localai-io",
    "nome": "LocalAI Engine",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Substituto gratuito e open-source da API da OpenAI rodando localmente sem depender de GPUs caras.",
    "url": "https://localai.io",
    "icone": "https://www.google.com/s2/favicons?domain=localai.io&sz=128",
    "tags": [
      "localai-io",
      "localai engine",
      "localai",
      "api",
      "openai",
      "local",
      "cpu"
    ]
  },
  {
    "id": "civitai",
    "nome": "Civitai Model Community",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "A maior comunidade de modelos, LoRAs e prompts para geração de imagens com Stable Diffusion e SDXL.",
    "url": "https://civitai.com",
    "icone": "https://www.google.com/s2/favicons?domain=civitai.com&sz=128",
    "tags": [
      "civitai",
      "civitai model community",
      "stable diffusion",
      "lora",
      "modelos",
      "ia"
    ]
  },
  {
    "id": "luma-dream",
    "nome": "Luma Dream Machine",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Modelo de IA de ponta para geração de vídeos cinematográficos hiper-realistas a partir de texto.",
    "url": "https://lumalabs.ai/dream-machine",
    "icone": "https://www.google.com/s2/favicons?domain=lumalabs.ai&sz=128",
    "tags": [
      "luma-dream",
      "luma dream machine",
      "luma",
      "dream machine",
      "vídeo",
      "ia"
    ]
  },
  {
    "id": "kling-ai",
    "nome": "Kling AI Video Studio",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Geração avançada de vídeos com movimentos realistas de câmera e simulação física precisa.",
    "url": "https://klingai.com",
    "icone": "https://www.google.com/s2/favicons?domain=klingai.com&sz=128",
    "tags": [
      "kling-ai",
      "kling ai video studio",
      "kling",
      "vídeo",
      "ia",
      "cinematográfico"
    ]
  },
  {
    "id": "haiper-ai",
    "nome": "Haiper AI Video Creation",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Transforme ideias em clipes visuais impressionantes com controle preciso de estilo e animação.",
    "url": "https://haiper.ai",
    "icone": "https://www.google.com/s2/favicons?domain=haiper.ai&sz=128",
    "tags": [
      "haiper-ai",
      "haiper ai video creation",
      "haiper",
      "vídeo",
      "animação",
      "ia"
    ]
  },
  {
    "id": "leonardo-ai",
    "nome": "Leonardo.ai Creative Studio",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Geração de ativos visuais, texturas 3D e ilustrações conceituais de alta qualidade com IA.",
    "url": "https://app.leonardo.ai",
    "icone": "https://www.google.com/s2/favicons?domain=leonardo.ai&sz=128",
    "tags": [
      "leonardo-ai",
      "leonardo.ai creative studio",
      "leonardo",
      "design",
      "jogos",
      "texturas",
      "ia"
    ]
  },
  {
    "id": "ideogram-ai",
    "nome": "Ideogram AI Typography",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Geração de imagens com reprodução perfeita de tipografia, letras, logotipos e pôsteres com IA.",
    "url": "https://ideogram.ai",
    "icone": "https://www.google.com/s2/favicons?domain=ideogram.ai&sz=128",
    "tags": [
      "ideogram-ai",
      "ideogram ai typography",
      "ideogram",
      "tipografia",
      "letras",
      "logos",
      "ia"
    ]
  },
  {
    "id": "lexica-art",
    "nome": "Lexica Art Search Engine",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Mecanismo de busca e gerador de prompts artísticos com milhões de referências visuais de IA.",
    "url": "https://lexica.art",
    "icone": "https://www.google.com/s2/favicons?domain=lexica.art&sz=128",
    "tags": [
      "lexica-art",
      "lexica art search engine",
      "lexica",
      "prompts",
      "arte",
      "busca"
    ]
  },
  {
    "id": "play-ht",
    "nome": "Play.ht Voice Studio",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Conversão de texto em fala de altíssima qualidade com vozes ultrarrealistas e clonagem de voz.",
    "url": "https://play.ht",
    "icone": "https://www.google.com/s2/favicons?domain=play.ht&sz=128",
    "tags": [
      "play-ht",
      "play.ht voice studio",
      "play.ht",
      "voz",
      "tts",
      "áudio",
      "ia"
    ]
  },
  {
    "id": "murf-ai",
    "nome": "Murf.ai Voice Studio",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Estúdio de locução profissional com IA para vídeos corporativos, anúncios e e-learning.",
    "url": "https://murf.ai",
    "icone": "https://www.google.com/s2/favicons?domain=murf.ai&sz=128",
    "tags": [
      "murf-ai",
      "murf.ai voice studio",
      "murf",
      "locução",
      "voz",
      "áudio"
    ]
  },
  {
    "id": "speechify",
    "nome": "Speechify Audio Reader",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Leitor de textos em voz alta impulsionado por IA que transforma livros, PDFs e artigos em audiolivros.",
    "url": "https://speechify.com",
    "icone": "https://www.google.com/s2/favicons?domain=speechify.com&sz=128",
    "tags": [
      "speechify",
      "speechify audio reader",
      "leitor",
      "audiolivro",
      "tts"
    ]
  },
  {
    "id": "krisp-ai",
    "nome": "Krisp Noise Cancellation",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Cancelamento de ruído de fundo e eco em chamadas ao vivo com inteligência artificial para microfone.",
    "url": "https://krisp.ai",
    "icone": "https://www.google.com/s2/favicons?domain=krisp.ai&sz=128",
    "tags": [
      "krisp-ai",
      "krisp noise cancellation",
      "krisp",
      "ruído",
      "microfone",
      "chamadas"
    ]
  },
  {
    "id": "cleanvoice-ai",
    "nome": "Cleanvoice AI Audio Cleaner",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Remoção automática de gaguejos, pausas longas e ruídos de boca em gravações de podcasts.",
    "url": "https://cleanvoice.ai",
    "icone": "https://www.google.com/s2/favicons?domain=cleanvoice.ai&sz=128",
    "tags": [
      "cleanvoice-ai",
      "cleanvoice ai audio cleaner",
      "cleanvoice",
      "podcast",
      "áudio",
      "edição"
    ]
  },
  {
    "id": "podcastle-ai",
    "nome": "Podcastle Studio",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Plataforma de criação e edição de podcasts e áudio na nuvem com aprimoramento de voz por IA.",
    "url": "https://podcastle.ai",
    "icone": "https://www.google.com/s2/favicons?domain=podcastle.ai&sz=128",
    "tags": [
      "podcastle-ai",
      "podcastle studio",
      "podcastle",
      "podcast",
      "gravação",
      "áudio"
    ]
  },
  {
    "id": "adobe-podcast-ai",
    "nome": "Adobe Podcast Enhance",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Transforme gravações de microfones comuns em áudio de estúdio profissional com inteligência artificial.",
    "url": "https://podcast.adobe.com/enhance",
    "icone": "https://www.google.com/s2/favicons?domain=adobe.com&sz=128",
    "tags": [
      "adobe-podcast-ai",
      "adobe podcast enhance",
      "adobe",
      "podcast",
      "áudio",
      "enhance"
    ]
  },
  {
    "id": "opus-clip",
    "nome": "Opus Clip AI",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Reaproveite vídeos longos e podcasts gerando dezenas de cortes curtos (shorts/reels) com legendas dinâmicas.",
    "url": "https://www.opus.pro",
    "icone": "https://www.google.com/s2/favicons?domain=opus.pro&sz=128",
    "tags": [
      "opus-clip",
      "opus clip ai",
      "opus clip",
      "shorts",
      "reels",
      "cortes",
      "vídeo"
    ]
  },
  {
    "id": "submagic-ai",
    "nome": "Submagic AI Captions",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Geração de legendas animadas dinâmicas, emojis e efeitos sonoros para vídeos verticais em segundos.",
    "url": "https://www.submagic.co",
    "icone": "https://www.google.com/s2/favicons?domain=submagic.co&sz=128",
    "tags": [
      "submagic-ai",
      "submagic ai captions",
      "submagic",
      "legendas",
      "tiktok",
      "reels",
      "vídeo"
    ]
  },
  {
    "id": "veed-io",
    "nome": "VEED.io Online Video",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Editor de vídeo online completo com tradução de legendas, limpeza de áudio e avatares virtuais.",
    "url": "https://www.veed.io",
    "icone": "https://www.google.com/s2/favicons?domain=veed.io&sz=128",
    "tags": [
      "veed-io",
      "veed.io online video",
      "veed",
      "vídeo",
      "edição",
      "legendas"
    ]
  },
  {
    "id": "invideo-ai",
    "nome": "InVideo AI Studio",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Gere vídeos completos para YouTube, TikTok e marketing a partir de um simples comando de texto.",
    "url": "https://invideo.io",
    "icone": "https://www.google.com/s2/favicons?domain=invideo.io&sz=128",
    "tags": [
      "invideo-ai",
      "invideo ai studio",
      "invideo",
      "vídeo",
      "marketing",
      "ia"
    ]
  },
  {
    "id": "pictory-ai",
    "nome": "Pictory AI Video",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Converta artigos de blog, roteiros e textos longos em vídeos atraentes de alta retenção.",
    "url": "https://pictory.ai",
    "icone": "https://www.google.com/s2/favicons?domain=pictory.ai&sz=128",
    "tags": [
      "pictory-ai",
      "pictory ai video",
      "pictory",
      "vídeo",
      "blog",
      "marketing"
    ]
  },
  {
    "id": "fliki-ai",
    "nome": "Fliki Text to Video",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Crie vídeos e podcasts com vozes naturais de IA combinando fotos, trilhas sonoras e roteiros.",
    "url": "https://fliki.ai",
    "icone": "https://www.google.com/s2/favicons?domain=fliki.ai&sz=128",
    "tags": [
      "fliki-ai",
      "fliki text to video",
      "fliki",
      "vídeo",
      "podcast",
      "tts"
    ]
  },
  {
    "id": "d-id-studio",
    "nome": "D-ID Creative Studio",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Dê vida a fotografias estáticas criando avatares falantes fotorrealistas a partir de texto ou áudio.",
    "url": "https://studio.d-id.com",
    "icone": "https://www.google.com/s2/favicons?domain=d-id.com&sz=128",
    "tags": [
      "d-id-studio",
      "d-id creative studio",
      "d-id",
      "avatares",
      "fotos",
      "vídeo"
    ]
  },
  {
    "id": "tavus-ai",
    "nome": "Tavus Video Personalization",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Grave um vídeo uma única vez e envie milhões de versões personalizadas para clientes com IA.",
    "url": "https://www.tavus.io",
    "icone": "https://www.google.com/s2/favicons?domain=tavus.io&sz=128",
    "tags": [
      "tavus-ai",
      "tavus video personalization",
      "tavus",
      "vídeo",
      "personalização",
      "vendas"
    ]
  },
  {
    "id": "colossyan",
    "nome": "Colossyan AI Video",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Criação de treinamentos corporativos e vídeos instrucionais com apresentadores virtuais com IA.",
    "url": "https://www.colossyan.com",
    "icone": "https://www.google.com/s2/favicons?domain=colossyan.com&sz=128",
    "tags": [
      "colossyan",
      "colossyan ai video",
      "treinamento",
      "avatares",
      "vídeo"
    ]
  },
  {
    "id": "chatbase-ai",
    "nome": "Chatbase Custom Bot",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Construa um chatbot treinado exclusivamente nos dados da sua empresa e instale no seu site.",
    "url": "https://www.chatbase.co",
    "icone": "https://www.google.com/s2/favicons?domain=chatbase.co&sz=128",
    "tags": [
      "chatbase-ai",
      "chatbase custom bot",
      "chatbase",
      "chatbot",
      "rag",
      "suporte"
    ]
  },
  {
    "id": "sitegpt",
    "nome": "SiteGPT AI Chatbot",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Chatbot de atendimento personalizado que lê todo o conteúdo do seu site para tirar dúvidas dos clientes.",
    "url": "https://sitegpt.ai",
    "icone": "https://www.google.com/s2/favicons?domain=sitegpt.ai&sz=128",
    "tags": [
      "sitegpt",
      "sitegpt ai chatbot",
      "chatbot",
      "atendimento",
      "ia"
    ]
  },
  {
    "id": "customgpt-ai",
    "nome": "CustomGPT.ai Business",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Plataforma de IA generativa corporativa segura treinada em documentos e bases de conhecimento da empresa.",
    "url": "https://customgpt.ai",
    "icone": "https://www.google.com/s2/favicons?domain=customgpt.ai&sz=128",
    "tags": [
      "customgpt-ai",
      "customgpt.ai business",
      "customgpt",
      "corporativo",
      "documentos",
      "ia"
    ]
  },
  {
    "id": "copy-ai",
    "nome": "Copy.ai Content Platform",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Automação de redação de marketing, e-mails de vendas e criação de artigos com inteligência artificial.",
    "url": "https://app.copy.ai",
    "icone": "https://www.google.com/s2/favicons?domain=copy.ai&sz=128",
    "tags": [
      "copy-ai",
      "copy.ai content platform",
      "copy.ai",
      "redação",
      "copywriting",
      "marketing"
    ]
  },
  {
    "id": "jasper-ai",
    "nome": "Jasper AI Marketing",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Copiloto de IA para times de marketing empresarial gerarem conteúdo alinhado à voz da marca.",
    "url": "https://app.jasper.ai",
    "icone": "https://www.google.com/s2/favicons?domain=jasper.ai&sz=128",
    "tags": [
      "jasper-ai",
      "jasper ai marketing",
      "jasper",
      "marketing",
      "conteúdo",
      "redação"
    ]
  },
  {
    "id": "bamboohr",
    "nome": "BambooHR Platform",
    "categoria": "Gestão & ERP",
    "descricao": "Software líder de recursos humanos para contratação, onboarding, folha de pagamento e cultura corporativa.",
    "url": "https://www.bamboohr.com",
    "icone": "https://www.google.com/s2/favicons?domain=bamboohr.com&sz=128",
    "tags": [
      "bamboohr",
      "bamboohr platform",
      "rh",
      "onboarding",
      "cultura"
    ]
  },
  {
    "id": "workday-hcm",
    "nome": "Workday Enterprise HCM",
    "categoria": "Gestão & ERP",
    "descricao": "Gestão global de finanças, recursos humanos e planejamento corporativo em nuvem para grandes empresas.",
    "url": "https://www.workday.com",
    "icone": "https://www.google.com/s2/favicons?domain=workday.com&sz=128",
    "tags": [
      "workday-hcm",
      "workday enterprise hcm",
      "workday",
      "hcm",
      "corporativo",
      "rh",
      "finanças"
    ]
  },
  {
    "id": "paylocity",
    "nome": "Paylocity HR & Payroll",
    "categoria": "Gestão & ERP",
    "descricao": "Solução completa de gestão de pessoas com folha de pagamento, controle de ponto e benefícios.",
    "url": "https://access.paylocity.com",
    "icone": "https://www.google.com/s2/favicons?domain=paylocity.com&sz=128",
    "tags": [
      "paylocity",
      "paylocity hr & payroll",
      "payroll",
      "ponto",
      "rh"
    ]
  },
  {
    "id": "ukg-pro",
    "nome": "UKG Pro Workforce",
    "categoria": "Gestão & ERP",
    "descricao": "Gestão da força de trabalho, experiência do colaborador e controle de escalas complexas de trabalho.",
    "url": "https://www.ukg.com",
    "icone": "https://www.google.com/s2/favicons?domain=ukg.com&sz=128",
    "tags": [
      "ukg-pro",
      "ukg pro workforce",
      "ukg",
      "folha",
      "escalas",
      "rh"
    ]
  },
  {
    "id": "hibob-hr",
    "nome": "HiBob (Bob) HR Platform",
    "categoria": "Gestão & ERP",
    "descricao": "A plataforma de recursos humanos moderna projetada para engajar colaboradores em empresas dinâmicas.",
    "url": "https://www.hibob.com",
    "icone": "https://www.google.com/s2/favicons?domain=hibob.com&sz=128",
    "tags": [
      "hibob-hr",
      "hibob (bob) hr platform",
      "hibob",
      "bob",
      "rh",
      "engajamento"
    ]
  },
  {
    "id": "personio",
    "nome": "Personio All-in-One HR",
    "categoria": "Gestão & ERP",
    "descricao": "Software de RH europeu líder para recrutamento, gestão de ausências, folha e desenvolvimento de equipe.",
    "url": "https://www.personio.com",
    "icone": "https://www.google.com/s2/favicons?domain=personio.com&sz=128",
    "tags": [
      "personio",
      "personio all-in-one hr",
      "rh",
      "recrutamento",
      "folha"
    ]
  },
  {
    "id": "factorial-hr",
    "nome": "Factorial HR Software",
    "categoria": "Gestão & ERP",
    "descricao": "Automação de férias, controle de horas, assinaturas de contratos e gestão de talentos de PMEs.",
    "url": "https://factorialhr.com.br",
    "icone": "https://www.google.com/s2/favicons?domain=factorialhr.com.br&sz=128",
    "tags": [
      "factorial-hr",
      "factorial hr software",
      "factorial",
      "rh",
      "férias",
      "ponto"
    ]
  },
  {
    "id": "pontomais",
    "nome": "Pontomais Controle de Ponto",
    "categoria": "Gestão & ERP",
    "descricao": "Gestão de ponto eletrônico digital e controle de jornada com reconhecimento facial e geolocalização.",
    "url": "https://app.pontomais.com.br",
    "icone": "https://www.google.com/s2/favicons?domain=pontomais.com.br&sz=128",
    "tags": [
      "pontomais",
      "pontomais controle de ponto",
      "ponto",
      "jornada",
      "reconhecimento facial"
    ]
  },
  {
    "id": "tangerino-solides",
    "nome": "Tangerino by Sólides",
    "categoria": "Gestão & ERP",
    "descricao": "Solução completa de controle de ponto digital móvel e gestão de departamento pessoal.",
    "url": "https://app.tangerino.com.br",
    "icone": "https://www.google.com/s2/favicons?domain=tangerino.com.br&sz=128",
    "tags": [
      "tangerino-solides",
      "tangerino by sólides",
      "tangerino",
      "solides",
      "ponto",
      "dp"
    ]
  },
  {
    "id": "pontotel",
    "nome": "PontoTel Gestão de Ponto",
    "categoria": "Gestão & ERP",
    "descricao": "Controle de ponto seguro com relatórios em tempo real e fechamento de folha sem inconsistências.",
    "url": "https://app.pontotel.com.br",
    "icone": "https://www.google.com/s2/favicons?domain=pontotel.com.br&sz=128",
    "tags": [
      "pontotel",
      "pontotel gestão de ponto",
      "ponto",
      "folha",
      "esocial"
    ]
  },
  {
    "id": "genyo-ponto",
    "nome": "Genyo Ponto Eletrônico",
    "categoria": "Gestão & ERP",
    "descricao": "Ponto eletrônico digital no celular e computador com localização GPS para equipes externas e home office.",
    "url": "https://app.genyo.com.br",
    "icone": "https://www.google.com/s2/favicons?domain=genyo.com.br&sz=128",
    "tags": [
      "genyo-ponto",
      "genyo ponto eletrônico",
      "genyo",
      "ponto",
      "gps",
      "home office"
    ]
  },
  {
    "id": "marqponto",
    "nome": "MarqPonto Eletrônico",
    "categoria": "Gestão & ERP",
    "descricao": "Sistema de ponto digital em nuvem com conformidade total à Portaria 671 do Ministério do Trabalho.",
    "url": "https://app.marqponto.com.br",
    "icone": "https://www.google.com/s2/favicons?domain=marqponto.com.br&sz=128",
    "tags": [
      "marqponto",
      "marqponto eletrônico",
      "portaria 671",
      "ponto",
      "clt"
    ]
  },
  {
    "id": "ahgora-ponto",
    "nome": "Ahgora Ponto e Escalas",
    "categoria": "Gestão & ERP",
    "descricao": "Gestão inteligente de escalas de trabalho e batidas de ponto em tempo real com IoT para indústrias e hospitais.",
    "url": "https://www.ahgora.com.br",
    "icone": "https://www.google.com/s2/favicons?domain=ahgora.com.br&sz=128",
    "tags": [
      "ahgora-ponto",
      "ahgora ponto e escalas",
      "ahgora",
      "escalas",
      "ponto",
      "iot"
    ]
  },
  {
    "id": "profit-co-okrs",
    "nome": "Profit.co OKR Management",
    "categoria": "Gestão & ERP",
    "descricao": "Software líder de gestão de Objetivos e Resultados-Chave (OKRs) com alinhamento e tarefas integradas.",
    "url": "https://www.profit.co",
    "icone": "https://www.google.com/s2/favicons?domain=profit.co&sz=128",
    "tags": [
      "profit-co-okrs",
      "profit.co okr management",
      "profit.co",
      "okr",
      "metas",
      "estratégia"
    ]
  },
  {
    "id": "weekdone-okrs",
    "nome": "Weekdone OKRs & Progress",
    "categoria": "Gestão & ERP",
    "descricao": "Acompanhe metas estratégicas com relatórios semanais de progresso e alinhamento de lideranças.",
    "url": "https://weekdone.com",
    "icone": "https://www.google.com/s2/favicons?domain=weekdone.com&sz=128",
    "tags": [
      "weekdone-okrs",
      "weekdone okrs & progress",
      "weekdone",
      "okr",
      "progresso",
      "liderança"
    ]
  },
  {
    "id": "perdoo-okrs",
    "nome": "Perdoo Strategy Platform",
    "categoria": "Gestão & ERP",
    "descricao": "Conecte sua estratégia corporativa às metas de equipes com painéis de OKRs e KPIs visualmente claros.",
    "url": "https://www.perdoo.com",
    "icone": "https://www.google.com/s2/favicons?domain=perdoo.com&sz=128",
    "tags": [
      "perdoo-okrs",
      "perdoo strategy platform",
      "perdoo",
      "okr",
      "kpi",
      "estratégia"
    ]
  },
  {
    "id": "fifteen-five",
    "nome": "15Five Continuous Performance",
    "categoria": "Gestão & ERP",
    "descricao": "Desenvolvimento contínuo de pessoas com reuniões 1:1, check-ins semanais e feedback 360°.",
    "url": "https://www.15five.com",
    "icone": "https://www.google.com/s2/favicons?domain=15five.com&sz=128",
    "tags": [
      "fifteen-five",
      "15five continuous performance",
      "15five",
      "1on1",
      "feedback",
      "desempenho"
    ]
  },
  {
    "id": "lattice-hr",
    "nome": "Lattice People Management",
    "categoria": "Gestão & ERP",
    "descricao": "Plataforma de gestão de desempenho, engajamento de colaboradores, metas e remuneração estratégica.",
    "url": "https://lattice.com",
    "icone": "https://www.google.com/s2/favicons?domain=lattice.com&sz=128",
    "tags": [
      "lattice-hr",
      "lattice people management",
      "lattice",
      "desempenho",
      "remuneração",
      "rh"
    ]
  },
  {
    "id": "culture-amp",
    "nome": "Culture Amp Platform",
    "categoria": "Gestão & ERP",
    "descricao": "Pesquisas profundas de clima organizacional, engajamento e retenção de talentos fundamentadas em dados.",
    "url": "https://www.cultureamp.com",
    "icone": "https://www.google.com/s2/favicons?domain=cultureamp.com&sz=128",
    "tags": [
      "culture-amp",
      "culture amp platform",
      "culture amp",
      "clima",
      "engajamento",
      "pesquisas"
    ]
  },
  {
    "id": "leapsome",
    "nome": "Leapsome People Enablement",
    "categoria": "Gestão & ERP",
    "descricao": "Sistema completo de avaliação de desempenho, onboarding, OKRs e pesquisas de clima para equipes de alta performance.",
    "url": "https://www.leapsome.com",
    "icone": "https://www.google.com/s2/favicons?domain=leapsome.com&sz=128",
    "tags": [
      "leapsome",
      "leapsome people enablement",
      "avaliação",
      "okrs",
      "rh"
    ]
  },
  {
    "id": "ploomes-crm",
    "nome": "Ploomes CRM & Processos",
    "categoria": "Gestão & ERP",
    "descricao": "O maior CRM da América Latina para empresas B2B com automação de propostas comerciais complexas.",
    "url": "https://app.ploomes.com",
    "icone": "https://www.google.com/s2/favicons?domain=ploomes.com&sz=128",
    "tags": [
      "ploomes-crm",
      "ploomes crm & processos",
      "ploomes",
      "b2b",
      "crm",
      "propostas"
    ]
  },
  {
    "id": "nectar-crm",
    "nome": "NectarCRM Vendas B2B",
    "categoria": "Gestão & ERP",
    "descricao": "CRM de vendas com foco em produtividade de pré-vendas e vendas com métricas e gamificação.",
    "url": "https://app.nectarcrm.com.br",
    "icone": "https://www.google.com/s2/favicons?domain=nectarcrm.com.br&sz=128",
    "tags": [
      "nectar-crm",
      "nectarcrm vendas b2b",
      "nectar",
      "crm",
      "vendas",
      "gamificação"
    ]
  },
  {
    "id": "agendor-crm",
    "nome": "Agendor Plataforma de Vendas",
    "categoria": "Gestão & ERP",
    "descricao": "Central de controle para equipes comerciais com histórico de clientes e gestão de oportunidades.",
    "url": "https://web.agendor.com.br",
    "icone": "https://www.google.com/s2/favicons?domain=agendor.com.br&sz=128",
    "tags": [
      "agendor-crm",
      "agendor plataforma de vendas",
      "agendor",
      "crm",
      "vendas",
      "carteira"
    ]
  },
  {
    "id": "moskit-crm",
    "nome": "Moskit CRM",
    "categoria": "Gestão & ERP",
    "descricao": "CRM de vendas visual com funil claro, lembretes de tarefas e integração direta com WhatsApp.",
    "url": "https://app.moskitcrm.com",
    "icone": "https://www.google.com/s2/favicons?domain=moskitcrm.com&sz=128",
    "tags": [
      "moskit-crm",
      "moskit crm",
      "moskit",
      "crm",
      "vendas",
      "whatsapp"
    ]
  },
  {
    "id": "meetime-sales",
    "nome": "Meetime Sales Execution",
    "categoria": "Gestão & ERP",
    "descricao": "Software de cadência de prospecção comercial (Outbound) e análise de chamadas de vendas com IA.",
    "url": "https://app.meetime.com.br",
    "icone": "https://www.google.com/s2/favicons?domain=meetime.com.br&sz=128",
    "tags": [
      "meetime-sales",
      "meetime sales execution",
      "meetime",
      "prospecção",
      "outbound",
      "sdr"
    ]
  },
  {
    "id": "ramper-sales",
    "nome": "Ramper Prospecção Digital",
    "categoria": "Gestão & ERP",
    "descricao": "Automação de prospecção ativa de clientes B2B com sequências de e-mail e atalhos no LinkedIn.",
    "url": "https://app.ramper.com.br",
    "icone": "https://www.google.com/s2/favicons?domain=ramper.com.br&sz=128",
    "tags": [
      "ramper-sales",
      "ramper prospecção digital",
      "ramper",
      "prospecção",
      "b2b",
      "outbound"
    ]
  },
  {
    "id": "outreach-io",
    "nome": "Outreach Sales Execution",
    "categoria": "Gestão & ERP",
    "descricao": "Plataforma líder mundial em inteligência de engajamento de vendas e previsão precisa de receita.",
    "url": "https://app.outreach.io",
    "icone": "https://www.google.com/s2/favicons?domain=outreach.io&sz=128",
    "tags": [
      "outreach-io",
      "outreach sales execution",
      "outreach",
      "vendas",
      "engajamento",
      "previsão"
    ]
  },
  {
    "id": "salesloft",
    "nome": "Salesloft Revenue Platform",
    "categoria": "Gestão & ERP",
    "descricao": "Plataforma de orquestração de receitas corporativas que ajuda equipes comerciais a fechar negócios.",
    "url": "https://app.salesloft.com",
    "icone": "https://www.google.com/s2/favicons?domain=salesloft.com&sz=128",
    "tags": [
      "salesloft",
      "salesloft revenue platform",
      "receita",
      "vendas",
      "cadência"
    ]
  },
  {
    "id": "highspot",
    "nome": "Highspot Sales Enablement",
    "categoria": "Gestão & ERP",
    "descricao": "Capacitação e conteúdo de vendas para que vendedores conduzam conversas qualificadas com clientes.",
    "url": "https://www.highspot.com",
    "icone": "https://www.google.com/s2/favicons?domain=highspot.com&sz=128",
    "tags": [
      "highspot",
      "highspot sales enablement",
      "conteúdo",
      "vendas",
      "treinamento"
    ]
  },
  {
    "id": "seismic",
    "nome": "Seismic Enablement Cloud",
    "categoria": "Gestão & ERP",
    "descricao": "Gestão e automação de materiais comerciais para times de vendas e marketing corporativos.",
    "url": "https://seismic.com",
    "icone": "https://www.google.com/s2/favicons?domain=seismic.com&sz=128",
    "tags": [
      "seismic",
      "seismic enablement cloud",
      "vendas",
      "materiais",
      "apresentações"
    ]
  },
  {
    "id": "gong-io",
    "nome": "Gong Revenue Intelligence",
    "categoria": "Gestão & ERP",
    "descricao": "Grave e analise conversas com clientes por IA para descobrir o que faz sua equipe comercial vencer negócios.",
    "url": "https://app.gong.io",
    "icone": "https://www.google.com/s2/favicons?domain=gong.io&sz=128",
    "tags": [
      "gong-io",
      "gong revenue intelligence",
      "gong",
      "chamadas",
      "ia",
      "conversas",
      "vendas"
    ]
  },
  {
    "id": "chorus-ai",
    "nome": "Chorus.ai by ZoomInfo",
    "categoria": "Gestão & ERP",
    "descricao": "Inteligência de conversação que transcreve reuniões de vendas e identifica padrões de objeções.",
    "url": "https://www.chorus.ai",
    "icone": "https://www.google.com/s2/favicons?domain=chorus.ai&sz=128",
    "tags": [
      "chorus-ai",
      "chorus.ai by zoominfo",
      "chorus",
      "zoominfo",
      "reuniões",
      "vendas"
    ]
  },
  {
    "id": "conta-simples",
    "nome": "Conta Simples PJ & Cartões",
    "categoria": "Administração & Finanças",
    "descricao": "Conta corporativa com múltiplos cartões corporativos para gestão de gastos de tráfego e SaaS.",
    "url": "https://app.contasimples.com",
    "icone": "https://www.google.com/s2/favicons?domain=contasimples.com&sz=128",
    "tags": [
      "conta-simples",
      "conta simples pj & cartões",
      "conta simples",
      "cartões",
      "pj",
      "tráfego",
      "saas"
    ]
  },
  {
    "id": "nomad-pj",
    "nome": "Nomad Global Empresas",
    "categoria": "Administração & Finanças",
    "descricao": "Conta digital empresarial internacional em dólares para receber e pagar fornecedores globais sem burocracia.",
    "url": "https://www.nomadglobal.com/empresas",
    "icone": "https://www.google.com/s2/favicons?domain=nomadglobal.com&sz=128",
    "tags": [
      "nomad-pj",
      "nomad global empresas",
      "nomad",
      "dólar",
      "internacional",
      "pj"
    ]
  },
  {
    "id": "c6-empresas",
    "nome": "C6 Bank Empresas",
    "categoria": "Administração & Finanças",
    "descricao": "Conta digital PJ com Pix gratuito, cartão de crédito sem anuidade e maquininha de cartão.",
    "url": "https://www.c6bank.com.br/c6-empresas",
    "icone": "https://www.google.com/s2/favicons?domain=c6bank.com.br&sz=128",
    "tags": [
      "c6-empresas",
      "c6 bank empresas",
      "c6 bank",
      "pj",
      "cartão",
      "pix"
    ]
  },
  {
    "id": "bs2-empresas",
    "nome": "Banco BS2 Empresas",
    "categoria": "Administração & Finanças",
    "descricao": "Banco digital com soluções de câmbio empresarial, conta internacional, crédito e APIs financeiras.",
    "url": "https://www.bancobs2.com.br/empresas",
    "icone": "https://www.google.com/s2/favicons?domain=bancobs2.com.br&sz=128",
    "tags": [
      "bs2-empresas",
      "banco bs2 empresas",
      "bs2",
      "banco",
      "câmbio",
      "pj"
    ]
  },
  {
    "id": "btg-empresas",
    "nome": "BTG Pactual Empresas",
    "categoria": "Administração & Finanças",
    "descricao": "Conta jurídica completa com assessoria especializada e investimentos do maior banco de investimentos da América Latina.",
    "url": "https://empresas.btgpactual.com",
    "icone": "https://www.google.com/s2/favicons?domain=btgpactual.com&sz=128",
    "tags": [
      "btg-empresas",
      "btg pactual empresas",
      "btg",
      "investimentos",
      "pj",
      "banco"
    ]
  },
  {
    "id": "safra-empresas",
    "nome": "Banco Safra PJ",
    "categoria": "Administração & Finanças",
    "descricao": "Soluções financeiras de alta solidez e linhas de crédito sob medida para médias e grandes empresas.",
    "url": "https://www.safra.com.br/pessoa-juridica.htm",
    "icone": "https://www.google.com/s2/favicons?domain=safra.com.br&sz=128",
    "tags": [
      "safra-empresas",
      "banco safra pj",
      "safra",
      "banco",
      "pj",
      "crédito"
    ]
  },
  {
    "id": "itau-empresas",
    "nome": "Itaú Empresas Net",
    "categoria": "Administração & Finanças",
    "descricao": "Portal corporativo do Itaú para gestão de fluxo de caixa, pagamentos em lote, DDA e antecipação.",
    "url": "https://www.itau.com.br/empresas",
    "icone": "https://www.google.com/s2/favicons?domain=itau.com.br&sz=128",
    "tags": [
      "itau-empresas",
      "itaú empresas net",
      "itau",
      "banco",
      "pj",
      "lote",
      "dda"
    ]
  },
  {
    "id": "bradesco-net-empresa",
    "nome": "Bradesco Net Empresa",
    "categoria": "Administração & Finanças",
    "descricao": "Canal de autoatendimento corporativo do Bradesco para folha de pagamento, tributos e recebíveis.",
    "url": "https://ne12.bradesconetempresa.b.br",
    "icone": "https://www.google.com/s2/favicons?domain=bradesco.com.br&sz=128",
    "tags": [
      "bradesco-net-empresa",
      "bradesco net empresa",
      "bradesco",
      "net empresa",
      "folha",
      "pj"
    ]
  },
  {
    "id": "santander-empresas",
    "nome": "Santander Empresas Portal",
    "categoria": "Administração & Finanças",
    "descricao": "Acesso a contas jurídicas, transferências, gestão de cobrança e linhas de capital de giro.",
    "url": "https://www.santander.com.br/empresas",
    "icone": "https://www.google.com/s2/favicons?domain=santander.com.br&sz=128",
    "tags": [
      "santander-empresas",
      "santander empresas portal",
      "santander",
      "pj",
      "banco",
      "capital de giro"
    ]
  },
  {
    "id": "bb-empresas",
    "nome": "Banco do Brasil Empresas",
    "categoria": "Administração & Finanças",
    "descricao": "Gerenciador Financeiro do Banco do Brasil com linhas governamentais, câmbio e comércio exterior.",
    "url": "https://aapj.bb.com.br",
    "icone": "https://www.google.com/s2/favicons?domain=bb.com.br&sz=128",
    "tags": [
      "bb-empresas",
      "banco do brasil empresas",
      "bb",
      "banco do brasil",
      "aapj",
      "pj"
    ]
  },
  {
    "id": "caixa-empresas",
    "nome": "CAIXA Internet Banking PJ",
    "categoria": "Administração & Finanças",
    "descricao": "Portal de serviços jurídicos da CAIXA para recolhimento de FGTS, folha de pagamento e convênios.",
    "url": "https://conectividade.caixa.gov.br",
    "icone": "https://www.google.com/s2/favicons?domain=caixa.gov.br&sz=128",
    "tags": [
      "caixa-empresas",
      "caixa internet banking pj",
      "caixa",
      "fgts",
      "conectividade social",
      "pj"
    ]
  },
  {
    "id": "sicoob-empresas",
    "nome": "Sicoob Empresas Cooperativa",
    "categoria": "Administração & Finanças",
    "descricao": "Serviços financeiros cooperativos com taxas justas e participação nos resultados para sua empresa.",
    "url": "https://www.sicoob.com.br/empresas",
    "icone": "https://www.google.com/s2/favicons?domain=sicoob.com.br&sz=128",
    "tags": [
      "sicoob-empresas",
      "sicoob empresas cooperativa",
      "sicoob",
      "cooperativa",
      "pj",
      "crédito"
    ]
  },
  {
    "id": "sicredi-empresas",
    "nome": "Sicredi Empresas",
    "categoria": "Administração & Finanças",
    "descricao": "Soluções financeiras para negócios locais e corporações com modelo cooperativo transparente.",
    "url": "https://www.sicredi.com.br/site/para-sua-empresa",
    "icone": "https://www.google.com/s2/favicons?domain=sicredi.com.br&sz=128",
    "tags": [
      "sicredi-empresas",
      "sicredi empresas",
      "sicredi",
      "cooperativa",
      "pj",
      "empresas"
    ]
  },
  {
    "id": "stone-portal",
    "nome": "Stone Portal do Lojista",
    "categoria": "Administração & Finanças",
    "descricao": "Gerenciamento de vendas de maquininhas, conciliação bancária, extratos e antecipações da Stone.",
    "url": "https://portal.stone.com.br",
    "icone": "https://www.google.com/s2/favicons?domain=stone.com.br&sz=128",
    "tags": [
      "stone-portal",
      "stone portal do lojista",
      "stone",
      "maquininha",
      "vendas",
      "lojista"
    ]
  },
  {
    "id": "cielo-lio",
    "nome": "Cielo Minha Conta",
    "categoria": "Administração & Finanças",
    "descricao": "Painel de controle para gerenciar recebimentos de cartões de débito, crédito e vouchers da Cielo.",
    "url": "https://minhaconta2.cielo.com.br",
    "icone": "https://www.google.com/s2/favicons?domain=cielo.com.br&sz=128",
    "tags": [
      "cielo-lio",
      "cielo minha conta",
      "cielo",
      "maquininha",
      "vendas",
      "cartões"
    ]
  },
  {
    "id": "rede-empresas",
    "nome": "Rede Itaú Empresas",
    "categoria": "Administração & Finanças",
    "descricao": "Controle de vendas com cartões, recebimentos sem fio e soluções de e-commerce da Rede.",
    "url": "https://www.userede.com.br",
    "icone": "https://www.google.com/s2/favicons?domain=userede.com.br&sz=128",
    "tags": [
      "rede-empresas",
      "rede itaú empresas",
      "rede",
      "itau",
      "maquininha",
      "cartões"
    ]
  },
  {
    "id": "getnet-santander",
    "nome": "Getnet Santander Portal",
    "categoria": "Administração & Finanças",
    "descricao": "Acompanhe suas vendas em tempo real, gerencie máquinas de cartão e taxas negociadas.",
    "url": "https://site.getnet.com.br",
    "icone": "https://www.google.com/s2/favicons?domain=getnet.com.br&sz=128",
    "tags": [
      "getnet-santander",
      "getnet santander portal",
      "getnet",
      "santander",
      "maquininha",
      "vendas"
    ]
  },
  {
    "id": "infinitepay",
    "nome": "InfinitePay CloudWalk",
    "categoria": "Administração & Finanças",
    "descricao": "A maquininha com menores taxas do Brasil, recebimento na hora e conta jurídica gratuita.",
    "url": "https://app.infinitepay.io",
    "icone": "https://www.google.com/s2/favicons?domain=infinitepay.io&sz=128",
    "tags": [
      "infinitepay",
      "infinitepay cloudwalk",
      "cloudwalk",
      "taxas",
      "maquininha"
    ]
  },
  {
    "id": "ton-stone",
    "nome": "Ton Maquininha Stone",
    "categoria": "Administração & Finanças",
    "descricao": "Solução de pagamentos para profissionais autônomos e pequenos negócios sem mensalidade.",
    "url": "https://www.ton.com.br",
    "icone": "https://www.google.com/s2/favicons?domain=ton.com.br&sz=128",
    "tags": [
      "ton-stone",
      "ton maquininha stone",
      "ton",
      "stone",
      "maquininha",
      "autônomo"
    ]
  },
  {
    "id": "vindi-assinaturas",
    "nome": "Vindi Assinaturas & Recorrência",
    "categoria": "Administração & Finanças",
    "descricao": "A maior plataforma de cobrança recorrente, gestão de assinaturas e mensalidades do Brasil.",
    "url": "https://app.vindi.com.br",
    "icone": "https://www.google.com/s2/favicons?domain=vindi.com.br&sz=128",
    "tags": [
      "vindi-assinaturas",
      "vindi assinaturas & recorrência",
      "vindi",
      "assinaturas",
      "recorrência",
      "mensalidades"
    ]
  },
  {
    "id": "superlogica-assinaturas",
    "nome": "Superlógica Assinaturas",
    "categoria": "Administração & Finanças",
    "descricao": "Automação financeira para empresas de software SaaS, serviços recorrentes e educação.",
    "url": "https://superlogica.com/assinaturas",
    "icone": "https://www.google.com/s2/favicons?domain=superlogica.com&sz=128",
    "tags": [
      "superlogica-assinaturas",
      "superlógica assinaturas",
      "superlogica",
      "saas",
      "recorrência",
      "cobrança"
    ]
  },
  {
    "id": "adyen-portal",
    "nome": "Adyen Customer Area",
    "categoria": "Administração & Finanças",
    "descricao": "A plataforma de tecnologia financeira escolhida pelas empresas líderes globais para pagamentos ponta a ponta.",
    "url": "https://ca-live.adyen.com",
    "icone": "https://www.google.com/s2/favicons?domain=adyen.com&sz=128",
    "tags": [
      "adyen-portal",
      "adyen customer area",
      "adyen",
      "pagamentos",
      "global",
      "gateway"
    ]
  },
  {
    "id": "chargebee-billing",
    "nome": "Chargebee Subscription Billing",
    "categoria": "Administração & Finanças",
    "descricao": "Gestão de faturamento de assinaturas, retenção de clientes e conformidade contábil ASC 606.",
    "url": "https://app.chargebee.com/login",
    "icone": "https://www.google.com/s2/favicons?domain=chargebee.com&sz=128",
    "tags": [
      "chargebee-billing",
      "chargebee subscription billing",
      "chargebee",
      "assinaturas",
      "faturamento",
      "saas"
    ]
  },
  {
    "id": "recurly",
    "nome": "Recurly Subscription Success",
    "categoria": "Administração & Finanças",
    "descricao": "Recuperação inteligente de cobranças recusadas e gerenciamento do ciclo de vida de assinaturas.",
    "url": "https://app.recurly.com/login",
    "icone": "https://www.google.com/s2/favicons?domain=recurly.com&sz=128",
    "tags": [
      "recurly",
      "recurly subscription success",
      "assinaturas",
      "recuperação",
      "churn"
    ]
  },
  {
    "id": "paddle-billing",
    "nome": "Paddle Merchant of Record",
    "categoria": "Administração & Finanças",
    "descricao": "Assuma vendas internacionais de software e SaaS com cálculo e recolhimento automático de impostos mundiais.",
    "url": "https://vendors.paddle.com",
    "icone": "https://www.google.com/s2/favicons?domain=paddle.com&sz=128",
    "tags": [
      "paddle-billing",
      "paddle merchant of record",
      "paddle",
      "mor",
      "impostos",
      "saas",
      "vendas"
    ]
  },
  {
    "id": "lemon-squeezy",
    "nome": "Lemon Squeezy by Stripe",
    "categoria": "Administração & Finanças",
    "descricao": "A maneira mais simples de vender produtos digitais e assinaturas de software em escala global.",
    "url": "https://app.lemonsqueezy.com",
    "icone": "https://www.google.com/s2/favicons?domain=lemonsqueezy.com&sz=128",
    "tags": [
      "lemon-squeezy",
      "lemon squeezy by stripe",
      "lemon squeezy",
      "stripe",
      "produtos digitais",
      "saas"
    ]
  },
  {
    "id": "gumroad",
    "nome": "Gumroad Creator Commerce",
    "categoria": "Administração & Finanças",
    "descricao": "Venda e-books, softwares, cursos e arquivos digitais diretamente para o seu público em minutos.",
    "url": "https://gumroad.com/login",
    "icone": "https://www.google.com/s2/favicons?domain=gumroad.com&sz=128",
    "tags": [
      "gumroad",
      "gumroad creator commerce",
      "produtos digitais",
      "vendas",
      "criadores"
    ]
  },
  {
    "id": "hotmart-hub",
    "nome": "Hotmart Plataforma de Produtos",
    "categoria": "Administração & Finanças",
    "descricao": "A plataforma global líder em venda de cursos online, mentorias, e-books e produtos digitais.",
    "url": "https://app.hotmart.com",
    "icone": "https://www.google.com/s2/favicons?domain=hotmart.com&sz=128",
    "tags": [
      "hotmart-hub",
      "hotmart plataforma de produtos",
      "hotmart",
      "infoprodutos",
      "afiliados",
      "cursos"
    ]
  },
  {
    "id": "kiwify",
    "nome": "Kiwify Venda de Cursos",
    "categoria": "Administração & Finanças",
    "descricao": "Plataforma focada em infoprodutores com checkout de alta conversão e aprovação imediata.",
    "url": "https://dashboard.kiwify.com.br",
    "icone": "https://www.google.com/s2/favicons?domain=kiwify.com.br&sz=128",
    "tags": [
      "kiwify",
      "kiwify venda de cursos",
      "infoprodutos",
      "checkout",
      "cursos"
    ]
  },
  {
    "id": "eduzz",
    "nome": "Eduzz Plataforma Digital",
    "categoria": "Administração & Finanças",
    "descricao": "Ecossistema completo para produtores de conteúdo, afiliados e negócios de educação online.",
    "url": "https://orbita.eduzz.com",
    "icone": "https://www.google.com/s2/favicons?domain=eduzz.com&sz=128",
    "tags": [
      "eduzz",
      "eduzz plataforma digital",
      "infoprodutos",
      "afiliados",
      "educação"
    ]
  },
  {
    "id": "monetizze",
    "nome": "Monetizze Afiliados & Vendas",
    "categoria": "Administração & Finanças",
    "descricao": "Rede de pagamentos e afiliados para produtos físicos e digitais com antecipação rápida.",
    "url": "https://app.monetizze.com.br",
    "icone": "https://www.google.com/s2/favicons?domain=monetizze.com.br&sz=128",
    "tags": [
      "monetizze",
      "monetizze afiliados & vendas",
      "afiliados",
      "vendas",
      "produtos"
    ]
  },
  {
    "id": "braip",
    "nome": "Braip Plataforma de Pagamentos",
    "categoria": "Administração & Finanças",
    "descricao": "Plataforma especializada na comercialização e logística de produtos físicos de venda direta.",
    "url": "https://ev.braip.com",
    "icone": "https://www.google.com/s2/favicons?domain=braip.com&sz=128",
    "tags": [
      "braip",
      "braip plataforma de pagamentos",
      "produtos físicos",
      "afiliados",
      "vendas"
    ]
  },
  {
    "id": "openmediavault",
    "nome": "openmediavault NAS",
    "categoria": "DevOps & Contêineres",
    "descricao": "Solução de armazenamento em rede (NAS) baseada em Debian Linux com suporte a RAID, SMB, FTP e Docker.",
    "url": "https://www.openmediavault.org",
    "icone": "https://www.google.com/s2/favicons?domain=openmediavault.org&sz=128",
    "tags": [
      "openmediavault",
      "openmediavault nas",
      "omv",
      "nas",
      "debian",
      "storage",
      "raid"
    ]
  },
  {
    "id": "unraid-os",
    "nome": "Unraid OS",
    "categoria": "DevOps & Contêineres",
    "descricao": "Sistema operacional para servidores domésticos e corporativos com arrays de discos flexíveis e suporte nativo a Docker/KVM.",
    "url": "https://unraid.net",
    "icone": "https://www.google.com/s2/favicons?domain=unraid.net&sz=128",
    "tags": [
      "unraid-os",
      "unraid os",
      "unraid",
      "nas",
      "virtualização",
      "docker"
    ]
  },
  {
    "id": "casaos",
    "nome": "CasaOS Elegant Home Cloud",
    "categoria": "DevOps & Contêineres",
    "descricao": "Interface visual simples e moderna baseada em contêineres Docker para transformar qualquer PC em servidor pessoal.",
    "url": "https://casaos.zimaspace.com",
    "icone": "https://www.google.com/s2/favicons?domain=zimaspace.com&sz=128",
    "tags": [
      "casaos",
      "casaos elegant home cloud",
      "docker",
      "home server",
      "painel"
    ]
  },
  {
    "id": "umbrel-os",
    "nome": "Umbrel Home Server OS",
    "categoria": "DevOps & Contêineres",
    "descricao": "Sistema operacional de nuvem pessoal para rodar nós de blockchain, IA local e apps de privacidade.",
    "url": "https://umbrel.com",
    "icone": "https://www.google.com/s2/favicons?domain=umbrel.com&sz=128",
    "tags": [
      "umbrel-os",
      "umbrel home server os",
      "umbrel",
      "bitcoin",
      "ia",
      "privacidade",
      "docker"
    ]
  },
  {
    "id": "caprover",
    "nome": "CapRover Automated PaaS",
    "categoria": "DevOps & Contêineres",
    "descricao": "PaaS open-source extremamente fácil de usar para hospedar apps Node, PHP, Python e bancos com SSL grátis.",
    "url": "https://caprover.com",
    "icone": "https://www.google.com/s2/favicons?domain=caprover.com&sz=128",
    "tags": [
      "caprover",
      "caprover automated paas",
      "paas",
      "deploy",
      "ssl",
      "docker"
    ]
  },
  {
    "id": "coolify-cloud",
    "nome": "Coolify Self-hosted PaaS",
    "categoria": "DevOps & Contêineres",
    "descricao": "A alternativa open-source auto-hospedada ao Vercel, Netlify e Heroku com suporte a qualquer VPS.",
    "url": "https://coolify.io",
    "icone": "https://www.google.com/s2/favicons?domain=coolify.io&sz=128",
    "tags": [
      "coolify-cloud",
      "coolify self-hosted paas",
      "coolify",
      "paas",
      "self-hosted",
      "vercel",
      "deploy"
    ]
  },
  {
    "id": "dokku-paas",
    "nome": "Dokku Mini-Heroku",
    "categoria": "DevOps & Contêineres",
    "descricao": "O menor PaaS do mundo alimentado por Docker com deploys via 'git push' em servidores Linux.",
    "url": "https://dokku.com",
    "icone": "https://www.google.com/s2/favicons?domain=dokku.com&sz=128",
    "tags": [
      "dokku-paas",
      "dokku mini-heroku",
      "dokku",
      "paas",
      "git push",
      "docker",
      "heroku"
    ]
  },
  {
    "id": "easypanel",
    "nome": "Easypanel Server Manager",
    "categoria": "DevOps & Contêineres",
    "descricao": "Painel moderno de gerenciamento de servidores com deploys automáticos de Node, Next.js, Django e Ruby.",
    "url": "https://easypanel.io",
    "icone": "https://www.google.com/s2/favicons?domain=easypanel.io&sz=128",
    "tags": [
      "easypanel",
      "easypanel server manager",
      "painel",
      "deploy",
      "docker",
      "servidores"
    ]
  },
  {
    "id": "cockpit-project",
    "nome": "Cockpit Linux Admin",
    "categoria": "DevOps & Contêineres",
    "descricao": "Interface web interativa de administração de servidores para distribuições Red Hat, Fedora, Ubuntu e Debian.",
    "url": "https://cockpit-project.org",
    "icone": "https://www.google.com/s2/favicons?domain=cockpit-project.org&sz=128",
    "tags": [
      "cockpit-project",
      "cockpit linux admin",
      "cockpit",
      "linux",
      "rhel",
      "servidores",
      "painel"
    ]
  },
  {
    "id": "virtualmin",
    "nome": "Virtualmin Web Hosting",
    "categoria": "DevOps & Contêineres",
    "descricao": "Módulo poderoso de hospedagem web para gerenciar múltiplos domínios, caixas postais e bancos de dados.",
    "url": "https://www.virtualmin.com",
    "icone": "https://www.google.com/s2/favicons?domain=virtualmin.com&sz=128",
    "tags": [
      "virtualmin",
      "virtualmin web hosting",
      "webmin",
      "hospedagem",
      "servidores"
    ]
  },
  {
    "id": "ispconfig",
    "nome": "ISPConfig Hosting Control",
    "categoria": "DevOps & Contêineres",
    "descricao": "Painel de controle open-source multilíngue para gerenciar servidores web Apache/Nginx e DNS BIND.",
    "url": "https://www.ispconfig.org",
    "icone": "https://www.google.com/s2/favicons?domain=ispconfig.org&sz=128",
    "tags": [
      "ispconfig",
      "ispconfig hosting control",
      "servidores",
      "hospedagem",
      "dns"
    ]
  },
  {
    "id": "aapanel",
    "nome": "aaPanel Free Server Manager",
    "categoria": "DevOps & Contêineres",
    "descricao": "Gerenciador modular de servidores web com instalação em 1 clique de LNMP/LAMP, WAF e bancos de dados.",
    "url": "https://www.aapanel.com",
    "icone": "https://www.google.com/s2/favicons?domain=aapanel.com&sz=128",
    "tags": [
      "aapanel",
      "aapanel free server manager",
      "painel",
      "lnmp",
      "servidores"
    ]
  },
  {
    "id": "cloudpanel-io",
    "nome": "CloudPanel PHP & Node",
    "categoria": "DevOps & Contêineres",
    "descricao": "Painel de hospedagem web ultrarrápido otimizado para PHP, Node.js e WordPress com Nginx.",
    "url": "https://www.cloudpanel.io",
    "icone": "https://www.google.com/s2/favicons?domain=cloudpanel.io&sz=128",
    "tags": [
      "cloudpanel-io",
      "cloudpanel php & node",
      "cloudpanel",
      "php",
      "nodejs",
      "wordpress",
      "nginx"
    ]
  },
  {
    "id": "runcloud",
    "nome": "RunCloud Server Management",
    "categoria": "DevOps & Contêineres",
    "descricao": "Gerenciamento na nuvem para configurar servidores AWS, DigitalOcean e Vultr sem complicações de terminal.",
    "url": "https://manage.runcloud.io",
    "icone": "https://www.google.com/s2/favicons?domain=runcloud.io&sz=128",
    "tags": [
      "runcloud",
      "runcloud server management",
      "servidores",
      "vps",
      "deploy",
      "php"
    ]
  },
  {
    "id": "serverpilot",
    "nome": "ServerPilot Cloud Hosting",
    "categoria": "DevOps & Contêineres",
    "descricao": "Hospede sites WordPress e aplicações PHP com segurança e atualizações automáticas em servidores na nuvem.",
    "url": "https://serverpilot.io",
    "icone": "https://www.google.com/s2/favicons?domain=serverpilot.io&sz=128",
    "tags": [
      "serverpilot",
      "serverpilot cloud hosting",
      "wordpress",
      "php",
      "servidores"
    ]
  },
  {
    "id": "ploi-io",
    "nome": "Ploi.io Server Management",
    "categoria": "DevOps & Contêineres",
    "descricao": "Painel para desenvolvedores gerenciarem servidores, deploys automáticos e filas de trabalho em background.",
    "url": "https://ploi.io",
    "icone": "https://www.google.com/s2/favicons?domain=ploi.io&sz=128",
    "tags": [
      "ploi-io",
      "ploi.io server management",
      "ploi",
      "servidores",
      "laravel",
      "deploy",
      "filas"
    ]
  },
  {
    "id": "laravel-forge",
    "nome": "Laravel Forge",
    "categoria": "DevOps & Contêineres",
    "descricao": "O gerenciador oficial de servidores para aplicações PHP e ecossistema Laravel com SSL e deploys rápidos.",
    "url": "https://forge.laravel.com",
    "icone": "https://www.google.com/s2/favicons?domain=laravel.com&sz=128",
    "tags": [
      "laravel-forge",
      "laravel forge",
      "forge",
      "laravel",
      "php",
      "servidores"
    ]
  },
  {
    "id": "laravel-vapor",
    "nome": "Laravel Vapor Serverless",
    "categoria": "DevOps & Contêineres",
    "descricao": "Plataforma de implantação serverless para Laravel na infraestrutura da Amazon Web Services (AWS).",
    "url": "https://vapor.laravel.com",
    "icone": "https://www.google.com/s2/favicons?domain=laravel.com&sz=128",
    "tags": [
      "laravel-vapor",
      "laravel vapor serverless",
      "vapor",
      "laravel",
      "serverless",
      "aws",
      "lambda"
    ]
  },
  {
    "id": "bitrise-ci",
    "nome": "Bitrise Mobile DevOps",
    "categoria": "DevOps & Contêineres",
    "descricao": "Integração e entrega contínua (CI/CD) especializada na compilação e teste de aplicativos iOS e Android.",
    "url": "https://app.bitrise.io",
    "icone": "https://www.google.com/s2/favicons?domain=bitrise.io&sz=128",
    "tags": [
      "bitrise-ci",
      "bitrise mobile devops",
      "bitrise",
      "mobile",
      "ios",
      "android",
      "ci/cd"
    ]
  },
  {
    "id": "codemagic",
    "nome": "Codemagic CI/CD for Mobile",
    "categoria": "DevOps & Contêineres",
    "descricao": "Pipelines de compilação automáticos na nuvem para projetos Flutter, React Native, iOS e Android.",
    "url": "https://codemagic.io",
    "icone": "https://www.google.com/s2/favicons?domain=codemagic.io&sz=128",
    "tags": [
      "codemagic",
      "codemagic ci/cd for mobile",
      "flutter",
      "react native",
      "mobile",
      "ci"
    ]
  },
  {
    "id": "fastlane-tools",
    "nome": "Fastlane Mobile Automation",
    "categoria": "DevOps & Contêineres",
    "descricao": "A maneira mais fácil de automatizar capturas de tela, certificados e lançamentos nas lojas App Store e Google Play.",
    "url": "https://fastlane.tools",
    "icone": "https://www.google.com/s2/favicons?domain=fastlane.tools&sz=128",
    "tags": [
      "fastlane-tools",
      "fastlane mobile automation",
      "fastlane",
      "mobile",
      "app store",
      "google play"
    ]
  },
  {
    "id": "codacy",
    "nome": "Codacy Automated Code Review",
    "categoria": "DevOps & Contêineres",
    "descricao": "Revisão automatizada de código estático com padrões de segurança, cobertura de testes e boas práticas.",
    "url": "https://app.codacy.com",
    "icone": "https://www.google.com/s2/favicons?domain=codacy.com&sz=128",
    "tags": [
      "codacy",
      "codacy automated code review",
      "código",
      "qualidade",
      "revisão"
    ]
  },
  {
    "id": "deepsource",
    "nome": "DeepSource Static Analysis",
    "categoria": "DevOps & Contêineres",
    "descricao": "Detecte e corrija problemas de segurança, desempenho e estilo em código automaticamente a cada commit.",
    "url": "https://deepsource.com",
    "icone": "https://www.google.com/s2/favicons?domain=deepsource.com&sz=128",
    "tags": [
      "deepsource",
      "deepsource static analysis",
      "análise estática",
      "bugs",
      "qualidade"
    ]
  },
  {
    "id": "kasm-workspaces",
    "nome": "Kasm Workspaces Streaming",
    "categoria": "DevOps & Contêineres",
    "descricao": "Transmissão de navegadores e desktops em contêineres Docker isolados diretamente pelo navegador web.",
    "url": "https://www.kasmweb.com",
    "icone": "https://www.google.com/s2/favicons?domain=kasmweb.com&sz=128",
    "tags": [
      "kasm-workspaces",
      "kasm workspaces streaming",
      "kasm",
      "streaming",
      "navegador",
      "isolamento",
      "docker"
    ]
  },
  {
    "id": "proxmox-mail",
    "nome": "Proxmox Mail Gateway",
    "categoria": "DevOps & Contêineres",
    "descricao": "Gateway corporativo completo de segurança de e-mail contra spam, vírus, cavalos de Troia e phishing.",
    "url": "https://www.proxmox.com/en/proxmox-mail-gateway",
    "icone": "https://www.google.com/s2/favicons?domain=proxmox.com&sz=128",
    "tags": [
      "proxmox-mail",
      "proxmox mail gateway",
      "proxmox",
      "antispam",
      "email",
      "gateway"
    ]
  },
  {
    "id": "datagrip-jetbrains",
    "nome": "JetBrains DataGrip",
    "categoria": "Bancos de Dados & Analytics",
    "descricao": "O IDE de banco de dados profissional da JetBrains com suporte inteligente a dezenas de dialetos SQL.",
    "url": "https://www.jetbrains.com/datagrip",
    "icone": "https://www.google.com/s2/favicons?domain=jetbrains.com&sz=128",
    "tags": [
      "datagrip-jetbrains",
      "jetbrains datagrip",
      "datagrip",
      "jetbrains",
      "sql",
      "banco",
      "ide"
    ]
  },
  {
    "id": "navicat-premium",
    "nome": "Navicat Premium",
    "categoria": "Bancos de Dados & Analytics",
    "descricao": "Ferramenta gráfica avançada que permite conectar simultaneamente a bancos MySQL, PostgreSQL, SQLite e MongoDB.",
    "url": "https://www.navicat.com",
    "icone": "https://www.google.com/s2/favicons?domain=navicat.com&sz=128",
    "tags": [
      "navicat-premium",
      "navicat premium",
      "navicat",
      "sql",
      "banco",
      "administração"
    ]
  },
  {
    "id": "heidisql",
    "nome": "HeidiSQL Client",
    "categoria": "Bancos de Dados & Analytics",
    "descricao": "Cliente leve e confiável para gerenciar dados em servidores MariaDB, MySQL, Microsoft SQL e PostgreSQL.",
    "url": "https://www.heidisql.com",
    "icone": "https://www.google.com/s2/favicons?domain=heidisql.com&sz=128",
    "tags": [
      "heidisql",
      "heidisql client",
      "mysql",
      "sql",
      "grátis"
    ]
  },
  {
    "id": "beekeeper-studio",
    "nome": "Beekeeper Studio SQL",
    "categoria": "Bancos de Dados & Analytics",
    "descricao": "Editor SQL e gerenciador de banco de dados moderno, open-source e com interface visual limpa.",
    "url": "https://www.beekeeperstudio.io",
    "icone": "https://www.google.com/s2/favicons?domain=beekeeperstudio.io&sz=128",
    "tags": [
      "beekeeper-studio",
      "beekeeper studio sql",
      "beekeeper",
      "sql",
      "postgres",
      "mysql",
      "open-source"
    ]
  },
  {
    "id": "adminer-php",
    "nome": "Adminer Database Management",
    "categoria": "Bancos de Dados & Analytics",
    "descricao": "Ferramenta compacta em um único arquivo PHP para gerenciar bancos relacionais com total praticidade.",
    "url": "https://www.adminer.org",
    "icone": "https://www.google.com/s2/favicons?domain=adminer.org&sz=128",
    "tags": [
      "adminer-php",
      "adminer database management",
      "adminer",
      "php",
      "banco",
      "mysql",
      "leve"
    ]
  },
  {
    "id": "phpmyadmin-org",
    "nome": "phpMyAdmin Web Interface",
    "categoria": "Bancos de Dados & Analytics",
    "descricao": "A clássica e mais utilizada ferramenta web do mundo para administração de bancos de dados MySQL e MariaDB.",
    "url": "https://www.phpmyadmin.net",
    "icone": "https://www.google.com/s2/favicons?domain=phpmyadmin.net&sz=128",
    "tags": [
      "phpmyadmin-org",
      "phpmyadmin web interface",
      "phpmyadmin",
      "mysql",
      "mariadb",
      "web"
    ]
  },
  {
    "id": "redis-insight",
    "nome": "RedisInsight Desktop",
    "categoria": "Bancos de Dados & Analytics",
    "descricao": "Interface visual oficial da Redis Labs para explorar chaves, analisar memória e depurar filas.",
    "url": "https://redis.com/redis-enterprise/redis-insight",
    "icone": "https://www.google.com/s2/favicons?domain=redis.io&sz=128",
    "tags": [
      "redis-insight",
      "redisinsight desktop",
      "redisinsight",
      "redis",
      "cache",
      "memória"
    ]
  },
  {
    "id": "mongodb-compass",
    "nome": "MongoDB Compass Official",
    "categoria": "Bancos de Dados & Analytics",
    "descricao": "A interface gráfica oficial para MongoDB para explorar esquemas, rodar agregações e analisar índices.",
    "url": "https://www.mongodb.com/products/tools/compass",
    "icone": "https://www.google.com/s2/favicons?domain=mongodb.com&sz=128",
    "tags": [
      "mongodb-compass",
      "mongodb compass official",
      "mongodb",
      "compass",
      "nosql",
      "índices"
    ]
  },
  {
    "id": "studio3t-mongo",
    "nome": "Studio 3T for MongoDB",
    "categoria": "Bancos de Dados & Analytics",
    "descricao": "A ferramenta profissional definitiva para desenvolvedores e administradores de bancos MongoDB.",
    "url": "https://studio3t.com",
    "icone": "https://www.google.com/s2/favicons?domain=studio3t.com&sz=128",
    "tags": [
      "studio3t-mongo",
      "studio 3t for mongodb",
      "studio 3t",
      "mongodb",
      "nosql",
      "agregação"
    ]
  },
  {
    "id": "meilisearch-cloud",
    "nome": "Meilisearch Search Engine",
    "categoria": "Bancos de Dados & Analytics",
    "descricao": "Mecanismo de busca ultrarrápido com tolerância a erros de digitação e filtros instantâneos.",
    "url": "https://cloud.meilisearch.com",
    "icone": "https://www.google.com/s2/favicons?domain=meilisearch.com&sz=128",
    "tags": [
      "meilisearch-cloud",
      "meilisearch search engine",
      "meilisearch",
      "busca",
      "full-text",
      "rápido"
    ]
  },
  {
    "id": "typesense-cloud",
    "nome": "Typesense Cloud Search",
    "categoria": "Bancos de Dados & Analytics",
    "descricao": "Alternativa open-source ao Algolia construída em C++ para pesquisas instantâneas e sem latência.",
    "url": "https://cloud.typesense.org",
    "icone": "https://www.google.com/s2/favicons?domain=typesense.org&sz=128",
    "tags": [
      "typesense-cloud",
      "typesense cloud search",
      "typesense",
      "busca",
      "c++",
      "algolia"
    ]
  },
  {
    "id": "algolia-dashboard",
    "nome": "Algolia Search & Discovery",
    "categoria": "Bancos de Dados & Analytics",
    "descricao": "A API de busca e recomendação líder de mercado para e-commerces e portais de mídia globais.",
    "url": "https://dashboard.algolia.com",
    "icone": "https://www.google.com/s2/favicons?domain=algolia.com&sz=128",
    "tags": [
      "algolia-dashboard",
      "algolia search & discovery",
      "algolia",
      "busca",
      "ecommerce",
      "api"
    ]
  },
  {
    "id": "opensearch-project",
    "nome": "OpenSearch & Dashboards",
    "categoria": "Bancos de Dados & Analytics",
    "descricao": "Conjunto de busca e análise open-source mantido pela AWS após o fork comunitário do Elasticsearch.",
    "url": "https://opensearch.org",
    "icone": "https://www.google.com/s2/favicons?domain=opensearch.org&sz=128",
    "tags": [
      "opensearch-project",
      "opensearch & dashboards",
      "opensearch",
      "aws",
      "busca",
      "kibana",
      "logs"
    ]
  },
  {
    "id": "tidb-cloud",
    "nome": "TiDB Cloud Serverless",
    "categoria": "Bancos de Dados & Analytics",
    "descricao": "Banco de dados híbrido transacional e analítico (HTAP) open-source compatível com sintaxe MySQL.",
    "url": "https://tidbcloud.com",
    "icone": "https://www.google.com/s2/favicons?domain=tidbcloud.com&sz=128",
    "tags": [
      "tidb-cloud",
      "tidb cloud serverless",
      "tidb",
      "htap",
      "mysql",
      "distribuído"
    ]
  },
  {
    "id": "timescale-cloud",
    "nome": "TimescaleDB Cloud",
    "categoria": "Bancos de Dados & Analytics",
    "descricao": "A extensão de séries temporais mais poderosa para PostgreSQL para análise rápida de métricas e sensores.",
    "url": "https://console.cloud.timescale.com",
    "icone": "https://www.google.com/s2/favicons?domain=timescale.com&sz=128",
    "tags": [
      "timescale-cloud",
      "timescaledb cloud",
      "timescale",
      "postgres",
      "séries temporais",
      "iot"
    ]
  },
  {
    "id": "questdb-io",
    "nome": "QuestDB Fast TSDB",
    "categoria": "Bancos de Dados & Analytics",
    "descricao": "Banco de dados relacional colunar com SQL ultrarrápido para dados de séries temporais e telemetria financeira.",
    "url": "https://questdb.io",
    "icone": "https://www.google.com/s2/favicons?domain=questdb.io&sz=128",
    "tags": [
      "questdb-io",
      "questdb fast tsdb",
      "questdb",
      "sql",
      "tempo real",
      "financeiro"
    ]
  },
  {
    "id": "duckdb-org",
    "nome": "DuckDB Analytical Engine",
    "categoria": "Bancos de Dados & Analytics",
    "descricao": "O 'SQLite da análise de dados': motor OLAP embutido e veloz para consultas locais em Parquet e CSV.",
    "url": "https://duckdb.org",
    "icone": "https://www.google.com/s2/favicons?domain=duckdb.org&sz=128",
    "tags": [
      "duckdb-org",
      "duckdb analytical engine",
      "duckdb",
      "olap",
      "parquet",
      "análise"
    ]
  },
  {
    "id": "faunadb",
    "nome": "Fauna Distributed Document",
    "categoria": "Bancos de Dados & Analytics",
    "descricao": "Banco de dados distribuído globalmente com modelo de documento relacional e consistência estrita.",
    "url": "https://dashboard.fauna.com",
    "icone": "https://www.google.com/s2/favicons?domain=fauna.com&sz=128",
    "tags": [
      "faunadb",
      "fauna distributed document",
      "fauna",
      "serverless",
      "global",
      "documentos"
    ]
  },
  {
    "id": "convex-dev",
    "nome": "Convex Full-Stack Database",
    "categoria": "Bancos de Dados & Analytics",
    "descricao": "O backend e banco reativo em tempo real para desenvolvedores TypeScript criarem apps sem boilerplate.",
    "url": "https://dashboard.convex.dev",
    "icone": "https://www.google.com/s2/favicons?domain=convex.dev&sz=128",
    "tags": [
      "convex-dev",
      "convex full-stack database",
      "convex",
      "typescript",
      "realtime",
      "reativo"
    ]
  },
  {
    "id": "edgedb-cloud",
    "nome": "EdgeDB Graph-Relational",
    "categoria": "Bancos de Dados & Analytics",
    "descricao": "Banco de dados grafo-relacional de nova geração construído sobre PostgreSQL com sintaxe elegante.",
    "url": "https://cloud.edgedb.com",
    "icone": "https://www.google.com/s2/favicons?domain=edgedb.com&sz=128",
    "tags": [
      "edgedb-cloud",
      "edgedb graph-relational",
      "edgedb",
      "postgres",
      "grafos",
      "sql"
    ]
  },
  {
    "id": "surrealdb-cloud",
    "nome": "SurrealDB Multi-Model",
    "categoria": "Bancos de Dados & Analytics",
    "descricao": "Banco de dados multimodelos (tabelas, documentos, grafos) com sincronização em tempo real para web.",
    "url": "https://surrealdb.com",
    "icone": "https://www.google.com/s2/favicons?domain=surrealdb.com&sz=128",
    "tags": [
      "surrealdb-cloud",
      "surrealdb multi-model",
      "surrealdb",
      "multimodelo",
      "realtime",
      "rust"
    ]
  },
  {
    "id": "burp-suite",
    "nome": "Burp Suite PortSwigger",
    "categoria": "Segurança & Senhas",
    "descricao": "A principal ferramenta profissional utilizada por especialistas em cibersegurança para testes de intrusão em aplicações web.",
    "url": "https://portswigger.net/burp",
    "icone": "https://www.google.com/s2/favicons?domain=portswigger.net&sz=128",
    "tags": [
      "burp-suite",
      "burp suite portswigger",
      "burp suite",
      "pentest",
      "segurança",
      "vulnerabilidades"
    ]
  },
  {
    "id": "owasp-zap",
    "nome": "OWASP ZAP (Zed Attack Proxy)",
    "categoria": "Segurança & Senhas",
    "descricao": "O scanner de segurança de aplicações web open-source gratuito mais popular do mundo.",
    "url": "https://www.zaproxy.org",
    "icone": "https://www.google.com/s2/favicons?domain=zaproxy.org&sz=128",
    "tags": [
      "owasp-zap",
      "owasp zap (zed attack proxy)",
      "owasp",
      "zap",
      "scanner",
      "pentest",
      "segurança"
    ]
  },
  {
    "id": "acunetix-security",
    "nome": "Acunetix Web Vulnerability",
    "categoria": "Segurança & Senhas",
    "descricao": "Scanner automatizado de vulnerabilidades capaz de auditar aplicações web complexas, HTML5 e APIs.",
    "url": "https://www.acunetix.com",
    "icone": "https://www.google.com/s2/favicons?domain=acunetix.com&sz=128",
    "tags": [
      "acunetix-security",
      "acunetix web vulnerability",
      "acunetix",
      "vulnerabilidades",
      "pentest",
      "segurança"
    ]
  },
  {
    "id": "invicti-security",
    "nome": "Invicti (ex-Netsparker)",
    "categoria": "Segurança & Senhas",
    "descricao": "Segurança dinâmica de aplicações (DAST) corporativa que comprova e valida vulnerabilidades automaticamente.",
    "url": "https://www.invicti.com",
    "icone": "https://www.google.com/s2/favicons?domain=invicti.com&sz=128",
    "tags": [
      "invicti-security",
      "invicti (ex-netsparker)",
      "invicti",
      "netsparker",
      "dast",
      "segurança"
    ]
  },
  {
    "id": "wazuh-siem",
    "nome": "Wazuh Open Source SIEM",
    "categoria": "Segurança & Senhas",
    "descricao": "Plataforma de segurança unificada open-source para detecção de ameaças, monitoramento de integridade e resposta.",
    "url": "https://wazuh.com",
    "icone": "https://www.google.com/s2/favicons?domain=wazuh.com&sz=128",
    "tags": [
      "wazuh-siem",
      "wazuh open source siem",
      "wazuh",
      "siem",
      "xdr",
      "soc",
      "segurança"
    ]
  },
  {
    "id": "alienvault-ossim",
    "nome": "AT&T AlienVault OSSIM",
    "categoria": "Segurança & Senhas",
    "descricao": "Sistema open-source de informações de segurança e gerenciamento de eventos (SIEM) líder da indústria.",
    "url": "https://cybersecurity.att.com/products/ossim",
    "icone": "https://www.google.com/s2/favicons?domain=att.com&sz=128",
    "tags": [
      "alienvault-ossim",
      "at&t alienvault ossim",
      "alienvault",
      "ossim",
      "siem",
      "soc"
    ]
  },
  {
    "id": "splunk-enterprise",
    "nome": "Splunk Enterprise SIEM",
    "categoria": "Segurança & Senhas",
    "descricao": "Plataforma analítica e SIEM líder para transformar dados de máquinas e logs em inteligência cibernética.",
    "url": "https://www.splunk.com",
    "icone": "https://www.google.com/s2/favicons?domain=splunk.com&sz=128",
    "tags": [
      "splunk-enterprise",
      "splunk enterprise siem",
      "splunk",
      "siem",
      "logs",
      "soc"
    ]
  },
  {
    "id": "microsoft-sentinel",
    "nome": "Microsoft Sentinel Cloud SIEM",
    "categoria": "Segurança & Senhas",
    "descricao": "SIEM nativo da nuvem com inteligência artificial para detecção proativa de ameaças em toda a empresa.",
    "url": "https://azure.microsoft.com/products/microsoft-sentinel",
    "icone": "https://www.google.com/s2/favicons?domain=microsoft.com&sz=128",
    "tags": [
      "microsoft-sentinel",
      "microsoft sentinel cloud siem",
      "sentinel",
      "microsoft",
      "siem",
      "nuvem"
    ]
  },
  {
    "id": "sumo-logic",
    "nome": "Sumo Logic Cloud SIEM",
    "categoria": "Segurança & Senhas",
    "descricao": "Análise de logs de segurança, conformidade e auditoria com aprendizado de máquina em escala de nuvem.",
    "url": "https://service.sumologic.com",
    "icone": "https://www.google.com/s2/favicons?domain=sumologic.com&sz=128",
    "tags": [
      "sumo-logic",
      "sumo logic cloud siem",
      "sumo logic",
      "siem",
      "logs",
      "auditoria"
    ]
  },
  {
    "id": "darktrace-cyber",
    "nome": "Darktrace Enterprise Immune",
    "categoria": "Segurança & Senhas",
    "descricao": "Inteligência artificial autônoma que detecta e neutraliza ciberataques em redes em tempo real.",
    "url": "https://darktrace.com",
    "icone": "https://www.google.com/s2/favicons?domain=darktrace.com&sz=128",
    "tags": [
      "darktrace-cyber",
      "darktrace enterprise immune",
      "darktrace",
      "ia",
      "defesa",
      "soc"
    ]
  },
  {
    "id": "extrahop-reveal",
    "nome": "ExtraHop Reveal(x) NDR",
    "categoria": "Segurança & Senhas",
    "descricao": "Detecção e resposta de ameaças em nível de rede (NDR) com inspeção profunda e descriptografia segura.",
    "url": "https://www.extrahop.com",
    "icone": "https://www.google.com/s2/favicons?domain=extrahop.com&sz=128",
    "tags": [
      "extrahop-reveal",
      "extrahop reveal(x) ndr",
      "extrahop",
      "ndr",
      "redes",
      "segurança"
    ]
  },
  {
    "id": "cortex-xdr",
    "nome": "Palo Alto Cortex XDR",
    "categoria": "Segurança & Senhas",
    "descricao": "A primeira plataforma de detecção e resposta estendida da indústria integrando dados de rede, endpoint e nuvem.",
    "url": "https://www.paloaltonetworks.com/cortex/cortex-xdr",
    "icone": "https://www.google.com/s2/favicons?domain=paloaltonetworks.com&sz=128",
    "tags": [
      "cortex-xdr",
      "palo alto cortex xdr",
      "cortex",
      "palo alto",
      "xdr",
      "segurança"
    ]
  },
  {
    "id": "carbon-black",
    "nome": "VMware Carbon Black Cloud",
    "categoria": "Segurança & Senhas",
    "descricao": "Consolidação de segurança e proteção de endpoints para identificar comportamentos anômalos.",
    "url": "https://www.carbonblack.com",
    "icone": "https://www.google.com/s2/favicons?domain=carbonblack.com&sz=128",
    "tags": [
      "carbon-black",
      "vmware carbon black cloud",
      "carbon black",
      "vmware",
      "edr",
      "antivírus"
    ]
  },
  {
    "id": "trellix-portal",
    "nome": "Trellix Security Cloud",
    "categoria": "Segurança & Senhas",
    "descricao": "XDR corporativo abrangente resultante da união das tecnologias da McAfee Enterprise e FireEye.",
    "url": "https://www.trellix.com",
    "icone": "https://www.google.com/s2/favicons?domain=trellix.com&sz=128",
    "tags": [
      "trellix-portal",
      "trellix security cloud",
      "trellix",
      "mcafee",
      "fireeye",
      "xdr"
    ]
  },
  {
    "id": "cybereason-defense",
    "nome": "Cybereason Defense Platform",
    "categoria": "Segurança & Senhas",
    "descricao": "Defesa contra ameaças avançadas e reversão completa de infecções causadas por ransomwares.",
    "url": "https://www.cybereason.com",
    "icone": "https://www.google.com/s2/favicons?domain=cybereason.com&sz=128",
    "tags": [
      "cybereason-defense",
      "cybereason defense platform",
      "cybereason",
      "edr",
      "ransomware",
      "defesa"
    ]
  },
  {
    "id": "cacti-monitoring",
    "nome": "Cacti Network Graphing",
    "categoria": "Monitoramento & Métricas",
    "descricao": "Ferramenta de monitoramento e gráficos operacionais de tráfego de rede baseada em RRDTool e SNMP.",
    "url": "https://www.cacti.net",
    "icone": "https://www.google.com/s2/favicons?domain=cacti.net&sz=128",
    "tags": [
      "cacti-monitoring",
      "cacti network graphing",
      "cacti",
      "snmp",
      "gráficos",
      "tráfego",
      "redes"
    ]
  },
  {
    "id": "smokeping-latency",
    "nome": "SmokePing Latency Monitor",
    "categoria": "Monitoramento & Métricas",
    "descricao": "Monitore a latência, perda de pacotes e estabilidade de links de rede com visualizações detalhadas.",
    "url": "https://oss.oetiker.ch/smokeping",
    "icone": "https://www.google.com/s2/favicons?domain=oetiker.ch&sz=128",
    "tags": [
      "smokeping-latency",
      "smokeping latency monitor",
      "smokeping",
      "latência",
      "ping",
      "perda de pacotes"
    ]
  },
  {
    "id": "mrtg-traffic",
    "nome": "MRTG Multi Router Traffic",
    "categoria": "Monitoramento & Métricas",
    "descricao": "O clássico monitorador de tráfego SNMP que gera gráficos visuais de carga de roteadores e switches.",
    "url": "https://oss.oetiker.ch/mrtg",
    "icone": "https://www.google.com/s2/favicons?domain=oetiker.ch&sz=128",
    "tags": [
      "mrtg-traffic",
      "mrtg multi router traffic",
      "mrtg",
      "snmp",
      "tráfego",
      "roteadores"
    ]
  },
  {
    "id": "solarwinds-npm",
    "nome": "SolarWinds Network Performance",
    "categoria": "Monitoramento & Métricas",
    "descricao": "Monitoramento completo de desempenho de rede com mapas de topologia dinâmicos e análise de falhas.",
    "url": "https://www.solarwinds.com/network-performance-monitor",
    "icone": "https://www.google.com/s2/favicons?domain=solarwinds.com&sz=128",
    "tags": [
      "solarwinds-npm",
      "solarwinds network performance",
      "solarwinds",
      "npm",
      "redes",
      "topologia"
    ]
  },
  {
    "id": "scrutinizer-netflow",
    "nome": "Plixer Scrutinizer NetFlow",
    "categoria": "Monitoramento & Métricas",
    "descricao": "Análise aprofundada de fluxos de rede (NetFlow, sFlow, IPFIX) para diagnóstico de tráfego e segurança.",
    "url": "https://www.plixer.com/products/scrutinizer",
    "icone": "https://www.google.com/s2/favicons?domain=plixer.com&sz=128",
    "tags": [
      "scrutinizer-netflow",
      "plixer scrutinizer netflow",
      "scrutinizer",
      "netflow",
      "sflow",
      "tráfego"
    ]
  },
  {
    "id": "mikrotik-the-dude",
    "nome": "MikroTik The Dude",
    "categoria": "Redes, VPN & Firewall",
    "descricao": "Gerenciador visual de ambiente de rede da MikroTik para desenhar topologias e monitorar dispositivos.",
    "url": "https://mikrotik.com/thedude",
    "icone": "https://www.google.com/s2/favicons?domain=mikrotik.com&sz=128",
    "tags": [
      "mikrotik-the-dude",
      "mikrotik the dude",
      "the dude",
      "mikrotik",
      "topologia",
      "redes",
      "noc"
    ]
  },
  {
    "id": "ubiquiti-uisp",
    "nome": "Ubiquiti UISP (UNMS)",
    "categoria": "Redes, VPN & Firewall",
    "descricao": "Sistema de gerenciamento de rede para provedores de internet (ISPs) sem fio e fibra óptica da Ubiquiti.",
    "url": "https://uisp.ui.com",
    "icone": "https://www.google.com/s2/favicons?domain=ui.com&sz=128",
    "tags": [
      "ubiquiti-uisp",
      "ubiquiti uisp (unms)",
      "uisp",
      "unms",
      "ubiquiti",
      "isp",
      "provedor"
    ]
  },
  {
    "id": "cambium-cnmaestro",
    "nome": "Cambium cnMaestro Cloud",
    "categoria": "Redes, VPN & Firewall",
    "descricao": "Gerenciamento em nuvem para rádios ponto a ponto, redes wireless ePMP e switches Cambium.",
    "url": "https://cloud.cambiumnetworks.com",
    "icone": "https://www.google.com/s2/favicons?domain=cambiumnetworks.com&sz=128",
    "tags": [
      "cambium-cnmaestro",
      "cambium cnmaestro cloud",
      "cambium",
      "cnmaestro",
      "wireless",
      "rádios"
    ]
  },
  {
    "id": "cisco-dna-spaces",
    "nome": "Cisco Spaces Cloud",
    "categoria": "Redes, VPN & Firewall",
    "descricao": "Plataforma de localização e inteligência operacional para redes corporativas Cisco e Catalyst.",
    "url": "https://spaces.cisco.com",
    "icone": "https://www.google.com/s2/favicons?domain=cisco.com&sz=128",
    "tags": [
      "cisco-dna-spaces",
      "cisco spaces cloud",
      "cisco",
      "spaces",
      "localização",
      "wifi"
    ]
  },
  {
    "id": "huawei-esight",
    "nome": "Huawei eSight Management",
    "categoria": "Redes, VPN & Firewall",
    "descricao": "Gerenciamento unificado de switches corporativos, roteadores e infraestruturas de telecomunicações Huawei.",
    "url": "https://e.huawei.com",
    "icone": "https://www.google.com/s2/favicons?domain=huawei.com&sz=128",
    "tags": [
      "huawei-esight",
      "huawei esight management",
      "huawei",
      "esight",
      "redes",
      "telecom"
    ]
  },
  {
    "id": "meraki-go",
    "nome": "Cisco Meraki Go",
    "categoria": "Redes, VPN & Firewall",
    "descricao": "Solução de rede corporativa simplificada em nuvem feita sob medida para pequenos comércios e escritórios.",
    "url": "https://www.meraki-go.com",
    "icone": "https://www.google.com/s2/favicons?domain=meraki-go.com&sz=128",
    "tags": [
      "meraki-go",
      "cisco meraki go",
      "meraki go",
      "cisco",
      "wifi",
      "pequenos negócios"
    ]
  },
  {
    "id": "peering-db",
    "nome": "PeeringDB Global Database",
    "categoria": "Redes, VPN & Firewall",
    "descricao": "O banco de dados oficial de interconexão de redes mundiais, provedores, IXPs e pontos de troca de tráfego.",
    "url": "https://www.peeringdb.com",
    "icone": "https://www.google.com/s2/favicons?domain=peeringdb.com&sz=128",
    "tags": [
      "peering-db",
      "peeringdb global database",
      "peeringdb",
      "ixp",
      "bgp",
      "provedores",
      "internet"
    ]
  },
  {
    "id": "he-net-bgp",
    "nome": "Hurricane Electric BGP Toolkit",
    "categoria": "Redes, VPN & Firewall",
    "descricao": "O conjunto de ferramentas definitivo para consulta de ASNs globais, prefixos de roteamento e operadoras.",
    "url": "https://bgp.he.net",
    "icone": "https://www.google.com/s2/favicons?domain=he.net&sz=128",
    "tags": [
      "he-net-bgp",
      "hurricane electric bgp toolkit",
      "he.net",
      "bgp",
      "asn",
      "prefixos",
      "internet"
    ]
  },
  {
    "id": "registro-br",
    "nome": "Registro.br Consulta WHOIS",
    "categoria": "Redes, VPN & Firewall",
    "descricao": "Portal oficial de registro e consulta de domínios com final .br e alocação de blocos IP no Brasil.",
    "url": "https://registro.br",
    "icone": "https://www.google.com/s2/favicons?domain=registro.br&sz=128",
    "tags": [
      "registro-br",
      "registro.br consulta whois",
      "registro.br",
      "domínios",
      "whois",
      "ip",
      "dns"
    ]
  },
  {
    "id": "ssllabs-qualys",
    "nome": "Qualys SSL Labs Test",
    "categoria": "Redes, VPN & Firewall",
    "descricao": "Teste a segurança profunda da configuração SSL/TLS do seu servidor web com notas de A+ a F.",
    "url": "https://www.ssllabs.com/ssltest",
    "icone": "https://www.google.com/s2/favicons?domain=ssllabs.com&sz=128",
    "tags": [
      "ssllabs-qualys",
      "qualys ssl labs test",
      "ssl labs",
      "qualys",
      "tls",
      "certificados",
      "segurança"
    ]
  },
  {
    "id": "security-headers",
    "nome": "SecurityHeaders.com Analyzer",
    "categoria": "Redes, VPN & Firewall",
    "descricao": "Analise a presença de cabeçalhos de segurança web HTTP (CSP, HSTS, X-Frame-Options) do seu site.",
    "url": "https://securityheaders.com",
    "icone": "https://www.google.com/s2/favicons?domain=securityheaders.com&sz=128",
    "tags": [
      "security-headers",
      "securityheaders.com analyzer",
      "security headers",
      "hsts",
      "csp",
      "cabeçalhos",
      "segurança"
    ]
  },
  {
    "id": "dnsviz-net",
    "nome": "DNSViz Visualizer",
    "categoria": "Redes, VPN & Firewall",
    "descricao": "Ferramenta de visualização da cadeia de confiança DNSSEC e integridade de zonas de DNS.",
    "url": "https://dnsviz.net",
    "icone": "https://www.google.com/s2/favicons?domain=dnsviz.net&sz=128",
    "tags": [
      "dnsviz-net",
      "dnsviz visualizer",
      "dnsviz",
      "dnssec",
      "dns",
      "diagnóstico"
    ]
  },
  {
    "id": "hik-connect",
    "nome": "Hikvision Hik-Connect Portal",
    "categoria": "Redes, VPN & Firewall",
    "descricao": "Visualização remota ao vivo e gerenciamento em nuvem de câmeras de segurança e gravadores NVR/DVR.",
    "url": "https://www.hik-connect.com",
    "icone": "https://www.google.com/s2/favicons?domain=hik-connect.com&sz=128",
    "tags": [
      "hik-connect",
      "hikvision hik-connect portal",
      "hikvision",
      "cftv",
      "câmeras",
      "nvr",
      "segurança"
    ]
  },
  {
    "id": "dahua-dss",
    "nome": "Dahua Security System (DSS)",
    "categoria": "Redes, VPN & Firewall",
    "descricao": "Gerenciamento centralizado de vigilância por vídeo corporativa, controle de acesso e alarmes.",
    "url": "https://www.dahuasecurity.com",
    "icone": "https://www.google.com/s2/favicons?domain=dahuasecurity.com&sz=128",
    "tags": [
      "dahua-dss",
      "dahua security system (dss)",
      "dahua",
      "cftv",
      "câmeras",
      "vigilância"
    ]
  },
  {
    "id": "milestone-xprotect",
    "nome": "Milestone XProtect VMS",
    "categoria": "Redes, VPN & Firewall",
    "descricao": "Plataforma de software de gerenciamento de vídeo em arquitetura aberta líder no mercado global de CFTV.",
    "url": "https://www.milestonesys.com",
    "icone": "https://www.google.com/s2/favicons?domain=milestonesys.com&sz=128",
    "tags": [
      "milestone-xprotect",
      "milestone xprotect vms",
      "milestone",
      "xprotect",
      "vms",
      "cftv"
    ]
  },
  {
    "id": "frigate-nvr",
    "nome": "Frigate NVR AI Detection",
    "categoria": "Redes, VPN & Firewall",
    "descricao": "Gravador de vídeo em rede (NVR) open-source com detecção de pessoas e veículos por IA via Coral TPU.",
    "url": "https://frigate.video",
    "icone": "https://www.google.com/s2/favicons?domain=frigate.video&sz=128",
    "tags": [
      "frigate-nvr",
      "frigate nvr ai detection",
      "frigate",
      "nvr",
      "cftv",
      "ia",
      "coral"
    ]
  },
  {
    "id": "zoneminder",
    "nome": "ZoneMinder Video Surveillance",
    "categoria": "Redes, VPN & Firewall",
    "descricao": "Sistema completo e gratuito de vigilância de câmeras de segurança para servidores Linux.",
    "url": "https://zoneminder.com",
    "icone": "https://www.google.com/s2/favicons?domain=zoneminder.com&sz=128",
    "tags": [
      "zoneminder",
      "zoneminder video surveillance",
      "cftv",
      "câmeras",
      "linux"
    ]
  },
  {
    "id": "freepbx-org",
    "nome": "FreePBX Open Telephony",
    "categoria": "Comunicação & Omnichannel",
    "descricao": "A interface gráfica de gerenciamento para PABX IP Asterisk mais popular e implementada do mundo.",
    "url": "https://www.freepbx.org",
    "icone": "https://www.google.com/s2/favicons?domain=freepbx.org&sz=128",
    "tags": [
      "freepbx-org",
      "freepbx open telephony",
      "freepbx",
      "pabx",
      "asterisk",
      "voip",
      "telefonia"
    ]
  },
  {
    "id": "3cx-phone-system",
    "nome": "3CX Communications System",
    "categoria": "Comunicação & Omnichannel",
    "descricao": "Sistema PABX em nuvem com videoconferência integrada, chat web e aplicativo para smartphones.",
    "url": "https://www.3cx.com",
    "icone": "https://www.google.com/s2/favicons?domain=3cx.com&sz=128",
    "tags": [
      "3cx-phone-system",
      "3cx communications system",
      "3cx",
      "pabx",
      "voip",
      "telefonia"
    ]
  },
  {
    "id": "issabel-pbx",
    "nome": "Issabel Open Source PBX",
    "categoria": "Comunicação & Omnichannel",
    "descricao": "Suíte unificada open-source baseada no Asterisk com call center, discador automático e relatórios.",
    "url": "https://www.issabel.org",
    "icone": "https://www.google.com/s2/favicons?domain=issabel.org&sz=128",
    "tags": [
      "issabel-pbx",
      "issabel open source pbx",
      "issabel",
      "pabx",
      "asterisk",
      "call center"
    ]
  },
  {
    "id": "talkdesk",
    "nome": "Talkdesk Cloud Contact Center",
    "categoria": "Comunicação & Omnichannel",
    "descricao": "Central de atendimento ao cliente em nuvem baseada em inteligência artificial para grandes empresas.",
    "url": "https://www.talkdesk.com",
    "icone": "https://www.google.com/s2/favicons?domain=talkdesk.com&sz=128",
    "tags": [
      "talkdesk",
      "talkdesk cloud contact center",
      "contact center",
      "voip",
      "atendimento"
    ]
  },
  {
    "id": "genesys-cloud",
    "nome": "Genesys Cloud CX",
    "categoria": "Comunicação & Omnichannel",
    "descricao": "Orquestração de jornadas de clientes multicanal para grandes centrais de atendimento e contact centers.",
    "url": "https://login.mypurecloud.com",
    "icone": "https://www.google.com/s2/favicons?domain=mypurecloud.com&sz=128",
    "tags": [
      "genesys-cloud",
      "genesys cloud cx",
      "genesys",
      "contact center",
      "cx",
      "omnichannel"
    ]
  },
  {
    "id": "five9-cloud",
    "nome": "Five9 Cloud Contact Center",
    "categoria": "Comunicação & Omnichannel",
    "descricao": "Plataforma inteligente de call center em nuvem com discadores preditivos e assistentes de voz.",
    "url": "https://login.five9.com",
    "icone": "https://www.google.com/s2/favicons?domain=five9.com&sz=128",
    "tags": [
      "five9-cloud",
      "five9 cloud contact center",
      "five9",
      "call center",
      "discador",
      "voip"
    ]
  },
  {
    "id": "8x8-work",
    "nome": "8x8 Work Communications",
    "categoria": "Comunicação & Omnichannel",
    "descricao": "Comunicações empresariais na nuvem unindo telefonia VoIP global, chat e videoconferências.",
    "url": "https://login.8x8.com",
    "icone": "https://www.google.com/s2/favicons?domain=8x8.com&sz=128",
    "tags": [
      "8x8-work",
      "8x8 work communications",
      "8x8",
      "telefonia",
      "voip",
      "reuniões"
    ]
  },
  {
    "id": "vonage-business",
    "nome": "Vonage Business Communications",
    "categoria": "Comunicação & Omnichannel",
    "descricao": "Telefonia IP flexível na nuvem para manter equipes corporativas conectadas de qualquer dispositivo.",
    "url": "https://app.vonage.com",
    "icone": "https://www.google.com/s2/favicons?domain=vonage.com&sz=128",
    "tags": [
      "vonage-business",
      "vonage business communications",
      "vonage",
      "voip",
      "telefonia",
      "comunicação"
    ]
  },
  {
    "id": "nextiva-cloud",
    "nome": "Nextiva Business Phone",
    "categoria": "Comunicação & Omnichannel",
    "descricao": "Sistema telefônico inteligente que combina chamadas em nuvem, atendimento a clientes e CRM.",
    "url": "https://www.nextiva.com",
    "icone": "https://www.google.com/s2/favicons?domain=nextiva.com&sz=128",
    "tags": [
      "nextiva-cloud",
      "nextiva business phone",
      "nextiva",
      "voip",
      "pabx",
      "telefone"
    ]
  },
  {
    "id": "cloudtalk-io",
    "nome": "CloudTalk Call Center",
    "categoria": "Comunicação & Omnichannel",
    "descricao": "Software de call center moderno com números de telefone de mais de 160 países e integração com CRM.",
    "url": "https://my.cloudtalk.io",
    "icone": "https://www.google.com/s2/favicons?domain=cloudtalk.io&sz=128",
    "tags": [
      "cloudtalk-io",
      "cloudtalk call center",
      "cloudtalk",
      "call center",
      "voip",
      "vendas"
    ]
  },
  {
    "id": "aircall-dashboard",
    "nome": "Aircall Phone System",
    "categoria": "Comunicação & Omnichannel",
    "descricao": "Telefonia em nuvem simples e colaborativa desenhada para equipes de vendas e suporte.",
    "url": "https://dashboard.aircall.io",
    "icone": "https://www.google.com/s2/favicons?domain=aircall.io&sz=128",
    "tags": [
      "aircall-dashboard",
      "aircall phone system",
      "aircall",
      "voip",
      "suporte",
      "vendas"
    ]
  },
  {
    "id": "zoiper-web",
    "nome": "Zoiper SIP Softphone",
    "categoria": "Comunicação & Omnichannel",
    "descricao": "O cliente softphone SIP mais compatível para fazer e receber ligações VoIP no computador e celular.",
    "url": "https://www.zoiper.com",
    "icone": "https://www.google.com/s2/favicons?domain=zoiper.com&sz=128",
    "tags": [
      "zoiper-web",
      "zoiper sip softphone",
      "zoiper",
      "sip",
      "softphone",
      "voip"
    ]
  },
  {
    "id": "microsip-app",
    "nome": "MicroSIP Portable Softphone",
    "categoria": "Comunicação & Omnichannel",
    "descricao": "Softphone SIP gratuito, portátil e ultraleve para chamadas de alta qualidade no Windows.",
    "url": "https://www.microsip.org",
    "icone": "https://www.google.com/s2/favicons?domain=microsip.org&sz=128",
    "tags": [
      "microsip-app",
      "microsip portable softphone",
      "microsip",
      "sip",
      "softphone",
      "grátis"
    ]
  },
  {
    "id": "linphone-org",
    "nome": "Linphone Open Source VoIP",
    "categoria": "Comunicação & Omnichannel",
    "descricao": "Aplicativo open-source de voz e vídeo sobre IP (VoIP) com criptografia ponta a ponta.",
    "url": "https://www.linphone.org",
    "icone": "https://www.google.com/s2/favicons?domain=linphone.org&sz=128",
    "tags": [
      "linphone-org",
      "linphone open source voip",
      "linphone",
      "sip",
      "voip",
      "criptografia"
    ]
  },
  {
    "id": "zapier-platform",
    "nome": "Zapier Automation Platform",
    "categoria": "Produtividade & Documentos",
    "descricao": "Conecte mais de 6.000 aplicativos de negócios e automatize processos sem escrever nenhuma linha de código.",
    "url": "https://zapier.com/app/login",
    "icone": "https://www.google.com/s2/favicons?domain=zapier.com&sz=128",
    "tags": [
      "zapier-platform",
      "zapier automation platform",
      "zapier",
      "automação",
      "no-code",
      "integração"
    ]
  },
  {
    "id": "make-integromat",
    "nome": "Make (ex-Integromat)",
    "categoria": "Produtividade & Documentos",
    "descricao": "Crie fluxos de trabalho visuais poderosos e automações multietapas complexas sem limites.",
    "url": "https://us1.make.com",
    "icone": "https://www.google.com/s2/favicons?domain=make.com&sz=128",
    "tags": [
      "make-integromat",
      "make (ex-integromat)",
      "make",
      "integromat",
      "automação",
      "workflows",
      "no-code"
    ]
  },
  {
    "id": "n8n-cloud",
    "nome": "n8n Cloud Automation",
    "categoria": "Produtividade & Documentos",
    "descricao": "A plataforma de automação de fluxos de trabalho de código aberto (fair-code) que respeita a privacidade dos seus dados.",
    "url": "https://app.n8n.cloud",
    "icone": "https://www.google.com/s2/favicons?domain=n8n.io&sz=128",
    "tags": [
      "n8n-cloud",
      "n8n cloud automation",
      "n8n",
      "automação",
      "open-source",
      "workflows"
    ]
  },
  {
    "id": "ifttt-app",
    "nome": "IFTTT Automation",
    "categoria": "Produtividade & Documentos",
    "descricao": "Conecte seus aplicativos favoritos e dispositivos inteligentes de casa ou escritório com regras condicionais simples.",
    "url": "https://ifttt.com/login",
    "icone": "https://www.google.com/s2/favicons?domain=ifttt.com&sz=128",
    "tags": [
      "ifttt-app",
      "ifttt automation",
      "ifttt",
      "automação",
      "iot",
      "conectores"
    ]
  },
  {
    "id": "pipedream",
    "nome": "Pipedream Developer Platform",
    "categoria": "Produtividade & Documentos",
    "descricao": "Plataforma de integração e webhooks para desenvolvedores criarem fluxos de automação em Node.js e Python.",
    "url": "https://pipedream.com",
    "icone": "https://www.google.com/s2/favicons?domain=pipedream.com&sz=128",
    "tags": [
      "pipedream",
      "pipedream developer platform",
      "webhooks",
      "nodejs",
      "python",
      "automação"
    ]
  },
  {
    "id": "workato",
    "nome": "Workato Enterprise Automation",
    "categoria": "Produtividade & Documentos",
    "descricao": "A plataforma líder corporativa de integração de sistemas (iPaaS) e automação de processos de negócios.",
    "url": "https://app.workato.com",
    "icone": "https://www.google.com/s2/favicons?domain=workato.com&sz=128",
    "tags": [
      "workato",
      "workato enterprise automation",
      "ipaas",
      "corporativo",
      "automação"
    ]
  },
  {
    "id": "tray-io",
    "nome": "Tray.io AI Automation",
    "categoria": "Produtividade & Documentos",
    "descricao": "Plataforma de integração corporativa com conectores universais e recursos de inteligência artificial.",
    "url": "https://tray.io",
    "icone": "https://www.google.com/s2/favicons?domain=tray.io&sz=128",
    "tags": [
      "tray-io",
      "tray.io ai automation",
      "tray.io",
      "integração",
      "automação",
      "api"
    ]
  },
  {
    "id": "retool-app",
    "nome": "Retool Internal Tools",
    "categoria": "Produtividade & Documentos",
    "descricao": "Construa painéis administrativos internos, formulários e ferramentas de suporte em horas conectando aos seus bancos.",
    "url": "https://login.retool.com",
    "icone": "https://www.google.com/s2/favicons?domain=retool.com&sz=128",
    "tags": [
      "retool-app",
      "retool internal tools",
      "retool",
      "painel interno",
      "admin",
      "sql",
      "no-code"
    ]
  },
  {
    "id": "appsmith",
    "nome": "Appsmith Open Source Platform",
    "categoria": "Produtividade & Documentos",
    "descricao": "A estrutura open-source líder para construir ferramentas internas e painéis CRUD de negócios velozes.",
    "url": "https://app.appsmith.com",
    "icone": "https://www.google.com/s2/favicons?domain=appsmith.com&sz=128",
    "tags": [
      "appsmith",
      "appsmith open source platform",
      "admin",
      "open-source",
      "crud",
      "bancos"
    ]
  },
  {
    "id": "tooljet",
    "nome": "ToolJet Low-code Framework",
    "categoria": "Produtividade & Documentos",
    "descricao": "Crie ferramentas internas e portais de autoatendimento conectando a bancos de dados e APIs REST.",
    "url": "https://app.tooljet.com",
    "icone": "https://www.google.com/s2/favicons?domain=tooljet.com&sz=128",
    "tags": [
      "tooljet",
      "tooljet low-code framework",
      "low-code",
      "open-source",
      "painéis"
    ]
  },
  {
    "id": "budibase",
    "nome": "Budibase Low-code Builder",
    "categoria": "Produtividade & Documentos",
    "descricao": "Desenvolva portais empresariais, fluxos de aprovação e aplicativos de negócios em minutos.",
    "url": "https://budibase.com",
    "icone": "https://www.google.com/s2/favicons?domain=budibase.com&sz=128",
    "tags": [
      "budibase",
      "budibase low-code builder",
      "low-code",
      "portais",
      "formulários"
    ]
  },
  {
    "id": "nocodb-app",
    "nome": "NocoDB Smart Spreadsheet",
    "categoria": "Produtividade & Documentos",
    "descricao": "Transforme qualquer banco relacional (PostgreSQL, MySQL, SQLite) em uma planilha inteligente similar ao Airtable.",
    "url": "https://nocodb.com",
    "icone": "https://www.google.com/s2/favicons?domain=nocodb.com&sz=128",
    "tags": [
      "nocodb-app",
      "nocodb smart spreadsheet",
      "nocodb",
      "airtable",
      "planilha",
      "banco",
      "open-source"
    ]
  },
  {
    "id": "baserow",
    "nome": "Baserow Open Source Database",
    "categoria": "Produtividade & Documentos",
    "descricao": "A alternativa de banco de dados sem código aberta ao Airtable com desempenho de alta escala.",
    "url": "https://baserow.io",
    "icone": "https://www.google.com/s2/favicons?domain=baserow.io&sz=128",
    "tags": [
      "baserow",
      "baserow open source database",
      "airtable",
      "no-code",
      "open-source"
    ]
  },
  {
    "id": "pocketbase",
    "nome": "PocketBase Open Source Backend",
    "categoria": "Produtividade & Documentos",
    "descricao": "Backend em arquivo único escrito em Go com banco de dados embutido, autenticação e arquivos.",
    "url": "https://pocketbase.io",
    "icone": "https://www.google.com/s2/favicons?domain=pocketbase.io&sz=128",
    "tags": [
      "pocketbase",
      "pocketbase open source backend",
      "backend",
      "sqlite",
      "go",
      "baas"
    ]
  },
  {
    "id": "directus-cloud",
    "nome": "Directus Cloud Data Platform",
    "categoria": "Produtividade & Documentos",
    "descricao": "Conecte instantaneamente uma API moderna e um painel no-code sobre qualquer banco de dados SQL existente.",
    "url": "https://directus.cloud",
    "icone": "https://www.google.com/s2/favicons?domain=directus.io&sz=128",
    "tags": [
      "directus-cloud",
      "directus cloud data platform",
      "directus",
      "headless",
      "api",
      "sql",
      "painel"
    ]
  },
  {
    "id": "glide-apps",
    "nome": "Glide No-Code Apps",
    "categoria": "Produtividade & Documentos",
    "descricao": "Crie aplicativos poderosos para equipes de campo e operações internas a partir de planilhas do Excel ou Google Sheets.",
    "url": "https://www.glideapps.com",
    "icone": "https://www.google.com/s2/favicons?domain=glideapps.com&sz=128",
    "tags": [
      "glide-apps",
      "glide no-code apps",
      "glide",
      "apps",
      "planilhas",
      "mobile",
      "no-code"
    ]
  },
  {
    "id": "softr-io",
    "nome": "Softr Web Apps & Portals",
    "categoria": "Produtividade & Documentos",
    "descricao": "Construa portais de clientes, intranets e diretórios internos a partir de bases do Airtable e Google Sheets.",
    "url": "https://www.softr.io",
    "icone": "https://www.google.com/s2/favicons?domain=softr.io&sz=128",
    "tags": [
      "softr-io",
      "softr web apps & portals",
      "softr",
      "portais",
      "intranet",
      "airtable",
      "no-code"
    ]
  },
  {
    "id": "bubble-io",
    "nome": "Bubble.io App Builder",
    "categoria": "Produtividade & Documentos",
    "descricao": "A plataforma de desenvolvimento visual sem código mais robusta do mundo para criar produtos digitais e SaaS.",
    "url": "https://bubble.io",
    "icone": "https://www.google.com/s2/favicons?domain=bubble.io&sz=128",
    "tags": [
      "bubble-io",
      "bubble.io app builder",
      "bubble",
      "saas",
      "no-code",
      "web",
      "apps"
    ]
  },
  {
    "id": "flutterflow",
    "nome": "FlutterFlow Visual Mobile",
    "categoria": "Produtividade & Documentos",
    "descricao": "Construa aplicativos móveis nativos para iOS e Android em altíssima velocidade exportando código Flutter limpo.",
    "url": "https://app.flutterflow.io",
    "icone": "https://www.google.com/s2/favicons?domain=flutterflow.io&sz=128",
    "tags": [
      "flutterflow",
      "flutterflow visual mobile",
      "flutter",
      "mobile",
      "ios",
      "android"
    ]
  },
  {
    "id": "carrd-co",
    "nome": "Carrd.co One Page Sites",
    "categoria": "Produtividade & Documentos",
    "descricao": "Crie sites responsivos de uma página simples, rápidos e elegantes para qualquer projeto ou produto.",
    "url": "https://carrd.co/login",
    "icone": "https://www.google.com/s2/favicons?domain=carrd.co&sz=128",
    "tags": [
      "carrd-co",
      "carrd.co one page sites",
      "carrd",
      "one page",
      "sites",
      "landing page"
    ]
  },
  {
    "id": "tilda-publishing",
    "nome": "Tilda Publishing",
    "categoria": "Produtividade & Documentos",
    "descricao": "Plataforma visual de design para sites, landing pages de alta conversão e publicações editoriais.",
    "url": "https://tilda.cc",
    "icone": "https://www.google.com/s2/favicons?domain=tilda.cc&sz=128",
    "tags": [
      "tilda-publishing",
      "tilda publishing",
      "tilda",
      "sites",
      "landing pages",
      "design"
    ]
  },
  {
    "id": "instapage",
    "nome": "Instapage Landing Pages",
    "categoria": "Produtividade & Documentos",
    "descricao": "Plataforma líder para times de mídia paga criarem landing pages de altíssima conversão com testes A/B.",
    "url": "https://app.instapage.com",
    "icone": "https://www.google.com/s2/favicons?domain=instapage.com&sz=128",
    "tags": [
      "instapage",
      "instapage landing pages",
      "landing page",
      "conversão",
      "testes a/b"
    ]
  },
  {
    "id": "unbounce",
    "nome": "Unbounce Smart Landing Pages",
    "categoria": "Produtividade & Documentos",
    "descricao": "Criação de landing pages inteligentes com inteligência artificial para maximizar o ROI de anúncios.",
    "url": "https://app.unbounce.com",
    "icone": "https://www.google.com/s2/favicons?domain=unbounce.com&sz=128",
    "tags": [
      "unbounce",
      "unbounce smart landing pages",
      "landing page",
      "tráfego",
      "conversão"
    ]
  },
  {
    "id": "leadpages",
    "nome": "Leadpages Digital Lead Gen",
    "categoria": "Produtividade & Documentos",
    "descricao": "Gere mais leads e vendas com páginas de captura, pop-ups persuasivos e formulários de conversão.",
    "url": "https://my.leadpages.com",
    "icone": "https://www.google.com/s2/favicons?domain=leadpages.com&sz=128",
    "tags": [
      "leadpages",
      "leadpages digital lead gen",
      "leads",
      "captura",
      "landing pages"
    ]
  },
  {
    "id": "surveymonkey",
    "nome": "SurveyMonkey Enterprise",
    "categoria": "Produtividade & Documentos",
    "descricao": "A plataforma de pesquisas online mais reconhecida do mundo para coletar percepções de clientes e equipes.",
    "url": "https://www.surveymonkey.com/login",
    "icone": "https://www.google.com/s2/favicons?domain=surveymonkey.com&sz=128",
    "tags": [
      "surveymonkey",
      "surveymonkey enterprise",
      "pesquisas",
      "feedback",
      "formulários"
    ]
  },
  {
    "id": "jotform",
    "nome": "Jotform Form Builder",
    "categoria": "Produtividade & Documentos",
    "descricao": "Crie formulários online poderosos com fluxos de aprovação e pagamentos integrados sem código.",
    "url": "https://www.jotform.com",
    "icone": "https://www.google.com/s2/favicons?domain=jotform.com&sz=128",
    "tags": [
      "jotform",
      "jotform form builder",
      "formulários",
      "aprovação",
      "no-code"
    ]
  },
  {
    "id": "calendly-hub",
    "nome": "Calendly Scheduling Hub",
    "categoria": "Produtividade & Documentos",
    "descricao": "A plataforma pioneira de agendamento online de reuniões para eliminar o vaivém de mensagens.",
    "url": "https://calendly.com/login",
    "icone": "https://www.google.com/s2/favicons?domain=calendly.com&sz=128",
    "tags": [
      "calendly-hub",
      "calendly scheduling hub",
      "calendly",
      "agendamento",
      "reuniões",
      "calendário"
    ]
  },
  {
    "id": "youcanbookme",
    "nome": "YouCanBook.me",
    "categoria": "Produtividade & Documentos",
    "descricao": "Agendamentos simples sincronizados diretamente com seu Google Agenda ou Microsoft Outlook.",
    "url": "https://app.youcanbook.me",
    "icone": "https://www.google.com/s2/favicons?domain=youcanbook.me&sz=128",
    "tags": [
      "youcanbookme",
      "youcanbook.me",
      "agendamento",
      "calendário",
      "reuniões"
    ]
  },
  {
    "id": "balsamiq-cloud",
    "nome": "Balsamiq Wireframes",
    "categoria": "Design & Criatividade",
    "descricao": "A ferramenta de wireframing em baixa fidelidade mais rápida para alinhar ideias antes do código.",
    "url": "https://balsamiq.cloud",
    "icone": "https://www.google.com/s2/favicons?domain=balsamiq.com&sz=128",
    "tags": [
      "balsamiq-cloud",
      "balsamiq wireframes",
      "balsamiq",
      "wireframes",
      "esboços",
      "ux"
    ]
  },
  {
    "id": "axure-rp",
    "nome": "Axure Cloud",
    "categoria": "Design & Criatividade",
    "descricao": "Prototipagem de alta fidelidade com lógica condicional complexa e interações avançadas.",
    "url": "https://app.axure.cloud",
    "icone": "https://www.google.com/s2/favicons?domain=axure.com&sz=128",
    "tags": [
      "axure-rp",
      "axure cloud",
      "axure",
      "prototipagem",
      "interação",
      "ux"
    ]
  },
  {
    "id": "proto-io",
    "nome": "Proto.io Mobile Prototyping",
    "categoria": "Design & Criatividade",
    "descricao": "Crie protótipos de aplicativos móveis totalmente interativos que parecem e se comportam como reais.",
    "url": "https://proto.io",
    "icone": "https://www.google.com/s2/favicons?domain=proto.io&sz=128",
    "tags": [
      "proto-io",
      "proto.io mobile prototyping",
      "proto.io",
      "protótipos",
      "mobile",
      "animações"
    ]
  },
  {
    "id": "justinmind",
    "nome": "Justinmind Prototyper",
    "categoria": "Design & Criatividade",
    "descricao": "Design e prototipagem de aplicações web e aplicativos com formulários interativos e dados reais.",
    "url": "https://www.justinmind.com",
    "icone": "https://www.google.com/s2/favicons?domain=justinmind.com&sz=128",
    "tags": [
      "justinmind",
      "justinmind prototyper",
      "protótipos",
      "ui",
      "ux"
    ]
  },
  {
    "id": "zeplin-io",
    "nome": "Zeplin Collaboration",
    "categoria": "Design & Criatividade",
    "descricao": "Conecte equipes de design e desenvolvimento com especificações precisas de medidas, assets e códigos.",
    "url": "https://app.zeplin.io",
    "icone": "https://www.google.com/s2/favicons?domain=zeplin.io&sz=128",
    "tags": [
      "zeplin-io",
      "zeplin collaboration",
      "zeplin",
      "handover",
      "design",
      "desenvolvedores"
    ]
  },
  {
    "id": "protopie",
    "nome": "ProtoPie Advanced Interactions",
    "categoria": "Design & Criatividade",
    "descricao": "Crie protótipos de produtos digitais com sensores móveis, variáveis e lógica avançada de hardware.",
    "url": "https://www.protopie.io",
    "icone": "https://www.google.com/s2/favicons?domain=protopie.io&sz=128",
    "tags": [
      "protopie",
      "protopie advanced interactions",
      "interações",
      "sensores",
      "protótipos"
    ]
  },
  {
    "id": "rive-app",
    "nome": "Rive Interactive Motion",
    "categoria": "Design & Criatividade",
    "descricao": "Crie gráficos em movimento interativos e animações leves que reagem ao código em tempo real.",
    "url": "https://editor.rive.app",
    "icone": "https://www.google.com/s2/favicons?domain=rive.app&sz=128",
    "tags": [
      "rive-app",
      "rive interactive motion",
      "rive",
      "animação",
      "interativo",
      "motion",
      "jogos"
    ]
  },
  {
    "id": "jitter-video",
    "nome": "Jitter Motion Design",
    "categoria": "Design & Criatividade",
    "descricao": "Crie animações de UI rápidas, mockups em movimento e vídeos promocionais para redes no navegador.",
    "url": "https://jitter.video",
    "icone": "https://www.google.com/s2/favicons?domain=jitter.video&sz=128",
    "tags": [
      "jitter-video",
      "jitter motion design",
      "jitter",
      "animação",
      "motion",
      "ui"
    ]
  },
  {
    "id": "svgator",
    "nome": "SVGator Animation Studio",
    "categoria": "Design & Criatividade",
    "descricao": "O editor definitivo para animar ilustrações e ícones vetoriais em formato SVG sem precisar programar.",
    "url": "https://app.svgator.com",
    "icone": "https://www.google.com/s2/favicons?domain=svgator.com&sz=128",
    "tags": [
      "svgator",
      "svgator animation studio",
      "svg",
      "animação",
      "vetores"
    ]
  },
  {
    "id": "feather-icons",
    "nome": "Feather Icons Library",
    "categoria": "Design & Criatividade",
    "descricao": "Coleção clássica de ícones vetoriais de código aberto simples e elegantes em grade de 24x24.",
    "url": "https://feathericons.com",
    "icone": "https://www.google.com/s2/favicons?domain=feathericons.com&sz=128",
    "tags": [
      "feather-icons",
      "feather icons library",
      "feather",
      "ícones",
      "svg",
      "design"
    ]
  },
  {
    "id": "heroicons",
    "nome": "Heroicons by Tailwind Labs",
    "categoria": "Design & Criatividade",
    "descricao": "Conjunto de ícones feitos à mão pelos criadores do Tailwind CSS disponíveis em versão sólida, outline e mini.",
    "url": "https://heroicons.com",
    "icone": "https://www.google.com/s2/favicons?domain=heroicons.com&sz=128",
    "tags": [
      "heroicons",
      "heroicons by tailwind labs",
      "tailwind",
      "ícones",
      "svg"
    ]
  },
  {
    "id": "tabler-icons",
    "nome": "Tabler Icons Open Source",
    "categoria": "Design & Criatividade",
    "descricao": "Mais de 5.000 ícones vetoriais de alta precisão em formato SVG para projetos web e mobile modernos.",
    "url": "https://tabler.io/icons",
    "icone": "https://www.google.com/s2/favicons?domain=tabler.io&sz=128",
    "tags": [
      "tabler-icons",
      "tabler icons open source",
      "tabler",
      "ícones",
      "svg",
      "open-source"
    ]
  },
  {
    "id": "phosphor-icons",
    "nome": "Phosphor Icons Set",
    "categoria": "Design & Criatividade",
    "descricao": "Família flexível de ícones com seis pesos diferentes (regular, bold, fill, duotone, thin, light).",
    "url": "https://phosphoricons.com",
    "icone": "https://www.google.com/s2/favicons?domain=phosphoricons.com&sz=128",
    "tags": [
      "phosphor-icons",
      "phosphor icons set",
      "phosphor",
      "ícones",
      "duotone",
      "design"
    ]
  },
  {
    "id": "radix-icons",
    "nome": "Radix UI Icons",
    "categoria": "Design & Criatividade",
    "descricao": "Conjunto nítido de ícones projetado em grade de 15x15 para interfaces de componentes densos e modernos.",
    "url": "https://icons.radix-ui.com",
    "icone": "https://www.google.com/s2/favicons?domain=radix-ui.com&sz=128",
    "tags": [
      "radix-icons",
      "radix ui icons",
      "radix",
      "ícones",
      "ui",
      "react"
    ]
  },
  {
    "id": "remix-icon",
    "nome": "Remix Icon Community",
    "categoria": "Design & Criatividade",
    "descricao": "Biblioteca aberta de ícones com estilo neutro e consistente para designers de sistemas operacionais e apps.",
    "url": "https://remixicon.com",
    "icone": "https://www.google.com/s2/favicons?domain=remixicon.com&sz=128",
    "tags": [
      "remix-icon",
      "remix icon community",
      "remix icon",
      "ícones",
      "svg",
      "design"
    ]
  },
  {
    "id": "boxicons",
    "nome": "Boxicons Vector Library",
    "categoria": "Design & Criatividade",
    "descricao": "Mais de 1.500 ícones de alta qualidade em estilos regular, sólido e logo prontos para web designers.",
    "url": "https://boxicons.com",
    "icone": "https://www.google.com/s2/favicons?domain=boxicons.com&sz=128",
    "tags": [
      "boxicons",
      "boxicons vector library",
      "ícones",
      "web",
      "css"
    ]
  },
  {
    "id": "noun-project",
    "nome": "The Noun Project",
    "categoria": "Design & Criatividade",
    "descricao": "A maior coleção de ícones e fotografias diversas do mundo criadas por uma comunidade global de artistas.",
    "url": "https://thenounproject.com",
    "icone": "https://www.google.com/s2/favicons?domain=thenounproject.com&sz=128",
    "tags": [
      "noun-project",
      "the noun project",
      "noun project",
      "ícones",
      "simbolos",
      "vetores"
    ]
  },
  {
    "id": "artlist-io",
    "nome": "Artlist Creative Assets",
    "categoria": "Design & Criatividade",
    "descricao": "Catálogo ilimitado de trilhas sonoras, efeitos sonoros (SFX) e filmagens cinematográficas para vídeo.",
    "url": "https://artlist.io",
    "icone": "https://www.google.com/s2/favicons?domain=artlist.io&sz=128",
    "tags": [
      "artlist-io",
      "artlist creative assets",
      "artlist",
      "música",
      "sfx",
      "vídeo",
      "trilhas"
    ]
  },
  {
    "id": "epidemic-sound",
    "nome": "Epidemic Sound",
    "categoria": "Design & Criatividade",
    "descricao": "Músicas e efeitos sonoros livres de direitos autorais para vídeos do YouTube, podcasts e campanhas de marca.",
    "url": "https://www.epidemicsound.com",
    "icone": "https://www.google.com/s2/favicons?domain=epidemicsound.com&sz=128",
    "tags": [
      "epidemic-sound",
      "epidemic sound",
      "música",
      "áudio",
      "licenças"
    ]
  },
  {
    "id": "storyblocks",
    "nome": "Storyblocks Stock Video",
    "categoria": "Design & Criatividade",
    "descricao": "Banco de vídeos em 4K, templates do After Effects e áudios com downloads ilimitados para produtores.",
    "url": "https://www.storyblocks.com",
    "icone": "https://www.google.com/s2/favicons?domain=storyblocks.com&sz=128",
    "tags": [
      "storyblocks",
      "storyblocks stock video",
      "vídeo",
      "stock",
      "after effects"
    ]
  },
  {
    "id": "dafont",
    "nome": "DaFont Free Fonts",
    "categoria": "Design & Criatividade",
    "descricao": "O arquivo histórico de fontes tipográficas gratuitas para download categorizadas por estilo e época.",
    "url": "https://www.dafont.com",
    "icone": "https://www.google.com/s2/favicons?domain=dafont.com&sz=128",
    "tags": [
      "dafont",
      "dafont free fonts",
      "fontes",
      "tipografia",
      "letras"
    ]
  },
  {
    "id": "fontsquirrel",
    "nome": "Font Squirrel Handpicked",
    "categoria": "Design & Criatividade",
    "descricao": "Fontes gratuitas de alta qualidade 100% legalizadas e seguras para uso comercial em projetos web.",
    "url": "https://www.fontsquirrel.com",
    "icone": "https://www.google.com/s2/favicons?domain=fontsquirrel.com&sz=128",
    "tags": [
      "fontsquirrel",
      "font squirrel handpicked",
      "font squirrel",
      "fontes",
      "comercial",
      "web"
    ]
  },
  {
    "id": "myfonts",
    "nome": "MyFonts by Monotype",
    "categoria": "Design & Criatividade",
    "descricao": "O maior marketplace de tipografia profissional do mundo com famílias clássicas como Helvetica e Futura.",
    "url": "https://www.myfonts.com",
    "icone": "https://www.google.com/s2/favicons?domain=myfonts.com&sz=128",
    "tags": [
      "myfonts",
      "myfonts by monotype",
      "monotype",
      "fontes",
      "tipografia"
    ]
  },
  {
    "id": "blender-studio",
    "nome": "Blender Studio 3D",
    "categoria": "Design & Criatividade",
    "descricao": "A suíte open-source definitiva de criação 3D: modelagem, rigging, animação, simulação e renderização.",
    "url": "https://studio.blender.org",
    "icone": "https://www.google.com/s2/favicons?domain=blender.org&sz=128",
    "tags": [
      "blender-studio",
      "blender studio 3d",
      "blender",
      "3d",
      "modelagem",
      "render",
      "open-source"
    ]
  },
  {
    "id": "sketchfab",
    "nome": "Sketchfab 3D Models",
    "categoria": "Design & Criatividade",
    "descricao": "Publique, compartilhe, compre e baixe modelos 3D interativos com visualizador em tempo real na web.",
    "url": "https://sketchfab.com",
    "icone": "https://www.google.com/s2/favicons?domain=sketchfab.com&sz=128",
    "tags": [
      "sketchfab",
      "sketchfab 3d models",
      "3d",
      "modelos",
      "webgl"
    ]
  },
  {
    "id": "turbosquid",
    "nome": "TurboSquid 3D Assets",
    "categoria": "Design & Criatividade",
    "descricao": "A principal loja de modelos 3D profissionais para cinema, arquitetura, publicidade e jogos.",
    "url": "https://www.turbosquid.com",
    "icone": "https://www.google.com/s2/favicons?domain=turbosquid.com&sz=128",
    "tags": [
      "turbosquid",
      "turbosquid 3d assets",
      "3d",
      "arquitetura",
      "modelos"
    ]
  },
  {
    "id": "unity-assetstore",
    "nome": "Unity Asset Store",
    "categoria": "Design & Criatividade",
    "descricao": "Mercado de modelos 3D, texturas, scripts, sons e ferramentas para o motor de jogos Unity.",
    "url": "https://assetstore.unity.com",
    "icone": "https://www.google.com/s2/favicons?domain=unity.com&sz=128",
    "tags": [
      "unity-assetstore",
      "unity asset store",
      "unity",
      "jogos",
      "assets",
      "3d"
    ]
  },
  {
    "id": "unreal-marketplace",
    "nome": "Unreal Engine Marketplace",
    "categoria": "Design & Criatividade",
    "descricao": "Ambientes de alto fotorrealismo, personagens e plugins desenvolvidos para o motor Unreal Engine 5.",
    "url": "https://www.unrealengine.com/marketplace",
    "icone": "https://www.google.com/s2/favicons?domain=unrealengine.com&sz=128",
    "tags": [
      "unreal-marketplace",
      "unreal engine marketplace",
      "unreal engine",
      "ue5",
      "jogos",
      "3d",
      "shaders"
    ]
  },
  {
    "id": "autodesk-account",
    "nome": "Autodesk Account Portal",
    "categoria": "Design & Criatividade",
    "descricao": "Gerenciamento de licenças e produtos corporativos da Autodesk: AutoCAD, Revit, Maya e 3ds Max.",
    "url": "https://manage.autodesk.com",
    "icone": "https://www.google.com/s2/favicons?domain=autodesk.com&sz=128",
    "tags": [
      "autodesk-account",
      "autodesk account portal",
      "autodesk",
      "autocad",
      "revit",
      "3ds max",
      "engenharia"
    ]
  },
  {
    "id": "reka-ai",
    "nome": "Reka AI Multimodal",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Modelos de ponta multimodais capazes de processar imagens, vídeos, áudios e textos simultaneamente.",
    "url": "https://chat.reka.ai",
    "icone": "https://www.google.com/s2/favicons?domain=reka.ai&sz=128",
    "tags": [
      "reka-ai",
      "reka ai multimodal",
      "reka",
      "multimodal",
      "ia",
      "vídeo"
    ]
  },
  {
    "id": "you-chat",
    "nome": "YouChat AI",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Assistente de chat com acesso em tempo real à web para respostas rápidas e geração de código.",
    "url": "https://you.com/chat",
    "icone": "https://www.google.com/s2/favicons?domain=you.com&sz=128",
    "tags": [
      "you-chat",
      "youchat ai",
      "youchat",
      "chat",
      "ia",
      "pesquisa"
    ]
  },
  {
    "id": "metaphor-search",
    "nome": "Exa.ai (ex-Metaphor)",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Mecanismo de busca neural projetado especificamente para modelos de IA recuperarem páginas de alta relevância.",
    "url": "https://exa.ai",
    "icone": "https://www.google.com/s2/favicons?domain=exa.ai&sz=128",
    "tags": [
      "metaphor-search",
      "exa.ai (ex-metaphor)",
      "exa",
      "metaphor",
      "busca neural",
      "rag",
      "ia"
    ]
  },
  {
    "id": "tabnine",
    "nome": "Tabnine AI Assistant",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Assistente de IA para código que garante privacidade estrita com treinamento em repositórios seguros.",
    "url": "https://www.tabnine.com",
    "icone": "https://www.google.com/s2/favicons?domain=tabnine.com&sz=128",
    "tags": [
      "tabnine",
      "tabnine ai assistant",
      "código",
      "ia",
      "privacidade",
      "desenvolvimento"
    ]
  },
  {
    "id": "codeium",
    "nome": "Codeium Free AI Code",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Autocompletar de código por IA ultrarrápido e gratuito compatível com mais de 70 linguagens e editores.",
    "url": "https://codeium.com",
    "icone": "https://www.google.com/s2/favicons?domain=codeium.com&sz=128",
    "tags": [
      "codeium",
      "codeium free ai code",
      "código",
      "ia",
      "grátis",
      "autocomplete"
    ]
  },
  {
    "id": "blackbox-ai",
    "nome": "Blackbox AI Code",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "IA para extrair código de vídeos e responder dúvidas complexas de programação em tempo real.",
    "url": "https://www.blackbox.ai",
    "icone": "https://www.google.com/s2/favicons?domain=blackbox.ai&sz=128",
    "tags": [
      "blackbox-ai",
      "blackbox ai code",
      "blackbox",
      "código",
      "ia",
      "desenvolvimento"
    ]
  },
  {
    "id": "copilot-workspace",
    "nome": "GitHub Copilot Workspace",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Ambiente de desenvolvimento assistido por IA que transforma issues do GitHub em código funcional.",
    "url": "https://github.com/features/copilot",
    "icone": "https://www.google.com/s2/favicons?domain=github.com&sz=128",
    "tags": [
      "copilot-workspace",
      "github copilot workspace",
      "github",
      "copilot workspace",
      "ia",
      "issues"
    ]
  },
  {
    "id": "poe-creator",
    "nome": "Poe Bot Creator",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Crie, monetize e compartilhe seus próprios prompts e bots de IA com milhões de usuários no Poe.",
    "url": "https://poe.com/create_bot",
    "icone": "https://www.google.com/s2/favicons?domain=poe.com&sz=128",
    "tags": [
      "poe-creator",
      "poe bot creator",
      "poe",
      "bots",
      "criação",
      "monetização"
    ]
  },
  {
    "id": "flowise-cloud",
    "nome": "Flowise Cloud Managed",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Versão totalmente gerenciada na nuvem do Flowise para orquestrar agentes e pipelines RAG.",
    "url": "https://flowiseai.com",
    "icone": "https://www.google.com/s2/favicons?domain=flowiseai.com&sz=128",
    "tags": [
      "flowise-cloud",
      "flowise cloud managed",
      "flowise",
      "cloud",
      "agentes",
      "ia"
    ]
  },
  {
    "id": "mem-ai",
    "nome": "Mem.ai Workspace",
    "categoria": "Inteligência Artificial & LLMs",
    "descricao": "Espaço de trabalho de anotações pessoal impulsionado por IA que organiza seus pensamentos sozinho.",
    "url": "https://mem.ai",
    "icone": "https://www.google.com/s2/favicons?domain=mem.ai&sz=128",
    "tags": [
      "mem-ai",
      "mem.ai workspace",
      "mem",
      "notas",
      "ia",
      "organização"
    ]
  },
  {
    "id": "holded-erp",
    "nome": "Holded Cloud ERP",
    "categoria": "Gestão & ERP",
    "descricao": "Software de gestão moderno e intuitivo para PMEs com faturamento, contabilidade, CRM e projetos.",
    "url": "https://www.holded.com",
    "icone": "https://www.google.com/s2/favicons?domain=holded.com&sz=128",
    "tags": [
      "holded-erp",
      "holded cloud erp",
      "holded",
      "erp",
      "pme",
      "faturamento"
    ]
  },
  {
    "id": "erpnext",
    "nome": "ERPNext Open Source",
    "categoria": "Gestão & ERP",
    "descricao": "O ERP de código aberto mais completo e flexível do mundo para manufatura, varejo e serviços.",
    "url": "https://erpnext.com",
    "icone": "https://www.google.com/s2/favicons?domain=erpnext.com&sz=128",
    "tags": [
      "erpnext",
      "erpnext open source",
      "open-source",
      "erp",
      "manufatura"
    ]
  },
  {
    "id": "dolibarr",
    "nome": "Dolibarr ERP & CRM",
    "categoria": "Gestão & ERP",
    "descricao": "Pacote de software moderno e modular para gerenciar sua empresa (contatos, fornecedores, faturas).",
    "url": "https://www.dolibarr.org",
    "icone": "https://www.google.com/s2/favicons?domain=dolibarr.org&sz=128",
    "tags": [
      "dolibarr",
      "dolibarr erp & crm",
      "erp",
      "crm",
      "open-source"
    ]
  },
  {
    "id": "suitecrm",
    "nome": "SuiteCRM Enterprise",
    "categoria": "Gestão & ERP",
    "descricao": "A alternativa open-source número um ao Salesforce com gestão completa de vendas e marketing.",
    "url": "https://suitecrm.com",
    "icone": "https://www.google.com/s2/favicons?domain=suitecrm.com&sz=128",
    "tags": [
      "suitecrm",
      "suitecrm enterprise",
      "crm",
      "salesforce",
      "open-source"
    ]
  },
  {
    "id": "vtiger-crm",
    "nome": "Vtiger All-In-One CRM",
    "categoria": "Gestão & ERP",
    "descricao": "CRM completo em nuvem que unifica equipes de marketing, vendas e suporte com IA generativa.",
    "url": "https://www.vtiger.com",
    "icone": "https://www.google.com/s2/favicons?domain=vtiger.com&sz=128",
    "tags": [
      "vtiger-crm",
      "vtiger all-in-one crm",
      "vtiger",
      "crm",
      "vendas",
      "suporte"
    ]
  },
  {
    "id": "capsule-crm",
    "nome": "Capsule CRM",
    "categoria": "Gestão & ERP",
    "descricao": "O CRM simples e poderoso para construir relacionamentos mais fortes com clientes e fechar vendas.",
    "url": "https://capsulecrm.com",
    "icone": "https://www.google.com/s2/favicons?domain=capsulecrm.com&sz=128",
    "tags": [
      "capsule-crm",
      "capsule crm",
      "capsule",
      "crm",
      "vendas",
      "contatos"
    ]
  },
  {
    "id": "nimble-crm",
    "nome": "Nimble Social CRM",
    "categoria": "Gestão & ERP",
    "descricao": "CRM com enriquecimento de dados de contatos e redes sociais integrado ao Google Workspace e Outlook.",
    "url": "https://www.nimble.com",
    "icone": "https://www.google.com/s2/favicons?domain=nimble.com&sz=128",
    "tags": [
      "nimble-crm",
      "nimble social crm",
      "nimble",
      "crm",
      "social",
      "contatos"
    ]
  },
  {
    "id": "copper-crm",
    "nome": "Copper CRM for Google",
    "categoria": "Gestão & ERP",
    "descricao": "O único CRM construído especificamente para o Google Workspace e integrado nativamente ao Gmail.",
    "url": "https://www.copper.com",
    "icone": "https://www.google.com/s2/favicons?domain=copper.com&sz=128",
    "tags": [
      "copper-crm",
      "copper crm for google",
      "copper",
      "crm",
      "google",
      "gmail"
    ]
  },
  {
    "id": "insightly",
    "nome": "Insightly CRM & Projects",
    "categoria": "Gestão & ERP",
    "descricao": "Plataforma que alinha processos de marketing, vendas e entrega de projetos em um só lugar.",
    "url": "https://www.insightly.com",
    "icone": "https://www.google.com/s2/favicons?domain=insightly.com&sz=128",
    "tags": [
      "insightly",
      "insightly crm & projects",
      "crm",
      "projetos",
      "vendas"
    ]
  },
  {
    "id": "close-crm",
    "nome": "Close Inside Sales CRM",
    "categoria": "Gestão & ERP",
    "descricao": "CRM focado em vendas com chamadas VoIP nativas, envio de SMS e sequências automáticas de e-mails.",
    "url": "https://app.close.com",
    "icone": "https://www.google.com/s2/favicons?domain=close.com&sz=128",
    "tags": [
      "close-crm",
      "close inside sales crm",
      "close",
      "crm",
      "inside sales",
      "chamadas"
    ]
  },
  {
    "id": "wise-business",
    "nome": "Wise Business Internacional",
    "categoria": "Administração & Finanças",
    "descricao": "Conta multimoeda para empresas pagarem faturas, receberem dinheiro e converterem moedas com taxa comercial.",
    "url": "https://wise.com/br/business",
    "icone": "https://www.google.com/s2/favicons?domain=wise.com&sz=128",
    "tags": [
      "wise-business",
      "wise business internacional",
      "wise",
      "câmbio",
      "multimoeda",
      "internacional",
      "pj"
    ]
  },
  {
    "id": "revolut-business",
    "nome": "Revolut Business Global",
    "categoria": "Administração & Finanças",
    "descricao": "Contas corporativas globais com cartões corporativos, transferências sem fronteiras e API financeira.",
    "url": "https://business.revolut.com",
    "icone": "https://www.google.com/s2/favicons?domain=revolut.com&sz=128",
    "tags": [
      "revolut-business",
      "revolut business global",
      "revolut",
      "business",
      "global",
      "cartões"
    ]
  },
  {
    "id": "payoneer-empresas",
    "nome": "Payoneer Global Payments",
    "categoria": "Administração & Finanças",
    "descricao": "Receba pagamentos internacionais de marketplaces globais como Amazon, Upwork e Airbnb.",
    "url": "https://login.payoneer.com",
    "icone": "https://www.google.com/s2/favicons?domain=payoneer.com&sz=128",
    "tags": [
      "payoneer-empresas",
      "payoneer global payments",
      "payoneer",
      "pagamentos",
      "internacional",
      "marketplaces"
    ]
  },
  {
    "id": "skrill-business",
    "nome": "Skrill for Business",
    "categoria": "Administração & Finanças",
    "descricao": "Carteira digital global para processamento rápido de pagamentos online e depósitos internacionais.",
    "url": "https://www.skrill.com/br/negocios",
    "icone": "https://www.google.com/s2/favicons?domain=skrill.com&sz=128",
    "tags": [
      "skrill-business",
      "skrill for business",
      "skrill",
      "carteira",
      "pagamentos",
      "digital"
    ]
  },
  {
    "id": "neteller-business",
    "nome": "Neteller Merchant",
    "categoria": "Administração & Finanças",
    "descricao": "Plataforma de transferência de dinheiro e soluções de pagamento seguras para comerciantes.",
    "url": "https://www.neteller.com",
    "icone": "https://www.google.com/s2/favicons?domain=neteller.com&sz=128",
    "tags": [
      "neteller-business",
      "neteller merchant",
      "neteller",
      "pagamentos",
      "carteira",
      "online"
    ]
  },
  {
    "id": "airwallex",
    "nome": "Airwallex Global Payments",
    "categoria": "Administração & Finanças",
    "descricao": "Infraestrutura financeira para empresas operarem globalmente com contas locais em dezenas de países.",
    "url": "https://www.airwallex.com",
    "icone": "https://www.google.com/s2/favicons?domain=airwallex.com&sz=128",
    "tags": [
      "airwallex",
      "airwallex global payments",
      "global",
      "fintech",
      "pagamentos"
    ]
  },
  {
    "id": "trolley-payouts",
    "nome": "Trolley Global Payouts",
    "categoria": "Administração & Finanças",
    "descricao": "Automação de pagamentos em massa para freelancers, fornecedores e criadores em mais de 200 países.",
    "url": "https://trolley.com",
    "icone": "https://www.google.com/s2/favicons?domain=trolley.com&sz=128",
    "tags": [
      "trolley-payouts",
      "trolley global payouts",
      "trolley",
      "payouts",
      "pagamentos em massa",
      "global"
    ]
  },
  {
    "id": "quaderno-tax",
    "nome": "Quaderno Tax Automation",
    "categoria": "Administração & Finanças",
    "descricao": "Cálculo e conformidade automática de impostos sobre vendas globais (IVA, GST e Sales Tax) para SaaS.",
    "url": "https://quaderno.io",
    "icone": "https://www.google.com/s2/favicons?domain=quaderno.io&sz=128",
    "tags": [
      "quaderno-tax",
      "quaderno tax automation",
      "quaderno",
      "impostos",
      "iva",
      "sales tax",
      "saas"
    ]
  },
  {
    "id": "anrok-tax",
    "nome": "Anrok SaaS Sales Tax",
    "categoria": "Administração & Finanças",
    "descricao": "A plataforma moderna de conformidade e cálculo de impostos sobre vendas para empresas de software.",
    "url": "https://www.anrok.com",
    "icone": "https://www.google.com/s2/favicons?domain=anrok.com&sz=128",
    "tags": [
      "anrok-tax",
      "anrok saas sales tax",
      "anrok",
      "impostos",
      "saas",
      "sales tax"
    ]
  },
  {
    "id": "avalara-tax",
    "nome": "Avalara Tax Compliance",
    "categoria": "Administração & Finanças",
    "descricao": "Líder mundial em automação de cálculo de impostos, emissão de certidões e conformidade fiscal.",
    "url": "https://www.avalara.com",
    "icone": "https://www.google.com/s2/favicons?domain=avalara.com&sz=128",
    "tags": [
      "avalara-tax",
      "avalara tax compliance",
      "avalara",
      "fiscal",
      "impostos",
      "tributário"
    ]
  },
  {
    "id": "woodpecker-co",
    "nome": "Woodpecker.co Cold Email",
    "categoria": "Marketing & Vendas",
    "descricao": "Ferramenta especializada em envio de sequências frias de e-mails com rotação de caixas e aquecimento.",
    "url": "https://app.woodpecker.co",
    "icone": "https://www.google.com/s2/favicons?domain=woodpecker.co&sz=128",
    "tags": [
      "woodpecker-co",
      "woodpecker.co cold email",
      "woodpecker",
      "cold email",
      "prospecção",
      "vendas"
    ]
  },
  {
    "id": "lemlist",
    "nome": "Lemlist Cold Outreach",
    "categoria": "Marketing & Vendas",
    "descricao": "Personalize e-mails de prospecção com imagens e páginas personalizadas para dobrar respostas.",
    "url": "https://app.lemlist.com",
    "icone": "https://www.google.com/s2/favicons?domain=lemlist.com&sz=128",
    "tags": [
      "lemlist",
      "lemlist cold outreach",
      "cold email",
      "prospecção",
      "outreach"
    ]
  },
  {
    "id": "instantly-ai",
    "nome": "Instantly.ai Cold Email",
    "categoria": "Marketing & Vendas",
    "descricao": "Escale campanhas de e-mails de prospecção com aquecimento ilimitado de contas e envio distribuído.",
    "url": "https://app.instantly.ai",
    "icone": "https://www.google.com/s2/favicons?domain=instantly.ai&sz=128",
    "tags": [
      "instantly-ai",
      "instantly.ai cold email",
      "instantly",
      "cold email",
      "warmup",
      "prospecção"
    ]
  },
  {
    "id": "smartlead-ai",
    "nome": "Smartlead.ai Outreach",
    "categoria": "Marketing & Vendas",
    "descricao": "Infraestrutura de envio de cold e-mails com caixas de correio ilimitadas e rotação de IPs.",
    "url": "https://app.smartlead.ai",
    "icone": "https://www.google.com/s2/favicons?domain=smartlead.ai&sz=128",
    "tags": [
      "smartlead-ai",
      "smartlead.ai outreach",
      "smartlead",
      "cold email",
      "outreach",
      "vendas"
    ]
  },
  {
    "id": "phantombuster",
    "nome": "PhantomBuster Lead Scraping",
    "categoria": "Marketing & Vendas",
    "descricao": "Extraia leads qualificados e automatize ações no LinkedIn, Twitter e Instagram sem código.",
    "url": "https://phantombuster.com",
    "icone": "https://www.google.com/s2/favicons?domain=phantombuster.com&sz=128",
    "tags": [
      "phantombuster",
      "phantombuster lead scraping",
      "scraping",
      "leads",
      "linkedin",
      "automação"
    ]
  },
  {
    "id": "wappalyzer",
    "nome": "Wappalyzer Tech Lookup",
    "categoria": "Marketing & Vendas",
    "descricao": "Identifique as tecnologias, linguagens, frameworks e ferramentas que qualquer site utiliza.",
    "url": "https://www.wappalyzer.com",
    "icone": "https://www.google.com/s2/favicons?domain=wappalyzer.com&sz=128",
    "tags": [
      "wappalyzer",
      "wappalyzer tech lookup",
      "tecnologias",
      "detector",
      "leads"
    ]
  },
  {
    "id": "builtwith",
    "nome": "BuiltWith Technology Trends",
    "categoria": "Marketing & Vendas",
    "descricao": "Descubra o perfil tecnológico de sites da internet para encontrar prospects de tecnologia.",
    "url": "https://builtwith.com",
    "icone": "https://www.google.com/s2/favicons?domain=builtwith.com&sz=128",
    "tags": [
      "builtwith",
      "builtwith technology trends",
      "tecnologias",
      "inteligência",
      "vendas"
    ]
  },
  {
    "id": "clearbit",
    "nome": "Clearbit by HubSpot",
    "categoria": "Marketing & Vendas",
    "descricao": "Enriquecimento em tempo real de dados de empresas e contatos para personalizar vendas e marketing.",
    "url": "https://clearbit.com",
    "icone": "https://www.google.com/s2/favicons?domain=clearbit.com&sz=128",
    "tags": [
      "clearbit",
      "clearbit by hubspot",
      "hubspot",
      "enriquecimento",
      "dados"
    ]
  },
  {
    "id": "cognism",
    "nome": "Cognism B2B Sales Intelligence",
    "categoria": "Marketing & Vendas",
    "descricao": "Dados de contato B2B móveis verificados em conformidade rigorosa com leis de privacidade (LGPD/GDPR).",
    "url": "https://www.cognism.com",
    "icone": "https://www.google.com/s2/favicons?domain=cognism.com&sz=128",
    "tags": [
      "cognism",
      "cognism b2b sales intelligence",
      "b2b",
      "leads",
      "telefones"
    ]
  },
  {
    "id": "leadfeeder",
    "nome": "Leadfeeder by Dealfront",
    "categoria": "Marketing & Vendas",
    "descricao": "Descubra quais empresas estão visitando seu site mesmo que elas não preencham nenhum formulário.",
    "url": "https://app.leadfeeder.com",
    "icone": "https://www.google.com/s2/favicons?domain=leadfeeder.com&sz=128",
    "tags": [
      "leadfeeder",
      "leadfeeder by dealfront",
      "visitantes",
      "b2b",
      "leads"
    ]
  },
  {
    "id": "freeplane",
    "nome": "Freeplane Mind Mapping",
    "categoria": "Produtividade & Documentos",
    "descricao": "Software livre e poderoso para criação de mapas mentais, organização de ideias e análise de conhecimento.",
    "url": "https://www.freeplane.org",
    "icone": "https://www.google.com/s2/favicons?domain=freeplane.org&sz=128",
    "tags": [
      "freeplane",
      "freeplane mind mapping",
      "mapas mentais",
      "conhecimento"
    ]
  },
  {
    "id": "xmind-app",
    "nome": "Xmind Mind Mapping",
    "categoria": "Produtividade & Documentos",
    "descricao": "A ferramenta líder para estruturar mapas mentais, diagramas espinha de peixe e organogramas visuais.",
    "url": "https://xmind.app",
    "icone": "https://www.google.com/s2/favicons?domain=xmind.app&sz=128",
    "tags": [
      "xmind-app",
      "xmind mind mapping",
      "xmind",
      "mapas mentais",
      "brainstorming",
      "diagramas"
    ]
  },
  {
    "id": "mindmeister",
    "nome": "MindMeister Online",
    "categoria": "Produtividade & Documentos",
    "descricao": "Mapas mentais colaborativos online para planejar projetos e compartilhar sessões de brainstorming.",
    "url": "https://www.mindmeister.com",
    "icone": "https://www.google.com/s2/favicons?domain=mindmeister.com&sz=128",
    "tags": [
      "mindmeister",
      "mindmeister online",
      "mapas mentais",
      "colaborativo"
    ]
  },
  {
    "id": "simplenote",
    "nome": "Simplenote by Automattic",
    "categoria": "Produtividade & Documentos",
    "descricao": "A maneira mais rápida e descomplicada de manter notas simples sincronizadas em todos os seus aparelhos.",
    "url": "https://simplenote.com",
    "icone": "https://www.google.com/s2/favicons?domain=simplenote.com&sz=128",
    "tags": [
      "simplenote",
      "simplenote by automattic",
      "notas",
      "automattic",
      "simples"
    ]
  },
  {
    "id": "standard-notes",
    "nome": "Standard Notes Encrypted",
    "categoria": "Produtividade & Documentos",
    "descricao": "Aplicativo de notas ultrasseguro com criptografia de ponta a ponta e histórico de revisões completo.",
    "url": "https://standardnotes.com",
    "icone": "https://www.google.com/s2/favicons?domain=standardnotes.com&sz=128",
    "tags": [
      "standard-notes",
      "standard notes encrypted",
      "standard notes",
      "criptografia",
      "segurança",
      "notas"
    ]
  },
  {
    "id": "joplin-notes",
    "nome": "Joplin Open Source Notes",
    "categoria": "Produtividade & Documentos",
    "descricao": "Aplicativo de notas e tarefas open-source com suporte total a Markdown e sincronização segura com E2EE.",
    "url": "https://joplinapp.org",
    "icone": "https://www.google.com/s2/favicons?domain=joplinapp.org&sz=128",
    "tags": [
      "joplin-notes",
      "joplin open source notes",
      "joplin",
      "markdown",
      "open-source",
      "notas"
    ]
  },
  {
    "id": "trilium-notes",
    "nome": "Trilium Notes Knowledge",
    "categoria": "Produtividade & Documentos",
    "descricao": "Base de conhecimento pessoal hierárquica construída para gerenciar grandes volumes de informações.",
    "url": "https://github.com/zadam/trilium",
    "icone": "https://www.google.com/s2/favicons?domain=github.com&sz=128",
    "tags": [
      "trilium-notes",
      "trilium notes knowledge",
      "trilium",
      "notas",
      "hierarquia",
      "conhecimento"
    ]
  },
  {
    "id": "affine-pro",
    "nome": "AFFiNE All-in-One Workspace",
    "categoria": "Produtividade & Documentos",
    "descricao": "A alternativa open-source que une o poder do Notion com a flexibilidade visual do Miro em um único app.",
    "url": "https://affine.pro",
    "icone": "https://www.google.com/s2/favicons?domain=affine.pro&sz=128",
    "tags": [
      "affine-pro",
      "affine all-in-one workspace",
      "affine",
      "notion",
      "miro",
      "open-source",
      "workspace"
    ]
  },
  {
    "id": "appflowy",
    "nome": "AppFlowy Open Source",
    "categoria": "Produtividade & Documentos",
    "descricao": "Espaço de trabalho de dados seguro e aberto onde você controla totalmente seus dados sem dependência de terceiros.",
    "url": "https://appflowy.io",
    "icone": "https://www.google.com/s2/favicons?domain=appflowy.io&sz=128",
    "tags": [
      "appflowy",
      "appflowy open source",
      "notion",
      "open-source",
      "privacidade"
    ]
  },
  {
    "id": "anytype",
    "nome": "Anytype Decentralized Notes",
    "categoria": "Produtividade & Documentos",
    "descricao": "O sistema operacional pessoal descentralizado local-first para construir seu arquivo digital privado.",
    "url": "https://anytype.io",
    "icone": "https://www.google.com/s2/favicons?domain=anytype.io&sz=128",
    "tags": [
      "anytype",
      "anytype decentralized notes",
      "local-first",
      "privacidade",
      "notas"
    ]
  },
  {
    "id": "vectr-editor",
    "nome": "Vectr Free Vector Editor",
    "categoria": "Design & Criatividade",
    "descricao": "Software gráfico vetorial simples e poderoso no navegador para criar logotipos e ícones sem custo.",
    "url": "https://vectr.com",
    "icone": "https://www.google.com/s2/favicons?domain=vectr.com&sz=128",
    "tags": [
      "vectr-editor",
      "vectr free vector editor",
      "vectr",
      "vetores",
      "editor",
      "grátis"
    ]
  },
  {
    "id": "boxysvg",
    "nome": "Boxy SVG Editor",
    "categoria": "Design & Criatividade",
    "descricao": "O editor de gráficos vetoriais escaláveis focado no padrão web moderno para desenvolvedores e designers.",
    "url": "https://boxy-svg.com",
    "icone": "https://www.google.com/s2/favicons?domain=boxy-svg.com&sz=128",
    "tags": [
      "boxysvg",
      "boxy svg editor",
      "boxy svg",
      "svg",
      "editor",
      "vetorial"
    ]
  },
  {
    "id": "lunacy-icons8",
    "nome": "Lunacy Design Software",
    "categoria": "Design & Criatividade",
    "descricao": "Software nativo gratuito de design de interface com ativos integrados (fotos, ícones e ilustrações).",
    "url": "https://icons8.com/lunacy",
    "icone": "https://www.google.com/s2/favicons?domain=icons8.com&sz=128",
    "tags": [
      "lunacy-icons8",
      "lunacy design software",
      "lunacy",
      "icons8",
      "sketch",
      "design",
      "ui"
    ]
  },
  {
    "id": "gravit-designer",
    "nome": "Corel Vector (ex-Gravit)",
    "categoria": "Design & Criatividade",
    "descricao": "Aplicativo profissional de ilustração vetorial que funciona em qualquer sistema operacional e na web.",
    "url": "https://www.designer.io",
    "icone": "https://www.google.com/s2/favicons?domain=designer.io&sz=128",
    "tags": [
      "gravit-designer",
      "corel vector (ex-gravit)",
      "corel",
      "gravit",
      "vetorial",
      "ilustração"
    ]
  },
  {
    "id": "pixlr-editor",
    "nome": "Pixlr Photo Editor",
    "categoria": "Design & Criatividade",
    "descricao": "Edição de fotos profissional e design de modelos gráficos diretamente no seu navegador com IA.",
    "url": "https://pixlr.com",
    "icone": "https://www.google.com/s2/favicons?domain=pixlr.com&sz=128",
    "tags": [
      "pixlr-editor",
      "pixlr photo editor",
      "pixlr",
      "fotos",
      "edição",
      "efeitos"
    ]
  },
  {
    "id": "fotor-editor",
    "nome": "Fotor Online Photo Editor",
    "categoria": "Design & Criatividade",
    "descricao": "Crie colagens, aprimore fotos com 1 clique e gere imagens a partir de texto com inteligência artificial.",
    "url": "https://www.fotor.com",
    "icone": "https://www.google.com/s2/favicons?domain=fotor.com&sz=128",
    "tags": [
      "fotor-editor",
      "fotor online photo editor",
      "fotor",
      "fotos",
      "colagem",
      "design"
    ]
  },
  {
    "id": "befunky",
    "nome": "BeFunky Photo Studio",
    "categoria": "Design & Criatividade",
    "descricao": "Editor de fotos fácil de usar com efeitos criativos, criador de colagens e templates gráficos.",
    "url": "https://www.befunky.com",
    "icone": "https://www.google.com/s2/favicons?domain=befunky.com&sz=128",
    "tags": [
      "befunky",
      "befunky photo studio",
      "fotos",
      "efeitos",
      "colagens"
    ]
  },
  {
    "id": "polarr-editor",
    "nome": "Polarr Photo Filters",
    "categoria": "Design & Criatividade",
    "descricao": "Crie seus próprios estilos e filtros estéticos profissionais com ferramentas avançadas de cores.",
    "url": "https://photo.polarr.com",
    "icone": "https://www.google.com/s2/favicons?domain=polarr.com&sz=128",
    "tags": [
      "polarr-editor",
      "polarr photo filters",
      "polarr",
      "filtros",
      "cores",
      "edição"
    ]
  },
  {
    "id": "vecteezy",
    "nome": "Vecteezy Free Vectors",
    "categoria": "Design & Criatividade",
    "descricao": "Comunidade de recursos criativos com milhões de vetores, fotos em alta e vídeos livres de royalties.",
    "url": "https://www.vecteezy.com",
    "icone": "https://www.google.com/s2/favicons?domain=vecteezy.com&sz=128",
    "tags": [
      "vecteezy",
      "vecteezy free vectors",
      "vetores",
      "artes",
      "fotos"
    ]
  },
  {
    "id": "rawpixel",
    "nome": "Rawpixel Creative Resources",
    "categoria": "Design & Criatividade",
    "descricao": "Coleções públicas de design de alto nível, artes históricas de domínio público e mockups PSD.",
    "url": "https://www.rawpixel.com",
    "icone": "https://www.google.com/s2/favicons?domain=rawpixel.com&sz=128",
    "tags": [
      "rawpixel",
      "rawpixel creative resources",
      "design",
      "mockups",
      "domínio público"
    ]
  },
  {
    "id": "authy-twilio",
    "nome": "Twilio Authy Authenticator",
    "categoria": "Segurança & Senhas",
    "descricao": "O aplicativo de autenticação de dois fatores (2FA) com sincronização em nuvem e backup seguro.",
    "url": "https://authy.com",
    "icone": "https://www.google.com/s2/favicons?domain=authy.com&sz=128",
    "tags": [
      "authy-twilio",
      "twilio authy authenticator",
      "authy",
      "2fa",
      "mfa",
      "segurança",
      "tokens"
    ]
  },
  {
    "id": "yubico-yubikey",
    "nome": "Yubico YubiKey Manager",
    "categoria": "Segurança & Senhas",
    "descricao": "A chave de segurança física líder para autenticação sem senhas e proteção máxima contra phishing.",
    "url": "https://www.yubico.com",
    "icone": "https://www.google.com/s2/favicons?domain=yubico.com&sz=128",
    "tags": [
      "yubico-yubikey",
      "yubico yubikey manager",
      "yubico",
      "yubikey",
      "fido2",
      "segurança",
      "phishing"
    ]
  },
  {
    "id": "google-authenticator",
    "nome": "Google Authenticator Hub",
    "categoria": "Segurança & Senhas",
    "descricao": "Gere códigos de verificação em duas etapas no seu dispositivo para proteger todas as suas contas.",
    "url": "https://support.google.com/accounts/answer/1066447",
    "icone": "https://www.google.com/s2/favicons?domain=google.com&sz=128",
    "tags": [
      "google-authenticator",
      "google authenticator hub",
      "google authenticator",
      "2fa",
      "mfa",
      "segurança"
    ]
  },
  {
    "id": "microsoft-authenticator",
    "nome": "Microsoft Authenticator",
    "categoria": "Segurança & Senhas",
    "descricao": "Login sem senha com biometria e aprovações com correspondência numérica no celular.",
    "url": "https://www.microsoft.com/security/mobile-authenticator-app",
    "icone": "https://www.google.com/s2/favicons?domain=microsoft.com&sz=128",
    "tags": [
      "microsoft-authenticator",
      "microsoft authenticator",
      "2fa",
      "sso",
      "mfa"
    ]
  },
  {
    "id": "duo-security",
    "nome": "Cisco Duo Security",
    "categoria": "Segurança & Senhas",
    "descricao": "Autenticação multifator simples e segura para empresas com controle de postura dos dispositivos.",
    "url": "https://duo.com",
    "icone": "https://www.google.com/s2/favicons?domain=duo.com&sz=128",
    "tags": [
      "duo-security",
      "cisco duo security",
      "duo",
      "cisco",
      "2fa",
      "mfa",
      "zero trust"
    ]
  },
  {
    "id": "lastpass-vault",
    "nome": "LastPass Personal Vault",
    "categoria": "Segurança & Senhas",
    "descricao": "Guarde suas senhas e notas protegidas e preencha formulários automaticamente na web.",
    "url": "https://lastpass.com",
    "icone": "https://www.google.com/s2/favicons?domain=lastpass.com&sz=128",
    "tags": [
      "lastpass-vault",
      "lastpass personal vault",
      "lastpass",
      "senhas",
      "cofre",
      "preenchimento"
    ]
  },
  {
    "id": "simplelogin",
    "nome": "SimpleLogin by Proton",
    "categoria": "Segurança & Senhas",
    "descricao": "Crie apelidos (aliases) de e-mail descartáveis para proteger seu endereço real de spam e vazamentos.",
    "url": "https://simplelogin.io",
    "icone": "https://www.google.com/s2/favicons?domain=simplelogin.io&sz=128",
    "tags": [
      "simplelogin",
      "simplelogin by proton",
      "aliases",
      "privacidade",
      "email"
    ]
  },
  {
    "id": "anonaddy",
    "nome": "addy.io (ex-AnonAddy)",
    "categoria": "Segurança & Senhas",
    "descricao": "Encaminhador de e-mail anônimo open-source para gerar aliases ilimitados e proteger sua identidade.",
    "url": "https://addy.io",
    "icone": "https://www.google.com/s2/favicons?domain=addy.io&sz=128",
    "tags": [
      "anonaddy",
      "addy.io (ex-anonaddy)",
      "addy",
      "aliases",
      "privacidade"
    ]
  },
  {
    "id": "firefox-relay",
    "nome": "Firefox Relay by Mozilla",
    "categoria": "Segurança & Senhas",
    "descricao": "Gere máscaras de e-mail e números de telefone com facilidade para se cadastrar na web sem ser rastreado.",
    "url": "https://relay.firefox.com",
    "icone": "https://www.google.com/s2/favicons?domain=firefox.com&sz=128",
    "tags": [
      "firefox-relay",
      "firefox relay by mozilla",
      "firefox relay",
      "mozilla",
      "máscara",
      "privacidade"
    ]
  },
  {
    "id": "cloudflare-dns-portal",
    "nome": "Cloudflare DNS Management",
    "categoria": "Nuvem & Infraestrutura",
    "descricao": "O serviço de DNS autoritativo mais rápido do mundo com proteção DDoS ilimitada incluída.",
    "url": "https://dash.cloudflare.com",
    "icone": "https://www.google.com/s2/favicons?domain=cloudflare.com&sz=128",
    "tags": [
      "cloudflare-dns-portal",
      "cloudflare dns management",
      "cloudflare",
      "dns",
      "ddos",
      "segurança"
    ]
  },
  {
    "id": "route53-aws",
    "nome": "Amazon Route 53 DNS",
    "categoria": "Nuvem & Infraestrutura",
    "descricao": "Serviço em nuvem de DNS escalável e de altíssima disponibilidade com roteamento baseado em latência.",
    "url": "https://aws.amazon.com/route53",
    "icone": "https://www.google.com/s2/favicons?domain=amazon.com&sz=128",
    "tags": [
      "route53-aws",
      "amazon route 53 dns",
      "route53",
      "aws",
      "dns",
      "roteamento"
    ]
  },
  {
    "id": "azure-dns",
    "nome": "Microsoft Azure DNS",
    "categoria": "Nuvem & Infraestrutura",
    "descricao": "Hospede suas zonas de domínio de DNS no Microsoft Azure com resolução global ultrarrápida.",
    "url": "https://azure.microsoft.com/products/dns",
    "icone": "https://www.google.com/s2/favicons?domain=microsoft.com&sz=128",
    "tags": [
      "azure-dns",
      "microsoft azure dns",
      "azure",
      "dns",
      "zonas",
      "microsoft"
    ]
  },
  {
    "id": "google-cloud-dns",
    "nome": "Google Cloud DNS",
    "categoria": "Nuvem & Infraestrutura",
    "descricao": "Serviço de DNS elástico e de baixa latência executado na mesma infraestrutura confiável do Google.",
    "url": "https://cloud.google.com/dns",
    "icone": "https://www.google.com/s2/favicons?domain=google.com&sz=128",
    "tags": [
      "google-cloud-dns",
      "google cloud dns",
      "google",
      "dns",
      "anycast",
      "nuvem"
    ]
  },
  {
    "id": "dnsmadeeasy",
    "nome": "DNS Made Easy",
    "categoria": "Nuvem & Infraestrutura",
    "descricao": "Serviço corporativo líder em tempo de atividade contínuo e failover automático de DNS.",
    "url": "https://dnsmadeeasy.com",
    "icone": "https://www.google.com/s2/favicons?domain=dnsmadeeasy.com&sz=128",
    "tags": [
      "dnsmadeeasy",
      "dns made easy",
      "failover",
      "dns",
      "uptime"
    ]
  },
  {
    "id": "ns1-ibm",
    "nome": "IBM NS1 Connect",
    "categoria": "Nuvem & Infraestrutura",
    "descricao": "Gerenciamento inteligente de tráfego de DNS com decisões de roteamento em nível de aplicação.",
    "url": "https://ns1.com",
    "icone": "https://www.google.com/s2/favicons?domain=ns1.com&sz=128",
    "tags": [
      "ns1-ibm",
      "ibm ns1 connect",
      "ns1",
      "ibm",
      "dns",
      "tráfego"
    ]
  },
  {
    "id": "namecheap",
    "nome": "Namecheap Domain Registrar",
    "categoria": "Nuvem & Infraestrutura",
    "descricao": "Registro acessível de nomes de domínios, certificados de segurança SSL e hospedagem compartilhada.",
    "url": "https://www.namecheap.com",
    "icone": "https://www.google.com/s2/favicons?domain=namecheap.com&sz=128",
    "tags": [
      "namecheap",
      "namecheap domain registrar",
      "domínios",
      "registro",
      "ssl"
    ]
  },
  {
    "id": "porkbun",
    "nome": "Porkbun Registrar",
    "categoria": "Nuvem & Infraestrutura",
    "descricao": "O registrador de domínios com preços mais justos, renovação transparente e certificados SSL gratuitos.",
    "url": "https://porkbun.com",
    "icone": "https://www.google.com/s2/favicons?domain=porkbun.com&sz=128",
    "tags": [
      "porkbun",
      "porkbun registrar",
      "domínios",
      "registro",
      "barato"
    ]
  },
  {
    "id": "godaddy-portal",
    "nome": "GoDaddy Domain Portal",
    "categoria": "Nuvem & Infraestrutura",
    "descricao": "A maior plataforma de registro de domínios da web para comprar endereços e marcas na internet.",
    "url": "https://account.godaddy.com",
    "icone": "https://www.google.com/s2/favicons?domain=godaddy.com&sz=128",
    "tags": [
      "godaddy-portal",
      "godaddy domain portal",
      "godaddy",
      "domínios",
      "registro",
      "hospedagem"
    ]
  },
  {
    "id": "hostgator-portal",
    "nome": "HostGator Portal do Cliente",
    "categoria": "Nuvem & Infraestrutura",
    "descricao": "Acesso à hospedagem de sites compartilhada, servidores dedicados e registro de domínios.",
    "url": "https://financeiro.hostgator.com.br",
    "icone": "https://www.google.com/s2/favicons?domain=hostgator.com.br&sz=128",
    "tags": [
      "hostgator-portal",
      "hostgator portal do cliente",
      "hostgator",
      "hospedagem",
      "cpanel",
      "domínios"
    ]
  },
  {
    "id": "locaweb-painel",
    "nome": "Locaweb Central do Cliente",
    "categoria": "Nuvem & Infraestrutura",
    "descricao": "A maior empresa brasileira de hospedagem de sites, cloud servers e serviços de e-mail corporativo.",
    "url": "https://centraldocliente.locaweb.com.br",
    "icone": "https://www.google.com/s2/favicons?domain=locaweb.com.br&sz=128",
    "tags": [
      "locaweb-painel",
      "locaweb central do cliente",
      "locaweb",
      "hospedagem",
      "brasil",
      "cloud"
    ]
  },
  {
    "id": "kinghost-painel",
    "nome": "KingHost Painel de Controle",
    "categoria": "Nuvem & Infraestrutura",
    "descricao": "Provedor nacional de hospedagem em nuvem, bancos de dados e e-mails profissionais.",
    "url": "https://painel.kinghost.com.br",
    "icone": "https://www.google.com/s2/favicons?domain=kinghost.com.br&sz=128",
    "tags": [
      "kinghost-painel",
      "kinghost painel de controle",
      "kinghost",
      "hospedagem",
      "painel",
      "brasil"
    ]
  },
  {
    "id": "umbler-cloud",
    "nome": "Umbler Cloud Hosting",
    "categoria": "Nuvem & Infraestrutura",
    "descricao": "Hospedagem em contêineres sob demanda com precificação por hora para agências e desenvolvedores.",
    "url": "https://app.umbler.com",
    "icone": "https://www.google.com/s2/favicons?domain=umbler.com&sz=128",
    "tags": [
      "umbler-cloud",
      "umbler cloud hosting",
      "umbler",
      "hospedagem",
      "agências",
      "cloud"
    ]
  },
  {
    "id": "hostinger-hpanel",
    "nome": "Hostinger hPanel",
    "categoria": "Nuvem & Infraestrutura",
    "descricao": "Painel de hospedagem web simplificado com servidores LiteSpeed de alta velocidade e suporte 24/7.",
    "url": "https://hpanel.hostinger.com",
    "icone": "https://www.google.com/s2/favicons?domain=hostinger.com&sz=128",
    "tags": [
      "hostinger-hpanel",
      "hostinger hpanel",
      "hostinger",
      "hpanel",
      "hospedagem",
      "litespeed"
    ]
  },
  {
    "id": "siteground",
    "nome": "SiteGround User Area",
    "categoria": "Nuvem & Infraestrutura",
    "descricao": "Hospedagem recomendada de WordPress na infraestrutura do Google Cloud com cache inteligente.",
    "url": "https://my.siteground.com",
    "icone": "https://www.google.com/s2/favicons?domain=siteground.com&sz=128",
    "tags": [
      "siteground",
      "siteground user area",
      "wordpress",
      "hospedagem",
      "google cloud"
    ]
  },
  {
    "id": "neon-database",
    "nome": "Neon Serverless Postgres Console",
    "categoria": "Bancos de Dados & Analytics",
    "descricao": "PostgreSQL moderno na nuvem que escala a zero quando ocioso e permite ramificação instantânea.",
    "url": "https://console.neon.tech",
    "icone": "https://www.google.com/s2/favicons?domain=neon.tech&sz=128",
    "tags": [
      "neon-database",
      "neon serverless postgres console",
      "neon",
      "postgres",
      "serverless",
      "branching"
    ]
  },
  {
    "id": "turso-database",
    "nome": "Turso libSQL Cloud",
    "categoria": "Bancos de Dados & Analytics",
    "descricao": "Bancos de dados leves distribuídos globalmente baseados em libSQL para aplicações móveis e edge.",
    "url": "https://turso.tech/app",
    "icone": "https://www.google.com/s2/favicons?domain=turso.tech&sz=128",
    "tags": [
      "turso-database",
      "turso libsql cloud",
      "turso",
      "sqlite",
      "libsql",
      "edge"
    ]
  },
  {
    "id": "planetscale-db",
    "nome": "PlanetScale Database Console",
    "categoria": "Bancos de Dados & Analytics",
    "descricao": "Banco de dados MySQL de hiperescala construído sobre Vitess usado pelas maiores empresas do mundo.",
    "url": "https://app.planetscale.com",
    "icone": "https://www.google.com/s2/favicons?domain=planetscale.com&sz=128",
    "tags": [
      "planetscale-db",
      "planetscale database console",
      "planetscale",
      "vitess",
      "mysql",
      "escala"
    ]
  },
  {
    "id": "chdb-io",
    "nome": "chDB In-process ClickHouse",
    "categoria": "Bancos de Dados & Analytics",
    "descricao": "Motor de processamento analítico ClickHouse embutido para Python e Node.js sem servidores externos.",
    "url": "https://chdb.io",
    "icone": "https://www.google.com/s2/favicons?domain=chdb.io&sz=128",
    "tags": [
      "chdb-io",
      "chdb in-process clickhouse",
      "chdb",
      "clickhouse",
      "olap",
      "embutido"
    ]
  },
  {
    "id": "singlestore",
    "nome": "SingleStore Distributed SQL",
    "categoria": "Bancos de Dados & Analytics",
    "descricao": "Banco de dados unificado de processamento transacional e analítico (HTAP) em memória e disco.",
    "url": "https://www.singlestore.com",
    "icone": "https://www.google.com/s2/favicons?domain=singlestore.com&sz=128",
    "tags": [
      "singlestore",
      "singlestore distributed sql",
      "htap",
      "sql",
      "memória"
    ]
  },
  {
    "id": "hasura-ddn",
    "nome": "Hasura Data Delivery Network",
    "categoria": "Bancos de Dados & Analytics",
    "descricao": "Rede de entrega de dados GraphQL federada para conectar microsserviços e bancos de dados corporativos.",
    "url": "https://hasura.io/ddn",
    "icone": "https://www.google.com/s2/favicons?domain=hasura.io&sz=128",
    "tags": [
      "hasura-ddn",
      "hasura data delivery network",
      "hasura",
      "graphql",
      "ddn",
      "federação"
    ]
  },
  {
    "id": "postgrest-org",
    "nome": "PostgREST Automatic REST",
    "categoria": "Bancos de Dados & Analytics",
    "descricao": "Servidor web autônomo que transforma qualquer banco de dados PostgreSQL em uma API RESTful instantânea.",
    "url": "https://postgrest.org",
    "icone": "https://www.google.com/s2/favicons?domain=postgrest.org&sz=128",
    "tags": [
      "postgrest-org",
      "postgrest automatic rest",
      "postgrest",
      "postgres",
      "rest",
      "api"
    ]
  },
  {
    "id": "prisma-orm",
    "nome": "Prisma Studio & Accelerate",
    "categoria": "Bancos de Dados & Analytics",
    "descricao": "ORM de nova geração para Node.js e TypeScript com visualizador gráfico de dados Prisma Studio.",
    "url": "https://www.prisma.io",
    "icone": "https://www.google.com/s2/favicons?domain=prisma.io&sz=128",
    "tags": [
      "prisma-orm",
      "prisma studio & accelerate",
      "prisma",
      "orm",
      "typescript",
      "studio"
    ]
  },
  {
    "id": "drizzle-orm",
    "nome": "Drizzle Studio ORM",
    "categoria": "Bancos de Dados & Analytics",
    "descricao": "ORM TypeScript ultraleve com execução direta de SQL puro e navegador de tabelas Drizzle Studio.",
    "url": "https://orm.drizzle.team",
    "icone": "https://www.google.com/s2/favicons?domain=drizzle.team&sz=128",
    "tags": [
      "drizzle-orm",
      "drizzle studio orm",
      "drizzle",
      "orm",
      "typescript",
      "studio"
    ]
  },
  {
    "id": "typeorm-io",
    "nome": "TypeORM Documentation",
    "categoria": "Bancos de Dados & Analytics",
    "descricao": "ORM clássico para TypeScript e JavaScript com suporte a padrões ActiveRecord e DataMapper.",
    "url": "https://typeorm.io",
    "icone": "https://www.google.com/s2/favicons?domain=typeorm.io&sz=128",
    "tags": [
      "typeorm-io",
      "typeorm documentation",
      "typeorm",
      "orm",
      "typescript",
      "sql"
    ]
  },
  {
    "id": "jsonlint",
    "nome": "JSONLint Validator",
    "categoria": "Desenvolvimento & APIs",
    "descricao": "O validador e formatador de JSON original e confiável para verificar sintaxes com mensagens claras de erro.",
    "url": "https://jsonlint.com",
    "icone": "https://www.google.com/s2/favicons?domain=jsonlint.com&sz=128",
    "tags": [
      "jsonlint",
      "jsonlint validator",
      "json",
      "validador",
      "formatador"
    ]
  },
  {
    "id": "transform-tools",
    "nome": "Transform.tools Converters",
    "categoria": "Desenvolvimento & APIs",
    "descricao": "Converta instantaneamente código: JSON para TypeScript, HTML para JSX, SVG para React e CSS para Tailwind.",
    "url": "https://transform.tools",
    "icone": "https://www.google.com/s2/favicons?domain=transform.tools&sz=128",
    "tags": [
      "transform-tools",
      "transform.tools converters",
      "transform",
      "typescript",
      "jsx",
      "tailwind",
      "conversor"
    ]
  },
  {
    "id": "svgr-playground",
    "nome": "SVGR Playground",
    "categoria": "Desenvolvimento & APIs",
    "descricao": "Transforme ícones e ilustrações vetoriais SVG em componentes React reutilizáveis com facilidade.",
    "url": "https://react-svgr.com/playground",
    "icone": "https://www.google.com/s2/favicons?domain=react-svgr.com&sz=128",
    "tags": [
      "svgr-playground",
      "svgr playground",
      "svgr",
      "svg",
      "react",
      "componentes"
    ]
  },
  {
    "id": "base64-decode",
    "nome": "Base64 Decode & Encode",
    "categoria": "Desenvolvimento & APIs",
    "descricao": "Codifique e decodifique textos, senhas e arquivos binários no padrão Base64 de forma segura no navegador.",
    "url": "https://www.base64decode.org",
    "icone": "https://www.google.com/s2/favicons?domain=base64decode.org&sz=128",
    "tags": [
      "base64-decode",
      "base64 decode & encode",
      "base64",
      "encode",
      "decode",
      "binário"
    ]
  },
  {
    "id": "epoch-converter",
    "nome": "Epoch & Unix Timestamp Converter",
    "categoria": "Desenvolvimento & APIs",
    "descricao": "Converta timestamps Unix em segundos ou milissegundos para datas legíveis de qualquer fuso horário.",
    "url": "https://www.epochconverter.com",
    "icone": "https://www.google.com/s2/favicons?domain=epochconverter.com&sz=128",
    "tags": [
      "epoch-converter",
      "epoch & unix timestamp converter",
      "epoch",
      "timestamp",
      "unix",
      "datas"
    ]
  },
  {
    "id": "webhook-site",
    "nome": "Webhook.site Test URLs",
    "categoria": "Desenvolvimento & APIs",
    "descricao": "Gere uma URL exclusiva instantânea para inspecionar, testar e registrar requisições de webhooks recebidas.",
    "url": "https://webhook.site",
    "icone": "https://www.google.com/s2/favicons?domain=webhook.site&sz=128",
    "tags": [
      "webhook-site",
      "webhook.site test urls",
      "webhook",
      "teste",
      "inspeção",
      "http"
    ]
  },
  {
    "id": "requestbin",
    "nome": "RequestBin by Pipedream",
    "categoria": "Desenvolvimento & APIs",
    "descricao": "Inspecione e capture chamadas de webhooks e eventos HTTP em tempo real sem configurar servidores.",
    "url": "https://pipedream.com/requestbin",
    "icone": "https://www.google.com/s2/favicons?domain=pipedream.com&sz=128",
    "tags": [
      "requestbin",
      "requestbin by pipedream",
      "webhooks",
      "http",
      "debug"
    ]
  },
  {
    "id": "httpbin-org",
    "nome": "httpbin HTTP Testing Service",
    "categoria": "Desenvolvimento & APIs",
    "descricao": "Serviço de teste para requisições e respostas HTTP (GET, POST, headers, status codes e cookies).",
    "url": "https://httpbin.org",
    "icone": "https://www.google.com/s2/favicons?domain=httpbin.org&sz=128",
    "tags": [
      "httpbin-org",
      "httpbin http testing service",
      "httpbin",
      "http",
      "testes",
      "api"
    ]
  },
  {
    "id": "readme-com",
    "nome": "ReadMe Interactive Developer Hubs",
    "categoria": "Desenvolvimento & APIs",
    "descricao": "Transforme suas especificações OpenAPI em portais de desenvolvedor interativos e documentações atraentes.",
    "url": "https://readme.com",
    "icone": "https://www.google.com/s2/favicons?domain=readme.com&sz=128",
    "tags": [
      "readme-com",
      "readme interactive developer hubs",
      "readme",
      "documentação",
      "api",
      "developer portal"
    ]
  },
  {
    "id": "gitbook",
    "nome": "GitBook Knowledge Base",
    "categoria": "Desenvolvimento & APIs",
    "descricao": "A plataforma de documentação moderna onde equipes técnicas documentam produtos, códigos e processos.",
    "url": "https://www.gitbook.com",
    "icone": "https://www.google.com/s2/favicons?domain=gitbook.com&sz=128",
    "tags": [
      "gitbook",
      "gitbook knowledge base",
      "documentação",
      "wiki",
      "docs"
    ]
  },
  {
    "id": "intercom-inbox",
    "nome": "Intercom Inbox Agent",
    "categoria": "Help Desk & Chamados",
    "descricao": "Caixa de entrada unificada de mensagens onde operadores e bots inteligentes colaboram para resolver chamados.",
    "url": "https://app.intercom.com/a/inbox",
    "icone": "https://www.google.com/s2/favicons?domain=intercom.com&sz=128",
    "tags": [
      "intercom-inbox",
      "intercom inbox agent",
      "intercom",
      "inbox",
      "atendimento",
      "suporte"
    ]
  },
  {
    "id": "gorgias-chat",
    "nome": "Gorgias Omnichannel Chat",
    "categoria": "Help Desk & Chamados",
    "descricao": "Centralize chats do site, directs do Instagram, comentários do Facebook e WhatsApp no mesmo painel.",
    "url": "https://www.gorgias.com",
    "icone": "https://www.google.com/s2/favicons?domain=gorgias.com&sz=128",
    "tags": [
      "gorgias-chat",
      "gorgias omnichannel chat",
      "gorgias",
      "chat",
      "instagram",
      "ecommerce"
    ]
  },
  {
    "id": "tidio-chat",
    "nome": "Tidio Customer Success",
    "categoria": "Help Desk & Chamados",
    "descricao": "Combine chat ao vivo, automação com Lyro AI e suporte multicanal para aumentar as conversões da sua loja.",
    "url": "https://www.tidio.com",
    "icone": "https://www.google.com/s2/favicons?domain=tidio.com&sz=128",
    "tags": [
      "tidio-chat",
      "tidio customer success",
      "tidio",
      "chat",
      "lyro",
      "ia",
      "conversão"
    ]
  },
  {
    "id": "smartsupp",
    "nome": "Smartsupp Live Chat & Video",
    "categoria": "Help Desk & Chamados",
    "descricao": "Chat ao vivo com gravações de tela dos visitantes para você ver o que o cliente faz na página antes de comprar.",
    "url": "https://www.smartsupp.com",
    "icone": "https://www.google.com/s2/favicons?domain=smartsupp.com&sz=128",
    "tags": [
      "smartsupp",
      "smartsupp live chat & video",
      "chat",
      "gravação de tela",
      "e-commerce"
    ]
  },
  {
    "id": "livechat-com",
    "nome": "LiveChat Customer Service",
    "categoria": "Help Desk & Chamados",
    "descricao": "Software profissional de atendimento ao cliente online com ferramentas avançadas para atendentes.",
    "url": "https://www.livechat.com",
    "icone": "https://www.google.com/s2/favicons?domain=livechat.com&sz=128",
    "tags": [
      "livechat-com",
      "livechat customer service",
      "livechat",
      "atendimento",
      "chat",
      "suporte"
    ]
  },
  {
    "id": "freshchat-freshworks",
    "nome": "Freshchat by Freshworks",
    "categoria": "Help Desk & Chamados",
    "descricao": "Mensagens de suporte e engajamento proativo impulsionadas por IA generativa Freddy.",
    "url": "https://www.freshworks.com/live-chat-software",
    "icone": "https://www.google.com/s2/favicons?domain=freshworks.com&sz=128",
    "tags": [
      "freshchat-freshworks",
      "freshchat by freshworks",
      "freshchat",
      "freshworks",
      "mensagens",
      "chat"
    ]
  },
  {
    "id": "drift-conversational",
    "nome": "Drift by Salesloft",
    "categoria": "Help Desk & Chamados",
    "descricao": "Marketing e vendas conversacionais com bots que agendam reuniões automaticamente no site.",
    "url": "https://www.drift.com",
    "icone": "https://www.google.com/s2/favicons?domain=drift.com&sz=128",
    "tags": [
      "drift-conversational",
      "drift by salesloft",
      "drift",
      "salesloft",
      "conversacional",
      "bots"
    ]
  },
  {
    "id": "qualified-pipeline",
    "nome": "Qualified Pipeline Cloud",
    "categoria": "Help Desk & Chamados",
    "descricao": "Identifique contas estratégicas navegando no site e inicie conversas por vídeo e chat na hora.",
    "url": "https://www.qualified.com",
    "icone": "https://www.google.com/s2/favicons?domain=qualified.com&sz=128",
    "tags": [
      "qualified-pipeline",
      "qualified pipeline cloud",
      "qualified",
      "abm",
      "pipeline",
      "vendas"
    ]
  },
  {
    "id": "chilipiper",
    "nome": "Chili Piper Inbound Lead",
    "categoria": "Help Desk & Chamados",
    "descricao": "Roteamento instantâneo de leads recebidos em formulários para reuniões confirmadas na agenda do vendedor.",
    "url": "https://www.chilipiper.com",
    "icone": "https://www.google.com/s2/favicons?domain=chilipiper.com&sz=128",
    "tags": [
      "chilipiper",
      "chili piper inbound lead",
      "chili piper",
      "agendamento",
      "leads",
      "inbound"
    ]
  },
  {
    "id": "calendly-routing",
    "nome": "Calendly Routing Forms",
    "categoria": "Help Desk & Chamados",
    "descricao": "Qualifique e encaminhe visitantes diretamente para a pessoa ou equipe certa da sua empresa.",
    "url": "https://calendly.com",
    "icone": "https://www.google.com/s2/favicons?domain=calendly.com&sz=128",
    "tags": [
      "calendly-routing",
      "calendly routing forms",
      "calendly",
      "roteamento",
      "reuniões",
      "vendas"
    ]
  },
  {
    "id": "ticket-log",
    "nome": "Ticket Log Gestão de Frotas",
    "categoria": "Administração & Finanças",
    "descricao": "Controle de abastecimento de veículos, manutenção de frotas e telemetria automotiva da Edenred.",
    "url": "https://www.ticketlog.com.br",
    "icone": "https://www.google.com/s2/favicons?domain=ticketlog.com.br&sz=128",
    "tags": [
      "ticket-log",
      "ticket log gestão de frotas",
      "ticket log",
      "frotas",
      "abastecimento",
      "veículos"
    ]
  },
  {
    "id": "ticket-beneficios",
    "nome": "Ticket Benefícios Edenred",
    "categoria": "Administração & Finanças",
    "descricao": "Portal de cartões alimentação, refeição e flexíveis para gestão de benefícios trabalhistas.",
    "url": "https://www.ticket.com.br",
    "icone": "https://www.google.com/s2/favicons?domain=ticket.com.br&sz=128",
    "tags": [
      "ticket-beneficios",
      "ticket benefícios edenred",
      "ticket",
      "edenred",
      "alimentação",
      "benefícios"
    ]
  },
  {
    "id": "alelo-empresas",
    "nome": "Alelo Meu Negócio",
    "categoria": "Administração & Finanças",
    "descricao": "Cartões de benefícios, refeição, alimentação e despesas corporativas da bandeira Alelo Elo.",
    "url": "https://www.alelo.com.br/meu-negocio.html",
    "icone": "https://www.google.com/s2/favicons?domain=alelo.com.br&sz=128",
    "tags": [
      "alelo-empresas",
      "alelo meu negócio",
      "alelo",
      "benefícios",
      "alimentação",
      "elo"
    ]
  },
  {
    "id": "sodexo-pluxee",
    "nome": "Pluxee Brasil (ex-Sodexo)",
    "categoria": "Administração & Finanças",
    "descricao": "A marca de benefícios e engajamento do grupo Sodexo para refeição, mobilidade e saúde corporativa.",
    "url": "https://www.pluxee.com.br",
    "icone": "https://www.google.com/s2/favicons?domain=pluxee.com.br&sz=128",
    "tags": [
      "sodexo-pluxee",
      "pluxee brasil (ex-sodexo)",
      "pluxee",
      "sodexo",
      "benefícios",
      "refeição"
    ]
  },
  {
    "id": "vr-beneficios",
    "nome": "VR Benefícios Empresas",
    "categoria": "Administração & Finanças",
    "descricao": "Gestão de benefícios empresariais inteligentes com aceitação nacional em restaurantes e mercados.",
    "url": "https://www.vr.com.br",
    "icone": "https://www.google.com/s2/favicons?domain=vr.com.br&sz=128",
    "tags": [
      "vr-beneficios",
      "vr benefícios empresas",
      "vr",
      "benefícios",
      "refeição",
      "alimentação"
    ]
  },
  {
    "id": "gympass-wellhub",
    "nome": "Wellhub (ex-Gympass) Empresas",
    "categoria": "Administração & Finanças",
    "descricao": "Plataforma corporativa de bem-estar, academias, saúde mental e qualidade de vida para colaboradores.",
    "url": "https://wellhub.com/pt-br",
    "icone": "https://www.google.com/s2/favicons?domain=wellhub.com&sz=128",
    "tags": [
      "gympass-wellhub",
      "wellhub (ex-gympass) empresas",
      "wellhub",
      "gympass",
      "academias",
      "saúde mental",
      "benefícios"
    ]
  },
  {
    "id": "totalpass",
    "nome": "TotalPass Empresas",
    "categoria": "Administração & Finanças",
    "descricao": "Benefício corporativo de acesso às academias Smart Fit, Bio Ritmo e estúdios de treino parceiros.",
    "url": "https://totalpass.com/br",
    "icone": "https://www.google.com/s2/favicons?domain=totalpass.com&sz=128",
    "tags": [
      "totalpass",
      "totalpass empresas",
      "smart fit",
      "academias",
      "benefícios"
    ]
  },
  {
    "id": "beevip-beneficios",
    "nome": "Bee Benefícios Flexíveis",
    "categoria": "Administração & Finanças",
    "descricao": "Cartão multibenefícios sem taxas ocultas com flexibilidade total para equipes em modelo híbrido.",
    "url": "https://www.usebee.com.br",
    "icone": "https://www.google.com/s2/favicons?domain=usebee.com.br&sz=128",
    "tags": [
      "beevip-beneficios",
      "bee benefícios flexíveis",
      "bee",
      "benefícios",
      "flexíveis",
      "rh"
    ]
  },
  {
    "id": "convenia-dp",
    "nome": "Convenia Admissão e Férias",
    "categoria": "Administração & Finanças",
    "descricao": "Centralize todos os dados de colaboradores, assinaturas eletrônicas e holerites em um clique.",
    "url": "https://convenia.com.br",
    "icone": "https://www.google.com/s2/favicons?domain=convenia.com.br&sz=128",
    "tags": [
      "convenia-dp",
      "convenia admissão e férias",
      "convenia",
      "admissão",
      "holerite",
      "dp"
    ]
  },
  {
    "id": "caju-viagens",
    "nome": "Caju Despesas e Viagens",
    "categoria": "Administração & Finanças",
    "descricao": "Gestão unificada de adiantamentos de viagens e prestação de contas com cartões corporativos Caju.",
    "url": "https://www.caju.com.br/despesas",
    "icone": "https://www.google.com/s2/favicons?domain=caju.com.br&sz=128",
    "tags": [
      "caju-viagens",
      "caju despesas e viagens",
      "caju",
      "despesas",
      "viagens",
      "cartões"
    ]
  },
  {
    "id": "ghost-admin",
    "nome": "Ghost Publishing Dashboard",
    "categoria": "Servidores & Web",
    "descricao": "Painel de controle para gerenciar publicações de newsletters, assinantes pagos e membros do site.",
    "url": "https://ghost.org",
    "icone": "https://www.google.com/s2/favicons?domain=ghost.org&sz=128",
    "tags": [
      "ghost-admin",
      "ghost publishing dashboard",
      "ghost",
      "publicação",
      "newsletter",
      "cms"
    ]
  },
  {
    "id": "payload-cms",
    "nome": "Payload Headless CMS",
    "categoria": "Servidores & Web",
    "descricao": "O CMS headless moderno construído nativamente em TypeScript e Next.js com banco de dados próprio.",
    "url": "https://payloadcms.com",
    "icone": "https://www.google.com/s2/favicons?domain=payloadcms.com&sz=128",
    "tags": [
      "payload-cms",
      "payload headless cms",
      "payload",
      "cms",
      "typescript",
      "nextjs"
    ]
  },
  {
    "id": "keystonejs",
    "nome": "KeystoneJS Headless Platform",
    "categoria": "Servidores & Web",
    "descricao": "Framework escalável de backend GraphQL e CMS em TypeScript sobre banco de dados PostgreSQL.",
    "url": "https://keystonejs.com",
    "icone": "https://www.google.com/s2/favicons?domain=keystonejs.com&sz=128",
    "tags": [
      "keystonejs",
      "keystonejs headless platform",
      "keystone",
      "graphql",
      "cms",
      "typescript"
    ]
  },
  {
    "id": "directus-admin",
    "nome": "Directus Control Panel",
    "categoria": "Servidores & Web",
    "descricao": "Painel administrativo modular de dados em tempo real para equipes controlarem qualquer banco de dados relacional.",
    "url": "https://directus.io",
    "icone": "https://www.google.com/s2/favicons?domain=directus.io&sz=128",
    "tags": [
      "directus-admin",
      "directus control panel",
      "directus",
      "painel",
      "banco",
      "dados"
    ]
  },
  {
    "id": "supabase-studio",
    "nome": "Supabase Studio Database",
    "categoria": "Servidores & Web",
    "descricao": "O painel visual no navegador para gerenciar tabelas, triggers, políticas RLS e extensões do Postgres.",
    "url": "https://supabase.com",
    "icone": "https://www.google.com/s2/favicons?domain=supabase.com&sz=128",
    "tags": [
      "supabase-studio",
      "supabase studio database",
      "supabase",
      "studio",
      "postgres",
      "rls"
    ]
  },
  {
    "id": "firebase-studio",
    "nome": "Firebase Console Overview",
    "categoria": "Servidores & Web",
    "descricao": "Supervisione bases de dados Firestore em tempo real, regras de segurança e relatórios de Crashlytics.",
    "url": "https://firebase.google.com",
    "icone": "https://www.google.com/s2/favicons?domain=firebase.google.com&sz=128",
    "tags": [
      "firebase-studio",
      "firebase console overview",
      "firebase",
      "firestore",
      "crashlytics",
      "google"
    ]
  },
  {
    "id": "appwrite-console",
    "nome": "Appwrite Console",
    "categoria": "Servidores & Web",
    "descricao": "Gerenciamento completo de projetos web e mobile: autenticação, banco de dados, storage e funções cloud.",
    "url": "https://appwrite.io",
    "icone": "https://www.google.com/s2/favicons?domain=appwrite.io&sz=128",
    "tags": [
      "appwrite-console",
      "appwrite console",
      "appwrite",
      "console",
      "baas",
      "backend"
    ]
  },
  {
    "id": "carrd-dashboard",
    "nome": "Carrd.co Site Dashboard",
    "categoria": "Servidores & Web",
    "descricao": "Gerencie seus domínios personalizados, formulários de captura e sites responsivos de página única.",
    "url": "https://carrd.co",
    "icone": "https://www.google.com/s2/favicons?domain=carrd.co&sz=128",
    "tags": [
      "carrd-dashboard",
      "carrd.co site dashboard",
      "carrd",
      "one page",
      "sites",
      "domínios"
    ]
  },
  {
    "id": "typedream",
    "nome": "Typedream Site Builder",
    "categoria": "Servidores & Web",
    "descricao": "Crie páginas web e sites bonitos tão facilmente quanto digitar notas em um documento do Notion.",
    "url": "https://typedream.com",
    "icone": "https://www.google.com/s2/favicons?domain=typedream.com&sz=128",
    "tags": [
      "typedream",
      "typedream site builder",
      "notion",
      "sites",
      "no-code"
    ]
  },
  {
    "id": "dorik-builder",
    "nome": "Dorik AI Website Builder",
    "categoria": "Servidores & Web",
    "descricao": "Crie sites modernos, blogs e portais com CMS integrado gerados instantaneamente por inteligência artificial.",
    "url": "https://dorik.com",
    "icone": "https://www.google.com/s2/favicons?domain=dorik.com&sz=128",
    "tags": [
      "dorik-builder",
      "dorik ai website builder",
      "dorik",
      "sites",
      "ia",
      "cms"
    ]
  },
  {
    "id": "framer-dashboard",
    "nome": "Framer Projects Dashboard",
    "categoria": "Servidores & Web",
    "descricao": "Publique páginas web com velocidade extrema globalmente na infraestrutura edge da Amazon.",
    "url": "https://framer.com",
    "icone": "https://www.google.com/s2/favicons?domain=framer.com&sz=128",
    "tags": [
      "framer-dashboard",
      "framer projects dashboard",
      "framer",
      "edge",
      "sites",
      "design"
    ]
  },
  {
    "id": "webflow-dashboard",
    "nome": "Webflow Sites Dashboard",
    "categoria": "Servidores & Web",
    "descricao": "Central de controle para gerenciar publicações de e-commerce, formulários e domínios no Webflow.",
    "url": "https://webflow.com",
    "icone": "https://www.google.com/s2/favicons?domain=webflow.com&sz=128",
    "tags": [
      "webflow-dashboard",
      "webflow sites dashboard",
      "webflow",
      "painel",
      "sites",
      "cms"
    ]
  },
  {
    "id": "wordpress-vip",
    "nome": "WordPress VIP Enterprise",
    "categoria": "Servidores & Web",
    "descricao": "A plataforma de gerenciamento de conteúdo corporativo com máxima segurança e escala para grandes portais.",
    "url": "https://wpvip.com",
    "icone": "https://www.google.com/s2/favicons?domain=wpvip.com&sz=128",
    "tags": [
      "wordpress-vip",
      "wordpress vip enterprise",
      "wordpress vip",
      "enterprise",
      "mídia",
      "cms"
    ]
  },
  {
    "id": "joomla-org",
    "nome": "Joomla! Open Source CMS",
    "categoria": "Servidores & Web",
    "descricao": "Sistema de gerenciamento de conteúdo open-source premiado para construção de sites e portais corporativos.",
    "url": "https://www.joomla.org",
    "icone": "https://www.google.com/s2/favicons?domain=joomla.org&sz=128",
    "tags": [
      "joomla-org",
      "joomla! open source cms",
      "joomla",
      "cms",
      "open-source",
      "sites"
    ]
  },
  {
    "id": "prestashop",
    "nome": "PrestaShop Open E-commerce",
    "categoria": "Servidores & Web",
    "descricao": "Plataforma de comércio eletrônico de código aberto líder na Europa para lojas virtuais completas.",
    "url": "https://www.prestashop.com",
    "icone": "https://www.google.com/s2/favicons?domain=prestashop.com&sz=128",
    "tags": [
      "prestashop",
      "prestashop open e-commerce",
      "loja virtual",
      "ecommerce",
      "open-source"
    ]
  },
  {
    "id": "opencart",
    "nome": "OpenCart E-commerce Platform",
    "categoria": "Servidores & Web",
    "descricao": "Solução de comércio eletrônico livre e sem mensalidades com milhares de módulos e temas integrados.",
    "url": "https://www.opencart.com",
    "icone": "https://www.google.com/s2/favicons?domain=opencart.com&sz=128",
    "tags": [
      "opencart",
      "opencart e-commerce platform",
      "ecommerce",
      "loja",
      "vendas"
    ]
  },
  {
    "id": "bagisto",
    "nome": "Bagisto Laravel E-commerce",
    "categoria": "Servidores & Web",
    "descricao": "Plataforma de e-commerce open-source construída sobre Laravel com arquitetura moderna e headless.",
    "url": "https://bagisto.com",
    "icone": "https://www.google.com/s2/favicons?domain=bagisto.com&sz=128",
    "tags": [
      "bagisto",
      "bagisto laravel e-commerce",
      "laravel",
      "ecommerce",
      "open-source"
    ]
  },
  {
    "id": "medusa-js",
    "nome": "Medusa.js Headless Commerce",
    "categoria": "Servidores & Web",
    "descricao": "A alternativa de código aberto modular e headless em Node.js e React para substituir o Shopify.",
    "url": "https://medusajs.com",
    "icone": "https://www.google.com/s2/favicons?domain=medusajs.com&sz=128",
    "tags": [
      "medusa-js",
      "medusa.js headless commerce",
      "medusa",
      "nodejs",
      "headless",
      "ecommerce"
    ]
  },
  {
    "id": "saleor",
    "nome": "Saleor GraphQL Commerce",
    "categoria": "Servidores & Web",
    "descricao": "Plataforma de comércio eletrônico headless ultrarrápida desenvolvida em Python e alimentada por GraphQL.",
    "url": "https://saleor.io",
    "icone": "https://www.google.com/s2/favicons?domain=saleor.io&sz=128",
    "tags": [
      "saleor",
      "saleor graphql commerce",
      "graphql",
      "python",
      "headless"
    ]
  },
  {
    "id": "sylius",
    "nome": "Sylius Modern PHP E-commerce",
    "categoria": "Servidores & Web",
    "descricao": "Framework de comércio eletrônico open-source baseado em Symfony para marcas que precisam de alta customização.",
    "url": "https://sylius.com",
    "icone": "https://www.google.com/s2/favicons?domain=sylius.com&sz=128",
    "tags": [
      "sylius",
      "sylius modern php e-commerce",
      "symfony",
      "php",
      "ecommerce"
    ]
  },
  {
    "id": "streamyard",
    "nome": "StreamYard Live Studio",
    "categoria": "Comunicação & Omnichannel",
    "descricao": "Estúdio de transmissão ao vivo profissional no navegador para transmitir para o YouTube, LinkedIn e Facebook.",
    "url": "https://streamyard.com",
    "icone": "https://www.google.com/s2/favicons?domain=streamyard.com&sz=128",
    "tags": [
      "streamyard",
      "streamyard live studio",
      "live",
      "transmissão",
      "youtube",
      "streaming"
    ]
  },
  {
    "id": "restream-io",
    "nome": "Restream Multi-streaming",
    "categoria": "Comunicação & Omnichannel",
    "descricao": "Transmita simultaneamente ao vivo para mais de 30 plataformas de redes sociais e canais de vídeo.",
    "url": "https://restream.io",
    "icone": "https://www.google.com/s2/favicons?domain=restream.io&sz=128",
    "tags": [
      "restream-io",
      "restream multi-streaming",
      "restream",
      "multistream",
      "vídeo",
      "aovivo"
    ]
  },
  {
    "id": "obs-project",
    "nome": "OBS Studio Official",
    "categoria": "Comunicação & Omnichannel",
    "descricao": "O software livre e de código aberto líder mundial para gravação de vídeo e transmissões ao vivo.",
    "url": "https://obsproject.com",
    "icone": "https://www.google.com/s2/favicons?domain=obsproject.com&sz=128",
    "tags": [
      "obs-project",
      "obs studio official",
      "obs",
      "gravação",
      "transmissão",
      "streaming",
      "open-source"
    ]
  },
  {
    "id": "riverside-fm",
    "nome": "Riverside.fm Studio",
    "categoria": "Comunicação & Omnichannel",
    "descricao": "Gravação de podcasts e entrevistas em vídeo com qualidade de estúdio local 4K sem compressão de internet.",
    "url": "https://riverside.fm",
    "icone": "https://www.google.com/s2/favicons?domain=riverside.fm&sz=128",
    "tags": [
      "riverside-fm",
      "riverside.fm studio",
      "riverside",
      "podcast",
      "gravação",
      "4k",
      "áudio"
    ]
  },
  {
    "id": "squadcast",
    "nome": "SquadCast by Descript",
    "categoria": "Comunicação & Omnichannel",
    "descricao": "Estúdio virtual de gravação remota com áudio sem perdas (lossless) e sincronização automática com o Descript.",
    "url": "https://squadcast.fm",
    "icone": "https://www.google.com/s2/favicons?domain=squadcast.fm&sz=128",
    "tags": [
      "squadcast",
      "squadcast by descript",
      "descript",
      "podcast",
      "remoto"
    ]
  },
  {
    "id": "castos-hosting",
    "nome": "Castos Podcast Hosting",
    "categoria": "Comunicação & Omnichannel",
    "descricao": "Hospedagem profissional de podcasts com distribuição automática no Spotify, Apple Podcasts e Amazon.",
    "url": "https://castos.com",
    "icone": "https://www.google.com/s2/favicons?domain=castos.com&sz=128",
    "tags": [
      "castos-hosting",
      "castos podcast hosting",
      "castos",
      "podcast",
      "spotify",
      "hospedagem"
    ]
  },
  {
    "id": "transistor-fm",
    "nome": "Transistor.fm Podcasts",
    "categoria": "Comunicação & Omnichannel",
    "descricao": "Hospede múltiplos programas de podcast na mesma conta com métricas completas de ouvintes.",
    "url": "https://transistor.fm",
    "icone": "https://www.google.com/s2/favicons?domain=transistor.fm&sz=128",
    "tags": [
      "transistor-fm",
      "transistor.fm podcasts",
      "transistor",
      "podcast",
      "analytics",
      "feed"
    ]
  },
  {
    "id": "buzzsprout",
    "nome": "Buzzsprout Podcast Platform",
    "categoria": "Comunicação & Omnichannel",
    "descricao": "A maneira mais fácil e acolhedora de iniciar, publicar, promover e monetizar seu próprio podcast.",
    "url": "https://www.buzzsprout.com",
    "icone": "https://www.google.com/s2/favicons?domain=buzzsprout.com&sz=128",
    "tags": [
      "buzzsprout",
      "buzzsprout podcast platform",
      "podcast",
      "áudio",
      "publicação"
    ]
  },
  {
    "id": "libsyn",
    "nome": "Libsyn Podcast Network",
    "categoria": "Comunicação & Omnichannel",
    "descricao": "Pioneira na hospedagem e monetização corporativa de podcasts com ferramentas de monetização integradas.",
    "url": "https://libsyn.com",
    "icone": "https://www.google.com/s2/favicons?domain=libsyn.com&sz=128",
    "tags": [
      "libsyn",
      "libsyn podcast network",
      "podcast",
      "rede",
      "áudio"
    ]
  },
  {
    "id": "anchor-spotify",
    "nome": "Spotify for Podcasters (Anchor)",
    "categoria": "Comunicação & Omnichannel",
    "descricao": "Crie, grave, distribua e acompanhe estatísticas detalhadas de audiência no Spotify gratuitamente.",
    "url": "https://podcasters.spotify.com",
    "icone": "https://www.google.com/s2/favicons?domain=spotify.com&sz=128",
    "tags": [
      "anchor-spotify",
      "spotify for podcasters (anchor)",
      "spotify",
      "anchor",
      "podcasts",
      "grátis"
    ]
  },
  {
    "id": "remotepc",
    "nome": "RemotePC Access",
    "categoria": "Acesso Remoto & Suporte",
    "descricao": "Acesse seus computadores de escritório ou trabalho remotamente com segurança a qualquer momento.",
    "url": "https://www.remotepc.com",
    "icone": "https://www.google.com/s2/favicons?domain=remotepc.com&sz=128",
    "tags": [
      "remotepc",
      "remotepc access",
      "remoto",
      "acesso",
      "escritório"
    ]
  },
  {
    "id": "showmypc",
    "nome": "ShowMyPC Remote Support",
    "categoria": "Acesso Remoto & Suporte",
    "descricao": "Compartilhamento rápido de tela sem complicações para assistência técnica imediata a usuários.",
    "url": "https://showmypc.com",
    "icone": "https://www.google.com/s2/favicons?domain=showmypc.com&sz=128",
    "tags": [
      "showmypc",
      "showmypc remote support",
      "tela",
      "suporte",
      "remoto"
    ]
  },
  {
    "id": "beanywhere",
    "nome": "SolarWinds Take Control",
    "categoria": "Acesso Remoto & Suporte",
    "descricao": "Software corporativo para suporte remoto ágil e seguro a usuários e dispositivos de TI.",
    "url": "https://www.solarwinds.com/take-control",
    "icone": "https://www.google.com/s2/favicons?domain=solarwinds.com&sz=128",
    "tags": [
      "beanywhere",
      "solarwinds take control",
      "take control",
      "solarwinds",
      "suporte",
      "remoto"
    ]
  },
  {
    "id": "connectwise-control",
    "nome": "ConnectWise Control Access",
    "categoria": "Acesso Remoto & Suporte",
    "descricao": "Acesso não assistido e gerenciamento centralizado de máquinas remotas para técnicos e MSPs.",
    "url": "https://www.connectwise.com/platform/unified-management/control",
    "icone": "https://www.google.com/s2/favicons?domain=connectwise.com&sz=128",
    "tags": [
      "connectwise-control",
      "connectwise control access",
      "connectwise",
      "control",
      "remoto",
      "msp"
    ]
  },
  {
    "id": "isl-online",
    "nome": "ISL Online Remote Desktop",
    "categoria": "Acesso Remoto & Suporte",
    "descricao": "Solução segura de suporte remoto corporativo com criptografia RSA 2048/4096-bit e conformidade ISO.",
    "url": "https://www.islonline.com",
    "icone": "https://www.google.com/s2/favicons?domain=islonline.com&sz=128",
    "tags": [
      "isl-online",
      "isl online remote desktop",
      "isl online",
      "remoto",
      "suporte",
      "segurança"
    ]
  },
  {
    "id": "beyondtrust-remote",
    "nome": "BeyondTrust Remote Support",
    "categoria": "Acesso Remoto & Suporte",
    "descricao": "Acesso e suporte remoto de missão crítica com auditoria e gravação de todas as sessões técnicas.",
    "url": "https://www.beyondtrust.com/remote-support",
    "icone": "https://www.google.com/s2/favicons?domain=beyondtrust.com&sz=128",
    "tags": [
      "beyondtrust-remote",
      "beyondtrust remote support",
      "beyondtrust",
      "suporte",
      "auditoria",
      "sessões"
    ]
  },
  {
    "id": "manageengine-remote",
    "nome": "ManageEngine Remote Access Plus",
    "categoria": "Acesso Remoto & Suporte",
    "descricao": "Software seguro de solução de problemas e controle remoto de computadores com mais de 12 ferramentas de diagnóstico.",
    "url": "https://www.manageengine.com/remote-access-software",
    "icone": "https://www.google.com/s2/favicons?domain=manageengine.com&sz=128",
    "tags": [
      "manageengine-remote",
      "manageengine remote access plus",
      "manageengine",
      "diagnóstico",
      "remoto",
      "ti"
    ]
  },
  {
    "id": "vnc-connect",
    "nome": "RealVNC Remote Support",
    "categoria": "Acesso Remoto & Suporte",
    "descricao": "Conecte-se com segurança a qualquer dispositivo corporativo sem necessidade de configurar roteadores.",
    "url": "https://www.realvnc.com/en/connect",
    "icone": "https://www.google.com/s2/favicons?domain=realvnc.com&sz=128",
    "tags": [
      "vnc-connect",
      "realvnc remote support",
      "realvnc",
      "vnc",
      "remoto",
      "suporte"
    ]
  },
  {
    "id": "anyplace-control",
    "nome": "Anyplace Control",
    "categoria": "Acesso Remoto & Suporte",
    "descricao": "Gerenciamento de redes locais e controle de computadores corporativos via rede local ou internet.",
    "url": "https://www.anyplace-control.com",
    "icone": "https://www.google.com/s2/favicons?domain=anyplace-control.com&sz=128",
    "tags": [
      "anyplace-control",
      "anyplace control",
      "anyplace",
      "rede local",
      "remoto",
      "ti"
    ]
  },
  {
    "id": "radmin-remote",
    "nome": "Famatech Radmin",
    "categoria": "Acesso Remoto & Suporte",
    "descricao": "Software rápido de controle remoto corporativo de computadores com transferência segura de arquivos.",
    "url": "https://www.radmin.com",
    "icone": "https://www.google.com/s2/favicons?domain=radmin.com&sz=128",
    "tags": [
      "radmin-remote",
      "famatech radmin",
      "radmin",
      "famatech",
      "remoto",
      "lan"
    ]
  },
  {
    "id": "hydra-tool",
    "nome": "THC Hydra Network Logon",
    "categoria": "Segurança & Senhas",
    "descricao": "Ferramenta rápida e flexível de teste de força bruta para auditoria de segurança de credenciais em mais de 50 protocolos.",
    "url": "https://github.com/vanhauser-thc/thc-hydra",
    "icone": "https://www.google.com/s2/favicons?domain=github.com&sz=128",
    "tags": [
      "hydra-tool",
      "thc hydra network logon",
      "hydra",
      "pentest",
      "segurança",
      "auditoria"
    ]
  },
  {
    "id": "john-ripper",
    "nome": "John the Ripper Password Cracker",
    "categoria": "Segurança & Senhas",
    "descricao": "O clássico auditor de força de senhas e ferramenta de segurança em testes autorizados de penetração.",
    "url": "https://www.openwall.com/john",
    "icone": "https://www.google.com/s2/favicons?domain=openwall.com&sz=128",
    "tags": [
      "john-ripper",
      "john the ripper password cracker",
      "john",
      "senhas",
      "auditoria",
      "segurança"
    ]
  },
  {
    "id": "hashcat-net",
    "nome": "Hashcat Password Recovery",
    "categoria": "Segurança & Senhas",
    "descricao": "O utilitário de recuperação e quebra de regras de hashes mais rápido do mundo acelerado por GPU.",
    "url": "https://hashcat.net/hashcat",
    "icone": "https://www.google.com/s2/favicons?domain=hashcat.net&sz=128",
    "tags": [
      "hashcat-net",
      "hashcat password recovery",
      "hashcat",
      "hashes",
      "gpu",
      "auditoria"
    ]
  },
  {
    "id": "aircrack-ng",
    "nome": "Aircrack-ng Wireless Security",
    "categoria": "Segurança & Senhas",
    "descricao": "Conjunto completo de ferramentas para auditar a segurança de redes Wi-Fi (WEP e WPA/WPA2-PSK).",
    "url": "https://www.aircrack-ng.org",
    "icone": "https://www.google.com/s2/favicons?domain=aircrack-ng.org&sz=128",
    "tags": [
      "aircrack-ng",
      "aircrack-ng wireless security",
      "aircrack",
      "wifi",
      "auditoria",
      "wireless"
    ]
  },
  {
    "id": "sqlmap-org",
    "nome": "sqlmap Automatic SQL Injection",
    "categoria": "Segurança & Senhas",
    "descricao": "Ferramenta automatizada de código aberto para detectar e explorar falhas de SQL injection em auditorias.",
    "url": "https://sqlmap.org",
    "icone": "https://www.google.com/s2/favicons?domain=sqlmap.org&sz=128",
    "tags": [
      "sqlmap-org",
      "sqlmap automatic sql injection",
      "sqlmap",
      "sql injection",
      "auditoria",
      "pentest"
    ]
  },
  {
    "id": "nmap-scanner",
    "nome": "Nmap Network Exploration",
    "categoria": "Segurança & Senhas",
    "descricao": "O explorador de rede e scanner de portas e serviços mais reconhecido mundialmente na área de cibersegurança.",
    "url": "https://nmap.org",
    "icone": "https://www.google.com/s2/favicons?domain=nmap.org&sz=128",
    "tags": [
      "nmap-scanner",
      "nmap network exploration",
      "nmap",
      "portas",
      "scanner",
      "redes",
      "segurança"
    ]
  },
  {
    "id": "suricata-ids",
    "nome": "Suricata IDS/IPS Engine",
    "categoria": "Segurança & Senhas",
    "descricao": "Mecanismo de detecção e prevenção de intrusões em rede (IDS/IPS) e monitoramento de segurança de rede.",
    "url": "https://suricata.io",
    "icone": "https://www.google.com/s2/favicons?domain=suricata.io&sz=128",
    "tags": [
      "suricata-ids",
      "suricata ids/ips engine",
      "suricata",
      "ids",
      "ips",
      "segurança",
      "redes"
    ]
  },
  {
    "id": "snort-ids",
    "nome": "Cisco Snort 3 Network Defense",
    "categoria": "Segurança & Senhas",
    "descricao": "O principal sistema de prevenção de intrusões em redes do mundo com regras abertas comunitárias.",
    "url": "https://www.snort.org",
    "icone": "https://www.google.com/s2/favicons?domain=snort.org&sz=128",
    "tags": [
      "snort-ids",
      "cisco snort 3 network defense",
      "snort",
      "cisco",
      "ips",
      "ids",
      "redes"
    ]
  },
  {
    "id": "zeek-network",
    "nome": "Zeek Network Security Monitor",
    "categoria": "Segurança & Senhas",
    "descricao": "Plataforma de análise de tráfego de rede que transforma pacotes brutos em dados estruturados de segurança.",
    "url": "https://zeek.org",
    "icone": "https://www.google.com/s2/favicons?domain=zeek.org&sz=128",
    "tags": [
      "zeek-network",
      "zeek network security monitor",
      "zeek",
      "bro",
      "monitoramento",
      "tráfego",
      "segurança"
    ]
  },
  {
    "id": "security-onion",
    "nome": "Security Onion Solutions",
    "categoria": "Segurança & Senhas",
    "descricao": "Distribuição Linux completa para monitoramento de segurança corporativa, caça a ameaças e análise de logs.",
    "url": "https://securityonionsolutions.com",
    "icone": "https://www.google.com/s2/favicons?domain=securityonionsolutions.com&sz=128",
    "tags": [
      "security-onion",
      "security onion solutions",
      "security onion",
      "soc",
      "siem",
      "caça a ameaças"
    ]
  },
  {
    "id": "syncthing",
    "nome": "Syncthing Continuous File Sync",
    "categoria": "Backup & Armazenamento",
    "descricao": "Sincronização contínua de arquivos de ponta a ponta descentralizada e segura sem depender de servidores de terceiros.",
    "url": "https://syncthing.net",
    "icone": "https://www.google.com/s2/favicons?domain=syncthing.net&sz=128",
    "tags": [
      "syncthing",
      "syncthing continuous file sync",
      "p2p",
      "sincronização",
      "privacidade"
    ]
  },
  {
    "id": "resilio-sync",
    "nome": "Resilio Sync Enterprise",
    "categoria": "Backup & Armazenamento",
    "descricao": "Tecnologia de transferência de arquivos baseada no protocolo BitTorrent para consolidação ultrarrápida de dados.",
    "url": "https://www.resilio.com",
    "icone": "https://www.google.com/s2/favicons?domain=resilio.com&sz=128",
    "tags": [
      "resilio-sync",
      "resilio sync enterprise",
      "resilio",
      "bittorrent",
      "sincronização",
      "storage"
    ]
  },
  {
    "id": "arq-backup",
    "nome": "Arq Backup Software",
    "categoria": "Backup & Armazenamento",
    "descricao": "Software de backup em nuvem para Mac e Windows com criptografia zero-knowledge em S3, Wasabi ou Google Drive.",
    "url": "https://www.arqbackup.com",
    "icone": "https://www.google.com/s2/favicons?domain=arqbackup.com&sz=128",
    "tags": [
      "arq-backup",
      "arq backup software",
      "arq",
      "backup",
      "s3",
      "criptografia"
    ]
  },
  {
    "id": "restic-net",
    "nome": "Restic Secure Backup",
    "categoria": "Backup & Armazenamento",
    "descricao": "Programa de backup rápido e seguro que utiliza criptografia em cada backup e salva em múltiplos destinos de nuvem.",
    "url": "https://restic.net",
    "icone": "https://www.google.com/s2/favicons?domain=restic.net&sz=128",
    "tags": [
      "restic-net",
      "restic secure backup",
      "restic",
      "backup",
      "criptografia",
      "cli"
    ]
  },
  {
    "id": "kopia-backup",
    "nome": "Kopia Fast & Secure Backup",
    "categoria": "Backup & Armazenamento",
    "descricao": "Ferramenta open-source para backup com criptografia de ponta a ponta e desduplicação rápida de dados.",
    "url": "https://kopia.io",
    "icone": "https://www.google.com/s2/favicons?domain=kopia.io&sz=128",
    "tags": [
      "kopia-backup",
      "kopia fast & secure backup",
      "kopia",
      "backup",
      "desduplicação",
      "open-source"
    ]
  },
  {
    "id": "mega-cloud",
    "nome": "MEGA Cloud Storage & Chat",
    "categoria": "Backup & Armazenamento",
    "descricao": "Armazenamento em nuvem com criptografia de ponta a ponta controlada pelo usuário e 20 GB de espaço gratuito.",
    "url": "https://mega.nz",
    "icone": "https://www.google.com/s2/favicons?domain=mega.nz&sz=128",
    "tags": [
      "mega-cloud",
      "mega cloud storage & chat",
      "mega",
      "armazenamento",
      "criptografia",
      "nuvem"
    ]
  },
  {
    "id": "pcloud-secure",
    "nome": "pCloud Swiss Cloud Storage",
    "categoria": "Backup & Armazenamento",
    "descricao": "Armazenamento em nuvem seguro com sede na Suíça, reprodução de mídia e planos com pagamento único vitalício.",
    "url": "https://my.pcloud.com",
    "icone": "https://www.google.com/s2/favicons?domain=pcloud.com&sz=128",
    "tags": [
      "pcloud-secure",
      "pcloud swiss cloud storage",
      "pcloud",
      "armazenamento",
      "suíça",
      "nuvem"
    ]
  },
  {
    "id": "sync-com",
    "nome": "Sync.com Safe Storage",
    "categoria": "Backup & Armazenamento",
    "descricao": "Armazenamento em nuvem corporativo com proteção de privacidade total para documentos e arquivos confidenciais.",
    "url": "https://www.sync.com",
    "icone": "https://www.google.com/s2/favicons?domain=sync.com&sz=128",
    "tags": [
      "sync-com",
      "sync.com safe storage",
      "sync.com",
      "privacidade",
      "armazenamento",
      "nuvem"
    ]
  },
  {
    "id": "tresorit-vault",
    "nome": "Tresorit Encrypted Cloud",
    "categoria": "Backup & Armazenamento",
    "descricao": "Compartilhamento ultrasseguro de arquivos na nuvem com certificações estritas de conformidade e criptografia suíça.",
    "url": "https://web.tresorit.com",
    "icone": "https://www.google.com/s2/favicons?domain=tresorit.com&sz=128",
    "tags": [
      "tresorit-vault",
      "tresorit encrypted cloud",
      "tresorit",
      "segurança",
      "criptografia",
      "corporativo"
    ]
  },
  {
    "id": "internxt",
    "nome": "Internxt Decentralized Cloud",
    "categoria": "Backup & Armazenamento",
    "descricao": "Armazenamento na nuvem de código aberto com tecnologia Web3 descentralizada focada em privacidade absoluta.",
    "url": "https://internxt.com",
    "icone": "https://www.google.com/s2/favicons?domain=internxt.com&sz=128",
    "tags": [
      "internxt",
      "internxt decentralized cloud",
      "web3",
      "descentralizado",
      "privacidade"
    ]
  },
  {
    "id": "netmaker-wireguard",
    "nome": "Netmaker Automated WireGuard",
    "categoria": "Redes, VPN & Firewall",
    "descricao": "Crie redes virtuais seguras e malhas WireGuard rápidas entre nuvens, clusters e servidores em instantes.",
    "url": "https://www.netmaker.io",
    "icone": "https://www.google.com/s2/favicons?domain=netmaker.io&sz=128",
    "tags": [
      "netmaker-wireguard",
      "netmaker automated wireguard",
      "netmaker",
      "wireguard",
      "vpn",
      "mesh"
    ]
  },
  {
    "id": "nebula-slack",
    "nome": "Nebula Mesh VPN by Slack",
    "categoria": "Redes, VPN & Firewall",
    "descricao": "Rede de sobreposição (overlay network) mutuamente autenticada desenvolvida e auditada pela equipe de engenharia do Slack.",
    "url": "https://github.com/slackhq/nebula",
    "icone": "https://www.google.com/s2/favicons?domain=github.com&sz=128",
    "tags": [
      "nebula-slack",
      "nebula mesh vpn by slack",
      "nebula",
      "slack",
      "mesh",
      "vpn"
    ]
  },
  {
    "id": "innernet",
    "nome": "innernet WireGuard Network",
    "categoria": "Redes, VPN & Firewall",
    "descricao": "Gerenciador simples para redes corporativas privadas que ajuda a criar subredes WireGuard com permissões CIDR.",
    "url": "https://github.com/tonarino/innernet",
    "icone": "https://www.google.com/s2/favicons?domain=github.com&sz=128",
    "tags": [
      "innernet",
      "innernet wireguard network",
      "wireguard",
      "vpn",
      "redes"
    ]
  },
  {
    "id": "headscale-mesh",
    "nome": "Headscale Open Source Server",
    "categoria": "Redes, VPN & Firewall",
    "descricao": "Implementação open-source e auto-hospedada do servidor de controle do Tailscale para controle soberano.",
    "url": "https://github.com/juanfont/headscale",
    "icone": "https://www.google.com/s2/favicons?domain=github.com&sz=128",
    "tags": [
      "headscale-mesh",
      "headscale open source server",
      "headscale",
      "tailscale",
      "vpn",
      "self-hosted"
    ]
  },
  {
    "id": "wg-easy",
    "nome": "WG-Easy WireGuard Dashboard",
    "categoria": "Redes, VPN & Firewall",
    "descricao": "A maneira mais rápida de rodar um servidor WireGuard com painel web amigável para criar clientes e QR codes.",
    "url": "https://github.com/wg-easy/wg-easy",
    "icone": "https://www.google.com/s2/favicons?domain=github.com&sz=128",
    "tags": [
      "wg-easy",
      "wg-easy wireguard dashboard",
      "wireguard",
      "dashboard",
      "vpn"
    ]
  },
  {
    "id": "openwrt-org",
    "nome": "OpenWrt Router OS",
    "categoria": "Redes, VPN & Firewall",
    "descricao": "O sistema operacional Linux completo para roteadores Wi-Fi que libera recursos profissionais em qualquer hardware.",
    "url": "https://openwrt.org",
    "icone": "https://www.google.com/s2/favicons?domain=openwrt.org&sz=128",
    "tags": [
      "openwrt-org",
      "openwrt router os",
      "openwrt",
      "roteador",
      "wifi",
      "linux"
    ]
  },
  {
    "id": "dd-wrt",
    "nome": "DD-WRT Router Firmware",
    "categoria": "Redes, VPN & Firewall",
    "descricao": "Firmware alternativo baseado em Linux que aprimora a potência de transmissão e estabilidade de roteadores domésticos.",
    "url": "https://dd-wrt.com",
    "icone": "https://www.google.com/s2/favicons?domain=dd-wrt.com&sz=128",
    "tags": [
      "dd-wrt",
      "dd-wrt router firmware",
      "firmware",
      "roteadores",
      "wifi"
    ]
  },
  {
    "id": "tomato-firmware",
    "nome": "FreshTomato Router Firmware",
    "categoria": "Redes, VPN & Firewall",
    "descricao": "Firmware leve e estável com monitoramento detalhado de largura de banda e controle avançado de QoS.",
    "url": "https://freshtomato.org",
    "icone": "https://www.google.com/s2/favicons?domain=freshtomato.org&sz=128",
    "tags": [
      "tomato-firmware",
      "freshtomato router firmware",
      "freshtomato",
      "qos",
      "roteador",
      "largura de banda"
    ]
  },
  {
    "id": "librespeed",
    "nome": "LibreSpeed Speed Test",
    "categoria": "Redes, VPN & Firewall",
    "descricao": "Teste de velocidade de internet livre de anúncios e rastreadores que pode ser auto-hospedado na sua rede.",
    "url": "https://librespeed.org",
    "icone": "https://www.google.com/s2/favicons?domain=librespeed.org&sz=128",
    "tags": [
      "librespeed",
      "librespeed speed test",
      "velocidade",
      "speedtest",
      "open-source"
    ]
  },
  {
    "id": "ping-pe",
    "nome": "Ping.pe Global Latency Test",
    "categoria": "Redes, VPN & Firewall",
    "descricao": "Verifique o tempo de resposta e perda de pacotes para o seu servidor a partir de mais de 30 datacenters do mundo.",
    "url": "https://ping.pe",
    "icone": "https://www.google.com/s2/favicons?domain=ping.pe&sz=128",
    "tags": [
      "ping-pe",
      "ping.pe global latency test",
      "ping.pe",
      "ping",
      "latência",
      "global"
    ]
  }
];
