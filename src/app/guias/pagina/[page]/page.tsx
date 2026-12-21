import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ClusterHubView from "@/components/ClusterHubView";
import { getPublishedArticleIndex } from "@/lib/articles";
import { ITEMS_PER_HUB_PAGE, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ page: string }>;
}): Promise<Metadata> {
  const { page } = await params;
  const p = Number(page);
  if (!Number.isInteger(p) || p < 2) {
    return { title: "Página no encontrada", robots: { index: false, follow: false } };
  }
  return {
    title: `Catálogo de Guías y Comparativas — Página ${p}`,
    description: "Listado paginado de análisis de SSD, HDD, compatibilidad y tutoriales en español.",
    alternates: { canonical: `${SITE_URL}/guias/pagina/${p}/` },
    robots: { index: true, follow: true },
  };
}

export default async function GuiasPaginatedPage({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const { page } = await params;
  const p = Number(page);
  if (!Number.isInteger(p) || p < 2) notFound();

  const published = getPublishedArticleIndex().sort((a, b) => {
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    return b.releaseAt.localeCompare(a.releaseAt) || a.slug.localeCompare(b.slug);
  });
  const totalPages = Math.max(1, Math.ceil(published.length / ITEMS_PER_HUB_PAGE));
  if (p > totalPages) notFound();

  return (
    <ClusterHubView
      title={`Catálogo de Guías y Comparativas (Página ${p})`}
      description="Listado paginado de todas las guías y comparativas técnicas activas en QueDiscoLePongo.com."
      articles={published}
      currentPage={p}
      basePath="/guias"
    />
  );
}
