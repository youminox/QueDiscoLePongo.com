import { NextResponse } from "next/server";
import { getPublishedArticlesByCluster } from "@/lib/articles";
import { CLUSTERS, getClusterById, LAUNCH_DATE_ISO, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export async function GET(
  _req: Request,
  context: { params: Promise<{ group: string }> }
) {
  const { group } = await context.params;
  const clean = group.replace(/\.xml$/i, "");

  let entries: Array<{ loc: string; lastmod: string; priority: string }> = [];

  if (clean === "pages") {
    entries = [
      { loc: `${SITE_URL}/`, lastmod: LAUNCH_DATE_ISO, priority: "1.0" },
      { loc: `${SITE_URL}/buscador/`, lastmod: LAUNCH_DATE_ISO, priority: "0.9" },
      { loc: `${SITE_URL}/guias/`, lastmod: LAUNCH_DATE_ISO, priority: "0.85" },
      { loc: `${SITE_URL}/sobre-nosotros/`, lastmod: LAUNCH_DATE_ISO, priority: "0.5" },
      { loc: `${SITE_URL}/carlos-eden-lingan-borja/`, lastmod: LAUNCH_DATE_ISO, priority: "0.6" },
      ...CLUSTERS.map((c) => ({
        loc: `${SITE_URL}/${c.id}/`,
        lastmod: LAUNCH_DATE_ISO,
        priority: "0.85",
      })),
    ];
  } else {
    const cluster = getClusterById(clean);
    if (!cluster) {
      return new NextResponse("Not Found", { status: 404 });
    }
    const arts = getPublishedArticlesByCluster(cluster.id);
    entries = arts.map((a) => ({
      loc: `${SITE_URL}/${a.slug}/`,
      lastmod: a.updatedAt,
      priority: a.type === "transactional" ? "0.8" : "0.7",
    }));
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    (e) => `  <url>
    <loc>${e.loc}</loc>
    <lastmod>${e.lastmod}</lastmod>
    <priority>${e.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;

  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=3600",
    },
  });
}
