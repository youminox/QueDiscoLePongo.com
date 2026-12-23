export const SITE_DOMAIN = "QueDiscoLePongo.com";
export const SITE_NAME = "QueDiscoLePongo";
export const SITE_URL = "https://quediscolepongo.com";
export const SITE_TAGLINE =
  "Guía de Compatibilidad de SSD M.2 NVMe, SSD SATA, HDD y Almacenamiento para Laptops, PC y Consolas";
export const LAUNCH_DATE_ISO = "2026-12-21";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";
export const ITEMS_PER_HUB_PAGE = 24;

export const LEGAL_OWNER = {
  name: "CARLOS EDEN LINGAN BORJA",
  address: "Lima, Perú",
  email: "info@charlielingan.com",
} as const;

export interface ClusterConfig {
  id: string;
  name: string;
  shortName: string;
  badge: string;
  icon: string;
  description: string;
  metaDescription: string;
  accent: string;
  featuredHardware: string[];
}

export const CLUSTERS: ClusterConfig[] = [
  {
    id: "ssd-nvme-m2",
    name: "SSD M.2 NVMe (PCIe 4.0, 5.0 y 3.0)",
    shortName: "SSD M.2 NVMe",
    badge: "PCIe 4.0 & 5.0",
    icon: "⚡",
    description:
      "Análisis técnicos, temperaturas reales y comparativas de discos M.2 NVMe 2280, 2242 y 2230 para PC de escritorio, laptops modernas y gaming (Samsung 990 PRO, WD_BLACK SN850X, Kingston KC3000/NV3, Crucial T500 y Lexar NM790).",
    metaDescription:
      "Guías y comparativas de los mejores SSD M.2 NVMe PCIe 4.0, 5.0 y 3.0 en Amazon: Samsung, WD_BLACK, Kingston, Crucial y Lexar con análisis real.",
    accent: "#06b6d4",
    featuredHardware: ["Samsung 990 PRO / EVO Plus", "WD_BLACK SN850X / SN770", "Kingston KC3000 / NV3", "Crucial T500 / Lexar NM790"],
  },
  {
    id: "ssd-sata-revivir-pc",
    name: "SSD SATA 2.5\" y Ampliación de PCs Antiguos",
    shortName: "SSD SATA 2.5\"",
    badge: "Revivir Laptops",
    icon: "🔋",
    description:
      "Guías prácticas para sustituir discos mecánicos lentos por SSD SATA III de 2.5\" (7 mm), M.2 SATA B+M Key, mSATA y caddies de lector DVD en portátiles y PCs clásicos.",
    metaDescription:
      "Mejores SSD SATA 2.5 pulgadas, M.2 SATA y caddies para revivir laptops y PCs lentos: Samsung 870 EVO, Crucial MX500/BX500, Kingston A400 y WD Blue.",
    accent: "#10b981",
    featuredHardware: ["Samsung 870 EVO / QVO", "Crucial MX500 / BX500", "Kingston A400 / KC600", "Caddy DVD 9.5/12.7 mm"],
  },
  {
    id: "consolas-ps5-xbox-portatiles",
    name: "Almacenamiento para PS5, Xbox, Steam Deck y Switch",
    shortName: "Consolas & Gaming",
    badge: "PS5 · Xbox · 2230",
    icon: "🎮",
    description:
      "Compatibilidad milimétrica de SSD M.2 con disipador para PS5/Slim/Pro, tarjetas oficiales Xbox Series X|S (WD_BLACK C50 y Seagate), SSD M.2 2230 para Steam Deck y ROG Ally, y microSD para Switch.",
    metaDescription:
      "Amplía el almacenamiento de tu PS5, Xbox Series X|S, Steam Deck, ASUS ROG Ally, Legion Go o Nintendo Switch con discos 100% verificados en Amazon.",
    accent: "#8b5cf6",
    featuredHardware: ["PS5 M.2 ≥ 5.500 MB/s", "Xbox WD_BLACK C50 / Seagate", "M.2 2230 Steam Deck / Ally", "microSD A2 / Express Switch"],
  },
  {
    id: "discos-compatibles-laptops-pc",
    name: "Qué Disco Ponerle a Cada Laptop, Mac y PC",
    shortName: "Compatibilidad Equipos",
    badge: "Laptops · Mac · Placas",
    icon: "💻",
    description:
      "Matrices de ranuras M.2 y bahías SATA para Lenovo IdeaPad/ThinkPad/Legion, HP 15s/Pavilion/Victus, ASUS VivoBook/TUF, Acer Aspire/Nitro, Dell Inspiron, MacBook, iMac, Mac mini y Mini PCs.",
    metaDescription:
      "Descubre qué SSD o HDD admite exactamente tu laptop HP, Lenovo, ASUS, Acer, Dell, MacBook, iMac, Mini PC o placa base antes de comprar.",
    accent: "#38bdf8",
    featuredHardware: ["Lenovo · HP · ASUS · Acer", "MacBook 2013-2017 (Sintech)", "Mac mini M4 USB4 / TB4", "Placas AM5 / AM4 / Intel"],
  },
  {
    id: "hdd-internos-nas-vigilancia",
    name: "Discos Duros HDD 3.5\", NAS CMR y Vigilancia",
    shortName: "HDD, NAS & CCTV",
    badge: "100% CMR · 24/7",
    icon: "🗄️",
    description:
      "Almacenamiento masivo de 2 TB a 20 TB para PC de escritorio, servidores NAS Synology/QNAP (solo CMR, nunca SMR) y grabadores de cámaras de seguridad NVR/DVR 24/7.",
    metaDescription:
      "Comparativas de discos duros internos 3.5\", discos CMR para NAS (WD Red Plus, Seagate IronWolf, Toshiba N300) y CCTV (WD Purple, SkyHawk).",
    accent: "#f59e0b",
    featuredHardware: ["WD Red Plus / Red Pro", "Seagate IronWolf / BarraCuda", "WD Purple / SkyHawk CCTV", "RAID & CMR vs SMR"],
  },
  {
    id: "ssd-y-discos-externos",
    name: "SSD Portátiles USB-C y Discos Duros Externos",
    shortName: "SSD y HDD Externos",
    badge: "USB-C 10–40 Gbps",
    icon: "🚀",
    description:
      "Discos externos ultrarrápidos para edición 4K, grabación iPhone ProRes, copias de seguridad Time Machine y almacenamiento portátil resistente IP65 (Samsung T7 Shield/T9, SanDisk Extreme, Crucial X9/X10 Pro).",
    metaDescription:
      "Mejores SSD portátiles USB-C y discos duros externos en Amazon: Samsung T7 Shield, T9, SanDisk Extreme, Crucial X9/X10 Pro, Kingston XS y WD Elements.",
    accent: "#ec4899",
    featuredHardware: ["Samsung T7 Shield / T9", "SanDisk Extreme V2 / PRO", "Crucial X9 Pro / X10 Pro", "WD Elements / My Passport"],
  },
  {
    id: "carcasas-adaptadores-clonacion",
    name: "Carcasas M.2, Adaptadores, Disipadores y Clonadoras",
    shortName: "Carcasas & Accesorios",
    badge: "USB4 · Clonación",
    icon: "🔧",
    description:
      "Carcasas M.2 NVMe/SATA USB-C y USB4 40 Gbps, cables USB-SATA para clonar sin abrir dos veces, bases clonadoras offline, adaptadores PCIe x4 y disipadores térmicos M.2.",
    metaDescription:
      "Mejores carcasas externas M.2 NVMe/SATA, cables USB-SATA, estaciones clonadoras offline, adaptadores PCIe y disipadores M.2 en Amazon.",
    accent: "#f97316",
    featuredHardware: ["UGREEN M.2 10Gbps / USB4", "Sabrent EC-SSHD / EC-SNVE", "Bases Clonadoras Offline", "be quiet! MC1 / Thermalright"],
  },
  {
    id: "instalacion-clonacion-rendimiento",
    name: "Instalación, Clonación de Windows/Mac y BIOS",
    shortName: "Instalación & BIOS",
    badge: "Guías Paso a Paso",
    icon: "🛠️",
    description:
      "Tutoriales exactos para clonar Windows 11 sin perder licencia, inicializar discos en GPT, cargar drivers Intel VMD/RST, revisar salud S.M.A.R.T. y elegir kits de destornilladores y thermal pads.",
    metaDescription:
      "Cómo instalar un SSD nuevo, clonar Windows 11 sin formatear, configurar BIOS UEFI/GPT, solucionar errores de detección y cuidar la salud TBW.",
    accent: "#14b8a6",
    featuredHardware: ["Clonar Windows sin Formatear", "Inicializar GPT vs MBR", "Intel VMD / BIOS UEFI", "Kits Herramientas & Pads"],
  },
];

export function getClusterById(id: string): ClusterConfig | undefined {
  return CLUSTERS.find((c) => c.id === id);
}
