import type { Metadata } from "next";
import { AMAZON_TAG_ES, AMAZON_TAG_US } from "@/lib/amazon";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Aviso de Afiliados de Amazon — ${SITE_DOMAIN}`,
  description: `Información oficial sobre la participación de ${SITE_DOMAIN} en el Programa de Afiliados de Amazon España y USA/Latinoamérica.`,
  alternates: { canonical: `${SITE_URL}/aviso-de-afiliados/` },
  robots: { index: true, follow: true },
};

export default function AvisoAfiliadosPage() {
  return (
    <div className="wrap max-w-4xl py-12 sm:py-16">
      <h1 className="font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
        Aviso de Afiliados de Amazon
      </h1>
      <div className="mt-6 space-y-5 text-sm leading-relaxed text-slate-700 sm:text-base">
        <p className="rounded-2xl border border-amber-200 bg-amber-50 p-5 font-medium text-amber-950">
          En calidad de Afiliado de Amazon, <strong>{SITE_DOMAIN}</strong> (titularidad de{" "}
          <strong>{LEGAL_OWNER.name}</strong>, Lima, Perú) obtiene ingresos por las compras adscritas que cumplen los requisitos aplicables.
        </p>
        <p>
          Este sitio web participa en el Programa de Afiliados de Amazon EU (<strong>Amazon.es</strong>, identificador de rastreo <code>{AMAZON_TAG_ES}</code>) y en Amazon Services LLC Associates Program (<strong>Amazon.com</strong>, identificador de rastreo <code>{AMAZON_TAG_US}</code>), diseñados para ofrecer a sitios web un medio para obtener comisiones por publicidad mediante enlaces hacia Amazon.
        </p>
        <p>
          Hacer clic en nuestros enlaces marcados con <code>rel=&quot;nofollow sponsored&quot;</code> no incrementa en absoluto el precio final que pagas en Amazon. Los precios, disponibilidad y condiciones de envío que aparecen en nuestras guías son orientativos y pueden variar en cualquier momento en la plataforma de Amazon.
        </p>
        <p>
          Amazon y el logotipo de Amazon son marcas comerciales de Amazon.com, Inc. o de sus sociedades filiales. Para consultas escribe a{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#0284c7] underline">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
