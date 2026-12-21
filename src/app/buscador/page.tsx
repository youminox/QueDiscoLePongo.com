import type { Metadata } from "next";
import StorageCompatibilityFinder from "@/components/StorageCompatibilityFinder";
import StorageTechComparator from "@/components/StorageTechComparator";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Buscador de Compatibilidad de Discos SSD y HDD por Equipo",
  description: `Comprueba en ${SITE_DOMAIN} qué SSD M.2 NVMe, SATA 2.5\", HDD CMR o tarjeta de expansión admite exactamente tu laptop, PC, Mac, PS5, Xbox, Steam Deck o NAS.`,
  alternates: { canonical: `${SITE_URL}/buscador/` },
  robots: { index: true, follow: true },
};

export default function BuscadorPage() {
  return (
    <div className="pb-16">
      <header className="silicon-stage py-12">
        <div className="hero-grid" aria-hidden="true" />
        <div className="wrap relative z-10 max-w-4xl">
          <span className="inline-flex rounded-full border border-cyan-400/40 bg-cyan-500/15 px-3 py-1 font-mono text-[11px] font-bold uppercase text-[#22d3ee]">
            Herramienta de Verificación Hardware
          </span>
          <h1 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-5xl">
            Buscador de Compatibilidad SSD y HDD
          </h1>
          <p className="mt-3 text-base text-slate-300">
            Selecciona tu consola, laptop Windows, Mac, placa base de escritorio, Mini PC o NAS para ver ranuras físicas, interfaz PCIe/SATA, medidas de disipador y recomendaciones reales en Amazon.
          </p>
        </div>
      </header>

      <section className="wrap mt-8 space-y-10">
        <StorageCompatibilityFinder />
        <StorageTechComparator />
      </section>
    </div>
  );
}
