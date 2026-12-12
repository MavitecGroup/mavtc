import { useState, useMemo, useEffect, useLayoutEffect, useRef } from "react";
import { createPortal } from "react-dom";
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
  Eye,
  KeyRound,
  Star,
  FolderPlus,
  Command,
  LayoutGrid,
  List,
  ArrowUpDown,
  Maximize2,
  Minimize2,
} from "lucide-react";
import { useAuth } from "@/store/AuthContext";
import { desktopService, type DesktopShortcut } from "@/services/desktopService";
import { tenantService } from "@/services/tenantService";
import { ChromeImportModal } from "@/components/ChromeImportModal";
import { WorkspaceTour } from "@/components/WorkspaceTour";
import { WorkspaceSettingsModal } from "@/components/WorkspaceSettingsModal";
import { ShortcutCredentialModal } from "@/components/ShortcutCredentialModal";
import { CommandPaletteModal } from "@/components/CommandPaletteModal";
import { TabGroupFolderModal } from "@/components/TabGroupFolderModal";
import { AdaptiveLogo } from "@/components/shared/AdaptiveLogo";
import { useShortcutGridDrag, type PillDropTarget } from "@/hooks/useShortcutGridDrag";
import {
  listenExtensionPresence,
  openShortcutWithExtension,
  openTabGroupWithExtension,
  syncSessionToExtension,
} from "@/utils/extensionBridge";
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
import type { PresetTool } from "@/data/presetToolsCatalog";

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
  const { user, logout, isAdmin, isSuperAdmin, sessionToken } = useAuth();
  const isAuthenticated = Boolean(user);
  const canEditPrincipal = isAdmin || !isAuthenticated;

  const [currentTime, setCurrentTime] = useState(new Date());
  const [search, setSearch] = useState("");
  const [selectedGrupo, setSelectedGrupo] = useState<string>(() => {
    try {
      return localStorage.getItem("mavtc_last_grupo_v1") || "todos";
    } catch {
      return "todos";
    }
  });
  const [selectedCategory, setSelectedCategory] = useState<string>(() => {
    try {
      return localStorage.getItem("mavtc_last_category_v1") || "todos";
    } catch {
      return "todos";
    }
  });
  const [viewMode, setViewMode] = useState<"grid" | "list">(() => {
    try {
      return localStorage.getItem("mavtc_view_mode_v1") === "list" ? "list" : "grid";
    } catch {
      return "grid";
    }
  });
  const [sortBy, setSortBy] = useState<"custom" | "az" | "recent">(() => {
    try {
      const val = localStorage.getItem("mavtc_sort_by_v1");
      return val === "az" || val === "recent" ? val : "custom";
    } catch {
      return "custom";
    }
  });
  const [recentIds, setRecentIds] = useState<number[]>(() => {
    try {
      const raw = localStorage.getItem("mavtc_recent_shortcuts_v1");
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("mavtc_last_grupo_v1", selectedGrupo);
      localStorage.setItem("mavtc_last_category_v1", selectedCategory);
    } catch {
      // ignore storage errors
    }
  }, [selectedGrupo, selectedCategory]);

  useEffect(() => {
    try {
      localStorage.setItem("mavtc_view_mode_v1", viewMode);
    } catch {
      // ignore storage errors
    }
  }, [viewMode]);

  useEffect(() => {
    try {
      localStorage.setItem("mavtc_sort_by_v1", sortBy);
    } catch {
      // ignore storage errors
    }
  }, [sortBy]);

  const [focusMode, setFocusMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem("mavtc_focus_mode_v1") === "true";
    } catch {
      return false;
    }
  });
  const scratchpadKey = `mavtc_scratchpad_${user?.id || "guest"}`;
  const [scratchpadOpen, setScratchpadOpen] = useState(false);
  const [scratchpadText, setScratchpadText] = useState<string>(() => {
    try {
      return localStorage.getItem(scratchpadKey) || "";
    } catch {
      return "";
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(scratchpadKey, scratchpadText);
    } catch {
      // ignore storage errors
    }
  }, [scratchpadKey, scratchpadText]);

  useEffect(() => {
    try {
      localStorage.setItem("mavtc_focus_mode_v1", String(focusMode));
    } catch {
      // ignore storage errors
    }
  }, [focusMode]);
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
  const contextMenuRef = useRef<HTMLDivElement | null>(null);

  // Modal do Cofre de Senhas (Ver / Editar Credencial Criptografada)
  const [credentialModal, setCredentialModal] = useState<{
    shortcut: DesktopShortcut;
    mode: "view" | "edit";
  } | null>(null);

  // Detecção da Extensão MAVTC Auto-Login
  const [extensionState, setExtensionState] = useState<{
    installed: boolean;
    authenticated: boolean;
  }>({ installed: false, authenticated: false });

  useEffect(() => {
    return listenExtensionPresence((installed, authenticated = false) => {
      setExtensionState({ installed, authenticated });
    });
  }, []);

  // Seleção por arrastar (Marquee) e exclusão em lote
  const [selectedShortcutIds, setSelectedShortcutIds] = useState<Set<number>>(new Set());
  const [selectionBox, setSelectionBox] = useState<{
    startX: number;
    startY: number;
    currentX: number;
    currentY: number;
  } | null>(null);
  const [isBulkDeleting, setIsBulkDeleting] = useState(false);

  // Arrastar e soltar (Drag & Drop) de subcategorias para Setor / Categoria
  const [draggedSubcategory, setDraggedSubcategory] = useState<{
    name: string;
    sourceGrupo: string;
    isPrincipal: boolean;
  } | null>(null);
  const [dragOverTarget, setDragOverTarget] = useState<{
    field: "grupo" | "categoria";
    name: string;
    isPrincipal: boolean;
  } | null>(null);
  const justDraggedRef = useRef(false);

  // Menu de contexto e modais de renomear / excluir para Categoria / Subcategoria / Setor
  const [categoryContextMenu, setCategoryContextMenu] = useState<{
    x: number;
    y: number;
    field: "grupo" | "categoria";
    name: string;
    isPrincipal: boolean;
  } | null>(null);
  const [categoryRenameModal, setCategoryRenameModal] = useState<{
    field: "grupo" | "categoria";
    oldName: string;
    newName: string;
    isPrincipal: boolean;
    scopeGrupo: string;
  } | null>(null);
  const [isRenamingCategory, setIsRenamingCategory] = useState(false);
  const [categoryDeleteModal, setCategoryDeleteModal] = useState<{
    field: "grupo" | "categoria";
    name: string;
    isPrincipal: boolean;
    deleteShortcuts: boolean;
  } | null>(null);

  // Modo de Edição de Atalho Existente
  const [editingShortcut, setEditingShortcut] = useState<DesktopShortcut | null>(null);

  // Pasta de Grupo de Abas aberta ao clicar no badge de multi-atalhos
  const [openedTabGroup, setOpenedTabGroup] = useState<DesktopShortcut | null>(null);

  // Paleta de Comandos (Ctrl+K / Cmd+K)
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);

  // Quick Add por colagem de URL (Ctrl+V na área de trabalho) e Esc para sair do Modo Foco
  useEffect(() => {
    const onPasteUrl = (e: ClipboardEvent) => {
      if (
        isEditing ||
        catalogModalOpen ||
        commandPaletteOpen ||
        chromeImportOpen ||
        configChoiceOpen ||
        credentialModal ||
        openedTabGroup
      ) {
        return;
      }
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)) {
        return;
      }
      if (workspaceView === "principal" && !canEditPrincipal) return;
      const text = e.clipboardData?.getData("text")?.trim() || "";
      if (!/^https?:\/\/\S+$/i.test(text)) return;

      try {
        const parsed = new URL(text);
        const host = parsed.hostname.replace(/^www\./, "");
        const baseName = host.split(".")[0] || host;
        const prettyName = baseName.charAt(0).toUpperCase() + baseName.slice(1);

        e.preventDefault();
        resetForm();
        setActiveTab(workspaceView);
        setNovoNome(prettyName);
        setNovaUrl(text);
        setNovoIcone(`favicon:${host}`);
        setNovoGrupo(selectedGrupo !== "todos" ? selectedGrupo : "Geral");
        setIsCustomGrupo(false);
        setNovaCategoria(selectedCategory !== "todos" ? selectedCategory : "Geral");
        setIsCustomCategory(false);
        setIsEditing(true);
        toast.info("URL detectada! Revise e salve o novo atalho.");
      } catch {
        // URL inválida ignorada
      }
    };

    const onEscFocus = (e: KeyboardEvent) => {
      if (
        e.key === "Escape" &&
        focusMode &&
        !isEditing &&
        !catalogModalOpen &&
        !commandPaletteOpen &&
        !chromeImportOpen &&
        !configChoiceOpen &&
        !credentialModal &&
        !openedTabGroup
      ) {
        setFocusMode(false);
      }
    };

    window.addEventListener("paste", onPasteUrl);
    window.addEventListener("keydown", onEscFocus);
    return () => {
      window.removeEventListener("paste", onPasteUrl);
      window.removeEventListener("keydown", onEscFocus);
    };
  }, [
    focusMode,
    isEditing,
    catalogModalOpen,
    commandPaletteOpen,
    chromeImportOpen,
    configChoiceOpen,
    credentialModal,
    openedTabGroup,
    workspaceView,
    canEditPrincipal,
    selectedGrupo,
    selectedCategory,
  ]);

  // Favoritos (fixados no topo) persistidos por usuário
  const favStorageKey = `mavtc_favorites_${user?.id || "guest"}`;
  const [favoriteIds, setFavoriteIds] = useState<Set<number>>(() => {
    try {
      const raw = localStorage.getItem(favStorageKey);
      const parsed = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(parsed) ? parsed.map(Number) : []);
    } catch {
      return new Set();
    }
  });
  const [onlyFavorites, setOnlyFavorites] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(favStorageKey);
      const parsed = raw ? JSON.parse(raw) : [];
      setFavoriteIds(new Set(Array.isArray(parsed) ? parsed.map(Number) : []));
    } catch {
      setFavoriteIds(new Set());
    }
  }, [favStorageKey]);

  const toggleFavorite = (shortcutId: number) => {
    setFavoriteIds((prev) => {
      const next = new Set(prev);
      if (next.has(shortcutId)) {
        next.delete(shortcutId);
        toast.info("Removido dos Favoritos.");
      } else {
        next.add(shortcutId);
        toast.success("Fixado nos Favoritos!");
      }
      try {
        localStorage.setItem(favStorageKey, JSON.stringify(Array.from(next)));
      } catch {}
      return next;
    });
  };

  // Atalho global Ctrl+K / Cmd+K para abrir a Paleta de Comandos
  useEffect(() => {
    const onGlobalKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onGlobalKey);
    return () => window.removeEventListener("keydown", onGlobalKey);
  }, []);

  // Sincronização automática de sessão com a Extensão Chrome MAVTC
  useEffect(() => {
    if (!extensionState.installed || extensionState.authenticated || !sessionToken || !user) return;
    syncSessionToExtension({
      token: sessionToken,
      user: {
        id: user.id,
        tenantId: user.tenantId,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    }).then((res) => {
      if (res.ok) {
        setExtensionState({ installed: true, authenticated: true });
      }
    });
  }, [extensionState.installed, extensionState.authenticated, sessionToken, user]);

  // Form de novo/editar atalho
  const [novoNome, setNovoNome] = useState("");
  const [novaUrl, setNovaUrl] = useState("");
  const [novaDescricao, setNovaDescricao] = useState("");
  const [novoGrupo, setNovoGrupo] = useState("Geral");
  const [isCustomGrupo, setIsCustomGrupo] = useState(false);
  const [novaCategoria, setNovaCategoria] = useState("Geral");
  const [isCustomCategory, setIsCustomCategory] = useState(false);
  const [novoTipo, setNovoTipo] = useState<"external" | "same_tab" | "new_window" | "tab_group">("external");
  const [tabGroupItems, setTabGroupItems] = useState<Array<{ nome: string; url: string; shortcutId?: number }>>([
    { nome: "", url: "" },
    { nome: "", url: "" },
  ]);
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

  // Listas de Setores/Categorias separadas por área (Empresa vs Pessoal)
  const principalKnownGrupos = useMemo(() => {
    const set = new Set<string>(["Geral"]);
    principalShortcuts.forEach((s) => s.grupo && set.add(s.grupo));
    return Array.from(set);
  }, [principalShortcuts]);

  const personalKnownGrupos = useMemo(() => {
    const set = new Set<string>(["Geral"]);
    personalShortcuts.forEach((s) => s.grupo && set.add(s.grupo));
    return Array.from(set);
  }, [personalShortcuts]);

  const getKnownCategoriesForGrupo = (isPrincipal: boolean, grupoName: string) => {
    const cleanGrupo = (grupoName || "Geral").trim() || "Geral";
    const list = isPrincipal ? principalShortcuts : personalShortcuts;
    const set = new Set<string>(isPrincipal ? DEFAULT_CATEGORIES : ["Geral"]);
    list.forEach((s) => {
      if ((s.grupo || "Geral") === cleanGrupo && s.categoria) {
        set.add(s.categoria);
      }
    });
    return Array.from(set);
  };

  const isModalPrincipal = editingShortcut
    ? Boolean(editingShortcut.is_principal)
    : activeTab === "principal";

  const modalKnownGrupos = isModalPrincipal ? principalKnownGrupos : personalKnownGrupos;
  const modalKnownCategories = useMemo(
    () => getKnownCategoriesForGrupo(isModalPrincipal, novoGrupo),
    [isModalPrincipal, novoGrupo, principalShortcuts, personalShortcuts]
  );

  // Setores (Área Compartilhada) e Categorias Pai (Área Pessoal) com contadores
  const principalGrupoCounts = useMemo(() => {
    const counts = new Map<string, number>();
    counts.set("todos", principalShortcuts.length);
    principalShortcuts.forEach((s) => {
      if (s.grupo) counts.set(s.grupo, (counts.get(s.grupo) || 0) + 1);
    });
    return counts;
  }, [principalShortcuts]);

  const principalGrupos = useMemo(() => {
    const set = new Set<string>();
    principalShortcuts.forEach((s) => {
      if (s.grupo) set.add(s.grupo);
    });
    return ["todos", ...Array.from(set)];
  }, [principalShortcuts]);

  const personalGrupoCounts = useMemo(() => {
    const counts = new Map<string, number>();
    counts.set("todos", personalShortcuts.length);
    personalShortcuts.forEach((s) => {
      if (s.grupo) counts.set(s.grupo, (counts.get(s.grupo) || 0) + 1);
    });
    return counts;
  }, [personalShortcuts]);

  const personalGrupos = useMemo(() => {
    const set = new Set<string>();
    personalShortcuts.forEach((s) => {
      if (s.grupo) set.add(s.grupo);
    });
    return ["todos", ...Array.from(set)];
  }, [personalShortcuts]);

  // Categorias / Subcategorias separadas para cada área (filtradas pelo Setor/Categoria Pai selecionado)
  const principalCategoryCounts = useMemo(() => {
    const counts = new Map<string, number>();
    principalShortcuts.forEach((s) => {
      if (selectedGrupo !== "todos" && (s.grupo || "Geral") !== selectedGrupo) return;
      if (s.categoria) counts.set(s.categoria, (counts.get(s.categoria) || 0) + 1);
    });
    return counts;
  }, [principalShortcuts, selectedGrupo]);

  const principalCategories = useMemo(() => {
    return Array.from(principalCategoryCounts.keys());
  }, [principalCategoryCounts]);

  const personalCategoryCounts = useMemo(() => {
    const counts = new Map<string, number>();
    personalShortcuts.forEach((s) => {
      if (selectedGrupo !== "todos" && (s.grupo || "Geral") !== selectedGrupo) return;
      if (s.categoria) counts.set(s.categoria, (counts.get(s.categoria) || 0) + 1);
    });
    return counts;
  }, [personalShortcuts, selectedGrupo]);

  const personalCategories = useMemo(() => {
    return Array.from(personalCategoryCounts.keys());
  }, [personalCategoryCounts]);

  // Filtragem da Área Principal (favoritos fixados no topo)
  const filteredPrincipal = useMemo(() => {
    return principalShortcuts
      .filter((item) => {
        if (onlyFavorites && !favoriteIds.has(item.id)) return false;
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
      })
      .sort((a, b) => {
        const af = favoriteIds.has(a.id) ? 1 : 0;
        const bf = favoriteIds.has(b.id) ? 1 : 0;
        if (af !== bf) return bf - af;
        return (a.ordem ?? 0) - (b.ordem ?? 0);
      });
  }, [principalShortcuts, selectedGrupo, selectedCategory, search, favoriteIds, onlyFavorites]);

  // Filtragem da Área Pessoal (favoritos fixados no topo)
  const filteredPersonal = useMemo(() => {
    return personalShortcuts
      .filter((item) => {
        if (onlyFavorites && !favoriteIds.has(item.id)) return false;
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
      })
      .sort((a, b) => {
        const af = favoriteIds.has(a.id) ? 1 : 0;
        const bf = favoriteIds.has(b.id) ? 1 : 0;
        if (af !== bf) return bf - af;
        return (a.ordem ?? 0) - (b.ordem ?? 0);
      });
  }, [personalShortcuts, selectedGrupo, selectedCategory, search, favoriteIds, onlyFavorites]);

  const currentActiveShortcuts = workspaceView === "principal" ? filteredPrincipal : filteredPersonal;

  const renderActiveFilterChips = (isPrincipalArea: boolean) => {
    const chips: Array<{
      key: string;
      label: string;
      value: string;
      onRemove: () => void;
      tone: "grupo" | "categoria" | "favorites" | "search";
    }> = [];

    if (selectedGrupo !== "todos") {
      chips.push({
        key: "grupo",
        label: isPrincipalArea ? "Setor" : "Categoria",
        value: selectedGrupo,
        onRemove: () => setSelectedGrupo("todos"),
        tone: "grupo",
      });
    }

    if (selectedCategory !== "todos") {
      chips.push({
        key: "categoria",
        label: isPrincipalArea ? "Categoria" : "Subcategoria",
        value: selectedCategory,
        onRemove: () => setSelectedCategory("todos"),
        tone: "categoria",
      });
    }

    if (onlyFavorites) {
      chips.push({
        key: "favorites",
        label: "Filtro",
        value: "Apenas favoritos",
        onRemove: () => setOnlyFavorites(false),
        tone: "favorites",
      });
    }

    if (search.trim()) {
      chips.push({
        key: "search",
        label: "Busca",
        value: search.trim(),
        onRemove: () => setSearch(""),
        tone: "search",
      });
    }

    if (chips.length === 0) return null;

    const getToneClass = (tone: "grupo" | "categoria" | "favorites" | "search") => {
      if (tone === "favorites") {
        return "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30";
      }
      if (tone === "search") {
        return "bg-slate-500/15 text-slate-700 dark:text-slate-200 border-slate-400/30";
      }
      if (tone === "grupo") {
        return isPrincipalArea
          ? "bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border-cyan-500/30"
          : "bg-purple-500/15 text-purple-700 dark:text-purple-300 border-purple-500/30";
      }
      return isPrincipalArea
        ? "bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30"
        : "bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border-indigo-500/30";
    };

    return (
      <div className="w-full flex flex-wrap items-center gap-1.5 pt-1">
        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mr-1">
          Filtros ativos:
        </span>
        {chips.map((chip) => (
          <span
            key={chip.key}
            className={cn(
              "inline-flex items-center gap-1.5 pl-2.5 pr-1.5 py-1 rounded-lg text-[11px] font-medium border transition-colors",
              getToneClass(chip.tone)
            )}
          >
            {chip.tone === "favorites" && <Star className="w-3 h-3 fill-current shrink-0" />}
            {chip.tone === "search" && <Search className="w-3 h-3 shrink-0" />}
            <span className="opacity-70">{chip.label}:</span>
            <span className="font-semibold capitalize max-w-[160px] truncate">{chip.value}</span>
            <button
              type="button"
              onClick={chip.onRemove}
              aria-label={`Remover filtro ${chip.label}: ${chip.value}`}
              title={`Remover filtro ${chip.label}`}
              className="p-0.5 rounded-md hover:bg-black/10 dark:hover:bg-white/15 transition-colors cursor-pointer"
            >
              <X className="w-3 h-3" />
            </button>
          </span>
        ))}
        {chips.length > 1 && (
          <button
            type="button"
            onClick={() => {
              setSelectedGrupo("todos");
              setSelectedCategory("todos");
              setOnlyFavorites(false);
              setSearch("");
            }}
            className="text-[11px] font-semibold text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white px-2 py-1 rounded-lg hover:bg-slate-200/60 dark:hover:bg-white/10 transition-colors cursor-pointer"
          >
            Limpar tudo
          </button>
        )}
      </div>
    );
  };

  const renderViewControls = (isPrincipalArea: boolean) => (
    <div className="ml-auto flex items-center gap-1.5">
      <button
        type="button"
        onClick={() =>
          setSortBy((prev) => (prev === "custom" ? "az" : prev === "az" ? "recent" : "custom"))
        }
        title="Alternar ordenação (Personalizada / A-Z / Recentes)"
        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl border border-slate-300/60 dark:border-white/10 bg-white/60 dark:bg-white/5 hover:bg-slate-200/70 dark:hover:bg-white/10 text-[11px] font-semibold text-slate-600 dark:text-slate-300 transition-colors cursor-pointer"
      >
        <ArrowUpDown className="w-3 h-3" />
        <span className="hidden sm:inline">
          {sortBy === "custom" ? "Ordem manual" : sortBy === "az" ? "A-Z" : "Recentes"}
        </span>
      </button>
      <div className="inline-flex items-center p-0.5 rounded-xl border border-slate-300/60 dark:border-white/10 bg-white/60 dark:bg-white/5">
        <button
          type="button"
          onClick={() => setViewMode("grid")}
          title="Visualização em Grade"
          className={cn(
            "p-1 rounded-lg transition-colors cursor-pointer",
            viewMode === "grid"
              ? isPrincipalArea
                ? "bg-sky-500 text-white shadow-xs"
                : "bg-purple-600 text-white shadow-xs"
              : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white"
          )}
        >
          <LayoutGrid className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={() => setViewMode("list")}
          title="Visualização em Lista compacta"
          className={cn(
            "p-1 rounded-lg transition-colors cursor-pointer",
            viewMode === "list"
              ? isPrincipalArea
                ? "bg-sky-500 text-white shadow-xs"
                : "bg-purple-600 text-white shadow-xs"
              : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white"
          )}
        >
          <List className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );

  const renderShortcutList = (shortcuts: DesktopShortcut[], isPrincipalArea: boolean) => (
    <div className="py-4 max-w-5xl mx-auto space-y-1.5">
      {shortcuts.map((shortcut, index) => {
        const domain = extractDomain(shortcut.url);
        const isFav = favoriteIds.has(shortcut.id);
        const hasCred = Boolean(shortcut.has_personal_credential || shortcut.has_shared_credential);
        const canEditThis = !isPrincipalArea || canEditPrincipal;
        return (
          <div
            key={shortcut.id}
            onClick={() => handleLaunch(shortcut)}
            onContextMenu={(e) => handleShortcutContextMenu(e, shortcut)}
            className="group flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-2xl border border-slate-200/70 dark:border-white/10 bg-white/70 dark:bg-white/[0.03] hover:bg-white dark:hover:bg-white/[0.07] hover:border-sky-400/40 transition-all cursor-pointer"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-900/80 border border-slate-200/80 dark:border-white/10 flex items-center justify-center shrink-0 p-1.5">
                {renderIcon(shortcut)}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-slate-800 dark:text-slate-100 truncate">
                    {shortcut.nome}
                  </span>
                  {shortcut.tipo === "tab_group" && (
                    <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 text-[10px] font-bold">
                      <Layers className="w-2.5 h-2.5" />
                      {shortcut.urls?.length || 1}
                    </span>
                  )}
                  {hasCred && (
                    <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-cyan-500/15 text-cyan-600 dark:text-cyan-300 text-[10px] font-bold">
                      <KeyRound className="w-2.5 h-2.5" />
                      Cofre
                    </span>
                  )}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                  {shortcut.grupo || "Geral"} / {shortcut.categoria || "Geral"}
                  {domain ? ` • ${domain}` : ""}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              {index < 9 && (
                <span className="hidden md:inline-flex items-center px-1.5 py-0.5 rounded-md bg-slate-200/80 dark:bg-white/10 text-[10px] font-mono text-slate-500 dark:text-slate-400">
                  Alt+{index + 1}
                </span>
              )}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleFavorite(shortcut.id);
                }}
                title={isFav ? "Remover dos favoritos" : "Favoritar"}
                className={cn(
                  "p-1.5 rounded-lg transition-colors cursor-pointer",
                  isFav
                    ? "text-amber-400 hover:bg-amber-500/15"
                    : "text-slate-400 hover:text-amber-400 hover:bg-slate-200/60 dark:hover:bg-white/10"
                )}
              >
                <Star className={cn("w-3.5 h-3.5", isFav && "fill-current")} />
              </button>
              {canEditThis && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleOpenEdit(shortcut);
                  }}
                  title="Editar"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-sky-500 hover:bg-slate-200/60 dark:hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );

  const renderFilteredEmptyState = (isPrincipalArea: boolean) => {
    const canCreateHere = !isPrincipalArea || canEditPrincipal;
    return (
      <div className="p-10 text-center bg-white/60 dark:bg-white/5 rounded-3xl border border-dashed border-slate-300 dark:border-white/10 max-w-lg mx-auto space-y-4 my-4">
        <Search className="w-8 h-8 mx-auto text-slate-400 dark:text-slate-500" />
        <div className="space-y-1">
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
            Nenhum atalho encontrado com os filtros atuais
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {search.trim()
              ? `Sem resultados para "${search.trim()}" nesta área.`
              : "Tente limpar os filtros ou adicionar um novo atalho aqui."}
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setSelectedGrupo("todos");
              setSelectedCategory("todos");
              setOnlyFavorites(false);
            }}
            className="px-3.5 py-2 rounded-xl bg-slate-200/80 dark:bg-white/10 hover:bg-slate-300 dark:hover:bg-white/15 text-xs font-bold text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
          >
            Limpar filtros
          </button>
          {canCreateHere && (
            <>
              <button
                type="button"
                onClick={() => {
                  resetForm();
                  setActiveTab(isPrincipalArea ? "principal" : "pessoal");
                  setNovoGrupo(selectedGrupo !== "todos" ? selectedGrupo : "Geral");
                  setIsCustomGrupo(false);
                  setNovaCategoria(selectedCategory !== "todos" ? selectedCategory : "Geral");
                  setIsCustomCategory(false);
                  setIsEditing(true);
                }}
                className={cn(
                  "px-3.5 py-2 rounded-xl text-xs font-bold text-white transition-colors inline-flex items-center gap-1.5 cursor-pointer",
                  isPrincipalArea ? "bg-sky-600 hover:bg-sky-500" : "bg-purple-600 hover:bg-purple-500"
                )}
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Criar atalho aqui</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveTab(isPrincipalArea ? "principal" : "pessoal");
                  setCatalogModalOpen(true);
                }}
                className="px-3.5 py-2 rounded-xl border border-slate-300 dark:border-white/15 hover:bg-slate-200/60 dark:hover:bg-white/10 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
              >
                Explorar catálogo
              </button>
            </>
          )}
        </div>
      </div>
    );
  };
  const [presetCatalog, setPresetCatalog] = useState<PresetTool[]>([]);
  const [presetCatalogCategories, setPresetCatalogCategories] = useState<string[]>(["Todos"]);
  useEffect(() => {
    if (!catalogModalOpen || presetCatalog.length > 0) return;
    let active = true;
    import("@/data/presetToolsCatalog").then((mod) => {
      if (!active) return;
      setPresetCatalog(mod.PRESET_TOOLS_CATALOG);
      setPresetCatalogCategories([...mod.PRESET_CATALOG_CATEGORIES]);
    });
    return () => {
      active = false;
    };
  }, [catalogModalOpen, presetCatalog.length]);

  // Filtragem do Catálogo Global de Atalhos Pré-Prontos
  const filteredCatalog = useMemo(() => {
    return presetCatalog.filter((tool) => {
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
  }, [presetCatalog, catalogCategory, catalogSearch]);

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

  const getShortcutsForCategoryPill = (
    field: "grupo" | "categoria",
    name: string,
    isPrincipal: boolean
  ) => {
    const list = isPrincipal ? principalShortcuts : personalShortcuts;
    return list.filter((s) => {
      if (field === "grupo") {
        return (s.grupo || "Geral") === name;
      }
      const matchCat = (s.categoria || "Geral") === name;
      if (!matchCat) return false;
      if (selectedGrupo !== "todos") {
        return (s.grupo || "Geral") === selectedGrupo;
      }
      return true;
    });
  };

  const handleOpenAllInCategory = async (
    field: "grupo" | "categoria",
    name: string,
    isPrincipal: boolean
  ) => {
    const targets = getShortcutsForCategoryPill(field, name, isPrincipal);
    setCategoryContextMenu(null);

    const normalizedTabs: Array<{ url: string; shortcutId?: number }> = [];
    const normalizeUrl = (raw: string) => {
      let u = (raw || "").trim();
      if (!u) return null;
      if (!u.startsWith("/") && !/^https?:\/\//i.test(u)) {
        u = `https://${u}`;
      }
      if (u.startsWith("/")) {
        u = `${window.location.origin}${u}`;
      }
      return u;
    };

    for (const s of targets) {
      if (s.tipo === "tab_group" && Array.isArray(s.urls) && s.urls.length > 0) {
        for (const item of s.urls) {
          const u = normalizeUrl(item.url);
          if (u) normalizedTabs.push({ url: u, shortcutId: item.shortcutId });
        }
      } else if (s.url) {
        const u = normalizeUrl(s.url);
        if (u) normalizedTabs.push({ url: u, shortcutId: s.id });
      }
    }

    if (normalizedTabs.length === 0) {
      toast.info(`Nenhum atalho com URL para abrir em "${name}".`);
      return;
    }

    if (extensionState.installed) {
      const res = await openTabGroupWithExtension(normalizedTabs);
      if (res.ok) {
        toast.success(`${res.count || normalizedTabs.length} aba(s) de "${name}" aberta(s)!`);
        return;
      }
    }

    let blocked = 0;
    for (const tab of normalizedTabs) {
      const win = window.open(tab.url, "_blank", "noopener,noreferrer");
      if (!win) blocked++;
    }
    if (blocked > 0) {
      toast.warning(
        `O navegador bloqueou ${blocked} aba(s). Libere pop-ups para este site ou instale a Extensão MAVTC.`
      );
    } else {
      toast.success(`${normalizedTabs.length} aba(s) de "${name}" aberta(s)!`);
    }
  };

  // Renomear Setor / Categoria / Subcategoria
  const handleConfirmCategoryRename = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!categoryRenameModal) return;
    const { field, oldName, newName, isPrincipal, scopeGrupo } = categoryRenameModal;
    const trimmed = newName.trim();
    if (!trimmed) {
      toast.error("Digite um nome válido.");
      return;
    }
    if (trimmed.toLowerCase() === "todos") {
      toast.error('O nome "Todos" é reservado para o filtro.');
      return;
    }
    if (trimmed === oldName) {
      setCategoryRenameModal(null);
      return;
    }

    const list = isPrincipal ? principalShortcuts : personalShortcuts;
    const targets = list.filter((s) => {
      if (field === "grupo") {
        return (s.grupo || "Geral") === oldName;
      }
      const matchCat = (s.categoria || "Geral") === oldName;
      if (!matchCat) return false;
      if (scopeGrupo !== "todos") {
        return (s.grupo || "Geral") === scopeGrupo;
      }
      return true;
    });

    setIsRenamingCategory(true);
    try {
      await Promise.all(
        targets.map((s) =>
          desktopService.updateShortcut(s.id, { [field]: trimmed }, isAuthenticated)
        )
      );
      if (field === "grupo" && selectedGrupo === oldName) setSelectedGrupo(trimmed);
      if (field === "categoria" && selectedCategory === oldName) setSelectedCategory(trimmed);
      setCategoryRenameModal(null);
      await queryClient.invalidateQueries({ queryKey: ["desktop-shortcuts"] });
      toast.success(`Renomeado de "${oldName}" para "${trimmed}" (${targets.length} atalho(s))!`);
    } catch {
      toast.error("Erro ao renomear.");
    } finally {
      setIsRenamingCategory(false);
    }
  };

  // Persistência otimista da reordenação de atalhos (sem flash ao soltar)
  const handleCommitShortcutReorder = async (orderedVisibleIds: number[], isPrincipal: boolean) => {
    if (isPrincipal && !canEditPrincipal) return;
    const fullList = isPrincipal ? [...rawPrincipalShortcuts] : [...personalShortcuts];
    fullList.sort((a, b) => (a.ordem ?? 0) - (b.ordem ?? 0));

    const visibleSet = new Set(orderedVisibleIds);
    const byId = new Map(fullList.map((s) => [s.id, s]));
    const reorderedVisible = orderedVisibleIds
      .map((id) => byId.get(id))
      .filter((s): s is DesktopShortcut => Boolean(s));

    let visCursor = 0;
    const merged = fullList.map((item) => {
      if (visibleSet.has(item.id) && visCursor < reorderedVisible.length) {
        return reorderedVisible[visCursor++];
      }
      return item;
    });

    const updatedWithOrdem = merged.map((item, idx) => ({ ...item, ordem: idx + 1 }));
    const payload = updatedWithOrdem.map((item) => ({ id: item.id, ordem: item.ordem }));

    const queryKey = ["desktop-shortcuts", user?.id ?? "guest"];
    const previousData = queryClient.getQueryData<{
      principal: DesktopShortcut[];
      personal: DesktopShortcut[];
      isAdmin: boolean;
    }>(queryKey);

    queryClient.setQueryData<{
      principal: DesktopShortcut[];
      personal: DesktopShortcut[];
      isAdmin: boolean;
    }>(queryKey, (old) => {
      if (!old) return old;
      return isPrincipal
        ? { ...old, principal: updatedWithOrdem }
        : { ...old, personal: updatedWithOrdem };
    });

    try {
      await desktopService.reorderShortcuts(payload, isAuthenticated);
      setSelectedShortcutIds(new Set());
      toast.success("Ordem dos atalhos atualizada!", { duration: 1800 });
    } catch {
      if (previousData) {
        queryClient.setQueryData(queryKey, previousData);
      }
      toast.error("Erro ao salvar a nova ordem.");
    }
  };

  // Soltar um ou mais atalhos no miolo de uma pasta (tab_group)
  const handleDropShortcutsToFolder = async (movingRaw: DesktopShortcut[], target: DesktopShortcut) => {
    const moving = movingRaw.filter(
      (s) => Boolean(s.is_principal) === Boolean(target.is_principal) && s.id !== target.id
    );
    if (moving.length === 0) return;
    if (target.is_principal && !canEditPrincipal) return;

    const existing = Array.isArray(target.urls) ? [...target.urls] : [];
    const toAdd: Array<{ nome?: string; url: string; shortcutId?: number }> = [];
    for (const s of moving) {
      if (s.tipo === "tab_group" && Array.isArray(s.urls)) {
        s.urls.forEach((u) => toAdd.push(u));
      } else if (s.url) {
        toAdd.push({ nome: s.nome, url: s.url, shortcutId: s.id });
      }
    }
    const existingUrls = new Set(existing.map((x) => x.url.trim().toLowerCase()));
    const uniqueNew = toAdd.filter((x) => !existingUrls.has(x.url.trim().toLowerCase()));
    if (uniqueNew.length === 0) {
      toast.info(`Já está na pasta "${target.nome}".`);
      return;
    }
    try {
      await desktopService.updateShortcut(
        target.id,
        { tipo: "tab_group", urls: [...existing, ...uniqueNew] },
        isAuthenticated
      );
      setSelectedShortcutIds(new Set());
      await queryClient.invalidateQueries({ queryKey: ["desktop-shortcuts"] });
      toast.success(`${uniqueNew.length} atalho(s) adicionado(s) à pasta "${target.nome}"!`);
    } catch {
      toast.error("Erro ao adicionar atalho à pasta.");
    }
  };

  // Soltar um ou mais atalhos sobre Setor / Categoria / Subcategoria
  const handleDropShortcutsToPill = async (movingRaw: DesktopShortcut[], target: PillDropTarget) => {
    const { field, name, isPrincipal } = target;
    const moving = movingRaw.filter((s) => Boolean(s.is_principal) === isPrincipal);
    if (name === "todos" || moving.length === 0) return;
    if (isPrincipal && !canEditPrincipal) return;

    const toUpdate = moving.filter((s) => {
      const currentVal = field === "grupo" ? s.grupo || "Geral" : s.categoria || "Geral";
      return currentVal !== name;
    });

    const targetLabel = isPrincipal
      ? field === "grupo"
        ? "Setor"
        : "Categoria"
      : field === "grupo"
      ? "Categoria"
      : "Subcategoria";

    if (toUpdate.length === 0) {
      toast.info(`Já está em ${targetLabel} "${name}".`);
      return;
    }

    try {
      await Promise.all(
        toUpdate.map((s) =>
          desktopService.updateShortcut(s.id, { [field]: name }, isAuthenticated)
        )
      );
      setSelectedShortcutIds(new Set());
      await queryClient.invalidateQueries({ queryKey: ["desktop-shortcuts"] });
      toast.success(
        toUpdate.length === 1
          ? `"${toUpdate[0].nome}" movido para ${targetLabel} "${name}"!`
          : `${toUpdate.length} atalhos movidos para ${targetLabel} "${name}"!`
      );
    } catch {
      toast.error(`Erro ao mover para ${targetLabel} "${name}".`);
    }
  };

  // Motor de arrastar fluido com FLIP (os demais atalhos se afastam suavemente em tempo real)
  const {
    dragSession,
    dropFolderId,
    dropPillTarget,
    justDraggedRef: gridJustDraggedRef,
    overlayOuterRef,
    overlayInnerRef,
    registerCardEl,
    registerContainerEl,
    handleCardPointerDown,
    getOrderedShortcuts,
  } = useShortcutGridDrag({
    filteredPrincipal,
    filteredPersonal,
    canEditPrincipal,
    selectedShortcutIds,
    favoriteIds,
    onCommitReorder: handleCommitShortcutReorder,
    onDropToPill: handleDropShortcutsToPill,
    onDropToFolder: handleDropShortcutsToFolder,
  });

  const applySortMode = (list: DesktopShortcut[], isPrincipalArea: boolean) => {
    const ordered = getOrderedShortcuts(list, isPrincipalArea);
    if (sortBy === "az") {
      return [...ordered].sort((a, b) => (a.nome || "").localeCompare(b.nome || "", "pt-BR"));
    }
    if (sortBy === "recent") {
      const rank = new Map(recentIds.map((id, i) => [id, i]));
      return [...ordered].sort((a, b) => {
        const ra = rank.has(a.id) ? rank.get(a.id)! : Infinity;
        const rb = rank.has(b.id) ? rank.get(b.id)! : Infinity;
        return ra - rb;
      });
    }
    return ordered;
  };

  const displayedPrincipal = useMemo(
    () => applySortMode(filteredPrincipal, true),
    [getOrderedShortcuts, filteredPrincipal, sortBy, recentIds]
  );
  const displayedPersonal = useMemo(
    () => applySortMode(filteredPersonal, false),
    [getOrderedShortcuts, filteredPersonal, sortBy, recentIds]
  );

  // Atalhos Alt+1..Alt+9 para abrir os primeiros 9 apps da aba ativa
  useEffect(() => {
    const onAltNumber = (e: KeyboardEvent) => {
      if (!e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const num = Number(e.key);
      if (!Number.isInteger(num) || num < 1 || num > 9) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)) {
        return;
      }
      const list = workspaceView === "principal" ? displayedPrincipal : displayedPersonal;
      const item = list[num - 1];
      if (item) {
        e.preventDefault();
        handleLaunch(item);
      }
    };
    window.addEventListener("keydown", onAltNumber);
    return () => window.removeEventListener("keydown", onAltNumber);
  }, [workspaceView, displayedPrincipal, displayedPersonal]);
  const activePillHover = dropPillTarget || dragOverTarget;

  // Agrupar atalhos selecionados em lote dentro de uma nova pasta (tab_group)
  const handleGroupSelectedIntoFolder = async () => {
    if (selectedShortcutIds.size < 2) return;
    const isPrincipalTarget = workspaceView === "principal";
    if (isPrincipalTarget && !canEditPrincipal) return;
    const sourceList = isPrincipalTarget ? principalShortcuts : personalShortcuts;
    const chosen = sourceList.filter((s) => selectedShortcutIds.has(s.id));
    const items: Array<{ nome?: string; url: string; shortcutId?: number }> = [];
    for (const s of chosen) {
      if (s.tipo === "tab_group" && Array.isArray(s.urls)) {
        s.urls.forEach((u) => items.push(u));
      } else if (s.url) {
        items.push({ nome: s.nome, url: s.url, shortcutId: s.id });
      }
    }
    if (items.length === 0) return;

    const folderName = window.prompt("Nome da nova pasta (Grupo de Abas):", "Minha Pasta");
    if (!folderName || !folderName.trim()) return;

    try {
      await desktopService.createShortcut(
        {
          nome: folderName.trim(),
          url: items[0].url,
          tipo: "tab_group",
          urls: items,
          icone: "layers",
          grupo: selectedGrupo !== "todos" ? selectedGrupo : chosen[0]?.grupo || "Geral",
          categoria: selectedCategory !== "todos" ? selectedCategory : chosen[0]?.categoria || "Geral",
          is_principal: isPrincipalTarget,
        },
        isAuthenticated
      );
      setSelectedShortcutIds(new Set());
      await queryClient.invalidateQueries({ queryKey: ["desktop-shortcuts"] });
      toast.success(`Pasta "${folderName.trim()}" criada com ${items.length} atalhos!`);
    } catch {
      toast.error("Erro ao criar pasta.");
    }
  };

  const handleRemoveItemFromFolder = async (folder: DesktopShortcut, index: number) => {
    const nextUrls = (folder.urls || []).filter((_, i) => i !== index);
    if (nextUrls.length === 0) return;
    try {
      const res = await desktopService.updateShortcut(
        folder.id,
        { tipo: "tab_group", urls: nextUrls },
        isAuthenticated
      );
      setOpenedTabGroup(res.shortcut || { ...folder, urls: nextUrls });
      await queryClient.invalidateQueries({ queryKey: ["desktop-shortcuts"] });
      toast.success("Item removido da pasta.");
    } catch {
      toast.error("Erro ao remover item da pasta.");
    }
  };

  const handleSubcategoryDragStart = (
    e: React.DragEvent,
    name: string,
    isPrincipal: boolean
  ) => {
    if (name === "todos" || (isPrincipal && !canEditPrincipal)) {
      e.preventDefault();
      return;
    }
    justDraggedRef.current = true;
    setDraggedSubcategory({
      name,
      sourceGrupo: selectedGrupo,
      isPrincipal,
    });
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", `subcat:${name}`);
  };

  const handleSubcategoryDragEnd = () => {
    setDraggedSubcategory(null);
    setDragOverTarget(null);
    setTimeout(() => {
      justDraggedRef.current = false;
    }, 120);
  };

  const handleCategoryDragOver = (
    e: React.DragEvent,
    field: "grupo" | "categoria",
    name: string,
    isPrincipal: boolean
  ) => {
    if (name === "todos") return;
    if (isPrincipal && !canEditPrincipal) return;

    const validSubcatDrop =
      field === "grupo" &&
      draggedSubcategory !== null &&
      draggedSubcategory.isPrincipal === isPrincipal;

    if (!validSubcatDrop) return;

    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    if (
      !dragOverTarget ||
      dragOverTarget.field !== field ||
      dragOverTarget.name !== name ||
      dragOverTarget.isPrincipal !== isPrincipal
    ) {
      setDragOverTarget({ field, name, isPrincipal });
    }
  };

  const handleCategoryDragLeave = (
    field: "grupo" | "categoria",
    name: string,
    isPrincipal: boolean
  ) => {
    setDragOverTarget((curr) =>
      curr && curr.field === field && curr.name === name && curr.isPrincipal === isPrincipal
        ? null
        : curr
    );
  };

  const handleCategoryDrop = async (
    e: React.DragEvent,
    field: "grupo" | "categoria",
    name: string,
    isPrincipal: boolean
  ) => {
    e.preventDefault();

    // Caso 1: Soltar uma Subcategoria (ou Categoria Empresa) sobre uma Categoria Pai (ou Setor)
    if (field === "grupo" && draggedSubcategory && draggedSubcategory.isPrincipal === isPrincipal) {
      const subcat = draggedSubcategory;
      setDraggedSubcategory(null);
      setDragOverTarget(null);
      if (name === "todos" || (isPrincipal && !canEditPrincipal)) return;

      const list = isPrincipal ? principalShortcuts : personalShortcuts;
      const matching = list.filter((s) => {
        if ((s.categoria || "Geral") !== subcat.name) return false;
        if (subcat.sourceGrupo !== "todos" && (s.grupo || "Geral") !== subcat.sourceGrupo) {
          return false;
        }
        return (s.grupo || "Geral") !== name;
      });

      const childLabel = isPrincipal ? "Categoria" : "Subcategoria";
      const parentLabel = isPrincipal ? "Setor" : "Categoria";

      if (matching.length === 0) {
        toast.info(`${childLabel} "${subcat.name}" já está em ${parentLabel} "${name}".`);
        return;
      }

      try {
        await Promise.all(
          matching.map((s) =>
            desktopService.updateShortcut(s.id, { grupo: name }, isAuthenticated)
          )
        );
        setSelectedGrupo(name);
        setSelectedCategory(subcat.name);
        await queryClient.invalidateQueries({ queryKey: ["desktop-shortcuts"] });
        toast.success(
          `${childLabel} "${subcat.name}" movida para ${parentLabel} "${name}" (${matching.length} atalho(s))!`
        );
      } catch {
        toast.error(`Erro ao mover ${childLabel} "${subcat.name}".`);
      }
      return;
    }

    setDragOverTarget(null);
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
      const targetDomain = apex && apex !== domain ? apex : domain;
      const initialFavicon = `https://t2.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=${encodeURIComponent(`https://${targetDomain}`)}&size=256`;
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

  // Upload de imagem personalizada (PNG/SVG/WebP/JPG) no seletor de ícones
  const handleCustomIconUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Selecione um arquivo de imagem válido (PNG, SVG, WebP ou JPG).");
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      toast.error("Imagem muito grande. Use um arquivo de até 2 MB.");
      return;
    }

    if (file.type === "image/svg+xml") {
      const reader = new FileReader();
      reader.onload = () => {
        const result = typeof reader.result === "string" ? reader.result : "";
        if (result) {
          setNovoIcone(result);
          setAutoFavicon(result);
          setIconPickerOpen(false);
          toast.success("Ícone SVG personalizado aplicado!");
        }
      };
      reader.readAsDataURL(file);
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxSide = 192;
        const scale = Math.min(1, maxSide / Math.max(img.width || 1, img.height || 1));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = "high";
          ctx.drawImage(img, 0, 0, w, h);
          const dataUrl = canvas.toDataURL("image/png");
          setNovoIcone(dataUrl);
          setAutoFavicon(dataUrl);
          setIconPickerOpen(false);
          toast.success("Ícone HD personalizado aplicado!");
        }
      };
      img.onerror = () => toast.error("Não foi possível ler esta imagem.");
      img.src = typeof reader.result === "string" ? reader.result : "";
    };
    reader.readAsDataURL(file);
  };

  // Busca customizada de favicon na galeria de ícones
  const handleSearchCustomFavicon = async () => {
    const domain = extractDomain(customFaviconDomain);
    if (!domain) {
      toast.error("Digite um site ou domínio válido (ex: bezura.com.br, github.com)");
      return;
    }
    const favUrl = `https://t2.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=${encodeURIComponent(`https://${domain}`)}&size=256`;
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
    setTabGroupItems([
      { nome: "", url: "" },
      { nome: "", url: "" },
    ]);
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
    setNovoTipo(
      rawTipo === "same_tab" || rawTipo === "new_window" || rawTipo === "tab_group"
        ? rawTipo
        : "external"
    );
    if (rawTipo === "tab_group" && Array.isArray(shortcut.urls) && shortcut.urls.length > 0) {
      setTabGroupItems(
        shortcut.urls.map((item) => ({
          nome: item.nome || "",
          url: item.url || "",
          shortcutId: item.shortcutId,
        }))
      );
    } else {
      setTabGroupItems([
        { nome: "", url: "" },
        { nome: "", url: "" },
      ]);
    }
    setNovoIcone(shortcut.icone || "globe");

    const grp = shortcut.grupo || "Geral";
    const targetKnownGrupos = shortcut.is_principal ? principalKnownGrupos : personalKnownGrupos;
    const targetKnownCategories = getKnownCategoriesForGrupo(Boolean(shortcut.is_principal), grp);

    if (targetKnownGrupos.includes(grp)) {
      setIsCustomGrupo(false);
      setNovoGrupo(grp);
    } else {
      setIsCustomGrupo(true);
      setNovoGrupo(grp);
    }

    const cat = shortcut.categoria || "Geral";
    if (targetKnownCategories.includes(cat)) {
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

    const menuWidth = 248;
    const menuHeight = 410;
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

  // Ajuste fino pela altura/largura real do menu de contexto para nunca cortar na tela
  useLayoutEffect(() => {
    if (!contextMenu || !contextMenuRef.current) return;
    const rect = contextMenuRef.current.getBoundingClientRect();
    const pad = 12;
    let nextX = contextMenu.x;
    let nextY = contextMenu.y;

    if (rect.right > window.innerWidth - pad) {
      nextX = Math.max(pad, window.innerWidth - rect.width - pad);
    }
    if (rect.bottom > window.innerHeight - pad) {
      nextY = Math.max(pad, window.innerHeight - rect.height - pad);
    }

    if (nextX !== contextMenu.x || nextY !== contextMenu.y) {
      setContextMenu((prev) => (prev ? { ...prev, x: nextX, y: nextY } : prev));
    }
  }, [contextMenu]);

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
    mutationFn: async (id: number) => {
      const target = [...principalShortcuts, ...personalShortcuts].find((s) => s.id === id) || null;
      await desktopService.deleteShortcut(id, isAuthenticated);
      return target;
    },
    onSuccess: (deleted) => {
      queryClient.invalidateQueries({ queryKey: ["desktop-shortcuts"] });
      if (deleted) {
        toast.success(`Atalho "${deleted.nome}" removido.`, {
          duration: 6000,
          action: {
            label: "Desfazer",
            onClick: async () => {
              try {
                await desktopService.createShortcut(
                  {
                    nome: deleted.nome,
                    url: deleted.url,
                    urls: deleted.urls,
                    icone: deleted.icone,
                    descricao: deleted.descricao,
                    grupo: deleted.grupo,
                    categoria: deleted.categoria,
                    tipo: deleted.tipo,
                    is_principal: deleted.is_principal,
                    ordem: deleted.ordem,
                  },
                  isAuthenticated
                );
                await queryClient.invalidateQueries({ queryKey: ["desktop-shortcuts"] });
                toast.success(`"${deleted.nome}" restaurado!`);
              } catch {
                toast.error("Não foi possível restaurar o atalho.");
              }
            },
          },
        });
      } else {
        toast.success("Atalho removido com sucesso.");
      }
    },
    onError: (err: any) => {
      toast.error(err?.response?.data?.error || "Erro ao remover atalho.");
    },
  });

  const handleCloneToPersonal = async (shortcut: DesktopShortcut) => {
    try {
      await desktopService.createShortcut(
        {
          nome: shortcut.nome,
          url: shortcut.url,
          urls: shortcut.urls,
          icone: shortcut.icone,
          descricao: shortcut.descricao,
          grupo: shortcut.grupo || "Geral",
          categoria: shortcut.categoria || "Geral",
          tipo: shortcut.tipo,
          is_principal: false,
        },
        isAuthenticated
      );
      await queryClient.invalidateQueries({ queryKey: ["desktop-shortcuts"] });
      toast.success(`"${shortcut.nome}" clonado para sua Área Pessoal!`);
    } catch (err: any) {
      toast.error(err?.response?.data?.error || "Erro ao clonar atalho.");
    }
  };

  const [dismissedAnnouncement, setDismissedAnnouncement] = useState<string>(() => {
    try {
      return localStorage.getItem("mavtc_dismissed_announcement_v1") || "";
    } catch {
      return "";
    }
  });

  const { data: announcementData } = useQuery({
    queryKey: ["tenant-announcement", user?.tenantId],
    queryFn: () => tenantService.getAnnouncement(),
    enabled: isAuthenticated,
    staleTime: 60_000,
  });

  const resolveDynamicUrl = (rawUrl: string) => {
    if (!user || !rawUrl.includes("{{")) return rawUrl;
    return rawUrl
      .replace(/\{\{email\}\}/gi, encodeURIComponent(user.email || ""))
      .replace(/\{\{name\}\}/gi, encodeURIComponent(user.name || ""))
      .replace(/\{\{role\}\}/gi, encodeURIComponent(user.role || ""))
      .replace(/\{\{tenantId\}\}/gi, encodeURIComponent(user.tenantId || ""));
  };

  const handleLaunch = async (shortcut: DesktopShortcut) => {
    if (isAuthenticated && shortcut.id > 0) {
      desktopService.trackClick(shortcut.id);
    }
    setRecentIds((prev) => {
      const next = [shortcut.id, ...prev.filter((id) => id !== shortcut.id)].slice(0, 12);
      try {
        localStorage.setItem("mavtc_recent_shortcuts_v1", JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
    if (shortcut.tipo === "tab_group" && Array.isArray(shortcut.urls) && shortcut.urls.length > 0) {
      const normalizedTabs = shortcut.urls
        .map((item) => {
          let u = resolveDynamicUrl((item.url || "").trim());
          if (!u) return null;
          if (!u.startsWith("/") && !/^https?:\/\//i.test(u)) {
            u = `https://${u}`;
          }
          if (u.startsWith("/")) {
            u = `${window.location.origin}${u}`;
          }
          return { url: u, shortcutId: item.shortcutId };
        })
        .filter((x): x is { url: string; shortcutId: number | undefined } => Boolean(x));

      if (normalizedTabs.length === 0) return;

      if (extensionState.installed) {
        const res = await openTabGroupWithExtension(normalizedTabs);
        if (res.ok) {
          toast.success(`${res.count || normalizedTabs.length} abas abertas em grupo!`);
          return;
        }
      }

      let blocked = 0;
      for (const tab of normalizedTabs) {
        const win = window.open(tab.url, "_blank", "noopener,noreferrer");
        if (!win) blocked++;
      }
      if (blocked > 0) {
        toast.warning(
          `O navegador bloqueou ${blocked} aba(s). Libere pop-ups para este site ou instale a Extensão MAVTC.`,
          {
            action: {
              label: "Baixar Extensão",
              onClick: () => window.open("/downloads/mavtc-extension.zip", "_blank"),
            },
          }
        );
      }
      return;
    }

    if (shortcut.url) {
      let target = resolveDynamicUrl(shortcut.url.trim());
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

      const hasCredential = Boolean(
        shortcut.has_personal_credential || shortcut.has_shared_credential
      );
      if (
        isAuthenticated &&
        hasCredential &&
        extensionState.installed &&
        extensionState.authenticated &&
        shortcut.tipo !== "same_tab"
      ) {
        const toastId = toast.loading(`Abrindo ${shortcut.nome} com Auto-Login...`);
        const res = await openShortcutWithExtension(shortcut.id, target);
        if (res.ok) {
          toast.success(`Auto-login enviado para ${shortcut.nome}!`, { id: toastId });
          return;
        }
        toast.error(res.error || "Não foi possível usar Auto-Login. Abrindo normalmente...", {
          id: toastId,
        });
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
          draggable={false}
          className="w-16 h-16 sm:w-20 sm:h-20 object-contain drop-shadow-[0_10px_22px_rgba(2,132,199,0.45)] transition-transform duration-300 group-hover:scale-110"
        />
      );
    }
    if (icone === "suite-noc" || nomeLower === "noc logan") {
      return (
        <img
          src="/assets/suite-noc.png"
          alt="NOC Logan"
          draggable={false}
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
          draggable={false}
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
    const isTabGroup = novoTipo === "tab_group";
    const cleanedTabGroup = isTabGroup
      ? tabGroupItems
          .map((item) => {
            let u = item.url.trim();
            if (!u) return null;
            if (!u.startsWith("/") && !/^https?:\/\//i.test(u)) u = `https://${u}`;
            return {
              nome: item.nome.trim() || undefined,
              url: u,
              ...(item.shortcutId ? { shortcutId: item.shortcutId } : {}),
            };
          })
          .filter((x): x is NonNullable<typeof x> => Boolean(x))
      : [];

    if (isTabGroup) {
      if (!novoNome.trim() || cleanedTabGroup.length === 0) {
        toast.error("Preencha o nome do grupo e ao menos 1 URL.");
        return;
      }
    } else if (!novoNome.trim() || !novaUrl.trim()) {
      toast.error("Preencha o nome e o link da aplicação.");
      return;
    }

    const effectiveUrl = isTabGroup ? cleanedTabGroup[0].url : novaUrl.trim();
    const grupoFinal = isCustomGrupo ? (novoGrupo.trim() || "Geral") : novoGrupo;
    const categoriaFinal = isCustomCategory ? (novaCategoria.trim() || "Geral") : novaCategoria;

    // Detecção de URL duplicada na área de destino
    if (!isTabGroup && effectiveUrl) {
      const normalizeUrlKey = (raw: string) =>
        raw
          .trim()
          .toLowerCase()
          .replace(/^https?:\/\//, "")
          .replace(/^www\./, "")
          .replace(/\/+$/, "");
      const targetKey = normalizeUrlKey(effectiveUrl);
      const targetList =
        canEditPrincipal && activeTab === "principal" ? principalShortcuts : personalShortcuts;
      const duplicate = targetList.find(
        (s) =>
          s.id !== editingShortcut?.id &&
          s.tipo !== "tab_group" &&
          s.url &&
          normalizeUrlKey(s.url) === targetKey
      );
      if (
        duplicate &&
        !window.confirm(
          `Já existe o atalho "${duplicate.nome}" com esta mesma URL nesta área. Deseja salvar mesmo assim?`
        )
      ) {
        return;
      }
    }

    if (editingShortcut) {
      updateMutation.mutate({
        id: editingShortcut.id,
        payload: {
          nome: novoNome.trim(),
          descricao: novaDescricao.trim() || null,
          url: effectiveUrl,
          tipo: novoTipo,
          urls: isTabGroup ? cleanedTabGroup : [],
          icone: novoIcone || (isTabGroup ? "layers" : "globe"),
          grupo: grupoFinal,
          categoria: categoriaFinal,
        },
      });
    } else {
      createMutation.mutate({
        nome: novoNome.trim(),
        descricao: novaDescricao.trim() || null,
        url: effectiveUrl,
        tipo: novoTipo,
        urls: isTabGroup ? cleanedTabGroup : [],
        icone: novoIcone || (isTabGroup ? "layers" : "globe"),
        grupo: grupoFinal,
        categoria: categoriaFinal,
        is_principal: canEditPrincipal && activeTab === "principal",
      });
    }
  };

  const lastSelectedIdRef = useRef<number | null>(null);

  const handleCardClick = (
    e: React.MouseEvent,
    shortcut: DesktopShortcut,
    list: DesktopShortcut[]
  ) => {
    if (justDraggedRef.current || gridJustDraggedRef.current) return;
    if (e.shiftKey) {
      e.preventDefault();
      const anchorId = lastSelectedIdRef.current ?? list[0]?.id ?? shortcut.id;
      const startIdx = list.findIndex((s) => s.id === anchorId);
      const endIdx = list.findIndex((s) => s.id === shortcut.id);
      if (startIdx !== -1 && endIdx !== -1) {
        const [from, to] = startIdx <= endIdx ? [startIdx, endIdx] : [endIdx, startIdx];
        setSelectedShortcutIds((prev) => {
          const next = new Set(prev);
          for (let i = from; i <= to; i++) {
            next.add(list[i].id);
          }
          return next;
        });
      }
      lastSelectedIdRef.current = shortcut.id;
      return;
    }
    if (selectedShortcutIds.size > 0) {
      lastSelectedIdRef.current = shortcut.id;
      setSelectedShortcutIds((prev) => {
        const next = new Set(prev);
        if (next.has(shortcut.id)) next.delete(shortcut.id);
        else next.add(shortcut.id);
        return next;
      });
      return;
    }
    lastSelectedIdRef.current = shortcut.id;
    handleLaunch(shortcut);
  };

  const handleCardKeyDown = (e: React.KeyboardEvent<HTMLDivElement>, shortcut: DesktopShortcut) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleLaunch(shortcut);
      return;
    }
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      const next = e.currentTarget.nextElementSibling as HTMLElement | null;
      next?.focus();
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      const prev = e.currentTarget.previousElementSibling as HTMLElement | null;
      prev?.focus();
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
      {!focusMode && (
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
              <AdaptiveLogo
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
              className="w-full pl-10 pr-20 py-2 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 focus:border-sky-500 focus:bg-white/10 focus:ring-2 focus:ring-sky-500/20 text-xs text-white placeholder:text-slate-400 outline-none transition-all"
            />
            <button
              type="button"
              onClick={() => setCommandPaletteOpen(true)}
              className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white/5 hover:bg-sky-500/20 border border-white/10 text-[10px] font-mono text-slate-300 hover:text-sky-300 transition-colors cursor-pointer"
              title="Abrir Paleta de Comandos (Ctrl+K)"
            >
              <Command className="w-2.5 h-2.5" />
              <span>K</span>
            </button>
          </div>
          {favoriteIds.size > 0 && (
            <button
              type="button"
              onClick={() => setOnlyFavorites((v) => !v)}
              className={cn(
                "px-2.5 py-2 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 transition-all cursor-pointer shrink-0",
                onlyFavorites
                  ? "bg-amber-500/20 border-amber-400/50 text-amber-300"
                  : "bg-white/5 border-white/10 text-slate-400 hover:text-amber-300 hover:bg-white/10"
              )}
              title="Filtrar apenas Favoritos"
            >
              <Star className={cn("w-3.5 h-3.5", onlyFavorites && "fill-amber-400")} />
              <span className="hidden sm:inline">Favoritos</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setScratchpadOpen((v) => !v)}
            aria-label="Abrir Notas Rápidas"
            title="Notas Rápidas (Scratchpad)"
            className={cn(
              "p-2 rounded-xl border transition-all cursor-pointer shrink-0",
              scratchpadOpen
                ? "bg-amber-500/20 border-amber-400/50 text-amber-300"
                : "border-white/10 bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white"
            )}
          >
            <FileText className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setFocusMode(true)}
            aria-label="Ativar Modo Foco"
            title="Modo Foco / Kiosk (oculta barras superior e inferior)"
            className="p-2 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-all cursor-pointer shrink-0"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Lado Direito: Perfil e Conta */}
        <div className="flex items-center gap-2.5">
          {user && (
            <button
              type="button"
              onClick={() => {
                if (extensionState.installed && sessionToken) {
                  syncSessionToExtension({
                    token: sessionToken,
                    user: {
                      id: user.id,
                      tenantId: user.tenantId,
                      name: user.name,
                      email: user.email,
                      role: user.role,
                    },
                  });
                  toast.success("Sessão sincronizada com a Extensão MAVTC!");
                } else {
                  window.open("/downloads/mavtc-extension.zip", "_blank");
                }
              }}
              aria-label={
                extensionState.installed
                  ? "Extensão MAVTC conectada (clique para sincronizar)"
                  : "Extensão MAVTC não detectada (clique para baixar)"
              }
              title={
                extensionState.installed
                  ? "Extensão MAVTC conectada • Clique para sincronizar"
                  : "Extensão MAVTC não detectada • Clique para baixar"
              }
              className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-[11px] font-medium text-slate-300 transition-colors cursor-pointer"
            >
              <span
                className={cn(
                  "w-2 h-2 rounded-full",
                  extensionState.installed ? "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" : "bg-slate-500"
                )}
              />
              <span>{extensionState.installed ? "Extensão" : "Instalar Ext."}</span>
            </button>
          )}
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
      )}

      {/* Banner global de comunicados do Tenant */}
      {!focusMode &&
        announcementData?.announcement_text &&
        dismissedAnnouncement !== announcementData.announcement_text && (
          <div className="relative z-10 w-full px-6 py-2 bg-gradient-to-r from-sky-500/15 via-cyan-500/15 to-indigo-500/15 border-b border-cyan-400/25 backdrop-blur-md flex items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 min-w-0 text-slate-800 dark:text-slate-100">
              <Bell className="w-3.5 h-3.5 text-cyan-500 dark:text-cyan-400 shrink-0" />
              <span className="truncate font-medium">{announcementData.announcement_text}</span>
              {announcementData.announcement_url && (
                <a
                  href={announcementData.announcement_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sky-600 dark:text-cyan-300 font-bold hover:underline shrink-0"
                >
                  <span>Saiba mais</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
            <button
              type="button"
              onClick={() => {
                setDismissedAnnouncement(announcementData.announcement_text);
                try {
                  localStorage.setItem("mavtc_dismissed_announcement_v1", announcementData.announcement_text);
                } catch {}
              }}
              aria-label="Dispensar comunicado"
              className="p-1 rounded-lg text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

      {focusMode && (
        <button
          type="button"
          onClick={() => setFocusMode(false)}
          aria-label="Sair do Modo Foco"
          title="Sair do Modo Foco (Esc)"
          className="fixed bottom-4 right-4 z-40 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/85 hover:bg-slate-800 text-slate-200 border border-white/15 shadow-lg backdrop-blur-md text-xs font-semibold transition-all cursor-pointer"
        >
          <Minimize2 className="w-3.5 h-3.5 text-cyan-400" />
          <span>Sair do Modo Foco</span>
        </button>
      )}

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
          {(workspaceView === "pessoal" || canEditPrincipal) && (
            <button
              type="button"
              onClick={() => {
                resetForm();
                setActiveTab(workspaceView);
                const initialGrupo = selectedGrupo !== "todos" ? selectedGrupo : "Geral";
                const initialCat = selectedCategory !== "todos" ? selectedCategory : "Geral";
                setNovoGrupo(initialGrupo);
                setIsCustomGrupo(false);
                setNovaCategoria(initialCat);
                setIsCustomCategory(false);
                setIsEditing(true);
              }}
              className={cn(
                "p-2.5 rounded-2xl border bg-slate-900/75 hover:bg-slate-800/95 shadow-lg shadow-black/40 backdrop-blur-md transition-all hover:scale-105 cursor-pointer",
                workspaceView === "pessoal"
                  ? "border-purple-400/40 hover:border-purple-400/70 text-purple-300 hover:text-white"
                  : "border-sky-400/40 hover:border-sky-400/70 text-sky-300 hover:text-white"
              )}
              title={
                selectedGrupo !== "todos" || selectedCategory !== "todos"
                  ? `Adicionar atalho em ${[
                      selectedGrupo !== "todos" ? selectedGrupo : null,
                      selectedCategory !== "todos" ? selectedCategory : null,
                    ]
                      .filter(Boolean)
                      .join(" / ")}`
                  : `Adicionar atalho na ${workspaceView === "pessoal" ? "Área Pessoal" : "Área Compartilhada"}`
              }
            >
              <Plus className="w-5 h-5" />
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
            ref={(el) => registerContainerEl(true, el)}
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
                {!canEditPrincipal && isAuthenticated && (
                  <button
                    type="button"
                    onClick={async () => {
                      const nome = window.prompt("Nome da ferramenta ou sistema que deseja sugerir:");
                      if (!nome?.trim()) return;
                      const url = window.prompt("URL do sistema (ex: https://...):");
                      if (!url?.trim()) return;
                      const grupo = window.prompt("Para qual Setor?", selectedGrupo !== "todos" ? selectedGrupo : "Geral");
                      try {
                        await desktopService.createSuggestion({
                          nome: nome.trim(),
                          url: url.trim(),
                          grupo: grupo?.trim() || "Geral",
                          categoria: selectedCategory !== "todos" ? selectedCategory : "Geral",
                        });
                        toast.success("Sugestão enviada para aprovação do administrador!");
                      } catch {
                        toast.error("Não foi possível enviar a sugestão.");
                      }
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl border border-sky-400/30 bg-sky-500/10 hover:bg-sky-500/20 text-[11px] font-semibold text-sky-600 dark:text-sky-300 transition-colors cursor-pointer"
                  >
                    <Plus className="w-3 h-3" />
                    <span>Sugerir App</span>
                  </button>
                )}
                {renderViewControls(true)}
              </div>

              {/* Seletor de Setor + Categoria da Área Compartilhada */}
              {principalGrupos.length > 1 && (
                <div className="w-full flex flex-wrap items-center gap-2 pt-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mr-1">Setor:</span>
                  {principalGrupos.map((grp) => {
                    const isDraggingPrincipal =
                      Boolean(dragSession && dragSession.isPrincipal && !dragSession.settling) ||
                      Boolean(draggedSubcategory?.isPrincipal);
                    const canDropHere = isDraggingPrincipal && grp !== "todos" && canEditPrincipal;
                    const isHovered =
                      activePillHover?.field === "grupo" &&
                      activePillHover?.name === grp &&
                      activePillHover?.isPrincipal;
                    return (
                      <button
                        key={grp}
                        type="button"
                        data-drop-field={grp !== "todos" && canEditPrincipal ? "grupo" : undefined}
                        data-drop-name={grp !== "todos" && canEditPrincipal ? grp : undefined}
                        data-drop-principal={grp !== "todos" && canEditPrincipal ? "true" : undefined}
                        onClick={() => {
                          setSelectedGrupo(grp);
                          setSelectedCategory("todos");
                        }}
                        onContextMenu={(e) => {
                          if (grp === "todos") return;
                          e.preventDefault();
                          e.stopPropagation();
                          setContextMenu(null);
                          setCategoryContextMenu({
                            x: e.clientX,
                            y: e.clientY,
                            field: "grupo",
                            name: grp,
                            isPrincipal: true,
                          });
                        }}
                        onDragOver={(e) => handleCategoryDragOver(e, "grupo", grp, true)}
                        onDragLeave={() => handleCategoryDragLeave("grupo", grp, true)}
                        onDrop={(e) => handleCategoryDrop(e, "grupo", grp, true)}
                        className={cn(
                          "px-3.5 py-1.5 rounded-xl text-xs font-semibold capitalize transition-all cursor-pointer whitespace-nowrap",
                          isHovered
                            ? "bg-cyan-400 text-slate-950 font-extrabold scale-110 ring-2 ring-cyan-200 shadow-lg shadow-cyan-400/40"
                            : selectedGrupo === grp
                            ? "bg-cyan-500 text-white font-bold shadow-md shadow-cyan-500/30"
                            : "bg-white/5 text-slate-400 hover:text-white hover:bg-white/10",
                          canDropHere && !isHovered && "ring-1 ring-dashed ring-cyan-400/60"
                        )}
                      >
                        {grp}
                        <span className="ml-1 opacity-60 text-[10px]">
                          ({principalGrupoCounts.get(grp) ?? 0})
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              {principalCategories.length > 0 && (
                <div className="w-full flex flex-wrap items-center gap-2 pt-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mr-1">Categoria:</span>
                  {principalCategories.map((cat) => {
                    const isDraggingPrincipal = Boolean(
                      dragSession && dragSession.isPrincipal && !dragSession.settling
                    );
                    const canDropHere = isDraggingPrincipal && canEditPrincipal;
                    const isHovered =
                      activePillHover?.field === "categoria" &&
                      activePillHover?.name === cat &&
                      activePillHover?.isPrincipal;
                    const isSelfDragged =
                      draggedSubcategory?.isPrincipal && draggedSubcategory.name === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        data-drop-field={canEditPrincipal ? "categoria" : undefined}
                        data-drop-name={canEditPrincipal ? cat : undefined}
                        data-drop-principal={canEditPrincipal ? "true" : undefined}
                        draggable={canEditPrincipal}
                        onDragStart={(e) => handleSubcategoryDragStart(e, cat, true)}
                        onDragEnd={handleSubcategoryDragEnd}
                        onClick={() => {
                          if (justDraggedRef.current) return;
                          setSelectedCategory((prev) => (prev === cat ? "todos" : cat));
                        }}
                        onDragOver={(e) => handleCategoryDragOver(e, "categoria", cat, true)}
                        onDragLeave={() => handleCategoryDragLeave("categoria", cat, true)}
                        onDrop={(e) => handleCategoryDrop(e, "categoria", cat, true)}
                        onContextMenu={(e) => {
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
                          isSelfDragged && "opacity-45 scale-95",
                          isHovered
                            ? "bg-sky-400 text-slate-950 font-extrabold scale-110 ring-2 ring-sky-200 shadow-lg shadow-sky-400/40"
                            : selectedCategory === cat
                            ? "bg-sky-500 text-white font-bold shadow-md shadow-sky-500/30"
                            : "bg-slate-200/70 text-slate-600 hover:text-slate-900 hover:bg-slate-300/80 dark:bg-white/5 dark:text-slate-400 dark:hover:text-white dark:hover:bg-white/10",
                          canDropHere && !isHovered && "ring-1 ring-dashed ring-sky-400/60"
                        )}
                        title={canEditPrincipal ? "Arraste para um Setor acima ou clique direito para renomear/excluir" : undefined}
                      >
                        {cat}
                        <span className="ml-1 opacity-60 text-[10px]">
                          ({principalCategoryCounts.get(cat) ?? 0})
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              {renderActiveFilterChips(true)}
            </div>
            {viewMode === "list" ? (
              displayedPrincipal.length > 0 && renderShortcutList(displayedPrincipal, true)
            ) : (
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
              {displayedPrincipal.map((shortcut, index) => {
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

                const isGridDragging = Boolean(dragSession && dragSession.isPrincipal);
                const isDraggedPlaceholder = Boolean(
                  isGridDragging && dragSession?.activeId === shortcut.id
                );
                const isFolderDropTarget = Boolean(
                  isGridDragging && !dragSession?.settling && dropFolderId === shortcut.id
                );

                return (
                  <div
                    key={shortcut.id}
                    ref={(el) => registerCardEl(true, shortcut.id, el)}
                    data-shortcut-id={shortcut.id}
                    tabIndex={0}
                    aria-label={shortcut.nome}
                    onPointerDown={(e) => handleCardPointerDown(e, shortcut)}
                    onDragStart={(e) => e.preventDefault()}
                    onKeyDown={(e) => handleCardKeyDown(e, shortcut)}
                    onClick={(e) => handleCardClick(e, shortcut, displayedPrincipal)}
                    onContextMenu={(e) => handleShortcutContextMenu(e, shortcut)}
                    className={cn(
                      "group relative flex flex-col items-center text-center p-3 sm:p-4 rounded-2xl select-none border focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400",
                      canEditPrincipal ? "cursor-pointer active:cursor-grabbing" : "cursor-pointer",
                      isGridDragging
                        ? "transition-[background-color,border-color,box-shadow,opacity] duration-200"
                        : "transition-all duration-300",
                      isDraggedPlaceholder
                        ? "border-2 border-dashed border-sky-400/55 bg-sky-500/[0.08] shadow-inner"
                        : isFolderDropTarget
                        ? "ring-2 ring-indigo-400 border-indigo-400/70 bg-indigo-500/20 shadow-xl shadow-indigo-500/30 scale-105 z-20"
                        : selectedShortcutIds.has(shortcut.id)
                        ? "bg-cyan-500/15 border-cyan-400/70 ring-2 ring-cyan-400/40 shadow-lg shadow-cyan-500/20"
                        : isGridDragging
                        ? "bg-transparent border-transparent"
                        : "bg-transparent border-transparent hover:bg-white/80 dark:hover:bg-white/[0.03] hover:border-slate-300/80 dark:hover:border-white/[0.08] hover:shadow-xl dark:hover:shadow-2xl dark:hover:shadow-black/40",
                      cardWidthClass
                    )}
                    title={isGridDragging ? undefined : shortcut.descricao || shortcut.nome}
                  >
                    {isFolderDropTarget && (
                      <div className="pointer-events-none absolute -top-3 left-1/2 -translate-x-1/2 z-30 px-2 py-0.5 rounded-full bg-indigo-500 text-white text-[9px] font-bold whitespace-nowrap shadow-lg">
                        Soltar na pasta
                      </div>
                    )}

                    {/* Conteúdo do card (esmaecido quando o slot é o placeholder do card arrastado) */}
                    <div
                      className={cn(
                        "w-full flex flex-col items-center transition-opacity duration-150",
                        isDraggedPlaceholder && "opacity-15 pointer-events-none"
                      )}
                    >
                    {/* Indicador de Senha Salva no Cofre ou Botão para Abrir Pasta (Grupo de Abas) */}
                    {shortcut.tipo === "tab_group" ? (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setOpenedTabGroup(shortcut);
                        }}
                        className="absolute top-2 left-2 z-20 cursor-pointer group/folder"
                        title={`Abrir pasta (${shortcut.urls?.length || 1} atalhos dentro)`}
                      >
                        <span className="inline-flex items-center gap-0.5 px-1.5 h-5 rounded-full bg-indigo-500/30 hover:bg-indigo-500 border border-indigo-400/60 text-indigo-100 hover:text-white text-[9px] font-bold shadow-sm transition-all hover:scale-110">
                          <Layers className="w-2.5 h-2.5" />
                          <span>{shortcut.urls?.length || 1}</span>
                        </span>
                      </button>
                    ) : (shortcut.has_personal_credential || shortcut.has_shared_credential) && (
                      <div
                        className="absolute top-2 left-2 pointer-events-none z-20"
                        title="Possui credencial criptografada no cofre"
                      >
                        <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-cyan-500/20 border border-cyan-400/40 text-cyan-300 shadow-xs">
                          <KeyRound className="w-2.5 h-2.5" />
                        </span>
                      </div>
                    )}

                    {/* Dica de atalho (1..9, ↵) */}
                    {!isGridDragging && (
                      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-20">
                        <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-md bg-slate-200/90 dark:bg-white/10 border border-slate-300 dark:border-white/15 text-[9px] font-mono font-bold text-slate-700 dark:text-slate-300 shadow-xs backdrop-blur-xs">
                          {shortcutKey}
                        </span>
                      </div>
                    )}

                    {/* Ícone puro com elevação suave APENAS no hover */}
                    <div
                      className={cn(
                        "relative flex items-center justify-center shrink-0 mb-2.5 transition-transform duration-300",
                        !isGridDragging && "group-hover:-translate-y-1.5",
                        iconOuterClass
                      )}
                    >
                      <div
                        className={cn(
                          "absolute inset-1 rounded-full blur-xl opacity-0 transition-opacity duration-300 pointer-events-none",
                          !isGridDragging && "group-hover:opacity-50"
                        )}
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
                    {shortcut.descricao && !isGridDragging && (
                      <div className="pointer-events-none absolute top-full left-1/2 -translate-x-1/2 mt-1.5 z-30 w-44 p-2 rounded-xl bg-slate-900/95 dark:bg-slate-950/95 text-white text-[10px] leading-tight text-center border border-white/10 shadow-xl opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200 backdrop-blur-md">
                        {shortcut.descricao}
                        <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rotate-45 bg-slate-900 dark:bg-slate-950 border-t border-l border-white/10" />
                      </div>
                    )}
                    </div>
                  </div>
                );
              })}
            </div>
            )}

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
            ) : filteredPrincipal.length === 0 && renderFilteredEmptyState(true)}
            </div>
          </main>

          {/* SLIDE 2: ÁREA PESSOAL (ATALHOS PRIVADOS DO OPERADOR) */}
          <main
            ref={(el) => registerContainerEl(false, el)}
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
                {renderViewControls(false)}
              </div>

              {/* Seletor de Categoria + Subcategoria da Área Pessoal */}
              {personalGrupos.length > 1 && (
                <div className="w-full flex flex-wrap items-center gap-2 pt-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mr-1">Categoria:</span>
                  {personalGrupos.map((grp) => {
                    const isDraggingPersonal =
                      Boolean(dragSession && !dragSession.isPrincipal && !dragSession.settling) ||
                      (draggedSubcategory !== null && !draggedSubcategory.isPrincipal);
                    const canDropHere = isDraggingPersonal && grp !== "todos";
                    const isHovered =
                      activePillHover?.field === "grupo" &&
                      activePillHover?.name === grp &&
                      !activePillHover?.isPrincipal;
                    return (
                      <button
                        key={grp}
                        type="button"
                        data-drop-field={grp !== "todos" ? "grupo" : undefined}
                        data-drop-name={grp !== "todos" ? grp : undefined}
                        data-drop-principal={grp !== "todos" ? "false" : undefined}
                        onClick={() => {
                          setSelectedGrupo(grp);
                          setSelectedCategory("todos");
                        }}
                        onContextMenu={(e) => {
                          if (grp === "todos") return;
                          e.preventDefault();
                          e.stopPropagation();
                          setContextMenu(null);
                          setCategoryContextMenu({
                            x: e.clientX,
                            y: e.clientY,
                            field: "grupo",
                            name: grp,
                            isPrincipal: false,
                          });
                        }}
                        onDragOver={(e) => handleCategoryDragOver(e, "grupo", grp, false)}
                        onDragLeave={() => handleCategoryDragLeave("grupo", grp, false)}
                        onDrop={(e) => handleCategoryDrop(e, "grupo", grp, false)}
                        className={cn(
                          "px-3.5 py-1.5 rounded-xl text-xs font-semibold capitalize transition-all cursor-pointer whitespace-nowrap",
                          isHovered
                            ? "bg-purple-400 text-slate-950 font-extrabold scale-110 ring-2 ring-purple-200 shadow-lg shadow-purple-400/40"
                            : selectedGrupo === grp
                            ? "bg-purple-600 text-white font-bold shadow-md shadow-purple-600/30"
                            : "bg-white/5 text-slate-400 hover:text-white hover:bg-white/10",
                          canDropHere && !isHovered && "ring-1 ring-dashed ring-purple-400/60"
                        )}
                      >
                        {grp}
                        <span className="ml-1 opacity-60 text-[10px]">
                          ({personalGrupoCounts.get(grp) ?? 0})
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              {personalCategories.length > 0 && (
                <div className="w-full flex flex-wrap items-center gap-2 pt-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mr-1">Subcategoria:</span>
                  {personalCategories.map((cat) => {
                    const isDraggingPersonal = Boolean(
                      dragSession && !dragSession.isPrincipal && !dragSession.settling
                    );
                    const canDropHere = isDraggingPersonal;
                    const isHovered =
                      activePillHover?.field === "categoria" &&
                      activePillHover?.name === cat &&
                      !activePillHover?.isPrincipal;
                    const isSelfDragged =
                      draggedSubcategory !== null &&
                      !draggedSubcategory.isPrincipal &&
                      draggedSubcategory.name === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        data-drop-field="categoria"
                        data-drop-name={cat}
                        data-drop-principal="false"
                        draggable
                        onDragStart={(e) => handleSubcategoryDragStart(e, cat, false)}
                        onDragEnd={handleSubcategoryDragEnd}
                        onClick={() => {
                          if (justDraggedRef.current) return;
                          setSelectedCategory((prev) => (prev === cat ? "todos" : cat));
                        }}
                        onDragOver={(e) => handleCategoryDragOver(e, "categoria", cat, false)}
                        onDragLeave={() => handleCategoryDragLeave("categoria", cat, false)}
                        onDrop={(e) => handleCategoryDrop(e, "categoria", cat, false)}
                        onContextMenu={(e) => {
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
                          isSelfDragged && "opacity-45 scale-95",
                          isHovered
                            ? "bg-indigo-400 text-slate-950 font-extrabold scale-110 ring-2 ring-indigo-200 shadow-lg shadow-indigo-400/40"
                            : selectedCategory === cat
                            ? "bg-indigo-600 text-white font-bold shadow-md shadow-indigo-600/30"
                            : "bg-slate-200/70 text-slate-600 hover:text-slate-900 hover:bg-slate-300/80 dark:bg-white/5 dark:text-slate-400 dark:hover:text-white dark:hover:bg-white/10",
                          canDropHere && !isHovered && "ring-1 ring-dashed ring-indigo-400/60"
                        )}
                        title="Arraste para uma Categoria acima ou clique direito para renomear/excluir"
                      >
                        {cat}
                        <span className="ml-1 opacity-60 text-[10px]">
                          ({personalCategoryCounts.get(cat) ?? 0})
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              {renderActiveFilterChips(false)}
            </div>

            {/* Se houver atalhos cadastrados na Área Pessoal */}
            {personalShortcuts.length > 0 ? (
              viewMode === "list" ? (
                displayedPersonal.length > 0 && renderShortcutList(displayedPersonal, false)
              ) : (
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
                {displayedPersonal.map((shortcut, index) => {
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

                  const isGridDragging = Boolean(dragSession && !dragSession.isPrincipal);
                  const isDraggedPlaceholder = Boolean(
                    isGridDragging && dragSession?.activeId === shortcut.id
                  );
                  const isFolderDropTarget = Boolean(
                    isGridDragging && !dragSession?.settling && dropFolderId === shortcut.id
                  );

                  return (
                    <div
                      key={shortcut.id}
                      ref={(el) => registerCardEl(false, shortcut.id, el)}
                      data-shortcut-id={shortcut.id}
                      tabIndex={0}
                      aria-label={shortcut.nome}
                      onPointerDown={(e) => handleCardPointerDown(e, shortcut)}
                      onDragStart={(e) => e.preventDefault()}
                      onKeyDown={(e) => handleCardKeyDown(e, shortcut)}
                      onClick={(e) => handleCardClick(e, shortcut, displayedPersonal)}
                      onContextMenu={(e) => handleShortcutContextMenu(e, shortcut)}
                      className={cn(
                        "group relative flex flex-col items-center text-center p-3 sm:p-4 rounded-2xl cursor-pointer active:cursor-grabbing select-none border focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400",
                        isGridDragging
                          ? "transition-[background-color,border-color,box-shadow,opacity] duration-200"
                          : "transition-all duration-300",
                        isDraggedPlaceholder
                          ? "border-2 border-dashed border-purple-400/55 bg-purple-500/[0.08] shadow-inner"
                          : isFolderDropTarget
                          ? "ring-2 ring-indigo-400 border-indigo-400/70 bg-indigo-500/20 shadow-xl shadow-indigo-500/30 scale-105 z-20"
                          : selectedShortcutIds.has(shortcut.id)
                          ? "bg-cyan-500/15 border-cyan-400/70 ring-2 ring-cyan-400/40 shadow-lg shadow-cyan-500/20"
                          : isGridDragging
                          ? "bg-transparent border-transparent"
                          : "bg-transparent border-transparent hover:bg-white/80 dark:hover:bg-white/[0.03] hover:border-slate-300/80 dark:hover:border-white/[0.08] hover:shadow-xl dark:hover:shadow-2xl dark:hover:shadow-black/40",
                        cardWidthClass
                      )}
                      title={isGridDragging ? undefined : shortcut.descricao || shortcut.nome}
                    >
                      {isFolderDropTarget && (
                        <div className="pointer-events-none absolute -top-3 left-1/2 -translate-x-1/2 z-30 px-2 py-0.5 rounded-full bg-indigo-500 text-white text-[9px] font-bold whitespace-nowrap shadow-lg">
                          Soltar na pasta
                        </div>
                      )}

                      <div
                        className={cn(
                          "w-full flex flex-col items-center transition-opacity duration-150",
                          isDraggedPlaceholder && "opacity-15 pointer-events-none"
                        )}
                      >
                      {shortcut.tipo === "tab_group" ? (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setOpenedTabGroup(shortcut);
                          }}
                          className="absolute top-2 left-2 z-20 cursor-pointer group/folder"
                          title={`Abrir pasta (${shortcut.urls?.length || 1} atalhos dentro)`}
                        >
                          <span className="inline-flex items-center gap-0.5 px-1.5 h-5 rounded-full bg-indigo-500/30 hover:bg-indigo-500 border border-indigo-400/60 text-indigo-100 hover:text-white text-[9px] font-bold shadow-sm transition-all hover:scale-110">
                            <Layers className="w-2.5 h-2.5" />
                            <span>{shortcut.urls?.length || 1}</span>
                          </span>
                        </button>
                      ) : (shortcut.has_personal_credential || shortcut.has_shared_credential) && (
                        <div
                          className="absolute top-2 left-2 pointer-events-none z-20"
                          title="Possui credencial criptografada no cofre"
                        >
                          <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-cyan-500/20 border border-cyan-400/40 text-cyan-300 shadow-xs">
                            <KeyRound className="w-2.5 h-2.5" />
                          </span>
                        </div>
                      )}

                      {!isGridDragging && (
                        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-20">
                          <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-md bg-slate-200/90 dark:bg-white/10 border border-slate-300 dark:border-white/15 text-[9px] font-mono font-bold text-slate-700 dark:text-slate-300 shadow-xs backdrop-blur-xs">
                            {shortcutKey}
                          </span>
                        </div>
                      )}

                      <div
                        className={cn(
                          "relative flex items-center justify-center shrink-0 mb-2.5 transition-transform duration-300",
                          !isGridDragging && "group-hover:-translate-y-1.5",
                          iconOuterClass
                        )}
                      >
                        <div
                          className={cn(
                            "absolute inset-1 rounded-full blur-xl opacity-0 transition-opacity duration-300 pointer-events-none",
                            !isGridDragging && "group-hover:opacity-50"
                          )}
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

                      {shortcut.descricao && !isGridDragging && (
                        <div className="pointer-events-none absolute top-full left-1/2 -translate-x-1/2 mt-1.5 z-30 w-44 p-2 rounded-xl bg-slate-900/95 dark:bg-slate-950/95 text-white text-[10px] leading-tight text-center border border-white/10 shadow-xl opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200 backdrop-blur-md">
                          {shortcut.descricao}
                          <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rotate-45 bg-slate-900 dark:bg-slate-950 border-t border-l border-white/10" />
                        </div>
                      )}
                      </div>
                    </div>
                  );
                })}
              </div>
              )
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

            {personalShortcuts.length > 0 && filteredPersonal.length === 0 && renderFilteredEmptyState(false)}
            </div>
          </main>
        </div>
      </div>

      {/* 3. Rodapé Desktop */}
      {!focusMode && (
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
              src="/assets/mavitec-favicon.png"
              alt="Mavitec"
              className="w-3.5 h-3.5 object-contain"
            />
            <span>Mavitec &bull; mavi.tec.br</span>
          </a>
        </div>
        <div className="flex items-center gap-3 text-[10px] text-slate-500">
          <span>&copy; {new Date().getFullYear()} Mavitec. Todos os direitos reservados.</span>
          <a
            href="mailto:contato@mavi.tec.br"
            className="hover:text-cyan-300 transition-colors"
          >
            contato@mavi.tec.br
          </a>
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
      )}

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
                  <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1">Tipo de Abertura</label>
                  <select
                    value={novoTipo}
                    onChange={(e) => {
                      const next = e.target.value as "external" | "same_tab" | "new_window" | "tab_group";
                      setNovoTipo(next);
                      if (next === "tab_group" && novoIcone === "globe") {
                        setNovoIcone("layers");
                      }
                    }}
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white text-xs outline-none focus:border-sky-500"
                  >
                    <option value="external">Em nova guia (Padrão)</option>
                    <option value="same_tab">Em mesma guia</option>
                    <option value="new_window">Em nova janela</option>
                    <option value="tab_group">Grupo de Abas (Abrir várias abas)</option>
                  </select>
                </div>

                {novoTipo === "tab_group" ? (
                  <div className="space-y-2.5 p-3 rounded-2xl bg-slate-100/70 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10">
                    <div className="flex items-center justify-between gap-2">
                      <label className="text-xs font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
                        <Layers className="w-3.5 h-3.5 text-cyan-400" />
                        <span>Abas do Grupo ({tabGroupItems.filter((i) => i.url.trim()).length})</span>
                      </label>
                      <button
                        type="button"
                        onClick={() => setTabGroupItems((prev) => [...prev, { nome: "", url: "" }])}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-600 dark:text-cyan-300 text-[11px] font-bold cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                        <span>Adicionar Aba</span>
                      </button>
                    </div>

                    <select
                      value=""
                      onChange={(e) => {
                        const chosenId = Number(e.target.value);
                        if (!chosenId) return;
                        const found = [...principalShortcuts, ...personalShortcuts].find(
                          (s) => s.id === chosenId && s.tipo !== "tab_group"
                        );
                        if (!found) return;
                        setTabGroupItems((prev) => {
                          const emptyIdx = prev.findIndex((p) => !p.url.trim());
                          const nextItem = { nome: found.nome, url: found.url, shortcutId: found.id };
                          if (emptyIdx >= 0) {
                            const copy = [...prev];
                            copy[emptyIdx] = nextItem;
                            return copy;
                          }
                          return [...prev, nextItem];
                        });
                      }}
                      className="w-full px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200 text-[11px] outline-none"
                    >
                      <option value="">+ Puxar de um atalho existente (com auto-login)...</option>
                      {[...principalShortcuts, ...personalShortcuts]
                        .filter((s) => s.tipo !== "tab_group")
                        .map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.nome} ({s.url})
                          </option>
                        ))}
                    </select>

                    <div className="space-y-1.5 max-h-44 overflow-y-auto pr-1">
                      {tabGroupItems.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-1.5">
                          <input
                            type="text"
                            value={item.url}
                            onChange={(e) => {
                              const val = e.target.value;
                              setTabGroupItems((prev) =>
                                prev.map((it, i) => (i === idx ? { ...it, url: val, shortcutId: undefined } : it))
                              );
                            }}
                            placeholder={`URL da aba ${idx + 1} (https://...)`}
                            className="flex-1 px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-xs text-slate-900 dark:text-white outline-none focus:border-cyan-400"
                          />
                          {tabGroupItems.length > 1 && (
                            <button
                              type="button"
                              onClick={() =>
                                setTabGroupItems((prev) => prev.filter((_, i) => i !== idx))
                              }
                              className="p-1.5 rounded-lg text-rose-400 hover:bg-rose-500/15 cursor-pointer"
                              title="Remover aba"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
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
                )}

                {/* Setor (Compartilhada) ou Categoria (Pessoal) */}
                <div>
                  <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1">
                    {isModalPrincipal ? "Setor" : "Categoria"}
                  </label>
                  <select
                    value={isCustomGrupo ? "__novo__" : novoGrupo}
                    onChange={(e) => {
                      if (e.target.value === "__novo__") {
                        setIsCustomGrupo(true);
                        setNovoGrupo("");
                        if (!isCustomCategory) {
                          setNovaCategoria("Geral");
                        }
                      } else {
                        const nextGrupo = e.target.value;
                        setIsCustomGrupo(false);
                        setNovoGrupo(nextGrupo);
                        if (!isCustomCategory) {
                          const nextCats = getKnownCategoriesForGrupo(isModalPrincipal, nextGrupo);
                          if (!nextCats.includes(novaCategoria)) {
                            setNovaCategoria("Geral");
                          }
                        }
                      }
                    }}
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white text-xs outline-none focus:border-sky-500"
                  >
                    {modalKnownGrupos.map((grp) => (
                      <option key={grp} value={grp}>
                        {grp}
                      </option>
                    ))}
                    <option value="__novo__">
                      {isModalPrincipal ? "+ Novo setor personalizado..." : "+ Nova categoria personalizada..."}
                    </option>
                  </select>

                  {isCustomGrupo && (
                    <input
                      type="text"
                      autoFocus
                      required
                      value={novoGrupo}
                      onChange={(e) => setNovoGrupo(e.target.value)}
                      placeholder={isModalPrincipal ? "Digite o nome do setor..." : "Digite o nome da categoria..."}
                      className="w-full mt-2 px-3 py-2 rounded-xl bg-white dark:bg-white/5 border border-sky-500 text-slate-900 dark:text-white text-xs outline-none"
                    />
                  )}
                </div>

                {/* Categoria (Compartilhada) ou Subcategoria (Pessoal) */}
                <div>
                  <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1">
                    {isModalPrincipal ? "Categoria" : "Subcategoria"}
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
                    {modalKnownCategories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                    <option value="__nova__">
                      {isModalPrincipal ? "+ Outra Categoria personalizada..." : "+ Outra Subcategoria personalizada..."}
                    </option>
                  </select>

                  {isCustomCategory && (
                    <input
                      type="text"
                      autoFocus
                      required
                      value={novaCategoria}
                      onChange={(e) => setNovaCategoria(e.target.value)}
                      placeholder={isModalPrincipal ? "Digite o nome da nova categoria..." : "Digite o nome da nova subcategoria..."}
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

                <label className="mt-2 flex items-center justify-between gap-2 px-3 py-2 rounded-xl border border-dashed border-sky-500/40 bg-sky-500/5 hover:bg-sky-500/10 text-xs text-sky-600 dark:text-sky-300 font-semibold cursor-pointer transition-colors">
                  <span className="flex items-center gap-2">
                    <Upload className="w-3.5 h-3.5 shrink-0" />
                    <span>Ou enviar imagem HD própria (PNG, SVG, WebP)</span>
                  </span>
                  <span className="text-[10px] opacity-75">até 2 MB</span>
                  <input
                    type="file"
                    accept="image/png,image/svg+xml,image/webp,image/jpeg"
                    onChange={handleCustomIconUpload}
                    className="hidden"
                  />
                </label>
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
                      {presetCatalog.length} disponíveis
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
                {presetCatalogCategories.map((cat) => (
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
          ref={contextMenuRef}
          style={{ top: `${contextMenu.y}px`, left: `${contextMenu.x}px` }}
          className="fixed z-[100] w-60 max-h-[calc(100vh-24px)] overflow-y-auto rounded-2xl bg-slate-900/95 dark:bg-slate-950/95 backdrop-blur-xl border border-slate-700/60 dark:border-white/10 shadow-2xl shadow-black/70 p-1.5 text-slate-200 animate-in fade-in zoom-in-95 duration-100 select-none"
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
              <span>
                {contextMenu.shortcut.tipo === "tab_group"
                  ? `Abrir Grupo (${contextMenu.shortcut.urls?.length || 1} abas)`
                  : extensionState.installed &&
                      extensionState.authenticated &&
                      (contextMenu.shortcut.has_personal_credential ||
                        contextMenu.shortcut.has_shared_credential)
                    ? "Abrir com Auto-Login ⚡"
                    : "Abrir Aplicativo"}
              </span>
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
                toggleFavorite(contextMenu.shortcut.id);
                setContextMenu(null);
              }}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-amber-300 hover:text-amber-200 hover:bg-amber-500/15 transition-colors cursor-pointer text-left"
            >
              <Star
                className={cn(
                  "w-3.5 h-3.5 shrink-0",
                  favoriteIds.has(contextMenu.shortcut.id) && "fill-amber-400"
                )}
              />
              <span>
                {favoriteIds.has(contextMenu.shortcut.id)
                  ? "Remover dos Favoritos"
                  : "Fixar nos Favoritos"}
              </span>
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

          {/* Cofre de Senhas (Criptografado & Governança) */}
          {isAuthenticated && (
            <>
              <div className="py-1">
                <button
                  type="button"
                  onClick={() => {
                    setCredentialModal({ shortcut: contextMenu.shortcut, mode: "view" });
                    setContextMenu(null);
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-200 hover:text-cyan-300 hover:bg-cyan-500/15 transition-colors cursor-pointer text-left"
                >
                  <Eye className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span>Ver Senha & Login</span>
                </button>

                {user?.role !== "VIEWER" && (
                  <button
                    type="button"
                    onClick={() => {
                      setCredentialModal({ shortcut: contextMenu.shortcut, mode: "edit" });
                      setContextMenu(null);
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-200 hover:text-amber-300 hover:bg-amber-500/15 transition-colors cursor-pointer text-left"
                  >
                    <KeyRound className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>Editar Senha / Cofre</span>
                  </button>
                )}
              </div>

              <div className="h-px bg-white/10 my-1" />
            </>
          )}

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

            {(!contextMenu.shortcut.is_principal || canEditPrincipal) && (
              <button
                type="button"
                onClick={async () => {
                  const target = contextMenu.shortcut;
                  setContextMenu(null);
                  const nextGrupo = window.prompt(
                    target.is_principal ? "Mover para qual Setor?" : "Mover para qual Categoria?",
                    target.grupo || "Geral"
                  );
                  if (nextGrupo === null) return;
                  const nextCat = window.prompt(
                    target.is_principal ? "Mover para qual Categoria?" : "Mover para qual Subcategoria?",
                    target.categoria || "Geral"
                  );
                  if (nextCat === null) return;
                  try {
                    await desktopService.updateShortcut(
                      target.id,
                      {
                        grupo: nextGrupo.trim() || "Geral",
                        categoria: nextCat.trim() || "Geral",
                      },
                      isAuthenticated
                    );
                    await queryClient.invalidateQueries({ queryKey: ["desktop-shortcuts"] });
                    toast.success(`"${target.nome}" movido com sucesso!`);
                  } catch {
                    toast.error("Erro ao mover atalho.");
                  }
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-200 hover:text-indigo-300 hover:bg-indigo-500/15 transition-colors cursor-pointer text-left"
              >
                <Folder className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                <span>Mover para...</span>
              </button>
            )}

            {contextMenu.shortcut.tipo !== "tab_group" && contextMenu.shortcut.url && isAuthenticated && (
              <button
                type="button"
                onClick={async () => {
                  const target = contextMenu.shortcut;
                  setContextMenu(null);
                  const tid = toast.loading(`Verificando ${target.nome}...`);
                  try {
                    const res = await desktopService.checkLinkHealth(target.id);
                    if (res.ok) {
                      toast.success(`${target.nome} está online (HTTP ${res.status})`, { id: tid });
                    } else {
                      toast.error(
                        `${target.nome} indisponível (${res.error || `HTTP ${res.status}`})`,
                        { id: tid }
                      );
                    }
                  } catch {
                    toast.error("Não foi possível verificar o link.", { id: tid });
                  }
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-200 hover:text-emerald-300 hover:bg-emerald-500/15 transition-colors cursor-pointer text-left"
              >
                <Activity className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Verificar link</span>
              </button>
            )}

            {/* Clonar para Área Pessoal */}
            <button
              type="button"
              onClick={() => {
                const sc = contextMenu.shortcut;
                setContextMenu(null);
                handleCloneToPersonal(sc);
              }}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-200 hover:text-purple-300 hover:bg-purple-500/15 transition-colors cursor-pointer text-left"
            >
              <Copy className="w-3.5 h-3.5 text-purple-400 shrink-0" />
              <span>Clonar para Área Pessoal</span>
            </button>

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

      <ShortcutCredentialModal
        shortcut={credentialModal?.shortcut ?? null}
        initialMode={credentialModal?.mode ?? "view"}
        onClose={() => setCredentialModal(null)}
      />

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

      {/* Widget Flutuante de Notas Rápidas (Scratchpad) */}
      {scratchpadOpen && (
        <div className="fixed bottom-14 left-5 z-40 w-80 max-w-[calc(100vw-40px)] rounded-2xl bg-slate-900/95 border border-amber-400/30 shadow-2xl shadow-black/70 backdrop-blur-xl overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-150">
          <div className="px-3.5 py-2.5 border-b border-white/10 flex items-center justify-between bg-amber-500/10">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-300">
              <FileText className="w-3.5 h-3.5" />
              <span>Notas Rápidas</span>
            </div>
            <div className="flex items-center gap-1">
              {scratchpadText && (
                <button
                  type="button"
                  onClick={() => setScratchpadText("")}
                  title="Limpar notas"
                  className="px-2 py-0.5 rounded-md text-[10px] font-semibold text-slate-400 hover:text-rose-300 hover:bg-rose-500/15 cursor-pointer"
                >
                  Limpar
                </button>
              )}
              <button
                type="button"
                onClick={() => setScratchpadOpen(false)}
                aria-label="Fechar Notas Rápidas"
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
          <textarea
            value={scratchpadText}
            onChange={(e) => setScratchpadText(e.target.value)}
            placeholder="Anote links, lembretes ou rascunhos rápidos... (salvo automaticamente)"
            rows={6}
            className="w-full p-3 bg-transparent text-xs text-slate-100 placeholder:text-slate-500 outline-none resize-y min-h-[120px]"
          />
        </div>
      )}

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

      {/* Modal de Pasta (Grupo de Abas) modular */}
      <TabGroupFolderModal
        folder={openedTabGroup}
        allShortcuts={[...principalShortcuts, ...personalShortcuts]}
        canEdit={Boolean(openedTabGroup && (!openedTabGroup.is_principal || canEditPrincipal))}
        onClose={() => setOpenedTabGroup(null)}
        onLaunch={handleLaunch}
        onEdit={handleOpenEdit}
        onRemoveItem={handleRemoveItemFromFolder}
        renderPreviewIcon={renderPreviewIcon}
        extractDomain={extractDomain}
      />

      {/* Paleta de Comandos Global (Ctrl+K / Cmd+K) */}
      <CommandPaletteModal
        open={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        principalShortcuts={principalShortcuts}
        personalShortcuts={personalShortcuts}
        favoriteIds={favoriteIds}
        isAuthenticated={isAuthenticated}
        onLaunch={handleLaunch}
        onSwitchWorkspace={switchToWorkspace}
        onToggleFavorite={toggleFavorite}
        renderPreviewIcon={renderPreviewIcon}
        recentIds={recentIds}
        onlyFavorites={onlyFavorites}
        onToggleOnlyFavorites={() => setOnlyFavorites((prev) => !prev)}
        onCreateShortcut={() => {
          resetForm();
          setActiveTab(workspaceView);
          setIsEditing(true);
        }}
      />

      {/* Overlay Flutuante do Atalho sendo Arrastado (acompanha o ponteiro a 60fps com inclinação suave) */}
      {dragSession &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            ref={overlayOuterRef}
            style={{
              width: dragSession.cardWidth,
              willChange: "transform",
            }}
            className="pointer-events-none fixed top-0 left-0 z-[100] select-none"
          >
            <div
              ref={overlayInnerRef}
              className="relative"
            >
              {/* Camadas empilhadas quando arrasta múltiplos atalhos selecionados */}
              {dragSession.movingShortcuts.length > 1 && (
                <>
                  <div
                    className={cn(
                      "absolute inset-0 rounded-2xl border translate-x-2 translate-y-2 rotate-3 opacity-60",
                      dragSession.isPrincipal
                        ? "bg-slate-900/80 border-sky-400/40"
                        : "bg-slate-900/80 border-purple-400/40"
                    )}
                  />
                  <div
                    className={cn(
                      "absolute inset-0 rounded-2xl border -translate-x-1.5 translate-y-1.5 -rotate-2 opacity-75",
                      dragSession.isPrincipal
                        ? "bg-slate-900/85 border-sky-400/50"
                        : "bg-slate-900/85 border-purple-400/50"
                    )}
                  />
                </>
              )}

              <div
                className={cn(
                  "relative flex flex-col items-center text-center p-3 sm:p-4 rounded-2xl border backdrop-blur-xl shadow-2xl",
                  appearance.backgroundStyle === "clean_light"
                    ? dragSession.isPrincipal
                      ? "bg-white/95 border-sky-400/80 ring-2 ring-sky-400/35 shadow-sky-900/20"
                      : "bg-white/95 border-purple-400/80 ring-2 ring-purple-400/35 shadow-purple-900/20"
                    : dragSession.isPrincipal
                    ? "bg-slate-900/92 border-sky-400/70 ring-2 ring-sky-400/40 shadow-sky-950/70"
                    : "bg-slate-900/92 border-purple-400/70 ring-2 ring-purple-400/40 shadow-purple-950/70"
                )}
              >
                {dragSession.movingShortcuts.length > 1 && (
                  <span
                    className={cn(
                      "absolute -top-2.5 -right-2.5 z-30 min-w-[24px] h-6 px-1.5 rounded-full text-[11px] font-black text-white flex items-center justify-center shadow-lg border border-white/25",
                      dragSession.isPrincipal ? "bg-sky-500" : "bg-purple-500"
                    )}
                  >
                    {dragSession.movingShortcuts.length}
                  </span>
                )}

                <div
                  className={cn(
                    "relative flex items-center justify-center shrink-0 mb-2.5",
                    appearance.shortcutSize === "sm"
                      ? "w-14 h-14 sm:w-16 sm:h-16"
                      : appearance.shortcutSize === "lg"
                      ? "w-24 h-24 sm:w-28 sm:h-28"
                      : "w-20 h-20 sm:w-22 sm:h-22"
                  )}
                >
                  <div
                    className="absolute inset-1 rounded-full blur-xl opacity-45 pointer-events-none"
                    style={{ backgroundColor: getToolBrandColor(dragSession.primaryShortcut) }}
                  />
                  <div
                    className={cn(
                      "relative z-10 flex items-center justify-center",
                      appearance.shortcutSize === "sm"
                        ? "w-12 h-12"
                        : appearance.shortcutSize === "lg"
                        ? "w-20 h-20"
                        : "w-16 h-16 sm:w-18 sm:h-18"
                    )}
                  >
                    {renderIcon(dragSession.primaryShortcut)}
                  </div>
                </div>

                {appearance.showShortcutNames && dragSession.primaryShortcut.nome && (
                  <div className="w-full min-h-[2.5rem] flex items-start justify-center">
                    <h3
                      className={cn(
                        "text-xs sm:text-sm font-semibold break-words w-full text-center tracking-tight leading-snug line-clamp-2",
                        appearance.backgroundStyle === "clean_light" ? "text-slate-800" : "text-white"
                      )}
                    >
                      {dragSession.primaryShortcut.nome}
                    </h3>
                  </div>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* Dica Flutuante durante Arrastar e Soltar (Drag & Drop) */}
      {((dragSession && !dragSession.settling) || draggedSubcategory) && (
        <div
          className={cn(
            "pointer-events-none fixed bottom-14 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-2xl border bg-slate-900/95 backdrop-blur-md shadow-2xl flex items-center gap-2 text-xs font-semibold transition-colors",
            dropFolderId !== null
              ? "border-indigo-400/70 text-indigo-200"
              : dropPillTarget
              ? "border-cyan-400/70 text-cyan-200"
              : "border-sky-400/50 text-sky-200"
          )}
        >
          {draggedSubcategory ? (
            <span>
              Arrastando{" "}
              {draggedSubcategory.isPrincipal ? "Categoria" : "Subcategoria"}{" "}
              <strong className="text-white">&quot;{draggedSubcategory.name}&quot;</strong>
              {" — solte sobre "}
              {draggedSubcategory.isPrincipal
                ? "um Setor acima para mover"
                : "uma Categoria acima para mover"}
            </span>
          ) : dragSession && dropPillTarget ? (
            <span>
              Solte para mover{" "}
              <strong className="text-white">
                {dragSession.movingShortcuts.length === 1
                  ? `"${dragSession.primaryShortcut.nome}"`
                  : `${dragSession.movingShortcuts.length} atalhos`}
              </strong>{" "}
              para{" "}
              {dropPillTarget.isPrincipal
                ? dropPillTarget.field === "grupo"
                  ? "Setor"
                  : "Categoria"
                : dropPillTarget.field === "grupo"
                ? "Categoria"
                : "Subcategoria"}{" "}
              <strong className="text-white">&quot;{dropPillTarget.name}&quot;</strong>
            </span>
          ) : dragSession && dropFolderId !== null ? (
            <span>
              Solte para adicionar{" "}
              <strong className="text-white">
                {dragSession.movingShortcuts.length === 1
                  ? `"${dragSession.primaryShortcut.nome}"`
                  : `${dragSession.movingShortcuts.length} atalhos`}
              </strong>{" "}
              dentro da pasta
            </span>
          ) : dragSession ? (
            <span>
              Reorganizando{" "}
              <strong className="text-white">
                {dragSession.movingShortcuts.length === 1
                  ? `"${dragSession.primaryShortcut.nome}"`
                  : `${dragSession.movingShortcuts.length} atalhos`}
              </strong>
              {" — arraste para o lado para reordenar ou solte sobre um "}
              {dragSession.isPrincipal ? "Setor/Categoria" : "Categoria/Subcategoria"}
              {" • Esc para cancelar"}
            </span>
          ) : null}
        </div>
      )}

      {/* Barra Flutuante de Ação em Lote quando há atalhos selecionados */}
      {selectedShortcutIds.size > 0 && !dragSession && !draggedSubcategory && (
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
            <>
              {selectedShortcutIds.size >= 2 && (
                <button
                  type="button"
                  onClick={handleGroupSelectedIntoFolder}
                  className="px-3 py-1 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <FolderPlus className="w-3.5 h-3.5" />
                  <span>Agrupar em Pasta</span>
                </button>
              )}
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
            </>
          )}
        </div>
      )}

      {/* Menu de Contexto (Botão Direito na Categoria / Subcategoria / Setor) */}
      {categoryContextMenu && (() => {
        const pillShortcutsCount = getShortcutsForCategoryPill(
          categoryContextMenu.field,
          categoryContextMenu.name,
          categoryContextMenu.isPrincipal
        ).length;
        const canManageCategory = !categoryContextMenu.isPrincipal || canEditPrincipal;

        return (
          <div
            className="fixed z-50 w-56 rounded-2xl border border-white/15 bg-slate-900/95 p-1.5 shadow-2xl backdrop-blur-xl space-y-0.5"
            style={{
              top: Math.min(categoryContextMenu.y, window.innerHeight - 150),
              left: Math.min(categoryContextMenu.x, window.innerWidth - 235),
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() =>
                handleOpenAllInCategory(
                  categoryContextMenu.field,
                  categoryContextMenu.name,
                  categoryContextMenu.isPrincipal
                )
              }
              className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-emerald-300 hover:text-white hover:bg-emerald-500/20 transition-colors cursor-pointer text-left"
            >
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">Abrir todos ({pillShortcutsCount})</span>
            </button>

            {canManageCategory && (
              <>
                <div className="my-1 border-t border-white/10" />
                <button
                  type="button"
                  onClick={() => {
                    setCategoryRenameModal({
                      field: categoryContextMenu.field,
                      oldName: categoryContextMenu.name,
                      newName: categoryContextMenu.name,
                      isPrincipal: categoryContextMenu.isPrincipal,
                      scopeGrupo: selectedGrupo,
                    });
                    setCategoryContextMenu(null);
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-sky-300 hover:text-white hover:bg-sky-500/20 transition-colors cursor-pointer text-left"
                >
                  <Pencil className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">Renomear &quot;{categoryContextMenu.name}&quot;</span>
                </button>

                {categoryContextMenu.name !== "Geral" && (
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
                )}
              </>
            )}
          </div>
        );
      })()}

      {/* Modal para Renomear Setor / Categoria / Subcategoria */}
      {categoryRenameModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 backdrop-blur-sm p-4"
          onClick={() => setCategoryRenameModal(null)}
        >
          <form
            onSubmit={handleConfirmCategoryRename}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl border border-white/15 bg-slate-900 p-6 shadow-2xl space-y-4 text-white"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Pencil className="w-4 h-4 text-sky-400" />
                <span>
                  Renomear{" "}
                  {categoryRenameModal.isPrincipal
                    ? categoryRenameModal.field === "grupo"
                      ? "Setor"
                      : "Categoria"
                    : categoryRenameModal.field === "grupo"
                    ? "Categoria"
                    : "Subcategoria"}
                </span>
              </h3>
              <button
                type="button"
                onClick={() => setCategoryRenameModal(null)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-400">
                Novo nome para &quot;{categoryRenameModal.oldName}&quot;
              </label>
              <input
                type="text"
                autoFocus
                required
                value={categoryRenameModal.newName}
                onChange={(e) =>
                  setCategoryRenameModal((prev) =>
                    prev ? { ...prev, newName: e.target.value } : null
                  )
                }
                placeholder="Digite o novo nome..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-sky-500/50 focus:border-sky-400 text-sm text-white outline-none"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setCategoryRenameModal(null)}
                className="px-4 py-2 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-xs font-semibold text-slate-300 cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={isRenamingCategory}
                className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 disabled:opacity-50 text-xs font-bold text-white cursor-pointer flex items-center gap-1.5"
              >
                {isRenamingCategory && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                <span>Salvar Novo Nome</span>
              </button>
            </div>
          </form>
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
