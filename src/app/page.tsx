import type { Metadata } from "next";
import Link from "next/link";
import SiliconHero from "@/components/SiliconHero";
import StorageCompatibilityFinder from "@/components/StorageCompatibilityFinder";
import StorageTechComparator from "@/components/StorageTechComparator";
import AmazonProductCard from "@/components/AmazonProductCard";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import {
  getFeaturedInformationalArticles,
  getFeaturedTransactionalArticlesWithImages,
  getPublishedArticleIndex,
} from "@/lib/articles";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS } from "@/lib/types";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `${SITE_DOMAIN} — Buscador de Discos SSD y HDD Compatibles para Laptops, PC y Consolas`,
  description:
    "Descubre qué disco SSD M.2 NVMe, SSD SATA 2.5\", HDD CMR o tarjeta de expansión admite exactamente tu laptop, PC, Mac, PS5, Xbox, Steam Deck o NAS.",
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  robots: { index: true, follow: true },
};

const TICKER_ROW_1 = [
  "PS5 / Slim / Pro: M.2 2280 PCIe 4.0 ≥ 5.500 MB/s + Disipador ≤ 11.25 mm",
  "Steam Deck & ROG Ally: M.2 2230 Single-Sided · ROG Ally X: M.2 2280",
  "M.2 NVMe (Key M, 1 muesca) ≠ M.2 SATA (Key B+M, 2 muescas)",
  "PCIe 4.0 funciona en ranuras PCIe 3.0 (tope ~3.500 MB/s)",
  "NAS Synology & QNAP: Exige HDD 100% CMR (WD Red Plus / IronWolf)",
  "Xbox Series X|S: Juegos X|S solo en WD_BLACK C50 o Seagate Oficial",
  "Mac Apple Silicon: USB 20Gbps baja a 10Gbps · Usa USB4 40Gbps",
];

const TICKER_ROW_2 = [
  "Samsung 990 PRO · 990 EVO Plus · 870 EVO · T7 Shield · T9",
  "WD_BLACK SN850X · SN770M · C50 · WD Blue SN580 · WD Red Plus",
  "Crucial T500 · T705 · P310 · MX500 · BX500 · X9 Pro · X10 Pro",
  "Kingston KC3000 · FURY Renegade · NV3 · A400 · XS2000",
  "Seagate FireCuda 530R · IronWolf · SkyHawk · BarraCuda",
  "SanDisk Extreme V2 · Lexar NM790 · Corsair MP600 · Sabrent · UGREEN",
  "Amazon.es (España: charlielingan-21) y Amazon.com (USA/Latam: charlielingan-20)",
];

const COMMON_MISTAKES = [
  {
    pair: "M.2 NVMe (Key M) en laptop antigua solo M.2 SATA (B+M)",
    verdict: "NO COMPATIBLE",
    reason: "Aunque ambos miden 22×80 mm, el protocolo eléctrico PCIe NVMe no arranca en ranuras exclusivas SATA NGFF.",
  },
  {
    pair: "SSD M.2 PCIe 4.0 en placa o portátil PCIe 3.0",
    verdict: "SÍ COMPATIBLE",
    reason: "El estándar PCIe es retrocompatible: funcionará estable al límite de Gen3 (~3.500 MB/s) y listo para tu próximo PC.",
  },
  {
    pair: "Disco duro SMR económico en un servidor NAS RAID",
    verdict: "EVITAR SIEMPRE",
    reason: "La escritura solapada SMR colapsa al reconstruir RAID y provoca expulsiones de disco. Usa siempre CMR (WD Red Plus / IronWolf).",
  },
  {
    pair: "SSD M.2 sin disipador dentro de PlayStation 5",
    verdict: "RIESGO TÉRMICO",
    reason: "Sony exige disipación pasiva en la bahía cerrada de PS5 (máx. 11.25 mm de alto) para evitar thermal throttling.",
  },
  {
    pair: "SSD USB 3.2 Gen 2x2 (20 Gbps) conectado a Mac M1/M2/M3/M4",
    verdict: "LIMITADO A 10 GBPS",
    reason: "macOS no implementa USB 2x2: un disco de 2.000 MB/s rendirá a ~950 MB/s. Para >3.200 MB/s en Mac usa carcasa USB4/Thunderbolt.",
  },
];

