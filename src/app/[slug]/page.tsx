import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleLayout from "@/components/ArticleLayout";
import ClusterHubView from "@/components/ClusterHubView";
import {
  getAllRenderableSlugs,
  getArticleBySlug,
  getPublishedArticlesByCluster,
  getRelatedPublishedArticles,
  isArticlePublished,
} from "@/lib/articles";
import { CLUSTERS, getClusterById, LEGAL_OWNER, SITE_NAME, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export async function generateStaticParams() {
  const clusterParams = CLUSTERS.map((c) => ({ slug: c.id }));
  const articleParams = getAllRenderableSlugs().map((slug) => ({ slug }));
  return [...clusterParams, ...articleParams];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cluster = getClusterById(slug);
  if (cluster) {
    return {
      title: cluster.name,
      description: cluster.metaDescription,
      alternates: { canonical: `${SITE_URL}/${cluster.id}/` },
      robots: { index: true, follow: true },
    };
  }

  const article = getArticleBySlug(slug);
  if (!article) {
    return { title: "Página no encontrada", robots: { index: false, follow: false } };
  }

  const published = isArticlePublished(article);
  return {
    title: article.title,
    description: article.metaDescription,
    alternates: { canonical: `${SITE_URL}/${article.slug}/` },
    robots: published ? { index: true, follow: true } : { index: false, follow: true },
    openGraph: {
      type: "article",
      url: `${SITE_URL}/${article.slug}/`,
      title: article.title,
      description: article.metaDescription,
      locale: "es_ES",
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      images:
        article.type === "transactional" && article.requiresImage && article.image
          ? [
              {
                url: `${SITE_URL}${article.image}`,
                width: article.imageWidth || 840,
                height: article.imageHeight || 560,
                alt: article.imageAlt || article.title,
              },
            ]
          : undefined,
    },
  };
}

export default async function DynamicSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const cluster = getClusterById(slug);
  if (cluster) {
    const articles = getPublishedArticlesByCluster(cluster.id);
    const breadcrumbLd = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: cluster.name, item: `${SITE_URL}/${cluster.id}/` },
      ],
    };
    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
        />
        <ClusterHubView
          cluster={cluster}
          title={cluster.name}
          description={cluster.description}
          articles={articles}
          currentPage={1}
          basePath={`/${cluster.id}`}
        />
      </>
    );
  }

  const article = getArticleBySlug(slug);
  if (!article) {
    notFound();
  }

  const parentCluster = getClusterById(article.cluster);
  const related = getRelatedPublishedArticles(article, 6);

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE_URL}/` },
      ...(parentCluster
        ? [{ "@type": "ListItem", position: 2, name: parentCluster.shortName, item: `${SITE_URL}/${parentCluster.id}/` }]
        : []),
      {
        "@type": "ListItem",
        position: parentCluster ? 3 : 2,
        name: article.title,
        item: `${SITE_URL}/${article.slug}/`,
      },
    ],
  };

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    inLanguage: "es",
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    mainEntityOfPage: `${SITE_URL}/${article.slug}/`,
    author: { "@type": "Organization", name: SITE_NAME, url: `${SITE_URL}/sobre-nosotros/` },
    publisher: { "@type": "Organization", name: SITE_NAME, email: LEGAL_OWNER.email },
    ...(article.type === "transactional" && article.requiresImage && article.image
      ? { image: `${SITE_URL}${article.image}` }
      : {}),
  };

  const itemListLd =
    article.type === "transactional" && article.products && article.products.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: article.title,
          itemListElement: article.products.map((p, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: p.name,
          })),
        }
      : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
      />
      {itemListLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListLd) }}
        />
      )}
      <ArticleLayout article={article} related={related} />
    </>
  );
}
