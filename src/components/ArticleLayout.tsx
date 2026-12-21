import Link from "next/link";
import AmazonButton from "@/components/AmazonButton";
import AmazonProductCard from "@/components/AmazonProductCard";
import ReadingProgress from "@/components/ReadingProgress";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import { getClusterById, LEGAL_OWNER, SITE_DOMAIN } from "@/lib/site";
import {
  slugifyHeading,
  SUBTYPE_LABELS,
  type ArticleCardDTO,
  type ArticleData,
  type ArticleTable,
} from "@/lib/types";

function DataTable({ table }: { table: ArticleTable }) {
  return (
    <div className="my-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
      <table className="w-full border-collapse text-left text-sm">
        {table.caption && (
          <caption className="border-b border-slate-100 bg-slate-50 px-4 py-2.5 text-left font-mono text-xs font-semibold text-slate-600">
            {table.caption}
          </caption>
        )}
        <thead className="bg-[#080d16] text-xs uppercase tracking-wider text-[#22d3ee]">
          <tr>
            {table.headers.map((h) => (
              <th key={h} className="whitespace-nowrap px-4 py-3 font-mono font-bold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {table.rows.map((row, ri) => (
            <tr key={ri} className={ri % 2 === 1 ? "bg-slate-50/70" : "bg-white"}>
              {row.map((cell, ci) => (
                <td key={ci} className={`px-4 py-3 text-slate-700 ${ci === 0 ? "font-semibold text-slate-900" : ""}`}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ArticleLayout({
  article,
  related,
}: {
  article: ArticleData;
  related: ArticleCardDTO[];
}) {
  const cluster = getClusterById(article.cluster);
  const hasPhoto = article.type === "transactional" && article.requiresImage && Boolean(article.image);
  const fallbackAmazon = FEATURED_AMAZON_CATALOG[article.cluster] || FEATURED_AMAZON_CATALOG["ssd-nvme-m2"];

  const tocItems: Array<{ id: string; label: string }> = [];
  if (article.type === "transactional" && article.comparisonTable) {
    tocItems.push({ id: "tabla-comparativa", label: "Tabla comparativa rápida" });
  }
  if (article.type === "transactional" && article.products && article.products.length > 0) {
    tocItems.push({
      id: "modelos-analizados",
      label:
        article.transactionalSubtype === "single-product"
          ? "Ficha del modelo y rivales directos"
          : article.transactionalSubtype === "vs-comparison"
          ? "Modelos enfrentados cara a cara"
          : "Análisis de los modelos recomendados",
    });
  }
  for (const s of article.sections || []) {
    if ((s.level || 2) === 2) {
      tocItems.push({ id: s.id || slugifyHeading(s.heading), label: s.heading });
    }
  }
  if (article.buyersGuide?.heading) {
    tocItems.push({ id: "guia-de-compra", label: article.buyersGuide.heading });
  }
  if (article.faqs?.length) {
    tocItems.push({ id: "preguntas-frecuentes", label: "Preguntas frecuentes" });
  }

  return (
    <div className="pb-16">
      <ReadingProgress />

      {/* Dual Header Variant: With Photo (ONLY 20 flagship transactional) vs Typographic Technical */}
      <header className="silicon-stage py-10 sm:py-14">
        <div className="hero-grid" aria-hidden="true" />
        <div className="wrap relative z-10">
          <nav className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-400" aria-label="Migas de pan">
            <Link href="/" className="hover:text-white">Inicio</Link>
            <span>/</span>
            {cluster && (
              <>
                <Link href={`/${cluster.id}/`} className="hover:text-white">
                  {cluster.shortName}
                </Link>
                <span>/</span>
              </>
            )}
            <span className="truncate text-[#22d3ee]">{article.title}</span>
          </nav>

          <div className={`mt-6 grid gap-8 ${hasPhoto ? "lg:grid-cols-12 lg:items-center" : "max-w-4xl"}`}>
            <div className={hasPhoto ? "lg:col-span-7" : ""}>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-cyan-400/40 bg-cyan-500/15 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#22d3ee]">
                  {article.type === "transactional" && article.transactionalSubtype
                    ? SUBTYPE_LABELS[article.transactionalSubtype]
                    : "Guía Técnica"}
                </span>
                {cluster && (
                  <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] text-slate-200">
                    {cluster.icon} {cluster.shortName}
                  </span>
                )}
                <span className="font-mono text-xs text-slate-400">{article.readTime}</span>
              </div>

              <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight text-white sm:text-5xl">
                {article.title}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-300">{article.metaDescription}</p>

              <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-white/10 pt-4 font-mono text-xs text-slate-400">
                <span>Por Equipo Técnico de {SITE_DOMAIN}</span>
                <span>·</span>
                <time dateTime={article.publishedAt}>Actualizado: {article.updatedAt || article.publishedAt}</time>
                <span>·</span>
                <span>{article.wordCount} palabras</span>
              </div>

              {/* Technical Spec Pills */}
              {article.storageSpecsBadge && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {article.storageSpecsBadge.formFactor && (
                    <span className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-[11px] text-white">
                      Formato: <strong className="text-[#22d3ee]">{article.storageSpecsBadge.formFactor}</strong>
                    </span>
                  )}
                  {article.storageSpecsBadge.interfaceBus && (
                    <span className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-[11px] text-white">
                      Interfaz: <strong className="text-[#fbbf24]">{article.storageSpecsBadge.interfaceBus}</strong>
                    </span>
                  )}
                  {article.storageSpecsBadge.compatibleSystems && (
                    <span className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-[11px] text-white">
                      Equipos: <strong>{article.storageSpecsBadge.compatibleSystems}</strong>
                    </span>
                  )}
                </div>
              )}
            </div>

            {hasPhoto && article.image && (
              <div className="lg:col-span-5">
                <figure className="overflow-hidden rounded-2xl border border-white/15 bg-[#0b1322] shadow-2xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={article.image}
                    alt={article.imageAlt || article.title}
                    width={article.imageWidth || 840}
                    height={article.imageHeight || 560}
                    className="aspect-[3/2] w-full object-cover"
                  />
                </figure>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content Layout */}
      <div className="wrap mt-8 grid gap-10 lg:grid-cols-[1fr_310px]">
        <article className="min-w-0">
          {/* Mandatory Affiliate Disclosure */}
          <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50/70 px-4 py-3 text-xs text-amber-950">
            <strong>Transparencia:</strong> {SITE_DOMAIN} analiza especificaciones técnicas reales de almacenamiento. Si compras a través de nuestros enlaces a Amazon (España o USA/Latam), podemos recibir una pequeña comisión sin coste adicional para ti.{" "}
            <Link href="/aviso-de-afiliados/" className="font-semibold underline">
              Más información
            </Link>
            .
          </div>

          {/* Direct Answer / Quick Verdict Box (50-60w Featured Snippet) */}
          <div className="rounded-2xl border-l-4 border-[#06b6d4] bg-white p-5 shadow-sm sm:p-6">
            <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0284c7]">
              {article.type === "transactional" ? "Veredicto Rápido y Puntos Clave" : "Respuesta Directa"}
            </p>
            <p className="mt-2 text-base font-medium leading-relaxed text-slate-800">{article.directAnswer}</p>
            {article.storageSpecsBadge?.keyAlert && (
              <p className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-900">
                ⚠ Dato clave: {article.storageSpecsBadge.keyAlert}
              </p>
            )}
          </div>

          {/* Mobile TOC */}
          {tocItems.length > 0 && (
            <nav
              aria-label="Tabla de contenidos"
              className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 lg:hidden"
            >
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500">
                Índice del análisis
              </p>
              <ol className="mt-2.5 space-y-1.5 text-sm">
                {tocItems.map((t, i) => (
                  <li key={t.id}>
                    <a href={`#${t.id}`} className="text-[#0284c7] hover:underline">
                      {i + 1}. {t.label}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          {/* Transactional Top Comparison Table */}
          {article.type === "transactional" && article.comparisonTable && (
            <section id="tabla-comparativa" className="mt-8 scroll-mt-24">
              <h2 className="font-display text-2xl font-extrabold text-slate-900">
                Tabla comparativa rápida de especificaciones
              </h2>
              <DataTable table={article.comparisonTable} />
            </section>
          )}

          {/* Transactional Detailed Products Block */}
          {article.type === "transactional" && article.products && article.products.length > 0 && (
            <section id="modelos-analizados" className="mt-10 scroll-mt-24 space-y-6">
              <h2 className="font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
                {article.transactionalSubtype === "single-product"
                  ? "Análisis del modelo protagonista y alternativas rivales en Amazon"
                  : article.transactionalSubtype === "vs-comparison"
                  ? "Comparativa detallada de los modelos enfrentados"
                  : "Análisis individual de los modelos seleccionados en Amazon"}
              </h2>

              {article.products.map((p, idx) => (
                <div
                  key={p.name + idx}
                  className="tech-card spot p-5 sm:p-7"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#080d16] px-3 py-1 font-mono text-[11px] font-bold text-[#22d3ee]">
                      #{idx + 1} · {p.badge || p.bestFor}
                    </span>
                    {p.priceRange && (
                      <span className="font-mono text-xs font-semibold text-slate-500">
                        Rango orientativo: {p.priceRange}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 font-display text-xl font-extrabold text-slate-900 sm:text-2xl">
                    {p.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-[#0284c7]">
                    Ideal para: {p.bestFor}
                    {p.interfaceSpec ? ` · ${p.interfaceSpec}` : ""}
                    {p.speedReadWrite ? ` · ${p.speedReadWrite}` : ""}
                  </p>

                  <p className="mt-3.5 text-sm leading-relaxed text-slate-700 sm:text-base">
                    {p.analysis}
                  </p>

                  {p.keySpecs && p.keySpecs.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {p.keySpecs.map((spec) => (
                        <span
                          key={spec}
                          className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] text-slate-700"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5">
                      <p className="font-mono text-[11px] font-bold uppercase text-emerald-800">Puntos fuertes</p>
                      <ul className="mt-1.5 space-y-1 text-xs text-emerald-950">
                        {(p.pros || []).map((pro) => (
                          <li key={pro}>✓ {pro}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-xl border border-rose-200 bg-rose-50/60 p-3.5">
                      <p className="font-mono text-[11px] font-bold uppercase text-rose-800">A tener en cuenta</p>
                      <ul className="mt-1.5 space-y-1 text-xs text-rose-950">
                        {(p.cons || []).map((con) => (
                          <li key={con}>✕ {con}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-5 border-t border-slate-100 pt-4">
                    <AmazonButton
                      spec={{ queryES: p.queryES, queryUS: p.queryUS, asinES: p.asinES, asinUS: p.asinUS }}
                      label={`Ver ${p.name.split(" ")[0]} en Amazon`}
                    />
                  </div>
                </div>
              ))}
            </section>
          )}

          {/* Main Editorial Sections */}
          <div className="mt-10 space-y-8">
            {(article.sections || []).map((sec, idx) => {
              const secId = sec.id || slugifyHeading(sec.heading);
              const isH3 = sec.level === 3;
              return (
                <section key={secId + idx} id={secId} className="scroll-mt-24">
                  {isH3 ? (
                    <h3 className="font-display text-xl font-extrabold text-slate-900">{sec.heading}</h3>
                  ) : (
                    <h2 className="font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
                      {sec.heading}
                    </h2>
                  )}

                  {(sec.paragraphs || []).map((para, pi) => (
                    <p key={pi} className="mt-3.5 text-base leading-relaxed text-slate-700">
                      {para}
                    </p>
                  ))}

                  {sec.bullets && sec.bullets.length > 0 && (
                    <ul className="mt-4 space-y-2 rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-700">
                      {sec.bullets.map((b, bi) => (
                        <li key={bi} className="flex items-start gap-2.5">
                          <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#06b6d4]" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {sec.callout && (
                    <div className="mt-4 rounded-2xl border border-cyan-200 bg-cyan-50/70 p-4 text-sm text-slate-800">
                      <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#0284c7]">
                        {sec.callout.label}
                      </p>
                      <p className="mt-1.5 leading-relaxed">{sec.callout.text}</p>
                    </div>
                  )}

                  {sec.table && <DataTable table={sec.table} />}
                </section>
              );
            })}
          </div>

          {/* Buyer's Guide Section (Transactional) */}
          {article.buyersGuide?.heading && (
            <section
              id="guia-de-compra"
              className="mt-10 scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7"
            >
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0284c7]">
                Criterios Técnicos de Compra
              </span>
              <h2 className="mt-1.5 font-display text-2xl font-extrabold text-slate-900">
                {article.buyersGuide.heading}
              </h2>
              {(article.buyersGuide.paragraphs || []).map((p, i) => (
                <p key={i} className="mt-3.5 text-base leading-relaxed text-slate-700">
                  {p}
                </p>
              ))}
            </section>
          )}

          {/* Mandatory Contextual Amazon Product Recommendation on Informational Pages */}
          {article.type === "informational" && (
            <section className="mt-10">
              <h2 className="font-display text-2xl font-extrabold text-slate-900">
                Hardware recomendado en Amazon para esta guía
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Modelos verificados compatibles con los requisitos técnicos analizados en este artículo:
              </p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {article.products && article.products.length > 0
                  ? article.products.slice(0, 2).map((p) => (
                      <div key={p.name} className="tech-card spot flex flex-col justify-between p-5">
                        <div>
                          <span className="inline-block rounded-full bg-amber-100 px-3 py-0.5 font-mono text-[10px] font-bold text-amber-900">
                            {p.badge || p.bestFor}
                          </span>
                          <h3 className="mt-2.5 font-display text-lg font-extrabold text-slate-900">
                            {p.name}
                          </h3>
                          <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{p.analysis}</p>
                        </div>
                        <div className="mt-4 border-t border-slate-100 pt-3">
                          <AmazonButton
                            spec={{ queryES: p.queryES, queryUS: p.queryUS, asinES: p.asinES, asinUS: p.asinUS }}
                            label="Ver precio en Amazon"
                            compact
                          />
                        </div>
                      </div>
                    ))
                  : fallbackAmazon.slice(0, 2).map((p) => <AmazonProductCard key={p.id} product={p} compact />)}
              </div>
            </section>
          )}

          {/* FAQs Accordion */}
          {article.faqs && article.faqs.length > 0 && (
            <section id="preguntas-frecuentes" className="mt-10 scroll-mt-24">
              <h2 className="font-display text-2xl font-extrabold text-slate-900">
                Preguntas frecuentes
              </h2>
              <div className="mt-4 space-y-3">
                {article.faqs.map((f) => (
                  <details
                    key={f.question}
                    className="group rounded-2xl border border-slate-200 bg-white p-5 open:shadow-md"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-bold text-slate-900">
                      {f.question}
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-cyan-50 font-mono text-sm font-bold text-[#0284c7] transition-transform group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{f.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {/* E-E-A-T Editorial Box */}
          <aside className="mt-10 rounded-2xl border border-slate-200 bg-slate-100/80 p-5 text-xs leading-relaxed text-slate-600">
            <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-900">
              Metodología Editorial de {SITE_DOMAIN}
            </p>
            <p className="mt-1.5">
              Todas nuestras recomendaciones contrastan hojas técnicas oficiales de fabricantes (controladora, memoria NAND TLC/QLC, TBW, altura de disipador y bus PCIe/SATA) junto con guías de servicio de portátiles y consolas. Proyecto editorial gestionado por{" "}
              <strong className="text-slate-900">{LEGAL_OWNER.name}</strong> ({LEGAL_OWNER.address}).{" "}
              <Link href="/sobre-nosotros/" className="font-semibold text-[#0284c7] underline">
                Conoce cómo evaluamos cada disco
              </Link>
              .
            </p>
          </aside>
        </article>

        {/* Sticky Desktop Sidebar: TOC + Finder CTA + Related Active Guides */}
        <aside className="space-y-6 lg:sticky lg:top-20 lg:self-start">
          {tocItems.length > 0 && (
            <nav
              aria-label="Tabla de contenidos"
              className="hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:block"
            >
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-500">
                En esta guía
              </p>
              <ol className="mt-3 space-y-2 text-xs font-medium">
                {tocItems.map((t, i) => (
                  <li key={t.id}>
                    <a href={`#${t.id}`} className="text-slate-700 hover:text-[#0284c7]">
                      {i + 1}. {t.label}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          <div className="rounded-2xl border border-cyan-500/30 bg-[#080d16] p-5 text-white">
            <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#22d3ee]">
              Herramienta Gratuita
            </p>
            <h3 className="mt-1.5 font-display text-lg font-extrabold">
              ¿No sabes qué ranura tiene tu equipo?
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
              Comprueba en segundos si necesitas M.2 NVMe 2280, M.2 2230, SATA 2.5&quot; o disco CMR.
            </p>
            <Link
              href="/buscador/"
              className="mt-4 inline-flex w-full items-center justify-center rounded-xl bg-[#06b6d4] px-4 py-2.5 font-display text-xs font-extrabold text-[#06101b] hover:bg-[#22d3ee]"
            >
              Abrir Buscador de Compatibilidad
            </Link>
          </div>

          {related.length > 0 && (
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Guías y comparativas relacionadas
              </p>
              <ul className="mt-3 space-y-3">
                {related.map((r) => (
                  <li key={r.slug} className="border-b border-slate-100 pb-2.5 last:border-b-0 last:pb-0">
                    <span className="block font-mono text-[10px] font-bold uppercase text-[#0284c7]">
                      {r.type === "transactional" && r.transactionalSubtype
                        ? SUBTYPE_LABELS[r.transactionalSubtype]
                        : "Guía Técnica"}
                    </span>
                    <Link
                      href={`/${r.slug}/`}
                      className="mt-0.5 block font-display text-sm font-bold leading-snug text-slate-900 hover:text-[#0284c7]"
                    >
                      {r.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
