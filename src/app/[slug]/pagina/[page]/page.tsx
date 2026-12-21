import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ClusterHubView from "@/components/ClusterHubView";
import { getPublishedArticlesByCluster } from "@/lib/articles";
import { getClusterById, ITEMS_PER_HUB_PAGE, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; page: string }>;
}): Promise<Metadata> {
  const { slug, page } = await params;
  const cluster = getClusterById(slug);
  const p = Number(page);
  if (!cluster || !Number.isInteger(p) || p < 2) {
    return { title: "Página no encontrada", robots: { index: false, follow: false } };
  }
  return {
    title: `${cluster.name} — Página ${p}`,
    description: cluster.metaDescription,
    alternates: { canonical: `${SITE_URL}/${cluster.id}/pagina/${p}/` },
    robots: { index: true, follow: true },
  };
}

export default async function ClusterPaginatedPage({
  params,
}: {
  params: Promise<{ slug: string; page: string }>;
}) {
  const { slug, page } = await params;
  const cluster = getClusterById(slug);
  const p = Number(page);
  if (!cluster || !Number.isInteger(p) || p < 2) notFound();

  const articles = getPublishedArticlesByCluster(cluster.id);
  const totalPages = Math.max(1, Math.ceil(articles.length / ITEMS_PER_HUB_PAGE));
  if (p > totalPages) notFound();

  return (
    <ClusterHubView
      cluster={cluster}
      title={`${cluster.name} (Página ${p})`}
      description={cluster.description}
      articles={articles}
      currentPage={p}
      basePath={`/${cluster.id}`}
    />
  );
}
