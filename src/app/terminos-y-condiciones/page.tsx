import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Términos y Condiciones — ${SITE_DOMAIN}`,
  description: `Condiciones de uso y responsabilidad técnica de ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/terminos-y-condiciones/` },
  robots: { index: true, follow: true },
};

export default function TerminosCondicionesPage() {
  return (
    <div className="wrap max-w-4xl py-12 sm:py-16">
      <h1 className="font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
        Términos y Condiciones de Uso
      </h1>
      <div className="mt-6 space-y-5 text-sm leading-relaxed text-slate-700 sm:text-base">
        <p>
          El acceso y uso de <strong>{SITE_DOMAIN}</strong>, propiedad de <strong>{LEGAL_OWNER.name}</strong> (domiciliado en{" "}
          <strong>{LEGAL_OWNER.address}</strong>, correo{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#0284c7] underline">
            {LEGAL_OWNER.email}
          </a>
          ), implica la aceptación de estos términos de uso.
        </p>
        <h2 className="pt-3 font-display text-xl font-bold text-slate-900">1. Naturaleza Informativa</h2>
        <p>
          Las fichas del buscador de compatibilidad, tablas comparativas, precios orientativos y guías de instalación tienen carácter estrictamente informativo y educativo. Dado que los fabricantes pueden introducir revisiones menores de placa base dentro de una misma serie de portátiles, recomendamos realizar siempre una copia de seguridad completa de tus datos y verificar físicamente las ranuras antes de abrir o modificar tu equipo.
        </p>
        <h2 className="pt-3 font-display text-xl font-bold text-slate-900">2. Propiedad Intelectual y Marcas</h2>
        <p>
          Todos los textos, tablas originales y estructura editorial pertenecen a {SITE_DOMAIN}. Los nombres comerciales y marcas mencionadas (Samsung, Western Digital, WD_BLACK, Kingston, Crucial, Seagate, SanDisk, PlayStation, Xbox, Nintendo, Apple, Lenovo, HP, ASUS, Acer, Dell, entre otros) pertenecen a sus respectivos propietarios y se citan únicamente con fines descriptivos de compatibilidad.
        </p>
        <h2 className="pt-3 font-display text-xl font-bold text-slate-900">3. Enlaces Externos</h2>
        <p>
          {SITE_DOMAIN} no vende productos directamente ni gestiona garantías o envíos. Todas las compras realizadas a través de enlaces salientes se ejecutan directamente en Amazon.es o Amazon.com bajo sus respectivos términos de venta.
        </p>
      </div>
    </div>
  );
}