const HOME_FAQS = [
  {
    q: "¿Cómo sé si mi laptop o PC acepta SSD M.2 NVMe o solo SSD SATA de 2.5 pulgadas?",
    a: "Puedes seleccionarlo directamente en nuestro Buscador Interactivo arriba o comprobarlo sin abrir el equipo desde el Administrador de Tareas de Windows (pestaña Rendimiento → Disco) y con la utilidad gratuita HWiNFO o Crucial System Scanner. Los portátiles anteriores a 2017 suelen usar bahía SATA 2.5\" de 7 mm, mientras que los equipos desde 2019 casi siempre incorporan ranura M.2 2280 NVMe.",
  },
  {
    q: "¿Puedo cambiar el disco duro viejo por un SSD sin perder Windows, programas ni mi licencia?",
    a: "Sí. Solo necesitas conectar el SSD nuevo por USB usando un cable SATA-USB (como el Sabrent EC-SSHD) o una carcasa M.2 USB-C (como la UGREEN CM559) y clonar el disco completo antes de intercambiarlos. Además, la licencia original de Windows 10/11 queda vinculada a la placa base y se reactiva automáticamente.",
  },
  {
    q: "¿Por qué los botones de Amazon me llevan a Amazon.es o Amazon.com?",
    a: "Detectamos automáticamente tu región para enviarte a la tienda más conveniente en envío y garantía: España y Europa abren Amazon.es (tag charlielingan-21) y Estados Unidos/Latinoamérica abren Amazon.com (tag charlielingan-20). Puedes cambiar de tienda en un clic junto a cada botón.",
  },
  {
    q: "¿Qué disco debo elegir si quiero ampliar una PS5, Xbox Series o Steam Deck?",
    a: "En PS5 necesitas un M.2 2280 PCIe 4.0 ≥ 5.500 MB/s con disipador bajo (WD_BLACK SN850X o Samsung 990 PRO Heatsink). En Xbox Series X|S los juegos de nueva generación exigen tarjeta oficial WD_BLACK C50 o Seagate Expansion Card. En Steam Deck y ASUS ROG Ally (blanca) se requiere formato ultracompacto M.2 2230 Single-Sided (WD_BLACK SN770M o Crucial P310 2230).",
  },
];

