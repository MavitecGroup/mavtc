import { useState, useMemo, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  Search,
  Settings,
  Plus,
  Trash2,
  LogOut,
  Globe,
  Server,
  Shield,
  X,
  Tv,
  ChevronLeft,
  ChevronRight,
  Building2,
  User,
  Sparkles,
  Terminal,
  Cpu,
  Cloud,
  Lock,
  Radio,
  Layers,
  Activity,
  Zap,
  Box,
  Compass,
  FileText,
  Bell,
  Briefcase,
  Calendar,
  Code,
  Folder,
  Key,
  Link2,
  Mail,
  MessageSquare,
  Phone,
  PieChart,
  Database,
  Monitor,
  Network,
  Laptop,
  Wrench,
  Check,
  Play,
  ExternalLink,
  Pencil,
  Copy,
  Loader2,
  Upload,
  HelpCircle,
  RefreshCw,
} from "lucide-react";
import { useAuth } from "@/store/AuthContext";
import { desktopService, type DesktopShortcut } from "@/services/desktopService";
import { ChromeImportModal } from "@/components/ChromeImportModal";
import { WorkspaceTour } from "@/components/WorkspaceTour";
import { WorkspaceSettingsModal } from "@/components/WorkspaceSettingsModal";
import type {
  WorkspaceAppearanceSettings,
  SectorAccessMap,
} from "@/types";

const DEFAULT_APPEANCE: WorkspaceAppearanceSettings = {
  headerTheme: "cyan_neon",
  backgroundStyle: "obsidian",
  customLogoUrl: "",
  gridColumns: "auto",
  shortcutSize: "md",
  showShortcutNames: true,
};
import { cn } from "@/lib/utils";
import {
  PRESET_TOOLS_CATALOG,
  PRESET_CATALOG_CATEGORIES,
  type PresetTool,
} from "@/data/presetToolsCatalog";

