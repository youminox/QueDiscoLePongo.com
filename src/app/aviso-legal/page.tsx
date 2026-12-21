import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Aviso Legal y Contacto — ${SITE_DOMAIN}`,
  description: `Datos identificativos del titular y canales oficiales de contacto de ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/aviso-legal/` },
  robots: { index: true, follow: true },
};

export default function AvisoLegalPage() {
  return (
    <div className="wrap max-w-4xl py-12 sm:py-16">
      <h1 className="font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
        Aviso Legal y Contacto
      </h1>
      <div className="mt-6 space-y-5 text-sm leading-relaxed text-slate-700 sm:text-base">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#0284c7]">
            Datos del Titular
          </p>
          <ul className="mt-3 space-y-2 text-sm text-slate-800">
            <li><strong>Sitio web:</strong> {SITE_DOMAIN} ({SITE_URL})</li>
            <li><strong>Titular responsable:</strong> {LEGAL_OWNER.name}</li>
            <li><strong>Domicilio:</strong> {LEGAL_OWNER.address}</li>
            <li>
              <strong>Correo electrónico de contacto:</strong>{" "}
              <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#0284c7] underline">
                {LEGAL_OWNER.email}
              </a>
            </li>
          </ul>
        </div>
        <p>
          {SITE_DOMAIN} es un medio editorial independiente en español centrado en la divulgación técnica sobre soluciones de almacenamiento SSD, HDD, compatibilidad hardware y migración de datos. No existe relación societaria directa con las marcas de hardware analizadas ni con Amazon, más allá de la participación en el Programa de Afiliados de Amazon.
        </p>
      </div>
    </div>
  );
}