export default function HomePage() {
  const published = getPublishedArticleIndex();
  // STRICT RULE: ONLY currently published transactional articles with verified local <100 KB .webp photos
  const photoComparisons = getFeaturedTransactionalArticlesWithImages(20);
  const featuredInfo = getFeaturedInformationalArticles(6);

  const clusterCounts = new Map<string, number>();
  for (const a of published) {
    clusterCounts.set(a.cluster, (clusterCounts.get(a.cluster) || 0) + 1);
  }

  const featuredAmazon = [
    FEATURED_AMAZON_CATALOG["ssd-nvme-m2"][0],
    FEATURED_AMAZON_CATALOG["consolas-ps5-xbox-portatiles"][0],
    FEATURED_AMAZON_CATALOG["ssd-sata-revivir-pc"][0],
    FEATURED_AMAZON_CATALOG["carcasas-adaptadores-clonacion"][0],
  ];

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_DOMAIN,
    url: `${SITE_URL}/`,
    inLanguage: "es",
    description:
      "Guía tecnológica en español de compatibilidad de discos SSD, HDD, consolas, laptops, Mac, NAS, carcasas y clonación.",
  };

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    email: LEGAL_OWNER.email,
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />

      {/* 1. SILICON HERO */}
      <SiliconHero publishedCount={published.length} />

      {/* 2. DUAL-DIRECTION 60FPS MARQUEE (prunex1.com engine) */}
      <div className="border-y border-slate-200 bg-white py-4">
        <div className="marquee">
          {[0, 1].map((k) => (
            <div
              key={k}
              className="marquee-track font-display text-sm font-bold text-slate-900"
              aria-hidden={k === 1}
            >
              {TICKER_ROW_1.map((t) => (
                <span key={t} className="flex items-center gap-3 whitespace-nowrap">
                  <span className="h-2 w-2 rotate-45 rounded-[1px] bg-[#06b6d4]" />
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
        <div className="marquee reverse mt-2" aria-hidden="true">
          {[0, 1].map((k) => (
            <div
              key={k}
              className="marquee-track font-mono text-[11px] font-semibold uppercase tracking-[0.11em] text-[#0284c7]"
            >
              {TICKER_ROW_2.map((t) => (
                <span key={t} className="flex items-center gap-3 whitespace-nowrap">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#f59e0b]" />
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 3. INTERACTIVE STORAGE COMPATIBILITY FINDER */}
      <section className="wrap py-12 sm:py-16" data-reveal>
        <StorageCompatibilityFinder />
      </section>

      {/* 4. MANDATORY FEATURED PHOTO GALLERY (ONLY THE 20 requiresImage: true .webp < 100 KB) */}
      {photoComparisons.length > 0 && (
        <section className="border-y border-slate-200 bg-white py-14 sm:py-20" data-reveal>
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="eyebrow">Rankings y Análisis Destacados en Amazon</span>
                <h2 className="mt-2 font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
                  Comparativas principales de SSD, HDD y almacenamiento
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
                  Nuestra selección visual de los {photoComparisons.length} rankings y análisis técnicos de mayor demanda comercial para comprar el disco exacto sin pagar de más.
                </p>
              </div>
              <Link
                href="/guias/"
                className="rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 font-display text-xs font-bold text-slate-900 hover:border-[#06b6d4]"
              >
                Ver catálogo completo →
              </Link>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {photoComparisons.map((art) => (
                <article key={art.slug} className="tech-card spot flex flex-col overflow-hidden">
                  <Link href={`/${art.slug}/`} className="block overflow-hidden bg-slate-900">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={art.image!}
                      alt={art.imageAlt || art.title}
                      width={art.imageWidth || 840}
                      height={art.imageHeight || 560}
                      loading="lazy"
                      className="aspect-[3/2] w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col p-4">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#d97706]">
                      {art.transactionalSubtype ? SUBTYPE_LABELS[art.transactionalSubtype] : "Comparativa"}
                    </span>
                    <h3 className="mt-1.5 font-display text-base font-extrabold leading-snug text-slate-900">
                      <Link href={`/${art.slug}/`} className="hover:text-[#0284c7]">
                        {art.title}
                      </Link>
                    </h3>
                    <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-600 line-clamp-2">
                      {art.metaDescription}
                    </p>
                    <Link
                      href={`/${art.slug}/`}
                      className="mt-3 inline-flex items-center font-mono text-[11px] font-bold text-[#0284c7] hover:underline"
                    >
                      Ver comparativa →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. BENTO GRID OF THE 8 THEMATIC CLUSTERS */}
      <section className="wrap py-14 sm:py-20" data-reveal>
        <div className="max-w-2xl">
          <span className="eyebrow">8 Especialidades de Almacenamiento</span>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Explora por tecnología, equipo o accesorio
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Cada categoría agrupa rankings verificados, análisis por modelo concreto y tutoriales técnicos de instalación sin contenido repetido.
          </p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {CLUSTERS.map((c, idx) => {
            const count = clusterCounts.get(c.id) || 0;
            const isHeroTile = idx === 0;
            return (
              <Link
                key={c.id}
                href={`/${c.id}/`}
                className={`tech-card spot group flex flex-col p-6 ${
                  isHeroTile
                    ? "border-transparent bg-gradient-to-br from-[#080d16] via-[#0d1726] to-[#0c2d42] text-white md:col-span-2"
                    : "bg-white text-slate-900"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <span
                    className={`grid h-11 w-11 place-items-center rounded-2xl text-xl ${
                      isHeroTile ? "bg-white/10" : "bg-cyan-50"
                    }`}
                    aria-hidden="true"
                  >
                    {c.icon}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase ${
                      isHeroTile
                        ? "bg-cyan-400/20 text-[#22d3ee]"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {count} guías activas
                  </span>
                </div>

                <h3 className={`mt-4 font-display font-extrabold ${isHeroTile ? "text-2xl sm:text-3xl" : "text-xl"}`}>
                  {c.name}
                </h3>
                <p className={`mt-2 text-xs leading-relaxed sm:text-sm ${isHeroTile ? "text-slate-300" : "text-slate-600"}`}>
                  {c.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {c.featuredHardware.map((hw) => (
                    <span
                      key={hw}
                      className={`rounded-md px-2 py-0.5 font-mono text-[10px] ${
                        isHeroTile
                          ? "bg-white/10 text-slate-200"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {hw}
                    </span>
                  ))}
                </div>

                <span
                  className={`mt-auto pt-5 font-mono text-xs font-bold ${
                    isHeroTile ? "text-[#22d3ee]" : "text-[#0284c7]"
                  }`}
                >
                  Explorar categoría →
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 6. INTERACTIVE STORAGE TECH COMPARATOR + COMMON MISTAKES */}
      <section className="wrap py-8 sm:py-12" data-reveal>
        <StorageTechComparator />

        <div className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <span className="eyebrow">Evita Devoluciones en Amazon</span>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
            5 errores clásicos al comprar un disco SSD o HDD
          </h2>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="bg-[#080d16] font-mono text-xs uppercase text-[#22d3ee]">
                <tr>
                  <th className="px-4 py-3">Combinación / Escenario</th>
                  <th className="px-4 py-3">Veredicto</th>
                  <th className="px-4 py-3">Explicación Técnica</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {COMMON_MISTAKES.map((m) => (
                  <tr key={m.pair}>
                    <td className="px-4 py-3.5 font-semibold text-slate-900">{m.pair}</td>
                    <td className="whitespace-nowrap px-4 py-3.5 font-mono text-xs font-bold">
                      <span
                        className={`rounded-full px-2.5 py-1 ${
                          m.verdict.startsWith("SÍ")
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-amber-100 text-amber-900"
                        }`}
                      >
                        {m.verdict}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-slate-600 sm:text-sm">{m.reason}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 7. TOP AMAZON HARDWARE RECOMMENDATIONS & CORE INFORMATIONAL GUIDES */}
      <section className="wrap py-12 sm:py-16" data-reveal>
        <span className="eyebrow">Hardware Superventas en Amazon</span>
        <h2 className="mt-2 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
          Discos y carcasas de referencia más recomendados
        </h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {featuredAmazon.map((p) => (
            <AmazonProductCard key={p.id} product={p} />
          ))}
        </div>

        {featuredInfo.length > 0 && (
          <div className="mt-14">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="eyebrow">Guías Técnicas Paso a Paso</span>
                <h2 className="mt-2 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
                  Instalación, clonación de Windows, BIOS y diagnóstico
                </h2>
              </div>
              <Link href="/instalacion-clonacion-rendimiento/" className="font-mono text-xs font-bold text-[#0284c7] hover:underline">
                Ver tutoriales técnicos →
              </Link>
            </div>
            <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {featuredInfo.map((art) => (
                <article key={art.slug} className="tech-card spot flex flex-col p-5">
                  <span className="font-mono text-[10px] font-bold uppercase text-[#0284c7]">
                    Guía Técnica · {art.readTime}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-extrabold leading-snug text-slate-900">
                    <Link href={`/${art.slug}/`} className="hover:text-[#0284c7]">
                      {art.title}
                    </Link>
                  </h3>
                  <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-600 line-clamp-3">
                    {art.metaDescription}
                  </p>
                  <Link href={`/${art.slug}/`} className="mt-4 font-mono text-xs font-bold text-[#0284c7] hover:underline">
                    Leer tutorial →
                  </Link>
                </article>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* 8. HOME FAQs */}
      <section className="wrap py-10" data-reveal>
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.3fr]">
          <div>
            <span className="eyebrow">Preguntas Frecuentes</span>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-slate-900">
              Dudas habituales antes de ampliar tu almacenamiento
            </h2>
            <p className="mt-3 text-sm text-slate-600">
              Si tu placa base o portátil tiene una configuración especial, abre el chat inferior y consulta directamente a nuestro asesor técnico.
            </p>
          </div>
          <div className="space-y-3">
            {HOME_FAQS.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-slate-200 bg-white p-5 open:shadow-md">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-bold text-slate-900">
                  {f.q}
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-cyan-50 font-mono text-sm font-bold text-[#0284c7] transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