// Logos Oficiais SVG de Ferramentas
function AcronisLogo({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={cn("shrink-0", className)} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M50 8L86 24V50C86 71.5 70.8 90.5 50 96C29.2 90.5 14 71.5 14 50V24L50 8Z"
        fill="#002454"
        stroke="#00B0FF"
        strokeWidth="4"
      />
      <path
        d="M50 18L76 30V50C76 66.5 64.8 81.5 50 86C35.2 81.5 24 66.5 24 50V30L50 18Z"
        fill="#00B0FF"
      />
      <path
        d="M50 26L70 36V50C70 61.5 61.5 73.5 50 77C38.5 73.5 30 61.5 30 50V36L50 26Z"
        fill="#002454"
      />
      <path
        d="M42 50L48 56L59 44"
        stroke="#00B0FF"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ZabbixLogo({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={cn("shrink-0", className)} fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="48" height="48" rx="12" fill="#D40000" />
      <path d="M12 13.5h24v4.5L19.5 30H36v4.5H12v-4.5L28.5 18H12v-4.5z" fill="#FFFFFF" />
    </svg>
  );
}

function GrafanaLogo({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg viewBox="0 0 351 365" className={cn("shrink-0", className)} xmlns="http://www.w3.org/2000/svg">
      <linearGradient id="grafanaGradDesktop" gradientUnits="userSpaceOnUse" x1="175.5" y1="30%" x2="175.5" y2="99%">
        <stop offset="0%" stopColor="#F05A28" />
        <stop offset="100%" stopColor="#FBCA0A" />
      </linearGradient>
      <path
        fill="url(#grafanaGradDesktop)"
        d="M342,161.2c-0.6-6.1-1.6-13.1-3.6-20.9c-2-7.7-5-16.2-9.4-25c-4.4-8.8-10.1-17.9-17.5-26.8 c-2.9-3.5-6.1-6.9-9.5-10.2c5.1-20.3-6.2-37.9-6.2-37.9c-19.5-1.2-31.9,6.1-36.5,9.4c-0.8-0.3-1.5-0.7-2.3-1 c-3.3-1.3-6.7-2.6-10.3-3.7c-3.5-1.1-7.1-2.1-10.8-3c-3.7-0.9-7.4-1.6-11.2-2.2c-0.7-0.1-1.3-0.2-2-0.3 c-8.5-27.2-32.9-38.6-32.9-38.6c-27.3,17.3-32.4,41.5-32.4,41.5s-0.1,0.5-0.3,1.4c-1.5,0.4-3,0.9-4.5,1.3c-2.1,0.6-4.2,1.4-6.2,2.2 c-2.1,0.8-4.1,1.6-6.2,2.5c-4.1,1.8-8.2,3.8-12.2,6c-3.9,2.2-7.7,4.6-11.4,7.1c-0.5-0.2-1-0.4-1-0.4c-37.8-14.4-71.3,2.9-71.3,2.9 c-3.1,40.2,15.1,65.5,18.7,70.1c-0.9,2.5-1.7,5-2.5,7.5c-2.8,9.1-4.9,18.4-6.2,28.1c-0.2,1.4-0.4,2.8-0.5,4.2 C18.8,192.7,8.5,228,8.5,228c29.1,33.5,63.1,35.6,63.1,35.6c0,0,0.1-0.1,0.1-0.1c4.3,7.7,9.3,15,14.9,21.9c2.4,2.9,4.8,5.6,7.4,8.3 c-10.6,30.4,1.5,55.6,1.5,55.6c32.4,1.2,53.7-14.2,58.2-17.7c3.2,1.1,6.5,2.1,9.8,2.9c10,2.6,20.2,4.1,30.4,4.5 c2.5,0.1,5.1,0.2,7.6,0.1l1.2,0l0.8,0l1.6,0l1.6-0.1l0,0.1c15.3,21.8,42.1,24.9,42.1,24.9c19.1-20.1,20.2-40.1,20.2-44.4l0,0 c0,0,0-0.1,0-0.3c0-0.4,0-0.6,0-0.6l0,0c0-0.3,0-0.6,0-0.9c4-2.8,7.8-5.8,11.4-9.1c7.6-6.9,14.3-14.8,19.9-23.3 c0.5-0.8,1-1.6,1.5-2.4c21.6,1.2,36.9-13.4,36.9-13.4c-3.6-22.5-16.4-33.5-19.1-35.6l0,0c0,0-0.1-0.1-0.3-0.2 c-0.2-0.1-0.2-0.2-0.2-0.2c0,0,0,0,0,0c-0.1-0.1-0.3-0.2-0.5-0.3c0.1-1.4,0.2-2.7,0.3-4.1c0.2-2.4,0.2-4.9,0.2-7.3l0-1.8l0-0.9 l0-0.5c0-0.6,0-0.4,0-0.6l-0.1-1.5l-0.1-2c0-0.7-0.1-1.3-0.2-1.9c-0.1-0.6-0.1-1.3-0.2-1.9l-0.2-1.9l-0.3-1.9 c-0.4-2.5-0.8-4.9-1.4-7.4c-2.3-9.7-6.1-18.9-11-27.2c-5-8.3-11.2-15.6-18.3-21.8c-7-6.2-14.9-11.2-23.1-14.9 c-8.3-3.7-16.9-6.1-25.5-7.2c-4.3-0.6-8.6-0.8-12.9-0.7l-1.6,0l-0.4,0c-0.1,0-0.6,0-0.5,0l-0.7,0l-1.6,0.1c-0.6,0-1.2,0.1-1.7,0.1 c-2.2,0.2-4.4,0.5-6.5,0.9c-8.6,1.6-16.7,4.7-23.8,9c-7.1,4.3-13.3,9.6-18.3,15.6c-5,6-8.9,12.7-11.6,19.6c-2.7,6.9-4.2,14.1-4.6,21 c-0.1,1.7-0.1,3.5-0.1,5.2c0,0.4,0,0.9,0,1.3l0.1,1.4c0.1,0.8,0.1,1.7,0.2,2.5c0.3,3.5,1,6.9,1.9,10.1c1.9,6.5,4.9,12.4,8.6,17.4"
      />
    </svg>
  );
}

function UptimeKumaLogo({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg viewBox="0 0 640 640" className={cn("shrink-0", className)} xmlns="http://www.w3.org/2000/svg">
      <g transform="matrix(1 0 0 1 320 320)">
        <linearGradient id="ukGradDesktop" gradientUnits="userSpaceOnUse" x1="259.78" y1="261.15" x2="463.85" y2="456.49">
          <stop stopColor="#5CDD8B" />
          <stop offset="1" stopColor="#86E6A9" />
        </linearGradient>
        <path
          style={{ stroke: "rgba(242,242,242,0.55)", strokeWidth: 50, fill: "url(#ukGradDesktop)" }}
          d="M 170.4 -84.36 C 224.1 38.38 224.1 115.34 170.4 146.5 C 89.85 193.24 -120.04 207.49 -180.46 135.64 C -220.74 87.74 -220.74 14.4 -180.46 -84.36 C -139.5 -151.82 -81.29 -185.55 -5.83 -185.55 C 69.64 -185.55 128.38 -151.82 170.4 -84.36 z"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

// Mapa de ícones Lucide pré-configurados
const LUCIDE_ICONS_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  globe: Globe,
  server: Server,
  shield: Shield,
  tv: Tv,
  terminal: Terminal,
  cpu: Cpu,
  cloud: Cloud,
  lock: Lock,
  radio: Radio,
  layers: Layers,
  activity: Activity,
  zap: Zap,
  box: Box,
  compass: Compass,
  file: FileText,
  bell: Bell,
  briefcase: Briefcase,
  calendar: Calendar,
  code: Code,
  folder: Folder,
  key: Key,
  link: Link2,
  mail: Mail,
  message: MessageSquare,
  phone: Phone,
  chart: PieChart,
  database: Database,
  monitor: Monitor,
  network: Network,
  laptop: Laptop,
  wrench: Wrench,
  sparkles: Sparkles,
};

// Categorias Padrão Sugeridas
const DEFAULT_CATEGORIES = [
  "Geral",
  "Gestão & Contratos",
  "Monitoramento & Redes",
  "Backup & Segurança",
  "Suporte & Atendimento",
  "Infraestrutura & Cloud",
  "Comunicação & Chat",
  "Produtividade",
];

// Emojis populares para ferramentas
const POPULAR_EMOJIS = [
  "🚀", "💻", "📊", "🛡️", "🌐", "🔒", "⚡", "📁", "📈", "⚙️",
  "🖥️", "🏢", "📦", "🔔", "🎯", "🛠️", "💡", "📡", "🤖", "📱",
  "🔑", "📑", "🔍", "🧭", "💬", "📧", "🏷️", "☁️", "🗄️", "🧩",
  "🏆", "⭐", "🔥", "🩺", "🚨", "📋", "🎨", "🧪", "🖨️", "🕹️",
];

function isEmoji(str: string): boolean {
  if (!str) return false;
  // Se for uma URL ou nome alfanumérico padrão de ícone, não é emoji
  if (str.startsWith("http") || str.startsWith("data:") || str.includes("-") || str.length > 8) return false;
  const emojiRegex = /\p{Extended_Pictographic}/u;
  return emojiRegex.test(str);
}

function extractDomain(input: string): string | null {
  if (!input) return null;
  let clean = input.trim().toLowerCase();
  clean = clean.replace(/^(https?:\/\/)?(www\.)?/, "");
  clean = clean.split("/")[0].split("?")[0].split("#")[0].split(":")[0];
  if (clean && clean.includes(".") && clean.length >= 3) {
    return clean;
  }
  return null;
}

function extractApexDomain(domain: string | null): string | null {
  if (!domain) return null;
  const parts = domain.split(".");
  if (parts.length <= 2) return domain;
  const secondLevelTLDs = ["com.br", "net.br", "org.br", "gov.br", "jus.br", "edu.br", "mil.br", "art.br", "co.uk", "com.au"];
  for (const tld of secondLevelTLDs) {
    if (domain.endsWith("." + tld)) {
      const remaining = domain.slice(0, -(tld.length + 1)).split(".");
      return remaining[remaining.length - 1] + "." + tld;
    }
  }
  return parts.slice(-2).join(".");
}

function getToolBrandColor(shortcut: DesktopShortcut): string {
  const nomeLower = shortcut.nome.toLowerCase();
  const icone = (shortcut.icone || "").toLowerCase();
  if (icone === "suite-gestor" || nomeLower.includes("gestor")) return "#00afef";
  if (icone === "suite-noc" || nomeLower.includes("noc")) return "#10b981";
  if (icone === "acronis" || nomeLower.includes("acronis")) return "#00b0ff";
  if (icone === "zabbix" || nomeLower.includes("zabbix")) return "#ef4444";
  if (icone === "grafana" || nomeLower.includes("grafana")) return "#f97316";
  if (icone === "uptime" || nomeLower.includes("uptime")) return "#22c55e";
  return shortcut.cor_fundo || "#0284c7";
}

export function DesktopWorkspace() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { user, logout, isAdmin, isSuperAdmin } = useAuth();
  const isAuthenticated = Boolean(user);
  const canEditPrincipal = isAdmin || !isAuthenticated;

  const [currentTime, setCurrentTime] = useState(new Date());
  const [search, setSearch] = useState("");
  const [selectedGrupo, setSelectedGrupo] = useState<string>("todos");
  const [selectedCategory, setSelectedCategory] = useState<string>("todos");
  const [isEditing, setIsEditing] = useState(false);
  const [iconPickerOpen, setIconPickerOpen] = useState(false);
  const [iconSearch, setIconSearch] = useState("");
  const [customFaviconDomain, setCustomFaviconDomain] = useState("");
  const [customFaviconPreview, setCustomFaviconPreview] = useState<string | null>(null);
  const [isFetchingFavicon, setIsFetchingFavicon] = useState(false);

  // Catálogo Global de Atalhos e Ferramentas Pré-Prontos
  const [configChoiceOpen, setConfigChoiceOpen] = useState(false);
  const [catalogModalOpen, setCatalogModalOpen] = useState(false);
  const [chromeImportOpen, setChromeImportOpen] = useState(false);
  const [tourOpen, setTourOpen] = useState(false);

  const [appearance, setAppearance] = useState<WorkspaceAppearanceSettings>(() => {
    try {
      const raw = localStorage.getItem("mavtc_appearance_v1");
      return raw ? { ...DEFAULT_APPEANCE, ...JSON.parse(raw) } : DEFAULT_APPEANCE;
    } catch {
      return DEFAULT_APPEANCE;
    }
  });

  const [sectorAccess, setSectorAccess] = useState<SectorAccessMap>(() => {
    try {
      const raw = localStorage.getItem("mavtc_sector_access_v1");
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  const handleChangeAppearance = (next: WorkspaceAppearanceSettings) => {
    setAppearance(next);
    localStorage.setItem("mavtc_appearance_v1", JSON.stringify(next));
  };

  const handleChangeSectorAccess = (next: SectorAccessMap) => {
    setSectorAccess(next);
    localStorage.setItem("mavtc_sector_access_v1", JSON.stringify(next));
  };
  const [catalogSearch, setCatalogSearch] = useState("");
  const [catalogCategory, setCatalogCategory] = useState<string>("Todos");
  const [catalogVisibleCount, setCatalogVisibleCount] = useState(36);

  useEffect(() => {
    setCatalogVisibleCount(36);
  }, [catalogModalOpen, catalogSearch, catalogCategory]);

  // Alternador de Área de Trabalho (Compartilhada vs Pessoal)
  const [workspaceView, setWorkspaceView] = useState<"principal" | "pessoal">("principal");
  const [activeTab, setActiveTab] = useState<"principal" | "pessoal">("principal");

  // Menu de Contexto Personalizado (Botão Direito no App)
  const [contextMenu, setContextMenu] = useState<{
    x: number;
    y: number;
    shortcut: DesktopShortcut;
  } | null>(null);

  // Seleção por arrastar (Marquee) e exclusão em lote
  const [selectedShortcutIds, setSelectedShortcutIds] = useState<Set<number>>(new Set());
  const [selectionBox, setSelectionBox] = useState<{
    startX: number;
    startY: number;
    currentX: number;
    currentY: number;
  } | null>(null);
  const [isBulkDeleting, setIsBulkDeleting] = useState(false);

  // Menu de contexto e modal de exclusão para Categoria / Subcategoria / Setor
  const [categoryContextMenu, setCategoryContextMenu] = useState<{
    x: number;
    y: number;
    field: "grupo" | "categoria";
    name: string;
    isPrincipal: boolean;
  } | null>(null);
  const [categoryDeleteModal, setCategoryDeleteModal] = useState<{
    field: "grupo" | "categoria";
    name: string;
    isPrincipal: boolean;
    deleteShortcuts: boolean;
  } | null>(null);

  // Modo de Edição de Atalho Existente
  const [editingShortcut, setEditingShortcut] = useState<DesktopShortcut | null>(null);

  // Form de novo/editar atalho
  const [novoNome, setNovoNome] = useState("");
  const [novaUrl, setNovaUrl] = useState("");
  const [novaDescricao, setNovaDescricao] = useState("");
  const [novoGrupo, setNovoGrupo] = useState("Geral");
  const [isCustomGrupo, setIsCustomGrupo] = useState(false);
  const [novaCategoria, setNovaCategoria] = useState("Geral");
  const [isCustomCategory, setIsCustomCategory] = useState(false);
  const [novoTipo, setNovoTipo] = useState<"external" | "same_tab" | "new_window">("external");
  const [novoIcone, setNovoIcone] = useState("globe");
  const [autoFavicon, setAutoFavicon] = useState<string | null>(null);

  // Relógio do Desktop e Título da Guia
  useEffect(() => {
    document.title = "MAVTC - Menu Apps";
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Ativa o tutorial automaticamente no primeiro acesso
  useEffect(() => {
    if (!localStorage.getItem("mavtc_tour_seen_v1")) {
      const t = setTimeout(() => setTourOpen(true), 600);
      return () => clearTimeout(t);
    }
  }, []);

  // Fecha menu de contexto de categoria ao clicar fora ou pressionar Escape
  useEffect(() => {
    if (!categoryContextMenu) return;
    const close = () => setCategoryContextMenu(null);
    window.addEventListener("click", close);
    return () => window.removeEventListener("click", close);
  }, [categoryContextMenu]);

  // Seleção por arrastar (estilo área de trabalho do Windows)
  useEffect(() => {
    if (!selectionBox) return;

    const handleMouseMove = (e: MouseEvent) => {
      setSelectionBox((prev) => (prev ? { ...prev, currentX: e.clientX, currentY: e.clientY } : null));

      const left = Math.min(selectionBox.startX, e.clientX);
      const top = Math.min(selectionBox.startY, e.clientY);
      const right = Math.max(selectionBox.startX, e.clientX);
      const bottom = Math.max(selectionBox.startY, e.clientY);

      if (right - left < 5 && bottom - top < 5) return;

      const slideEl = document.querySelector(`[data-slide="${workspaceView}"]`);
      if (!slideEl) return;

      const nextSelected = new Set<number>();
      const cards = slideEl.querySelectorAll<HTMLElement>("[data-shortcut-id]");
      cards.forEach((card) => {
        const r = card.getBoundingClientRect();
        const intersects = !(r.right < left || r.left > right || r.bottom < top || r.top > bottom);
        if (intersects) {
          const id = Number(card.dataset.shortcutId);
          if (!Number.isNaN(id)) nextSelected.add(id);
        }
      });
      setSelectedShortcutIds(nextSelected);
    };

    const handleMouseUp = (e: MouseEvent) => {
      const dx = Math.abs(e.clientX - selectionBox.startX);
      const dy = Math.abs(e.clientY - selectionBox.startY);
      if (dx < 5 && dy < 5) {
        setSelectedShortcutIds(new Set());
      }
      setSelectionBox(null);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [selectionBox, workspaceView]);

  // Buscar atalhos do backend ou localStorage
  const shortcutsQuery = useQuery({
    queryKey: ["desktop-shortcuts", user?.id ?? "guest"],
    queryFn: () => desktopService.getShortcuts(isAuthenticated),
  });

  const rawPrincipalShortcuts = useMemo(() => shortcutsQuery.data?.principal ?? [], [shortcutsQuery.data]);
  const principalShortcuts = useMemo(() => {
    if (!user || isAdmin) return rawPrincipalShortcuts;
    return rawPrincipalShortcuts.filter((s) => {
      const allowed = sectorAccess[s.grupo || "Geral"];
      return !allowed || allowed.includes(user.role);
    });
  }, [rawPrincipalShortcuts, user, isAdmin, sectorAccess]);
  const personalShortcuts = useMemo(() => shortcutsQuery.data?.personal ?? [], [shortcutsQuery.data]);

  // Lista unificada de todas as categorias conhecidas para o dropdown
  const allKnownCategories = useMemo(() => {
    const set = new Set(DEFAULT_CATEGORIES);
    principalShortcuts.forEach((s) => s.categoria && set.add(s.categoria));
    personalShortcuts.forEach((s) => s.categoria && set.add(s.categoria));
    return Array.from(set);
  }, [principalShortcuts, personalShortcuts]);

  const allKnownGrupos = useMemo(() => {
    const set = new Set<string>(["Geral"]);
    principalShortcuts.forEach((s) => s.grupo && set.add(s.grupo));
    personalShortcuts.forEach((s) => s.grupo && set.add(s.grupo));
    return Array.from(set);
  }, [principalShortcuts, personalShortcuts]);

  // Setores (Área Compartilhada) e Categorias Pai (Área Pessoal)
  const principalGrupos = useMemo(() => {
    const set = new Set<string>();
    principalShortcuts.forEach((s) => {
      if (s.grupo) set.add(s.grupo);
    });
    return ["todos", ...Array.from(set)];
  }, [principalShortcuts]);

  const personalGrupos = useMemo(() => {
    const set = new Set<string>();
    personalShortcuts.forEach((s) => {
      if (s.grupo) set.add(s.grupo);
    });
    return ["todos", ...Array.from(set)];
  }, [personalShortcuts]);

  // Categorias / Subcategorias separadas para cada área (filtradas pelo Setor/Categoria Pai selecionado)
  const principalCategories = useMemo(() => {
    const set = new Set<string>();
    principalShortcuts.forEach((s) => {
      if (selectedGrupo !== "todos" && (s.grupo || "Geral") !== selectedGrupo) return;
      if (s.categoria) set.add(s.categoria);
    });
    return ["todos", ...Array.from(set)];
  }, [principalShortcuts, selectedGrupo]);

  const personalCategories = useMemo(() => {
    const set = new Set<string>();
    personalShortcuts.forEach((s) => {
      if (selectedGrupo !== "todos" && (s.grupo || "Geral") !== selectedGrupo) return;
      if (s.categoria) set.add(s.categoria);
    });
    return ["todos", ...Array.from(set)];
  }, [personalShortcuts, selectedGrupo]);

  // Filtragem da Área Principal
  const filteredPrincipal = useMemo(() => {
    return principalShortcuts.filter((item) => {
      if (selectedGrupo !== "todos" && (item.grupo || "Geral") !== selectedGrupo) {
        return false;
      }
      if (selectedCategory !== "todos" && item.categoria !== selectedCategory) {
        return false;
      }
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          item.nome.toLowerCase().includes(q) ||
          item.descricao?.toLowerCase().includes(q) ||
          item.grupo?.toLowerCase().includes(q) ||
          item.categoria?.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [principalShortcuts, selectedGrupo, selectedCategory, search]);

  // Filtragem da Área Pessoal
  const filteredPersonal = useMemo(() => {
    return personalShortcuts.filter((item) => {
      if (selectedGrupo !== "todos" && (item.grupo || "Geral") !== selectedGrupo) {
        return false;
      }
      if (selectedCategory !== "todos" && item.categoria !== selectedCategory) {
        return false;
      }
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          item.nome.toLowerCase().includes(q) ||
          item.descricao?.toLowerCase().includes(q) ||
          item.grupo?.toLowerCase().includes(q) ||
          item.categoria?.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [personalShortcuts, selectedGrupo, selectedCategory, search]);

  const currentActiveShortcuts = workspaceView === "principal" ? filteredPrincipal : filteredPersonal;

  // Filtragem do Catálogo Global de Atalhos Pré-Prontos
  const filteredCatalog = useMemo(() => {
    return PRESET_TOOLS_CATALOG.filter((tool) => {
      if (catalogCategory !== "Todos" && tool.categoria !== catalogCategory) {
        return false;
      }
      if (catalogSearch.trim()) {
        const q = catalogSearch.toLowerCase().trim();
        const matchName = tool.nome.toLowerCase().includes(q);
        const matchDesc = tool.descricao.toLowerCase().includes(q);
        const matchCat = tool.categoria.toLowerCase().includes(q);
        const matchTags = tool.tags?.some((t) => t.toLowerCase().includes(q));
        return matchName || matchDesc || matchCat || matchTags;
      }
      return true;
    });
  }, [catalogCategory, catalogSearch]);

  // Verificar se o atalho já está cadastrado na Área Pessoal
  const isAlreadyInPersonal = (urlOrName: string) => {
    if (!urlOrName) return false;
    const clean = urlOrName.trim().toLowerCase();
    return personalShortcuts.some((p) => {
      const pUrl = (p.url || "").trim().toLowerCase();
      const pName = (p.nome || "").trim().toLowerCase();
      return pUrl === clean || pName === clean;
    });
  };

  // Alternar entre Área Compartilhada e Área Pessoal
  const switchToWorkspace = (view: "principal" | "pessoal") => {
    setWorkspaceView(view);
    setActiveTab(view);
    setSelectedGrupo("todos");
    setSelectedCategory("todos");
    setSelectedShortcutIds(new Set());
  };

  const handleMainMouseDown = (e: React.MouseEvent<HTMLElement>) => {
    if (e.button !== 0) return;
    const target = e.target as HTMLElement;
    if (target.closest("[data-shortcut-id], button, input, select, a")) return;
    setSelectionBox({
      startX: e.clientX,
      startY: e.clientY,
      currentX: e.clientX,
      currentY: e.clientY,
    });
  };

  const handleBulkDeleteSelected = async () => {
    if (selectedShortcutIds.size === 0) return;
    if (workspaceView === "principal" && !canEditPrincipal) {
      toast.error("Apenas administradores podem excluir atalhos da Área Compartilhada.");
      return;
    }
    setIsBulkDeleting(true);
    try {
      const ids = Array.from(selectedShortcutIds);
      for (const id of ids) {
        await desktopService.deleteShortcut(id, isAuthenticated);
      }
      setSelectedShortcutIds(new Set());
      await queryClient.invalidateQueries({ queryKey: ["desktop-shortcuts"] });
      toast.success(`${ids.length} atalho(s) excluído(s) com sucesso!`);
    } catch {
      toast.error("Erro ao excluir atalhos selecionados.");
    } finally {
      setIsBulkDeleting(false);
    }
  };

  const handleConfirmCategoryDelete = async () => {
    if (!categoryDeleteModal) return;
    const { field, name, isPrincipal, deleteShortcuts } = categoryDeleteModal;
    const list = isPrincipal ? principalShortcuts : personalShortcuts;
    const targets = list.filter((s) =>
      field === "grupo" ? (s.grupo || "Geral") === name : (s.categoria || "Geral") === name
    );

    setIsBulkDeleting(true);
    try {
      for (const s of targets) {
        if (deleteShortcuts) {
          await desktopService.deleteShortcut(s.id, isAuthenticated);
        } else {
          await desktopService.updateShortcut(s.id, { [field]: "Geral" }, isAuthenticated);
        }
      }
      if (field === "grupo" && selectedGrupo === name) setSelectedGrupo("todos");
      if (field === "categoria" && selectedCategory === name) setSelectedCategory("todos");
      setCategoryDeleteModal(null);
      await queryClient.invalidateQueries({ queryKey: ["desktop-shortcuts"] });
      toast.success(
        deleteShortcuts
          ? `"${name}" e ${targets.length} atalho(s) excluídos!`
          : `"${name}" excluída e ${targets.length} atalho(s) movidos para Geral!`
      );
    } catch {
      toast.error("Erro ao excluir categoria.");
    } finally {
      setIsBulkDeleting(false);
    }
  };

  // Tratamento de falhas de carregamento de favicons com cascata de fallbacks
  const handleFaviconImgError = (e: React.SyntheticEvent<HTMLImageElement, Event>, fallbackUrl?: string) => {
    const target = e.currentTarget;
    const domain = extractDomain(target.src) || extractDomain(fallbackUrl || "") || extractDomain(novaUrl);
    if (!domain) {
      target.style.display = "none";
      return;
    }
    const apex = extractApexDomain(domain);
    const step = Number(target.dataset.fallbackStep || 0);

    if (step === 0 && apex && apex !== domain) {
      // Passo 1: Tenta Google s2 no domínio raiz (apex)
      target.dataset.fallbackStep = "1";
      target.src = `https://www.google.com/s2/favicons?domain=${apex}&sz=128`;
    } else if (step <= 1) {
      // Passo 2: Tenta DuckDuckGo no subdomínio
      target.dataset.fallbackStep = "2";
      target.src = `https://icons.duckduckgo.com/ip3/${domain}.ico`;
    } else if (step === 2 && apex && apex !== domain) {
      // Passo 3: Tenta DuckDuckGo no domínio raiz (apex)
      target.dataset.fallbackStep = "3";
      target.src = `https://icons.duckduckgo.com/ip3/${apex}.ico`;
    } else if (step <= 3) {
      // Passo 4: Tenta favicon.ico direto
      target.dataset.fallbackStep = "4";
      target.src = `https://${domain}/favicon.ico`;
    } else {
      // Oculta imagem quebrada
      target.style.display = "none";
    }
  };

  // Busca explícita de favicon para a URL atual (via backend com inspeção de HTML e fallbacks inteligentes)
  const handleFetchFavicon = async (targetUrl?: string, silent = false) => {
    const urlToCheck = (targetUrl || novaUrl).trim();
    const domain = extractDomain(urlToCheck);
    if (!domain) {
      if (!silent) toast.error("Insira uma URL ou domínio válido (ex: app.bezura.com.br, pass.proton.me)");
      return;
    }

    const apex = extractApexDomain(domain);
    const initialFavicon = apex && apex !== domain
      ? `https://www.google.com/s2/favicons?domain=${apex}&sz=128`
      : `https://www.google.com/s2/favicons?domain=${domain}&sz=128`;
    setAutoFavicon(initialFavicon);
    setNovoIcone(initialFavicon);

    setIsFetchingFavicon(true);
    try {
      const res = await desktopService.fetchFavicon(urlToCheck);
      if (res && res.faviconUrl) {
        setAutoFavicon(res.faviconUrl);
        setNovoIcone(res.faviconUrl);
        if (!silent) toast.success(`Favicon oficial localizado para ${domain}!`);
      }
    } catch {
      // Se a rota backend falhar, aplica fallback com o domínio raiz (apex)
      if (apex && apex !== domain) {
        const apexFavicon = `https://www.google.com/s2/favicons?domain=${apex}&sz=128`;
        setAutoFavicon(apexFavicon);
        setNovoIcone(apexFavicon);
      }
    } finally {
      setIsFetchingFavicon(false);
    }
  };

  // Automação: extrair domínio ao digitar e agendar busca profunda do favicon oficial
  const handleUrlChange = (val: string) => {
    setNovaUrl(val);
    const domain = extractDomain(val);
    if (domain) {
      const apex = extractApexDomain(domain);
      const initialFavicon = apex && apex !== domain
        ? `https://www.google.com/s2/favicons?domain=${apex}&sz=128`
        : `https://www.google.com/s2/favicons?domain=${domain}&sz=128`;
      setAutoFavicon(initialFavicon);
      setNovoIcone(initialFavicon);
    } else if (!val.trim()) {
      setAutoFavicon(null);
    }
  };

  // Debounce automático: ao colar ou digitar a URL, busca o favicon oficial direto no site
  useEffect(() => {
    if (!novaUrl.trim()) return;
    const domain = extractDomain(novaUrl);
    if (!domain) return;

    const timer = setTimeout(() => {
      handleFetchFavicon(novaUrl, true);
    }, 600);

    return () => clearTimeout(timer);
  }, [novaUrl]);

  // Busca customizada de favicon na galeria de ícones
  const handleSearchCustomFavicon = async () => {
    const domain = extractDomain(customFaviconDomain);
    if (!domain) {
      toast.error("Digite um site ou domínio válido (ex: bezura.com.br, github.com)");
      return;
    }
    const favUrl = `https://www.google.com/s2/favicons?domain=${domain}&sz=128`;
    setCustomFaviconPreview(favUrl);

    try {
      const res = await desktopService.fetchFavicon(customFaviconDomain);
      if (res && res.faviconUrl) {
        setCustomFaviconPreview(res.faviconUrl);
      }
      toast.success(`Ícone encontrado para ${domain}!`);
    } catch {
      toast.success(`Ícone encontrado para ${domain}!`);
    }
  };

  const resetForm = () => {
    setEditingShortcut(null);
    setNovoNome("");
    setNovaUrl("");
    setNovaDescricao("");
    setNovoGrupo("Geral");
    setIsCustomGrupo(false);
    setNovaCategoria("Geral");
    setIsCustomCategory(false);
    setNovoTipo("external");
    setNovoIcone("globe");
    setAutoFavicon(null);
    setCustomFaviconDomain("");
    setCustomFaviconPreview(null);
  };

  const handleCloseModal = () => {
    setIsEditing(false);
    resetForm();
  };

  const handleOpenEdit = (shortcut: DesktopShortcut) => {
    setEditingShortcut(shortcut);
    setNovoNome(shortcut.nome);
    setNovaUrl(shortcut.url);
    setNovaDescricao(shortcut.descricao || "");
    const rawTipo = shortcut.tipo;
    setNovoTipo(rawTipo === "same_tab" || rawTipo === "new_window" ? rawTipo : "external");
    setNovoIcone(shortcut.icone || "globe");

    const grp = shortcut.grupo || "Geral";
    if (allKnownGrupos.includes(grp)) {
      setIsCustomGrupo(false);
      setNovoGrupo(grp);
    } else {
      setIsCustomGrupo(true);
      setNovoGrupo(grp);
    }

    const cat = shortcut.categoria || "Geral";
    if (DEFAULT_CATEGORIES.includes(cat) || allKnownCategories.includes(cat)) {
      setIsCustomCategory(false);
      setNovaCategoria(cat);
    } else {
      setIsCustomCategory(true);
      setNovaCategoria(cat);
    }

    setActiveTab(shortcut.is_principal ? "principal" : "pessoal");
    setIsEditing(true);
    setContextMenu(null);
  };

  const handleShortcutContextMenu = (e: React.MouseEvent, shortcut: DesktopShortcut) => {
    e.preventDefault();
    e.stopPropagation();

    const menuWidth = 224;
    const menuHeight = 260;
    let x = e.clientX;
    let y = e.clientY;

    if (x + menuWidth > window.innerWidth) {
      x = Math.max(10, window.innerWidth - menuWidth - 12);
    }
    if (y + menuHeight > window.innerHeight) {
      y = Math.max(10, window.innerHeight - menuHeight - 12);
    }

    setContextMenu({ x, y, shortcut });
  };

  // Fechar menu de contexto ao clicar fora, rolar ou pressionar Escape
  useEffect(() => {
    if (!contextMenu) return;

    const handleCloseMenu = () => setContextMenu(null);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setContextMenu(null);
    };

    window.addEventListener("click", handleCloseMenu);
    window.addEventListener("scroll", handleCloseMenu, true);
    window.addEventListener("resize", handleCloseMenu);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("click", handleCloseMenu);
      window.removeEventListener("scroll", handleCloseMenu, true);
      window.removeEventListener("resize", handleCloseMenu);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [contextMenu]);

  // Mutations
  const createMutation = useMutation({
    mutationFn: (payload: Partial<DesktopShortcut>) => desktopService.createShortcut(payload, isAuthenticated),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["desktop-shortcuts"] });
      toast.success("Atalho adicionado com sucesso!");
      resetForm();
    },
    onError: (err: any) => {
      toast.error(err?.response?.data?.error || "Erro ao adicionar atalho.");
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: Partial<DesktopShortcut> }) =>
      desktopService.updateShortcut(id, payload, isAuthenticated),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["desktop-shortcuts"] });
      toast.success("Atalho atualizado com sucesso!");
      handleCloseModal();
    },
    onError: (err: any) => {
      toast.error(err?.response?.data?.error || "Erro ao atualizar atalho.");
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => desktopService.deleteShortcut(id, isAuthenticated),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["desktop-shortcuts"] });
      toast.success("Atalho removido com sucesso.");
    },
    onError: (err: any) => {
      toast.error(err?.response?.data?.error || "Erro ao remover atalho.");
    },
  });

  const handleLaunch = (shortcut: DesktopShortcut) => {
    if (shortcut.url) {
      let target = shortcut.url.trim();
      if (target.startsWith("/")) {
        if (shortcut.tipo === "external") {
          window.open(target, "_blank", "noopener,noreferrer");
        } else if (shortcut.tipo === "new_window") {
          window.open(target, "_blank", "noopener,noreferrer,width=1280,height=800,resizable=yes,scrollbars=yes");
        } else {
          navigate(target);
        }
        return;
      }
      if (!/^https?:\/\//i.test(target)) {
        target = `https://${target}`;
      }
      if (shortcut.tipo === "same_tab") {
        window.location.href = target;
      } else if (shortcut.tipo === "new_window") {
        window.open(target, "_blank", "noopener,noreferrer,width=1280,height=800,menubar=yes,toolbar=yes,location=yes,resizable=yes,scrollbars=yes");
      } else {
        window.open(target, "_blank", "noopener,noreferrer");
      }
    }
  };

  // Adicionar atalho compartilhado à Área Pessoal
  const handleAddSharedToPersonal = (s: DesktopShortcut) => {
    createMutation.mutate({
      nome: s.nome,
      url: s.url,
      descricao: s.descricao,
      tipo: s.tipo,
      icone: s.icone,
      grupo: s.grupo || "Geral",
      categoria: s.categoria,
      is_principal: false,
    });
  };

  // Copiar todos os atalhos compartilhados para a Área Pessoal
  const handleAddAllSharedToPersonal = () => {
    const toAdd = principalShortcuts.filter(
      (s) => !isAlreadyInPersonal(s.url) && !isAlreadyInPersonal(s.nome)
    );
    if (toAdd.length === 0) {
      toast.info("Todos os atalhos compartilhados já estão na sua Área Pessoal.");
      return;
    }
    toAdd.forEach((s) => {
      createMutation.mutate({
        nome: s.nome,
        url: s.url,
        descricao: s.descricao,
        tipo: s.tipo,
        icone: s.icone,
        categoria: s.categoria,
        is_principal: false,
      });
    });
    toast.success(`${toAdd.length} atalho(s) adicionados à sua Área Pessoal!`);
  };

  // Adicionar atalho pré-pronto do catálogo ao destino ativo (Compartilhada ou Pessoal)
  const handleAddPreset = (tool: PresetTool) => {
    const isPrincipalTarget = activeTab === "principal" && canEditPrincipal;
    createMutation.mutate({
      nome: tool.nome,
      url: tool.url,
      descricao: tool.descricao,
      tipo: "external",
      icone: tool.icone,
      categoria: tool.categoria,
      is_principal: isPrincipalTarget,
    });
  };

  const isAlreadyInTarget = (urlOrName: string) => {
    const lower = urlOrName.toLowerCase().trim();
    if (activeTab === "principal") {
      return principalShortcuts.some(
        (s) => s.url.toLowerCase().trim() === lower || s.nome.toLowerCase().trim() === lower
      );
    }
    return personalShortcuts.some(
      (s) => s.url.toLowerCase().trim() === lower || s.nome.toLowerCase().trim() === lower
    );
  };

  // Atalhos de teclado: 1 a 9 e Enter para abrir; Setas Esquerda/Direita para alternar áreas
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (isEditing || iconPickerOpen || catalogModalOpen) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)) {
        return;
      }

      if (e.key === "ArrowRight") {
        switchToWorkspace("pessoal");
        return;
      }
      if (e.key === "ArrowLeft") {
        switchToWorkspace("principal");
        return;
      }

      const num = parseInt(e.key, 10);
      if (!isNaN(num) && num >= 1 && num <= 9) {
        const item = currentActiveShortcuts[num - 1];
        if (item) {
          e.preventDefault();
          handleLaunch(item);
        }
      } else if (e.key === "Enter" && currentActiveShortcuts.length > 0) {
        e.preventDefault();
        handleLaunch(currentActiveShortcuts[0]);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentActiveShortcuts, isEditing, iconPickerOpen]);

  // Renderizador Universal de Ícones: Suporta Favicons URL, Emojis, Logos Oficiais e Ícones Lucide
  const renderIcon = (shortcut: DesktopShortcut) => {
    const icone = (shortcut.icone || "").trim();
    const nomeLower = shortcut.nome.toLowerCase();

    // 1. Logos Oficiais da Suíte Logan & Parceiros
    if (icone === "suite-gestor" || nomeLower === "logan gestor") {
      return (
        <img
          src="/assets/suite-gestor.png"
          alt="Logan Gestor"
          className="w-16 h-16 sm:w-20 sm:h-20 object-contain drop-shadow-[0_10px_22px_rgba(2,132,199,0.45)] transition-transform duration-300 group-hover:scale-110"
        />
      );
    }
    if (icone === "suite-noc" || nomeLower === "noc logan") {
      return (
        <img
          src="/assets/suite-noc.png"
          alt="NOC Logan"
          className="w-16 h-16 sm:w-20 sm:h-20 object-contain drop-shadow-[0_10px_22px_rgba(16,185,129,0.45)] transition-transform duration-300 group-hover:scale-110"
        />
      );
    }
    if (icone === "acronis" || nomeLower.includes("acronis")) {
      return <AcronisLogo className="w-16 h-16 sm:w-20 sm:h-20 drop-shadow-[0_8px_20px_rgba(0,176,255,0.4)] transition-transform duration-300 group-hover:scale-110" />;
    }
    if (icone === "zabbix" || nomeLower.includes("zabbix")) {
      return <ZabbixLogo className="w-16 h-16 sm:w-20 sm:h-20 drop-shadow-[0_8px_20px_rgba(212,0,0,0.4)] transition-transform duration-300 group-hover:scale-110" />;
    }
    if (icone === "grafana" || nomeLower.includes("grafana")) {
      return <GrafanaLogo className="w-16 h-16 sm:w-20 sm:h-20 drop-shadow-[0_8px_20px_rgba(240,90,40,0.45)] transition-transform duration-300 group-hover:scale-110" />;
    }
    if (icone === "uptime" || nomeLower.includes("uptime")) {
      return <UptimeKumaLogo className="w-16 h-16 sm:w-20 sm:h-20 drop-shadow-[0_8px_20px_rgba(92,221,139,0.4)] transition-transform duration-300 group-hover:scale-110" />;
    }

    // 2. Favicon de URL (Google Favicon ou Imagem Direta com fallback progressivo)
    if (icone.startsWith("http://") || icone.startsWith("https://") || icone.startsWith("data:image")) {
      return (
        <img
          src={icone}
          alt={shortcut.nome}
          className="w-14 h-14 sm:w-16 sm:h-16 object-contain rounded-2xl drop-shadow-[0_8px_20px_rgba(0,0,0,0.35)] transition-transform duration-300 group-hover:scale-110 bg-white/5 p-1"
          onError={(e) => handleFaviconImgError(e, shortcut.url)}
        />
      );
    }

    // 3. Emoji
    if (isEmoji(icone)) {
      return (
        <span className="text-4xl sm:text-5xl select-none leading-none drop-shadow-[0_8px_16px_rgba(0,0,0,0.3)] transition-transform duration-300 group-hover:scale-110">
          {icone}
        </span>
      );
    }

    // 4. Ícone Lucide Mapeado
    const LucideComponent = LUCIDE_ICONS_MAP[icone.toLowerCase()] || Globe;
    return (
      <LucideComponent className="w-14 h-14 text-sky-400 drop-shadow-[0_6px_16px_rgba(56,189,248,0.4)] transition-transform duration-300 group-hover:scale-110" />
    );
  };

  // Renderizador de Ícone no Preview do Formulário
  const renderPreviewIcon = (icone: string) => {
    if (!icone) return <Globe className="w-4 h-4 text-slate-400" />;
    if (icone === "suite-gestor") return <img src="/assets/suite-gestor.png" className="w-5 h-5 max-w-[20px] max-h-[20px] object-contain" alt="" />;
    if (icone === "suite-noc") return <img src="/assets/suite-noc.png" className="w-5 h-5 max-w-[20px] max-h-[20px] object-contain" alt="" />;
    if (icone === "acronis") return <div className="w-5 h-5 max-w-[20px] max-h-[20px] flex items-center justify-center shrink-0 overflow-hidden"><AcronisLogo className="w-full h-full object-contain" /></div>;
    if (icone === "zabbix") return <div className="w-5 h-5 max-w-[20px] max-h-[20px] flex items-center justify-center shrink-0 overflow-hidden"><ZabbixLogo className="w-full h-full object-contain" /></div>;
    if (icone === "grafana") return <div className="w-5 h-5 max-w-[20px] max-h-[20px] flex items-center justify-center shrink-0 overflow-hidden"><GrafanaLogo className="w-full h-full object-contain" /></div>;
    if (icone === "uptime") return <div className="w-5 h-5 max-w-[20px] max-h-[20px] flex items-center justify-center shrink-0 overflow-hidden"><UptimeKumaLogo className="w-full h-full object-contain" /></div>;
    if (icone.startsWith("http://") || icone.startsWith("https://") || icone.startsWith("data:")) {
      return (
        <img
          src={icone}
          className="w-5 h-5 max-w-[20px] max-h-[20px] object-contain rounded-sm"
          alt=""
          onError={(e) => handleFaviconImgError(e, icone)}
        />
      );
    }
    if (isEmoji(icone)) {
      return <span className="text-lg leading-none">{icone}</span>;
    }
    const Comp = LUCIDE_ICONS_MAP[icone.toLowerCase()] || Globe;
    return <Comp className="w-4 h-4 text-sky-500" />;
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!novoNome.trim() || !novaUrl.trim()) {
      toast.error("Preencha o nome e o link da aplicação.");
      return;
    }
    const grupoFinal = isCustomGrupo ? (novoGrupo.trim() || "Geral") : novoGrupo;
    const categoriaFinal = isCustomCategory ? (novaCategoria.trim() || "Geral") : novaCategoria;

    if (editingShortcut) {
      updateMutation.mutate({
        id: editingShortcut.id,
        payload: {
          nome: novoNome.trim(),
          descricao: novaDescricao.trim() || null,
          url: novaUrl.trim(),
          tipo: novoTipo,
          icone: novoIcone || "globe",
          grupo: grupoFinal,
          categoria: categoriaFinal,
        },
      });
    } else {
      createMutation.mutate({
        nome: novoNome.trim(),
        descricao: novaDescricao.trim() || null,
        url: novaUrl.trim(),
        tipo: novoTipo,
        icone: novoIcone || "globe",
        grupo: grupoFinal,
        categoria: categoriaFinal,
        is_principal: canEditPrincipal && activeTab === "principal",
      });
    }
  };

  const bgStyleClass =
    appearance.backgroundStyle === "deep_blue"
      ? "bg-gradient-to-br from-[#040b1f] via-[#0a1e47] to-[#082f49] text-slate-100"
      : appearance.backgroundStyle === "purple_aurora"
      ? "bg-gradient-to-br from-[#0f0724] via-[#24104f] to-[#1e1b4b] text-slate-100"
      : appearance.backgroundStyle === "emerald_matrix"
      ? "bg-gradient-to-br from-[#031917] via-[#063b33] to-[#022c22] text-slate-100"
      : appearance.backgroundStyle === "slate_pro"
      ? "bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 text-slate-100"
      : appearance.backgroundStyle === "clean_light"
      ? "bg-gradient-to-br from-slate-100 via-white to-sky-50 text-slate-800"
      : "bg-slate-100 text-slate-800 dark:bg-[#0a0f1d] dark:text-slate-100";

  return (
    <div
      className={cn(
        "relative h-screen h-[100dvh] w-full flex flex-col justify-between selection:bg-sky-500/20 overflow-hidden font-sans transition-colors duration-200",
        bgStyleClass
      )}
    >
      {/* Background Decorativo com Luzes Sutis e Transição de Cores entre Ambientes */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden opacity-30 dark:opacity-100 transition-opacity">
        <div
          className={cn(
            "absolute -top-40 left-1/4 h-96 w-96 rounded-full blur-[130px] transition-all duration-700",
            workspaceView === "principal" ? "bg-sky-500/15" : "bg-purple-600/20"
          )}
        />
        <div
          className={cn(
            "absolute bottom-10 right-1/4 h-96 w-96 rounded-full blur-[140px] transition-all duration-700",
            workspaceView === "principal" ? "bg-emerald-500/15" : "bg-indigo-600/20"
          )}
        />
        <div
          className={cn(
            "absolute top-1/2 -left-20 h-80 w-80 rounded-full blur-[110px] transition-all duration-700",
            workspaceView === "principal" ? "bg-cyan-500/10" : "bg-fuchsia-600/15"
          )}
        />
      </div>

      {/* 1. Barra Superior do Desktop (Top Bar - Fixa no estilo Dark Glass) */}
      <header
        className={cn(
          "relative z-20 w-full px-6 py-3.5 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b backdrop-blur-md transition-colors shrink-0",
          appearance.headerTheme === "purple_cyber"
            ? "border-purple-400/40 bg-gradient-to-r from-[#1a0b3b]/95 via-[#2e1065]/95 to-[#1e1b4b]/95 shadow-[0_4px_24px_-4px_rgba(168,85,247,0.35)]"
            : appearance.headerTheme === "emerald_tech"
            ? "border-emerald-400/40 bg-gradient-to-r from-[#042f2e]/95 via-[#064e3b]/95 to-[#022c22]/95 shadow-[0_4px_24px_-4px_rgba(52,211,153,0.3)]"
            : appearance.headerTheme === "slate_dark"
            ? "border-white/15 bg-slate-950/90 shadow-lg"
            : "border-cyan-400/40 bg-gradient-to-r from-[#071530]/95 via-[#0b234d]/95 to-[#081a3a]/95 shadow-[0_4px_24px_-4px_rgba(34,211,238,0.35)]"
        )}
      >
        {/* Lado Esquerdo: Logo MAVTC + Relógio */}
        <div className="flex items-center gap-4">
          <div
            onClick={() => navigate("/")}
            className="flex items-center gap-2.5 cursor-pointer select-none group"
          >
            {appearance.customLogoUrl ? (
              <img
                src={appearance.customLogoUrl}
                alt="Logo"
                className="h-9 max-w-[160px] object-contain group-hover:scale-105 transition-transform"
              />
            ) : (
              <>
                <img
                  src="/assets/mavtc-icon.png"
                  alt="MAVTC"
                  className="h-9 w-9 object-contain group-hover:scale-105 transition-transform"
                />
                <img
                  src="/assets/mavtc-wordmark.png"
                  alt="MAVTC Workspace Hub"
                  className="h-8 object-contain"
                />
              </>
            )}
          </div>
          <div className="h-6 w-px bg-white/15 hidden sm:block" />
          <div className="hidden sm:flex flex-col">
            <span className="text-xs font-mono font-bold text-white tracking-wider">
              {currentTime.toLocaleTimeString("pt-BR")}
            </span>
            <span className="text-[10px] text-slate-400 capitalize">
              {currentTime.toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "short" })}
            </span>
          </div>
        </div>

        {/* Centro: Barra de Busca */}
        <div className="flex-1 max-w-xl flex items-center gap-3">
          <div className="relative flex-1" data-tour="search">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={
                workspaceView === "principal"
                  ? "Buscar na Área Compartilhada..."
                  : "Buscar nos meus atalhos pessoais..."
              }
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 focus:border-sky-500 focus:bg-white/10 focus:ring-2 focus:ring-sky-500/20 text-xs text-white placeholder:text-slate-400 outline-none transition-all"
            />
          </div>
        </div>

        {/* Lado Direito: Perfil e Conta */}
        <div className="flex items-center gap-2.5">
          {user ? (
            <div className="flex items-center gap-2 pl-2 border-l border-white/10">
              {isAdmin && (
                <button
                  type="button"
                  onClick={() => navigate("/users")}
                  className="hidden xl:inline-flex px-2.5 py-1.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-[11px] font-semibold text-slate-300 hover:text-white transition-all cursor-pointer"
                >
                  Admin
                </button>
              )}
              <div className="w-8 h-8 rounded-full overflow-hidden bg-gradient-to-tr from-sky-500 to-indigo-600 flex items-center justify-center text-xs font-black text-white shadow-xs shrink-0 border border-white/20">
                {user.avatarUrl ? (
                  <img
                    src={user.avatarUrl}
                    alt={user.name || "Usuário"}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                ) : (
                  <span>{user.name?.charAt(0)?.toUpperCase() || "U"}</span>
                )}
              </div>
              <div className="hidden lg:flex flex-col text-left">
                <span className="text-xs font-bold text-white leading-tight">{user.name || "Usuário"}</span>
                <span className="text-[10px] text-slate-400">{user.role || "Operador"}</span>
              </div>
              <button
                type="button"
                onClick={logout}
                className="p-1.5 text-slate-400 hover:text-rose-400 transition-colors cursor-pointer"
                title="Sair do Sistema"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2 pl-2 border-l border-white/10">
              <button
                type="button"
                onClick={() => navigate("/login")}
                className="px-3 py-1.5 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-xs font-semibold text-white transition-all cursor-pointer"
              >
                Entrar
              </button>
              <button
                type="button"
                onClick={() => navigate("/register")}
                className="px-3 py-1.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-xs font-bold text-white shadow-md shadow-sky-500/25 transition-all cursor-pointer"
              >
                Criar Conta
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Botões Flutuantes Laterais para Transição Deslizante (Slide) */}
      {workspaceView === "principal" && (
        <button
          type="button"
          data-tour="slide-btn"
          onClick={() => switchToWorkspace("pessoal")}
          className="fixed right-0 top-1/2 -translate-y-1/2 z-30 hidden md:flex items-center gap-3 pl-4 pr-3 py-4 rounded-l-2xl bg-indigo-600/90 hover:bg-indigo-500 text-white shadow-2xl shadow-indigo-950/60 backdrop-blur-md transition-all duration-300 hover:pl-5 group cursor-pointer border-y border-l border-white/20"
          title="Arrastar / Deslizar para Área de Trabalho Pessoal (→)"
        >
          <div className="flex flex-col items-end">
            <span className="text-[9px] uppercase font-black tracking-widest text-indigo-200">Deslizar</span>
            <span className="text-xs font-bold leading-tight flex items-center gap-1.5">
              <span>Área Pessoal</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-indigo-950/60 text-indigo-200 font-mono">
                {personalShortcuts.length}
              </span>
            </span>
          </div>
          <ChevronRight className="w-5 h-5 text-white transition-transform duration-300 group-hover:translate-x-1" />
        </button>
      )}

      {workspaceView === "pessoal" && (
        <button
          type="button"
          onClick={() => switchToWorkspace("principal")}
          className="fixed left-0 top-1/2 -translate-y-1/2 z-30 hidden md:flex items-center gap-3 pr-4 pl-3 py-4 rounded-r-2xl bg-sky-600/90 hover:bg-sky-500 text-white shadow-2xl shadow-sky-950/60 backdrop-blur-md transition-all duration-300 hover:pr-5 group cursor-pointer border-y border-r border-white/20"
          title="Arrastar / Deslizar de volta para Área Compartilhada (←)"
        >
          <ChevronLeft className="w-5 h-5 text-white transition-transform duration-300 group-hover:-translate-x-1" />
          <div className="flex flex-col items-start">
            <span className="text-[9px] uppercase font-black tracking-widest text-sky-200">Deslizar</span>
            <span className="text-xs font-bold leading-tight flex items-center gap-1.5">
              <span>Área Compartilhada</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-sky-950/60 text-sky-200 font-mono">
                {principalShortcuts.length}
              </span>
            </span>
          </div>
        </button>
      )}

      {/* 2. Área Central com Efeito de Transição Horizontal Deslizante (Slide) */}
      <div className="relative z-10 flex-1 overflow-hidden w-full min-h-0" data-tour="apps-grid">
        {/* Botões flutuantes no canto superior direito da área de apps */}
        <div className="absolute top-4 right-5 z-30 flex items-center gap-2">
          {isSuperAdmin && (
            <button
              type="button"
              onClick={() => navigate("/admin/tenants")}
              className="p-2.5 rounded-2xl border border-amber-400/35 bg-slate-900/75 hover:bg-slate-800/95 text-amber-300 hover:text-amber-200 shadow-lg shadow-black/40 backdrop-blur-md transition-all hover:scale-105 hover:border-amber-400/60 cursor-pointer flex items-center gap-1.5"
              title="Gerenciar Todos os Clientes (Master Admin)"
            >
              <Building2 className="w-5 h-5" />
            </button>
          )}
          <button
            type="button"
            data-tour="gear"
            onClick={() => {
              setActiveTab(workspaceView);
              setConfigChoiceOpen(true);
            }}
            className="p-2.5 rounded-2xl border border-cyan-400/25 bg-slate-900/75 hover:bg-slate-800/95 text-cyan-300 hover:text-white shadow-lg shadow-black/40 backdrop-blur-md transition-all hover:scale-105 hover:border-cyan-400/50 cursor-pointer"
            title="Configurar Aplicativos e Atalhos da Área de Trabalho"
          >
            <Settings className="w-5 h-5" />
          </button>
        </div>

        <div
          className={cn(
            "w-[200%] h-full flex transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)]",
            workspaceView === "pessoal" ? "-translate-x-1/2" : "translate-x-0"
          )}
        >
          {/* SLIDE 1: ÁREA COMPARTILHADA (CORPORATIVA) */}
          <main
            data-slide="principal"
            onMouseDown={handleMainMouseDown}
            className="w-1/2 h-full overflow-y-auto px-6 sm:px-10 lg:px-16 py-6 flex flex-col max-w-7xl mx-auto custom-scrollbar select-none"
          >
            <div className="my-auto w-full py-4">
            {/* Cabeçalho da Área Compartilhada */}
            <div className="mb-4 flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20">
                  <Building2 className="w-3.5 h-3.5" />
                  Área Compartilhada
                </span>
                <h1 className="text-lg sm:text-xl font-medium text-slate-800 dark:text-slate-200 tracking-tight">
                  Central de Operações
                </h1>
                <span className="text-xs text-slate-400 dark:text-slate-500 font-normal hidden sm:inline">
                  &bull; {filteredPrincipal.length} {filteredPrincipal.length === 1 ? "módulo ativo" : "módulos ativos"}
                </span>
              </div>

              {/* Seletor de Setor + Categoria da Área Compartilhada */}
              {principalGrupos.length > 1 && (
                <div className="w-full flex flex-wrap items-center gap-2 pt-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mr-1">Setor:</span>
                  {principalGrupos.map((grp) => (
                    <button
                      key={grp}
                      type="button"
                      onClick={() => {
                        setSelectedGrupo(grp);
                        setSelectedCategory("todos");
                      }}
                      className={cn(
                        "px-3.5 py-1.5 rounded-xl text-xs font-semibold capitalize transition-all cursor-pointer whitespace-nowrap",
                        selectedGrupo === grp
                          ? "bg-cyan-500 text-white font-bold shadow-md shadow-cyan-500/30"
                          : "bg-white/5 text-slate-400 hover:text-white hover:bg-white/10"
                      )}
                    >
                      {grp}
                    </button>
                  ))}
                </div>
              )}

              {principalCategories.length > 1 && (
                <div className="w-full flex flex-wrap items-center gap-2 pt-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mr-1">Categoria:</span>
                  {principalCategories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      onContextMenu={(e) => {
                        if (cat === "todos" || cat === "Geral" || !canEditPrincipal) return;
                        e.preventDefault();
                        e.stopPropagation();
                        setContextMenu(null);
                        setCategoryContextMenu({
                          x: e.clientX,
                          y: e.clientY,
                          field: "categoria",
                          name: cat,
                          isPrincipal: true,
                        });
                      }}
                      className={cn(
                        "px-3.5 py-1.5 rounded-xl text-xs font-semibold capitalize transition-all cursor-pointer whitespace-nowrap",
                        selectedCategory === cat
                          ? "bg-sky-500 text-white font-bold shadow-md shadow-sky-500/30"
                          : "bg-slate-200/70 text-slate-600 hover:text-slate-900 hover:bg-slate-300/80 dark:bg-white/5 dark:text-slate-400 dark:hover:text-white dark:hover:bg-white/10"
                      )}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Grade de Apps da Área Compartilhada: items-start garante que todos os ícones fiquem na mesma linha horizontal */}
            <div
              className={cn(
                "py-6 max-w-6xl mx-auto",
                appearance.gridColumns === "auto"
                  ? "flex flex-wrap items-start justify-center gap-6 sm:gap-10 lg:gap-12"
                  : cn(
                      "grid justify-items-center gap-4 sm:gap-6",
                      appearance.gridColumns === 4 && "grid-cols-2 sm:grid-cols-3 md:grid-cols-4",
                      appearance.gridColumns === 5 && "grid-cols-2 sm:grid-cols-3 md:grid-cols-5",
                      appearance.gridColumns === 6 && "grid-cols-2 sm:grid-cols-4 md:grid-cols-6",
                      appearance.gridColumns === 7 && "grid-cols-2 sm:grid-cols-4 md:grid-cols-7",
                      appearance.gridColumns === 8 && "grid-cols-2 sm:grid-cols-4 md:grid-cols-8"
                    )
              )}
            >
              {filteredPrincipal.map((shortcut, index) => {
                const brandColor = getToolBrandColor(shortcut);
                const shortcutKey = index < 9 ? `${index + 1}` : "↵";
                const cardWidthClass =
                  appearance.shortcutSize === "sm"
                    ? "w-24 sm:w-28"
                    : appearance.shortcutSize === "lg"
                    ? "w-36 sm:w-44"
                    : "w-32 sm:w-36";
                const iconOuterClass =
                  appearance.shortcutSize === "sm"
                    ? "w-14 h-14 sm:w-16 sm:h-16"
                    : appearance.shortcutSize === "lg"
                    ? "w-24 h-24 sm:w-28 sm:h-28"
                    : "w-20 h-20 sm:w-22 sm:h-22";
                const iconInnerClass =
                  appearance.shortcutSize === "sm"
                    ? "w-12 h-12"
                    : appearance.shortcutSize === "lg"
                    ? "w-20 h-20"
                    : "w-16 h-16 sm:w-18 sm:h-18";

                return (
                  <div
                    key={shortcut.id}
                    data-shortcut-id={shortcut.id}
                    onClick={() => {
                      if (selectedShortcutIds.size > 0) {
                        setSelectedShortcutIds((prev) => {
                          const next = new Set(prev);
                          if (next.has(shortcut.id)) next.delete(shortcut.id);
                          else next.add(shortcut.id);
                          return next;
                        });
                        return;
                      }
                      handleLaunch(shortcut);
                    }}
                    onContextMenu={(e) => handleShortcutContextMenu(e, shortcut)}
                    className={cn(
                      "group relative flex flex-col items-center text-center p-3 sm:p-4 rounded-2xl cursor-pointer select-none transition-all duration-300 border focus:outline-none",
                      selectedShortcutIds.has(shortcut.id)
                        ? "bg-cyan-500/15 border-cyan-400/70 ring-2 ring-cyan-400/40 shadow-lg shadow-cyan-500/20"
                        : "bg-transparent border-transparent hover:bg-white/80 dark:hover:bg-white/[0.03] hover:border-slate-300/80 dark:hover:border-white/[0.08] hover:shadow-xl dark:hover:shadow-2xl dark:hover:shadow-black/40",
                      cardWidthClass
                    )}
                    title={shortcut.descricao || shortcut.nome}
                  >
                    {/* Dica de atalho (1..9, ↵) */}
                    <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-20">
                      <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-md bg-slate-200/90 dark:bg-white/10 border border-slate-300 dark:border-white/15 text-[9px] font-mono font-bold text-slate-700 dark:text-slate-300 shadow-xs backdrop-blur-xs">
                        {shortcutKey}
                      </span>
                    </div>

                    {/* Ícone puro com elevação suave APENAS no hover */}
                    <div className={cn("relative flex items-center justify-center shrink-0 mb-2.5 transition-transform duration-300 group-hover:-translate-y-1.5", iconOuterClass)}>
                      <div
                        className="absolute inset-1 rounded-full blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-300 pointer-events-none"
                        style={{ backgroundColor: brandColor }}
                      />
                      <div className={cn("relative z-10 flex items-center justify-center", iconInnerClass)}>
                        {renderIcon(shortcut)}
                      </div>
                    </div>

                    {/* Nome do Aplicativo */}
                    {appearance.showShortcutNames && shortcut.nome && (
                      <div className="w-full min-h-[2.5rem] flex items-start justify-center">
                        <h3 className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-100 group-hover:text-sky-600 dark:group-hover:text-sky-300 transition-colors break-words w-full text-center tracking-tight leading-snug line-clamp-2">
                          {shortcut.nome}
                        </h3>
                      </div>
                    )}

                    {/* Descrição em Tooltip Absoluto Flutuante: NUNCA afeta a altura do card ou a posição dos ícones */}
                    {shortcut.descricao && (
                      <div className="pointer-events-none absolute top-full left-1/2 -translate-x-1/2 mt-1.5 z-30 w-44 p-2 rounded-xl bg-slate-900/95 dark:bg-slate-950/95 text-white text-[10px] leading-tight text-center border border-white/10 shadow-xl opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200 backdrop-blur-md">
                        {shortcut.descricao}
                        <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rotate-45 bg-slate-900 dark:bg-slate-950 border-t border-l border-white/10" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {principalShortcuts.length === 0 ? (
              <div className="py-12 px-6 text-center bg-white/60 dark:bg-white/[0.02] rounded-3xl border border-dashed border-slate-300 dark:border-white/10 max-w-lg mx-auto space-y-4 shadow-sm my-6">
                <div className="w-14 h-14 rounded-2xl bg-sky-500/10 text-sky-400 flex items-center justify-center mx-auto border border-sky-500/20">
                  <Building2 className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-800 dark:text-white">
                    Sua Área Compartilhada está livre
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 max-w-sm mx-auto leading-relaxed">
                    Organize as ferramentas corporativas por setor e categoria para toda a sua equipe acessar em um só lugar.
                  </p>
                </div>
                {canEditPrincipal && (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab("principal");
                      setConfigChoiceOpen(true);
                    }}
                    className="px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold rounded-xl shadow-md transition-all inline-flex items-center gap-2 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Adicionar Primeiro Atalho</span>
                  </button>
                )}
              </div>
            ) : filteredPrincipal.length === 0 && (
              <div className="p-12 text-center bg-white/60 dark:bg-white/5 rounded-2xl border border-dashed border-slate-300 dark:border-white/10 max-w-md mx-auto space-y-3">
                <Search className="w-8 h-8 mx-auto text-slate-400 dark:text-slate-500" />
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Nenhum módulo encontrado na Área Compartilhada para a busca &quot;{search}&quot;.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setSelectedGrupo("todos");
                    setSelectedCategory("todos");
                  }}
                  className="text-xs font-bold text-sky-600 dark:text-sky-400 hover:underline cursor-pointer"
                >
                  Limpar busca
                </button>
              </div>
            )}
            </div>
          </main>

          {/* SLIDE 2: ÁREA PESSOAL (ATALHOS PRIVADOS DO OPERADOR) */}
          <main
            data-slide="pessoal"
            onMouseDown={handleMainMouseDown}
            className="w-1/2 h-full overflow-y-auto px-6 sm:px-10 lg:px-16 py-6 flex flex-col max-w-7xl mx-auto custom-scrollbar select-none"
          >
            <div className="my-auto w-full py-4">
            {/* Cabeçalho da Área Pessoal */}
            <div className="mb-4 flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20">
                  <User className="w-3.5 h-3.5" />
                  Área Pessoal Privada
                </span>
                <h1 className="text-lg sm:text-xl font-medium text-slate-800 dark:text-slate-200 tracking-tight">
                  Meus Atalhos de Trabalho
                </h1>
                <span className="text-xs text-slate-400 dark:text-slate-500 font-normal hidden sm:inline">
                  &bull; {filteredPersonal.length} {filteredPersonal.length === 1 ? "atalho configurado" : "atalhos configurados"}
                </span>
              </div>

              {/* Seletor de Categoria + Subcategoria da Área Pessoal */}
              {personalGrupos.length > 1 && (
                <div className="w-full flex flex-wrap items-center gap-2 pt-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mr-1">Categoria:</span>
                  {personalGrupos.map((grp) => (
                    <button
                      key={grp}
                      type="button"
                      onClick={() => {
                        setSelectedGrupo(grp);
                        setSelectedCategory("todos");
                      }}
                      className={cn(
                        "px-3.5 py-1.5 rounded-xl text-xs font-semibold capitalize transition-all cursor-pointer whitespace-nowrap",
                        selectedGrupo === grp
                          ? "bg-purple-600 text-white font-bold shadow-md shadow-purple-600/30"
                          : "bg-white/5 text-slate-400 hover:text-white hover:bg-white/10"
                      )}
                    >
                      {grp}
                    </button>
                  ))}
                </div>
              )}

              {personalCategories.length > 1 && (
                <div className="w-full flex flex-wrap items-center gap-2 pt-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mr-1">Subcategoria:</span>
                  {personalCategories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      onContextMenu={(e) => {
                        if (cat === "todos" || cat === "Geral") return;
                        e.preventDefault();
                        e.stopPropagation();
                        setContextMenu(null);
                        setCategoryContextMenu({
                          x: e.clientX,
                          y: e.clientY,
                          field: "categoria",
                          name: cat,
                          isPrincipal: false,
                        });
                      }}
                      className={cn(
                        "px-3.5 py-1.5 rounded-xl text-xs font-semibold capitalize transition-all cursor-pointer whitespace-nowrap",
                        selectedCategory === cat
                          ? "bg-indigo-600 text-white font-bold shadow-md shadow-indigo-600/30"
                          : "bg-slate-200/70 text-slate-600 hover:text-slate-900 hover:bg-slate-300/80 dark:bg-white/5 dark:text-slate-400 dark:hover:text-white dark:hover:bg-white/10"
                      )}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Se houver atalhos cadastrados na Área Pessoal */}
            {personalShortcuts.length > 0 ? (
              <div
                className={cn(
                  "py-6 max-w-6xl mx-auto",
                  appearance.gridColumns === "auto"
                    ? "flex flex-wrap items-start justify-center gap-6 sm:gap-10 lg:gap-12"
                    : cn(
                        "grid justify-items-center gap-4 sm:gap-6",
                        appearance.gridColumns === 4 && "grid-cols-2 sm:grid-cols-3 md:grid-cols-4",
                        appearance.gridColumns === 5 && "grid-cols-2 sm:grid-cols-3 md:grid-cols-5",
                        appearance.gridColumns === 6 && "grid-cols-2 sm:grid-cols-4 md:grid-cols-6",
                        appearance.gridColumns === 7 && "grid-cols-2 sm:grid-cols-4 md:grid-cols-7",
                        appearance.gridColumns === 8 && "grid-cols-2 sm:grid-cols-4 md:grid-cols-8"
                      )
                )}
              >
                {filteredPersonal.map((shortcut, index) => {
                  const brandColor = getToolBrandColor(shortcut);
                  const shortcutKey = index < 9 ? `${index + 1}` : "↵";
                  const cardWidthClass =
                    appearance.shortcutSize === "sm"
                      ? "w-24 sm:w-28"
                      : appearance.shortcutSize === "lg"
                      ? "w-36 sm:w-44"
                      : "w-32 sm:w-36";
                  const iconOuterClass =
                    appearance.shortcutSize === "sm"
                      ? "w-14 h-14 sm:w-16 sm:h-16"
                      : appearance.shortcutSize === "lg"
                      ? "w-24 h-24 sm:w-28 sm:h-28"
                      : "w-20 h-20 sm:w-22 sm:h-22";
                  const iconInnerClass =
                    appearance.shortcutSize === "sm"
                      ? "w-12 h-12"
                      : appearance.shortcutSize === "lg"
                      ? "w-20 h-20"
                      : "w-16 h-16 sm:w-18 sm:h-18";

                  return (
                    <div
                      key={shortcut.id}
                      data-shortcut-id={shortcut.id}
                      onClick={() => {
                        if (selectedShortcutIds.size > 0) {
                          setSelectedShortcutIds((prev) => {
                            const next = new Set(prev);
                            if (next.has(shortcut.id)) next.delete(shortcut.id);
                            else next.add(shortcut.id);
                            return next;
                          });
                          return;
                        }
                        handleLaunch(shortcut);
                      }}
                      onContextMenu={(e) => handleShortcutContextMenu(e, shortcut)}
                      className={cn(
                        "group relative flex flex-col items-center text-center p-3 sm:p-4 rounded-2xl cursor-pointer select-none transition-all duration-300 border focus:outline-none",
                        selectedShortcutIds.has(shortcut.id)
                          ? "bg-cyan-500/15 border-cyan-400/70 ring-2 ring-cyan-400/40 shadow-lg shadow-cyan-500/20"
                          : "bg-transparent border-transparent hover:bg-white/80 dark:hover:bg-white/[0.03] hover:border-slate-300/80 dark:hover:border-white/[0.08] hover:shadow-xl dark:hover:shadow-2xl dark:hover:shadow-black/40",
                        cardWidthClass
                      )}
                      title={shortcut.descricao || shortcut.nome}
                    >
                      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-20">
                        <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-md bg-slate-200/90 dark:bg-white/10 border border-slate-300 dark:border-white/15 text-[9px] font-mono font-bold text-slate-700 dark:text-slate-300 shadow-xs backdrop-blur-xs">
                          {shortcutKey}
                        </span>
                      </div>

                      <div className={cn("relative flex items-center justify-center shrink-0 mb-2.5 transition-transform duration-300 group-hover:-translate-y-1.5", iconOuterClass)}>
                        <div
                          className="absolute inset-1 rounded-full blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-300 pointer-events-none"
                          style={{ backgroundColor: brandColor }}
                        />
                        <div className={cn("relative z-10 flex items-center justify-center", iconInnerClass)}>
                          {renderIcon(shortcut)}
                        </div>
                      </div>

                      {appearance.showShortcutNames && shortcut.nome && (
                        <div className="w-full min-h-[2.5rem] flex items-start justify-center">
                          <h3 className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-300 transition-colors break-words w-full text-center tracking-tight leading-snug line-clamp-2">
                            {shortcut.nome}
                          </h3>
                        </div>
                      )}

                      {shortcut.descricao && (
                        <div className="pointer-events-none absolute top-full left-1/2 -translate-x-1/2 mt-1.5 z-30 w-44 p-2 rounded-xl bg-slate-900/95 dark:bg-slate-950/95 text-white text-[10px] leading-tight text-center border border-white/10 shadow-xl opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200 backdrop-blur-md">
                          {shortcut.descricao}
                          <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rotate-45 bg-slate-900 dark:bg-slate-950 border-t border-l border-white/10" />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              /* Estado Vazio Amigável para Área Pessoal */
              <div className="py-12 px-6 text-center bg-white/60 dark:bg-white/[0.02] rounded-3xl border border-dashed border-slate-300 dark:border-white/10 max-w-lg mx-auto space-y-4 shadow-sm my-6">
                <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center mx-auto border border-indigo-500/20">
                  <Sparkles className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-800 dark:text-white">
                    Sua Área de Trabalho Pessoal está livre
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 max-w-sm mx-auto leading-relaxed">
                    Personalize seus fluxos criando atalhos rápidos para ferramentas, sites ou módulos que você mais acessa. Eles ficam salvos e visíveis exclusivamente para o seu usuário.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    resetForm();
                    setActiveTab("pessoal");
                    setIsEditing(true);
                  }}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl shadow-md transition-all inline-flex items-center gap-2 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Adicionar Primeiro Atalho Pessoal</span>
                </button>
              </div>
            )}

            {personalShortcuts.length > 0 && filteredPersonal.length === 0 && (
              <div className="p-12 text-center bg-white/60 dark:bg-white/5 rounded-2xl border border-dashed border-slate-300 dark:border-white/10 max-w-md mx-auto space-y-3">
                <Search className="w-8 h-8 mx-auto text-slate-400 dark:text-slate-500" />
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Nenhum atalho encontrado na sua Área Pessoal para a busca "{search}".
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setSelectedGrupo("todos");
                    setSelectedCategory("todos");
                  }}
                  className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                >
                  Limpar busca
                </button>
              </div>
            )}
            </div>
          </main>
        </div>
      </div>

      {/* 3. Rodapé Desktop */}
      <footer
        data-tour="footer"
        className="relative z-10 w-full px-6 py-2.5 border-t border-cyan-400/15 bg-slate-950/70 backdrop-blur-md flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-400 shrink-0"
      >
        <div className="flex items-center gap-2.5">
          <img
            src="/assets/mavtc-icon.png"
            alt="MAVTC"
            className="w-4 h-4 object-contain"
          />
          <span className="font-semibold text-slate-200">MAVTC</span>
          <span className="text-slate-600">&bull;</span>
          <a
            href="https://mavi.tec.br"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-cyan-300 hover:text-cyan-200 font-medium transition-colors"
          >
            <img
              src="https://www.google.com/s2/favicons?domain=mavi.tec.br&sz=64"
              alt="Mavitec"
              className="w-3.5 h-3.5 rounded-xs"
            />
            <span>Mavitec &bull; mavi.tec.br</span>
          </a>
        </div>
        <div className="flex items-center gap-3 text-[10px] text-slate-500">
          <span>&copy; {new Date().getFullYear()} Mavitec Group. Todos os direitos reservados.</span>
          <button
            type="button"
            onClick={() => setTourOpen(true)}
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 text-cyan-300 hover:text-cyan-200 font-semibold transition-colors cursor-pointer"
            title="Abrir tutorial interativo"
          >
            <HelpCircle className="w-3 h-3" />
            <span>Tutorial</span>
          </button>
        </div>
      </footer>

      <WorkspaceSettingsModal
        open={configChoiceOpen}
        onClose={() => setConfigChoiceOpen(false)}
        activeTab={activeTab}
        canEditPrincipal={canEditPrincipal}
        isAuthenticated={isAuthenticated}
        isSuperAdmin={isSuperAdmin}
        shortcuts={activeTab === "principal" ? principalShortcuts : personalShortcuts}
        appearance={appearance}
        onChangeAppearance={handleChangeAppearance}
        sectorAccess={sectorAccess}
        onChangeSectorAccess={handleChangeSectorAccess}
        onOpenManual={() => {
          resetForm();
          setIsEditing(true);
        }}
        onOpenChromeImport={() => setChromeImportOpen(true)}
        onOpenCatalog={() => setCatalogModalOpen(true)}
        onNavigate={(path) => navigate(path)}
        onRefreshShortcuts={async () => {
          await queryClient.invalidateQueries({ queryKey: ["desktop-shortcuts"] });
        }}
      />

      {/* 4. Modal de Configuração da Área de Trabalho */}
      {isEditing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 dark:bg-slate-950/80 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="w-full max-w-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 rounded-3xl p-6 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto text-slate-900 dark:text-white">
            {/* Topo do Modal */}
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
              <div>
                <h2 className="text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
                  <Settings className="w-5 h-5 text-sky-500 dark:text-sky-400" />
                  <span>{editingShortcut ? "Editar Atalho" : "Cadastro Manual"}</span>
                  <span
                    className={cn(
                      "px-2 py-0.5 rounded-lg text-[10px] font-bold uppercase tracking-wider border",
                      activeTab === "principal"
                        ? "bg-sky-500/15 text-sky-300 border-sky-400/30"
                        : "bg-indigo-500/15 text-indigo-300 border-indigo-400/30"
                    )}
                  >
                    {activeTab === "principal" ? "Compartilhada" : "Pessoal"}
                  </span>
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Adicione, edite ou remova atalhos de ferramentas e sistemas.
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                {!editingShortcut && (
                  <button
                    type="button"
                    onClick={() => {
                      setIsEditing(false);
                      setConfigChoiceOpen(true);
                    }}
                    className="px-2.5 py-1.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-xs font-semibold text-slate-300 hover:text-white transition-colors cursor-pointer"
                  >
                    &larr; Opções
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="p-2 rounded-xl text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Se estiver configurando a Área Pessoal: Exibir Atalhos Compartilhados para Importar */}
            {activeTab === "pessoal" && (
              <div className="space-y-4">
                {/* 2. Lista de Atalhos da Área Compartilhada para Importar para a Área Pessoal */}
                {principalShortcuts.length > 0 && (
                  <div className="p-3.5 bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/5 rounded-2xl space-y-2.5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Building2 className="w-3.5 h-3.5 text-sky-500" />
                        <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                          Atalhos da Área Compartilhada (Logan & Ferramentas)
                        </h4>
                      </div>
                      <button
                        type="button"
                        onClick={handleAddAllSharedToPersonal}
                        className="text-[11px] font-bold text-sky-600 dark:text-sky-400 hover:underline cursor-pointer flex items-center gap-1"
                        title="Importar todos os atalhos da Área Compartilhada que ainda não estão na Área Pessoal"
                      >
                        <span>Copiar Todos</span>
                      </button>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Adicione qualquer ferramenta corporativa à sua Área Pessoal com 1 clique:
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-1">
                      {principalShortcuts.map((s) => {
                        const alreadyIn = isAlreadyInPersonal(s.url) || isAlreadyInPersonal(s.nome);

                        return (
                          <div
                            key={s.id}
                            className="p-2 rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-between gap-2 transition-all shadow-xs"
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <div className="w-7 h-7 min-w-[28px] max-w-[28px] min-h-[28px] max-h-[28px] flex items-center justify-center shrink-0 overflow-hidden">
                                {renderPreviewIcon(s.icone || "globe")}
                              </div>
                              <div className="min-w-0">
                                <span className="text-xs font-bold text-slate-800 dark:text-white block truncate leading-tight">
                                  {s.nome}
                                </span>
                                <span className="text-[10px] text-slate-400 block truncate">
                                  {s.categoria || "Geral"}
                                </span>
                              </div>
                            </div>

                            {alreadyIn ? (
                              <span className="px-2 py-0.5 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold border border-emerald-500/20 shrink-0 flex items-center gap-1">
                                <Check className="w-3 h-3" />
                                <span>Na Área</span>
                              </span>
                            ) : (
                              <button
                                type="button"
                                onClick={() => handleAddSharedToPersonal(s)}
                                disabled={createMutation.isPending}
                                className="px-2.5 py-1 rounded-lg bg-sky-500 hover:bg-sky-600 text-white text-[10px] font-bold transition-all shadow-xs shrink-0 cursor-pointer flex items-center gap-1"
                              >
                                <Plus className="w-3 h-3" />
                                <span>Adicionar</span>
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Formulário: Adicionar ou Editar Atalho */}
            <form onSubmit={handleFormSubmit} className="p-4 bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/5 rounded-2xl space-y-3">
              <div className="flex items-center justify-between pb-1 border-b border-slate-200/60 dark:border-white/5">
                <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                  {editingShortcut ? (
                    <>
                      <Pencil className="w-3.5 h-3.5 text-sky-500 dark:text-sky-400" />
                      <span>Editando Atalho: <strong className="text-sky-500 dark:text-sky-400 normal-case">{editingShortcut.nome}</strong></span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-3.5 h-3.5 text-sky-500 dark:text-sky-400" />
                      <span>Adicionar Novo Atalho na {activeTab === "principal" ? "Área Compartilhada" : "Área Pessoal"}</span>
                    </>
                  )}
                </h4>
                {editingShortcut && (
                  <button
                    type="button"
                    onClick={resetForm}
                    className="text-[11px] font-semibold text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 underline cursor-pointer"
                  >
                    Cancelar Edição
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1">Nome do Aplicativo *</label>
                  <input
                    type="text"
                    required
                    value={novoNome}
                    onChange={(e) => setNovoNome(e.target.value)}
                    placeholder="Ex: ProJuris, Hetzner, AnyDesk"
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white text-xs outline-none focus:border-sky-500"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-slate-600 dark:text-slate-400 font-semibold">URL / Link *</label>
                    <button
                      type="button"
                      onClick={() => handleFetchFavicon()}
                      className="text-[10px] font-bold text-sky-600 dark:text-sky-400 hover:underline flex items-center gap-1 cursor-pointer"
                      title="Buscar favicon oficial a partir da URL"
                      disabled={isFetchingFavicon}
                    >
                      {isFetchingFavicon ? (
                        <Loader2 className="w-3 h-3 animate-spin text-sky-500" />
                      ) : (
                        <Sparkles className="w-3 h-3 text-sky-500" />
                      )}
                      <span>{isFetchingFavicon ? "Detectando..." : "Buscar Favicon"}</span>
                    </button>
                  </div>
                  <div className="relative flex items-center">
                    <input
                      type="url"
                      required
                      value={novaUrl}
                      onChange={(e) => handleUrlChange(e.target.value)}
                      onBlur={() => {
                        if (novaUrl) {
                          handleFetchFavicon();
                        }
                      }}
                      placeholder="https://..."
                      className="w-full px-3 py-2 pr-20 rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white text-xs outline-none focus:border-sky-500"
                    />
                    <button
                      type="button"
                      disabled={isFetchingFavicon}
                      onClick={() => handleFetchFavicon()}
                      className="absolute right-1.5 px-2.5 py-1 rounded-lg bg-sky-500/10 hover:bg-sky-500 hover:text-white text-sky-600 dark:text-sky-400 text-[10px] font-bold transition-all cursor-pointer flex items-center gap-1 disabled:opacity-50"
                    >
                      {isFetchingFavicon ? (
                        <Loader2 className="w-3 h-3 animate-spin" />
                      ) : (
                        <Search className="w-3 h-3" />
                      )}
                      <span>{isFetchingFavicon ? "..." : "Buscar"}</span>
                    </button>
                  </div>
                  {autoFavicon && (
                    <div className="flex items-center gap-2 mt-1.5 p-1.5 rounded-lg bg-slate-100 dark:bg-white/5 text-[11px] text-slate-600 dark:text-slate-300">
                      <span className="w-5 h-5 rounded-md bg-white p-0.5 border border-slate-200 dark:border-white/10 flex items-center justify-center shrink-0 shadow-xs overflow-hidden">
                        <img
                          src={autoFavicon}
                          alt=""
                          className="w-4 h-4 object-contain"
                          onError={(e) => handleFaviconImgError(e, novaUrl)}
                        />
                      </span>
                      <span className="truncate font-medium">Favicon detectado com sucesso</span>
                      <span className="text-[10px] text-emerald-500 font-bold ml-auto shrink-0 flex items-center gap-1">
                        <Check className="w-3 h-3" /> Ativo
                      </span>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1">Tipo de Abertura</label>
                  <select
                    value={novoTipo}
                    onChange={(e) => setNovoTipo(e.target.value as "external" | "same_tab" | "new_window")}
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white text-xs outline-none focus:border-sky-500"
                  >
                    <option value="external">Em nova guia (Padrão)</option>
                    <option value="same_tab">Em mesma guia</option>
                    <option value="new_window">Em nova janela</option>
                  </select>
                </div>

                {/* Setor (Compartilhada) ou Categoria (Pessoal) */}
                <div>
                  <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1">
                    {activeTab === "principal" ? "Setor" : "Categoria"}
                  </label>
                  <select
                    value={isCustomGrupo ? "__novo__" : novoGrupo}
                    onChange={(e) => {
                      if (e.target.value === "__novo__") {
                        setIsCustomGrupo(true);
                        setNovoGrupo("");
                      } else {
                        setIsCustomGrupo(false);
                        setNovoGrupo(e.target.value);
                      }
                    }}
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white text-xs outline-none focus:border-sky-500"
                  >
                    {allKnownGrupos.map((grp) => (
                      <option key={grp} value={grp}>
                        {grp}
                      </option>
                    ))}
                    <option value="__novo__">
                      {activeTab === "principal" ? "+ Novo setor personalizado..." : "+ Nova categoria personalizada..."}
                    </option>
                  </select>

                  {isCustomGrupo && (
                    <input
                      type="text"
                      autoFocus
                      required
                      value={novoGrupo}
                      onChange={(e) => setNovoGrupo(e.target.value)}
                      placeholder={activeTab === "principal" ? "Digite o nome do setor..." : "Digite o nome da categoria..."}
                      className="w-full mt-2 px-3 py-2 rounded-xl bg-white dark:bg-white/5 border border-sky-500 text-slate-900 dark:text-white text-xs outline-none"
                    />
                  )}
                </div>

                {/* Categoria (Compartilhada) ou Subcategoria (Pessoal) */}
                <div>
                  <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1">
                    {activeTab === "principal" ? "Categoria" : "Subcategoria"}
                  </label>
                  <select
                    value={isCustomCategory ? "__nova__" : novaCategoria}
                    onChange={(e) => {
                      if (e.target.value === "__nova__") {
                        setIsCustomCategory(true);
                        setNovaCategoria("");
                      } else {
                        setIsCustomCategory(false);
                        setNovaCategoria(e.target.value);
                      }
                    }}
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white text-xs outline-none focus:border-sky-500"
                  >
                    {allKnownCategories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                    <option value="__nova__">
                      {activeTab === "principal" ? "+ Outra Categoria personalizada..." : "+ Outra Subcategoria personalizada..."}
                    </option>
                  </select>

                  {isCustomCategory && (
                    <input
                      type="text"
                      autoFocus
                      required
                      value={novaCategoria}
                      onChange={(e) => setNovaCategoria(e.target.value)}
                      placeholder={activeTab === "principal" ? "Digite o nome da nova categoria..." : "Digite o nome da nova subcategoria..."}
                      className="w-full mt-2 px-3 py-2 rounded-xl bg-white dark:bg-white/5 border border-sky-500 text-slate-900 dark:text-white text-xs outline-none"
                    />
                  )}
                </div>

                {/* Seletor de Ícone / Emoji com Modal Dedicado */}
                <div className="sm:col-span-2">
                  <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1">Ícone ou Emoji do Aplicativo</label>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setIconPickerOpen(true)}
                      className="flex-1 px-3 py-2 rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:border-sky-500 text-slate-900 dark:text-white text-xs flex items-center justify-between transition-all cursor-pointer shadow-xs group"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-white/10 flex items-center justify-center shrink-0 border border-slate-200 dark:border-white/10">
                          {renderPreviewIcon(novoIcone)}
                        </div>
                        <div className="flex flex-col text-left min-w-0">
                          <span className="font-bold truncate block">
                            {novoIcone.startsWith("http")
                              ? "Favicon Oficial Detectado"
                              : isEmoji(novoIcone)
                              ? `Emoji: ${novoIcone}`
                              : `Ícone: ${novoIcone}`}
                          </span>
                          <span className="text-[10px] text-slate-400">Clique para abrir a biblioteca de ícones e emojis</span>
                        </div>
                      </div>
                      <span className="px-2.5 py-1 rounded-lg bg-sky-500/10 text-sky-600 dark:text-sky-400 text-xs font-bold group-hover:bg-sky-500 group-hover:text-white transition-all shrink-0">
                        Escolher...
                      </span>
                    </button>

                    {autoFavicon && novoIcone !== autoFavicon && (
                      <button
                        type="button"
                        onClick={() => {
                          setNovoIcone(autoFavicon);
                          toast.success("Favicon oficial reativado!");
                        }}
                        className="px-3 py-2 rounded-xl border border-sky-500/30 bg-sky-50 dark:bg-sky-950/30 text-sky-600 dark:text-sky-300 text-xs font-bold shrink-0 hover:bg-sky-100 cursor-pointer flex items-center gap-1.5"
                        title="Usar o favicon da URL"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Usar Favicon</span>
                      </button>
                    )}
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1">Descrição Curta</label>
                  <input
                    type="text"
                    value={novaDescricao}
                    onChange={(e) => setNovaDescricao(e.target.value)}
                    placeholder="Ex: Console de nuvem para gestão de VPS"
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white text-xs outline-none focus:border-sky-500"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                {editingShortcut && (
                  <button
                    type="button"
                    onClick={resetForm}
                    className="px-3.5 py-2 text-xs font-semibold rounded-xl border border-slate-300 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/5 text-slate-600 dark:text-slate-300 transition-colors cursor-pointer"
                  >
                    Cancelar
                  </button>
                )}
                <button
                  type="submit"
                  disabled={createMutation.isPending || updateMutation.isPending}
                  className={cn(
                    "px-4 py-2 text-white text-xs font-bold rounded-xl shadow-md transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50",
                    activeTab === "principal" ? "bg-sky-500 hover:bg-sky-600" : "bg-indigo-600 hover:bg-indigo-500"
                  )}
                >
                  {editingShortcut ? (
                    <>
                      <Check className="w-3.5 h-3.5" /> Salvar Alterações
                    </>
                  ) : (
                    <>
                      <Plus className="w-3.5 h-3.5" /> Adicionar na {activeTab === "principal" ? "Área Compartilhada" : "Área Pessoal"}
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Lista dos Atalhos Cadastrados */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                Atalhos Atuais na {activeTab === "principal" ? "Área Compartilhada" : "Área Pessoal"} ({activeTab === "principal" ? principalShortcuts.length : personalShortcuts.length})
              </h4>

              <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                {(activeTab === "principal" ? principalShortcuts : personalShortcuts).map((s) => (
                  <div
                    key={s.id}
                    className={cn(
                      "p-3 rounded-xl border flex items-center justify-between gap-3 text-xs transition-colors",
                      editingShortcut?.id === s.id
                        ? "bg-sky-50 dark:bg-sky-950/30 border-sky-400 dark:border-sky-700"
                        : "bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10"
                    )}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-8 h-8 flex items-center justify-center shrink-0 overflow-hidden">
                        {renderPreviewIcon(s.icone || "globe")}
                      </div>
                      <div className="min-w-0">
                        <span className="font-bold text-slate-800 dark:text-white block truncate">{s.nome}</span>
                        <span className="text-[10px] text-slate-400 truncate block max-w-xs">{s.url}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleOpenEdit(s)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-sky-500 hover:bg-sky-500/10 transition-colors cursor-pointer"
                        title="Editar Atalho"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteMutation.mutate(s.id)}
                        disabled={deleteMutation.isPending}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 transition-colors cursor-pointer"
                        title="Excluir Atalho"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}

                {(activeTab === "principal" ? principalShortcuts : personalShortcuts).length === 0 && (
                  <p className="text-xs text-slate-400 italic text-center py-4">
                    Nenhum atalho cadastrado nesta área.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 5. Modal Dedicado para Escolha de Ícones & Emojis */}
      {iconPickerOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/70 backdrop-blur-md p-4">
          <div className="w-full max-w-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-2xl space-y-4 max-h-[85vh] flex flex-col text-slate-900 dark:text-white animate-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-sky-500" />
                  Galeria de Ícones & Emojis
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Clique em um ícone ou emoji para personalizar a identidade do app.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIconPickerOpen(false)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Campo de Busca de Ícones */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={iconSearch}
                onChange={(e) => setIconSearch(e.target.value)}
                placeholder="Buscar ícone (ex: server, database, cloud, terminal)..."
                className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-xs text-slate-900 dark:text-white outline-none focus:border-sky-500"
              />
            </div>

            <div className="flex-1 overflow-y-auto space-y-4 pr-1">
              {/* Busca de Favicon de Qualquer Site */}
              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 space-y-2.5">
                <div className="flex items-center justify-between">
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-sky-500" />
                    Buscar Favicon Oficial por Site / Domínio
                  </h4>
                  <span className="text-[10px] text-slate-400">Qualquer link web</span>
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={customFaviconDomain}
                    onChange={(e) => setCustomFaviconDomain(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleSearchCustomFavicon();
                      }
                    }}
                    placeholder="Ex: hetzner.com, app.slack.com, projuris.com.br..."
                    className="flex-1 px-3 py-2 rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-xs text-slate-900 dark:text-white outline-none focus:border-sky-500"
                  />
                  <button
                    type="button"
                    onClick={handleSearchCustomFavicon}
                    className="px-3.5 py-2 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-xs font-bold transition-all shadow-xs cursor-pointer shrink-0 flex items-center gap-1"
                  >
                    <Search className="w-3.5 h-3.5" />
                    <span>Buscar</span>
                  </button>
                </div>

                {customFaviconPreview && (
                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-sky-500/10 border border-sky-500/30 text-xs animate-in fade-in">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-white p-1 border border-slate-200 flex items-center justify-center shrink-0 shadow-xs">
                        <img
                          src={customFaviconPreview}
                          alt=""
                          className="w-7 h-7 object-contain"
                          onError={(e) => handleFaviconImgError(e, customFaviconDomain)}
                        />
                      </div>
                      <div className="flex flex-col">
                        <span className="font-bold text-slate-800 dark:text-white truncate">
                          {extractDomain(customFaviconDomain)}
                        </span>
                        <span className="text-[10px] text-slate-400">Favicon pronto para uso</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setNovoIcone(customFaviconPreview);
                        setAutoFavicon(customFaviconPreview);
                        setIconPickerOpen(false);
                        toast.success("Favicon aplicado com sucesso!");
                      }}
                      className="px-3.5 py-1.5 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-xs font-bold transition-all shadow-xs cursor-pointer flex items-center gap-1"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>Aplicar Ícone</span>
                    </button>
                  </div>
                )}
              </div>
              {/* Opção Favicon Oficial se Detectado */}
              {autoFavicon && (
                <div>
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">
                    Favicon Oficial da URL
                  </h4>
                  <button
                    type="button"
                    onClick={() => {
                      setNovoIcone(autoFavicon);
                      setIconPickerOpen(false);
                      toast.success("Favicon oficial selecionado!");
                    }}
                    className={cn(
                      "w-full p-2.5 rounded-xl border flex items-center justify-between gap-3 text-xs font-bold transition-all cursor-pointer",
                      novoIcone === autoFavicon
                        ? "bg-sky-500/10 border-sky-500 text-sky-600 dark:text-sky-300"
                        : "bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10 hover:border-sky-500"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-7 h-7 rounded-lg bg-white p-1 border border-slate-200 shadow-xs flex items-center justify-center">
                        <img src={autoFavicon} alt="" className="w-5 h-5 object-contain" />
                      </div>
                      <span>Favicon Oficial do Site</span>
                    </div>
                    {novoIcone === autoFavicon && <Check className="w-4 h-4 text-sky-500" />}
                  </button>
                </div>
              )}

              {/* Ícones Lucide */}
              <div>
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">
                  Ícones de Sistema (Lucide)
                </h4>
                <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                  {Object.entries(LUCIDE_ICONS_MAP)
                    .filter(([name]) => !iconSearch || name.toLowerCase().includes(iconSearch.toLowerCase()))
                    .map(([name, IconComponent]) => (
                      <button
                        key={name}
                        type="button"
                        onClick={() => {
                          setNovoIcone(name);
                          setIconPickerOpen(false);
                        }}
                        className={cn(
                          "p-2 rounded-xl border flex flex-col items-center justify-center gap-1 transition-all cursor-pointer group",
                          novoIcone === name
                            ? "bg-sky-500/10 border-sky-500 text-sky-600 dark:text-sky-300"
                            : "bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10 hover:border-sky-500/60 text-slate-600 dark:text-slate-300 hover:text-sky-500"
                        )}
                        title={name}
                      >
                        <IconComponent className="w-5 h-5 transition-transform group-hover:scale-110" />
                        <span className="text-[8px] font-mono text-slate-400 truncate max-w-full capitalize">{name}</span>
                      </button>
                    ))}
                </div>
              </div>

              {/* Galeria de Emojis */}
              <div>
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">
                  Emojis
                </h4>
                <div className="grid grid-cols-6 sm:grid-cols-10 gap-2">
                  {POPULAR_EMOJIS.map((emoji) => (
                    <button
                      key={emoji}
                      type="button"
                      onClick={() => {
                        setNovoIcone(emoji);
                        setIconPickerOpen(false);
                      }}
                      className={cn(
                        "h-10 rounded-xl border flex items-center justify-center text-xl transition-all cursor-pointer hover:scale-110",
                        novoIcone === emoji
                          ? "bg-purple-500/15 border-purple-500"
                          : "bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10 hover:border-purple-500/60"
                      )}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* 5.1. Modal Dedicado: Catálogo Global de Atalhos & Ferramentas Pré-Prontas */}
      {catalogModalOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-3 sm:p-6 overflow-y-auto">
          <div className="w-full max-w-4xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-7 shadow-2xl flex flex-col max-h-[90vh] text-slate-900 dark:text-white animate-in zoom-in-95 duration-200">
            {/* Topo do Catálogo */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800 shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-indigo-500/15 text-indigo-500 dark:text-indigo-400 flex items-center justify-center border border-indigo-500/25 shrink-0">
                  <Compass className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
                      Catálogo de Ferramentas & Atalhos
                    </h3>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 border border-indigo-500/30">
                      {PRESET_TOOLS_CATALOG.length} disponíveis
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20">
                      Destino: {activeTab === "principal" ? "🏢 Área Compartilhada" : "👤 Minha Área Pessoal"}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Adicione ferramentas de ERP, Gestão, Marketing, Finanças, Nuvem, Bezura Chat (Omnichannel) e Segurança à {activeTab === "principal" ? "Área Compartilhada" : "sua Área Pessoal"} com 1 clique.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setCatalogModalOpen(false)}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Barra de Busca + Categorias */}
            <div className="py-3.5 space-y-3 shrink-0">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={catalogSearch}
                  onChange={(e) => setCatalogSearch(e.target.value)}
                  placeholder="Pesquisar entre mais de 1.000 ferramentas por nome, categoria ou tags (ex: chatgpt, figma, aws, stripe, bezura, zabbix)..."
                  className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-xs sm:text-sm text-slate-900 dark:text-white outline-none focus:border-indigo-500 transition-colors"
                />
                {catalogSearch && (
                  <button
                    type="button"
                    onClick={() => setCatalogSearch("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-white cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Categorias Pills */}
              <div className="flex flex-wrap items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
                {PRESET_CATALOG_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCatalogCategory(cat)}
                    className={cn(
                      "px-3 py-1 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer",
                      catalogCategory === cat
                        ? "bg-indigo-600 text-white font-bold shadow-sm shadow-indigo-600/30"
                        : "bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-white/10"
                    )}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Grid de Ferramentas com Rolagem Progressiva */}
            <div
              className="flex-1 overflow-y-auto pr-1 py-2"
              onScroll={(e) => {
                const el = e.currentTarget;
                if (
                  el.scrollTop + el.clientHeight >= el.scrollHeight - 240 &&
                  catalogVisibleCount < filteredCatalog.length
                ) {
                  setCatalogVisibleCount((prev) => Math.min(filteredCatalog.length, prev + 36));
                }
              }}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {filteredCatalog.slice(0, catalogVisibleCount).map((tool) => {
                  const alreadyIn = isAlreadyInTarget(tool.url) || isAlreadyInTarget(tool.nome);

                  return (
                    <div
                      key={tool.id}
                      className={cn(
                        "p-3.5 rounded-2xl border transition-all flex flex-col justify-between gap-3 text-left group",
                        alreadyIn
                          ? "bg-emerald-500/5 border-emerald-500/20"
                          : "bg-slate-50 dark:bg-white/[0.02] border-slate-200 dark:border-white/10 hover:border-indigo-500/50 hover:bg-white dark:hover:bg-white/[0.04] hover:shadow-md"
                      )}
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 p-1.5 flex items-center justify-center shrink-0 shadow-xs">
                          {renderPreviewIcon(tool.icone)}
                        </div>
                        <div className="min-w-0 flex-1">
                          <span className="text-xs font-bold text-slate-800 dark:text-white block truncate leading-snug group-hover:text-indigo-500 dark:group-hover:text-indigo-400 transition-colors">
                            {tool.nome}
                          </span>
                          <span className="inline-block text-[9px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mt-0.5">
                            {tool.categoria}
                          </span>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2 mt-1 leading-relaxed">
                            {tool.descricao}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-slate-200/60 dark:border-white/5">
                        <span className="text-[10px] text-slate-400 font-mono truncate max-w-[120px]">
                          {tool.url.replace(/^https?:\/\//, "")}
                        </span>

                        {alreadyIn ? (
                          <span className="px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-bold flex items-center gap-1 border border-emerald-500/20">
                            <Check className="w-3.5 h-3.5" />
                            <span>Adicionado</span>
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleAddPreset(tool)}
                            disabled={createMutation.isPending}
                            className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-all shadow-xs hover:shadow-indigo-600/30 flex items-center gap-1 cursor-pointer disabled:opacity-50"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span>Adicionar</span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {catalogVisibleCount < filteredCatalog.length && (
                <div className="pt-4 pb-2 flex justify-center">
                  <button
                    type="button"
                    onClick={() =>
                      setCatalogVisibleCount((prev) => Math.min(filteredCatalog.length, prev + 36))
                    }
                    className="px-4 py-2 rounded-xl border border-indigo-400/30 bg-indigo-500/15 hover:bg-indigo-500/25 text-xs font-bold text-indigo-300 cursor-pointer transition-colors"
                  >
                    Carregar mais ({filteredCatalog.length - catalogVisibleCount} restantes)
                  </button>
                </div>
              )}

              {filteredCatalog.length === 0 && (
                <div className="p-12 text-center max-w-sm mx-auto space-y-2">
                  <Search className="w-8 h-8 text-slate-400 mx-auto" />
                  <h4 className="text-sm font-bold text-slate-700 dark:text-slate-300">
                    Nenhuma ferramenta encontrada
                  </h4>
                  <p className="text-xs text-slate-400">
                    Não encontramos ferramentas com o termo "{catalogSearch}". Tente buscar por tags como "cloud", "vpn", "suporte" ou escolha outra categoria.
                  </p>
                </div>
              )}
            </div>

            {/* Rodapé do Catálogo */}
            <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-400 shrink-0">
              <span>
                Exibindo <strong>{Math.min(catalogVisibleCount, filteredCatalog.length)}</strong> de{" "}
                <strong>{filteredCatalog.length}</strong> ferramentas
              </span>
              <button
                type="button"
                onClick={() => setCatalogModalOpen(false)}
                className="px-4 py-1.5 rounded-xl bg-slate-200 dark:bg-white/10 hover:bg-slate-300 dark:hover:bg-white/15 text-slate-800 dark:text-white font-bold transition-colors cursor-pointer"
              >
                Concluir
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 6. Menu de Contexto Personalizado (Botão Direito no Atalho) */}
      {contextMenu && (
        <div
          style={{ top: `${contextMenu.y}px`, left: `${contextMenu.x}px` }}
          className="fixed z-[100] w-60 rounded-2xl bg-slate-900/95 dark:bg-slate-950/95 backdrop-blur-xl border border-slate-700/60 dark:border-white/10 shadow-2xl shadow-black/70 p-1.5 text-slate-200 animate-in fade-in zoom-in-95 duration-100 select-none"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Cabeçalho do Menu: Miniatura + Nome + Categoria */}
          <div className="px-3 py-2 border-b border-white/10 flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center shrink-0 overflow-hidden">
              {renderPreviewIcon(contextMenu.shortcut.icone || "globe")}
            </div>
            <div className="min-w-0 flex-1">
              <span className="text-xs font-bold text-white block truncate leading-tight">
                {contextMenu.shortcut.nome}
              </span>
              <span className="text-[10px] text-slate-400 block truncate">
                {contextMenu.shortcut.categoria || "Geral"}
              </span>
            </div>
          </div>

          {/* Ações de Execução e Navegação */}
          <div className="py-1">
            <button
              type="button"
              onClick={() => {
                handleLaunch(contextMenu.shortcut);
                setContextMenu(null);
              }}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-200 hover:text-white hover:bg-white/10 transition-colors cursor-pointer text-left"
            >
              <Play className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>Abrir Aplicativo</span>
            </button>

            <button
              type="button"
              onClick={() => {
                if (contextMenu.shortcut.tipo === "internal_gestor") {
                  window.open("/dashboard", "_blank");
                } else if (contextMenu.shortcut.tipo === "internal_noc") {
                  window.open("/noc", "_blank");
                } else {
                  window.open(contextMenu.shortcut.url, "_blank", "noopener,noreferrer");
                }
                setContextMenu(null);
              }}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-200 hover:text-white hover:bg-white/10 transition-colors cursor-pointer text-left"
            >
              <ExternalLink className="w-3.5 h-3.5 text-sky-400 shrink-0" />
              <span>Abrir em Nova Aba</span>
            </button>

            <button
              type="button"
              onClick={() => {
                let urlToCopy = contextMenu.shortcut.url;
                if (contextMenu.shortcut.tipo === "internal_gestor") {
                  urlToCopy = `${window.location.origin}/dashboard`;
                } else if (contextMenu.shortcut.tipo === "internal_noc") {
                  urlToCopy = `${window.location.origin}/noc`;
                }
                navigator.clipboard.writeText(urlToCopy);
                toast.success("Link copiado para a área de transferência!");
                setContextMenu(null);
              }}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-200 hover:text-white hover:bg-white/10 transition-colors cursor-pointer text-left"
            >
              <Copy className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span>Copiar Link</span>
            </button>
          </div>

          {/* Divisor */}
          <div className="h-px bg-white/10 my-1" />

          {/* Ações de Gerenciamento & Edição */}
          <div className="py-1">
            {(!contextMenu.shortcut.is_principal || canEditPrincipal) && (
              <button
                type="button"
                onClick={async () => {
                  const target = contextMenu.shortcut;
                  setContextMenu(null);
                  const toastId = toast.loading("Buscando ícone em alta resolução...");
                  try {
                    const res = await desktopService.fetchFavicon(target.url);
                    if (res?.faviconUrl) {
                      await desktopService.updateShortcut(
                        target.id,
                        { icone: res.faviconUrl },
                        isAuthenticated
                      );
                      await queryClient.invalidateQueries({ queryKey: ["desktop-shortcuts"] });
                      toast.success("Ícone atualizado com sucesso!", { id: toastId });
                    } else {
                      toast.error("Não foi possível localizar um novo ícone.", { id: toastId });
                    }
                  } catch {
                    toast.error("Erro ao recarregar ícone.", { id: toastId });
                  }
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-200 hover:text-cyan-300 hover:bg-cyan-500/15 transition-colors cursor-pointer text-left"
              >
                <RefreshCw className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span>Recarregar Ícone</span>
              </button>
            )}

            {(!contextMenu.shortcut.is_principal || canEditPrincipal) ? (
              <button
                type="button"
                onClick={() => handleOpenEdit(contextMenu.shortcut)}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-200 hover:text-white hover:bg-sky-500/20 hover:text-sky-300 transition-colors cursor-pointer text-left"
              >
                <Pencil className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <span>Editar Atalho</span>
              </button>
            ) : (
              <div
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-500 opacity-60 cursor-not-allowed text-left"
                title="Apenas administradores podem editar atalhos compartilhados"
              >
                <Lock className="w-3.5 h-3.5 shrink-0" />
                <span>Editar (Apenas Admin)</span>
              </div>
            )}

            {/* Excluir se tiver permissão */}
            {(!contextMenu.shortcut.is_principal || canEditPrincipal) && (
              <button
                type="button"
                onClick={() => {
                  const id = contextMenu.shortcut.id;
                  setContextMenu(null);
                  deleteMutation.mutate(id);
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-rose-400 hover:text-rose-300 hover:bg-rose-500/15 transition-colors cursor-pointer text-left"
              >
                <Trash2 className="w-3.5 h-3.5 shrink-0" />
                <span>Excluir Atalho</span>
              </button>
            )}
          </div>
        </div>
      )}

      <ChromeImportModal
        open={chromeImportOpen}
        onClose={() => setChromeImportOpen(false)}
        isAdmin={canEditPrincipal}
        authenticated={isAuthenticated}
        defaultTarget={activeTab}
        principalShortcuts={principalShortcuts}
        personalShortcuts={personalShortcuts}
        onImported={async () => {
          await queryClient.invalidateQueries({ queryKey: ["desktop-shortcuts"] });
        }}
      />

      <WorkspaceTour open={tourOpen} onClose={() => setTourOpen(false)} />

      {/* Retângulo de Seleção por Arrastar (Marquee estilo Windows) */}
      {selectionBox && (
        <div
          className="fixed pointer-events-none z-40 border border-cyan-400 bg-cyan-500/15 rounded-md shadow-[0_0_12px_rgba(34,211,238,0.25)]"
          style={{
            left: Math.min(selectionBox.startX, selectionBox.currentX),
            top: Math.min(selectionBox.startY, selectionBox.currentY),
            width: Math.abs(selectionBox.currentX - selectionBox.startX),
            height: Math.abs(selectionBox.currentY - selectionBox.startY),
          }}
        />
      )}

      {/* Barra Flutuante de Ação em Lote quando há atalhos selecionados */}
      {selectedShortcutIds.size > 0 && (
        <div className="fixed bottom-14 left-1/2 -translate-x-1/2 z-40 px-4 py-2.5 rounded-2xl border border-cyan-400/40 bg-slate-900/95 backdrop-blur-md shadow-2xl flex items-center gap-3 text-xs text-white">
          <span className="font-bold text-cyan-300">
            {selectedShortcutIds.size} selecionado(s)
          </span>
          <button
            type="button"
            onClick={() => setSelectedShortcutIds(new Set())}
            className="px-2.5 py-1 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white font-semibold cursor-pointer"
          >
            Limpar
          </button>
          {(workspaceView === "pessoal" || canEditPrincipal) && (
            <button
              type="button"
              disabled={isBulkDeleting}
              onClick={handleBulkDeleteSelected}
              className="px-3 py-1 rounded-xl bg-rose-600 hover:bg-rose-500 disabled:opacity-50 text-white font-bold flex items-center gap-1.5 cursor-pointer"
            >
              {isBulkDeleting ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Trash2 className="w-3.5 h-3.5" />
              )}
              <span>Excluir selecionados</span>
            </button>
          )}
        </div>
      )}

      {/* Menu de Contexto (Botão Direito na Categoria / Subcategoria) */}
      {categoryContextMenu && (
        <div
          className="fixed z-50 w-52 rounded-2xl border border-white/15 bg-slate-900/95 p-1.5 shadow-2xl backdrop-blur-xl"
          style={{
            top: Math.min(categoryContextMenu.y, window.innerHeight - 90),
            left: Math.min(categoryContextMenu.x, window.innerWidth - 220),
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={() => {
              setCategoryDeleteModal({
                field: categoryContextMenu.field,
                name: categoryContextMenu.name,
                isPrincipal: categoryContextMenu.isPrincipal,
                deleteShortcuts: false,
              });
              setCategoryContextMenu(null);
            }}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-rose-400 hover:text-rose-300 hover:bg-rose-500/15 transition-colors cursor-pointer text-left"
          >
            <Trash2 className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">Excluir &quot;{categoryContextMenu.name}&quot;</span>
          </button>
        </div>
      )}

      {/* Modal de Confirmação ao Excluir Categoria / Subcategoria */}
      {categoryDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4">
          <div className="w-full max-w-md rounded-3xl border border-white/15 bg-slate-900 p-6 shadow-2xl space-y-4 text-white">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Trash2 className="w-4 h-4 text-rose-400" />
                <span>Excluir &quot;{categoryDeleteModal.name}&quot;</span>
              </h3>
              <button
                type="button"
                onClick={() => setCategoryDeleteModal(null)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <label className="flex items-start gap-2.5 p-3.5 rounded-2xl border border-white/10 bg-white/[0.03] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={categoryDeleteModal.deleteShortcuts}
                onChange={(e) =>
                  setCategoryDeleteModal((prev) =>
                    prev ? { ...prev, deleteShortcuts: e.target.checked } : null
                  )
                }
                className="mt-0.5 rounded border-white/20 bg-slate-950 text-rose-500"
              />
              <div className="space-y-0.5">
                <span className="text-xs font-bold text-white block">
                  Excluir os atalhos juntos
                </span>
                <span className="text-[11px] text-slate-400 block">
                  Se deixar desmarcado, os atalhos serão movidos para &quot;Geral&quot;.
                </span>
              </div>
            </label>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setCategoryDeleteModal(null)}
                className="px-4 py-2 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-xs font-semibold text-slate-300 cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="button"
                disabled={isBulkDeleting}
                onClick={handleConfirmCategoryDelete}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 disabled:opacity-50 text-xs font-bold text-white cursor-pointer flex items-center gap-1.5"
              >
                {isBulkDeleting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                <span>Confirmar Exclusão</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
