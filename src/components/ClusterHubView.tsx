import Link from "next/link";
import { ITEMS_PER_HUB_PAGE, type ClusterConfig } from "@/lib/site";
import { SUBTYPE_LABELS, type ArticleCardDTO } from "@/lib/types";

export default function ClusterHubView({
  cluster,
  title,
  description,
  articles,
  currentPage,
  basePath,
}: {
  cluster?: ClusterConfig;
  title: string;
  description: string;
  articles: ArticleCardDTO[];
  currentPage: number;
  basePath: string;
}) {
  const totalPages = Math.max(1, Math.ceil(articles.length / ITEMS_PER_HUB_PAGE));
  const safePage = Math.min(Math.max(1, currentPage), totalPages);
  const start = (safePage - 1) * ITEMS_PER_HUB_PAGE;
  const pageItems = articles.slice(start, start + ITEMS_PER_HUB_PAGE);

  const pageHref = (p: number) => (p === 1 ? `${basePath}/` : `${basePath}/pagina/${p}/`);

  return (
    <div>
      <header className="silicon-stage py-12 sm:py-16">
        <div className="hero-grid" aria-hidden="true" />
        <div className="wrap relative z-10 max-w-4xl">
          <nav className="flex items-center gap-2 font-mono text-xs text-slate-400" aria-label="Migas de pan">
            <Link href="/" className="hover:text-white">Inicio</Link>
            <span>/</span>
            <span className="text-[#22d3ee]">{cluster ? cluster.shortName : "Catálogo de Guías"}</span>
          </nav>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            {cluster && (
              <span className="rounded-full border border-cyan-400/40 bg-cyan-500/15 px-3 py-1 font-mono text-[11px] font-bold uppercase text-[#22d3ee]">
                {cluster.icon} {cluster.badge}
              </span>
            )}
            <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] text-slate-300">
              {articles.length} guías activas · Página {safePage} de {totalPages}
            </span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-5xl">
            {title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-300">{description}</p>
        </div>
      </header>

      <section className="wrap py-12">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {pageItems.map((art) => (
            <article key={art.slug} className="tech-card spot flex flex-col overflow-hidden">
              {art.type === "transactional" && art.requiresImage && art.image && (
                <Link href={`/${art.slug}/`} className="block overflow-hidden bg-slate-900">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={art.image}
                    alt={art.imageAlt || art.title}
                    width={art.imageWidth || 840}
                    height={art.imageHeight || 560}
                    loading="lazy"
                    className="aspect-[3/2] w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </Link>
              )}
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-2 font-mono text-[10px] font-bold uppercase">
                  <span className={art.type === "transactional" ? "text-[#d97706]" : "text-[#0284c7]"}>
                    {art.type === "transactional" && art.transactionalSubtype
                      ? SUBTYPE_LABELS[art.transactionalSubtype]
                      : "Guía Técnica"}
                  </span>
                  <span className="text-slate-400">{art.readTime}</span>
                </div>
                <h2 className="mt-2 font-display text-lg font-extrabold leading-snug text-slate-900">
                  <Link href={`/${art.slug}/`} className="hover:text-[#0284c7]">
                    {art.title}
                  </Link>
                </h2>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-600 line-clamp-3">
                  {art.metaDescription}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 font-mono text-[11px]">
                  <span className="text-slate-400">{art.publishedAt}</span>
                  <Link href={`/${art.slug}/`} className="font-bold text-[#0284c7] hover:underline">
                    Leer guía →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Crawlable HTML Pagination */}
        {totalPages > 1 && (
          <nav aria-label="Paginación" className="mt-12 flex flex-wrap items-center justify-center gap-2">
            {safePage > 1 && (
              <Link
                href={pageHref(safePage - 1)}
                className="rounded-xl border border-slate-300 bg-white px-4 py-2 font-mono text-xs font-bold text-slate-700 hover:border-[#06b6d4]"
              >
                ← Anterior
              </Link>
            )}
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <Link
                key={p}
                href={pageHref(p)}
                aria-current={p === safePage ? "page" : undefined}
                className={`rounded-xl px-3.5 py-2 font-mono text-xs font-bold ${
                  p === safePage
                    ? "bg-[#080d16] text-[#22d3ee]"
                    : "border border-slate-200 bg-white text-slate-700 hover:border-[#06b6d4]"
                }`}
              >
                {p}
              </Link>
            ))}
            {safePage < totalPages && (
              <Link
                href={pageHref(safePage + 1)}
                className="rounded-xl border border-slate-300 bg-white px-4 py-2 font-mono text-xs font-bold text-slate-700 hover:border-[#06b6d4]"
              >
                Siguiente →
              </Link>
            )}
          </nav>
        )}
      </section>
    </div>
  );
}
