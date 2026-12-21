import type { Metadata } from "next";
import ClusterHubView from "@/components/ClusterHubView";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Todas las Guías y Comparativas de SSD y HDD`,
  description: `Explora el catálogo completo de comparativas de discos SSD M.2 NVMe, SATA 2.5\", HDD CMR, consolas, carcasas y tutoriales de instalación en ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/guias/` },
  robots: { index: true, follow: true },
};

export default function GuiasIndexPage() {
  const published = getPublishedArticleIndex().sort((a, b) => {
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    return b.releaseAt.localeCompare(a.releaseAt) || a.slug.localeCompare(b.slug);
  });

  return (
    <ClusterHubView
      title="Catálogo Completo de Guías y Comparativas"
      description="Todas las reseñas de productos reales de Amazon, rankings de discos SSD/HDD, compatibilidades por equipo y tutoriales de clonación activos actualmente."
      articles={published}
      currentPage={1}
      basePath="/guias"
    />
  );
}
