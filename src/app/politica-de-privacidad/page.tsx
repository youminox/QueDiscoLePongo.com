import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Política de Privacidad — ${SITE_DOMAIN}`,
  description: `Política de privacidad y tratamiento de datos personales de ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/politica-de-privacidad/` },
  robots: { index: true, follow: true },
};

export default function PoliticaPrivacidadPage() {
  return (
    <div className="wrap max-w-4xl py-12 sm:py-16">
      <h1 className="font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
        Política de Privacidad de {SITE_DOMAIN}
      </h1>
      <div className="mt-6 space-y-5 text-sm leading-relaxed text-slate-700 sm:text-base">
        <p>
          El titular y responsable del tratamiento de datos de <strong>{SITE_DOMAIN}</strong> es{" "}
          <strong>{LEGAL_OWNER.name}</strong>, domiciliado en <strong>{LEGAL_OWNER.address}</strong>, con correo electrónico de contacto{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#0284c7] underline">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>
        <h2 className="pt-3 font-display text-xl font-bold text-slate-900">1. Datos que recopilamos</h2>
        <p>
          La navegación general en {SITE_DOMAIN} no requiere registro ni formularios de datos sensibles. Cuando utilizas nuestro asistente de chat en línea, almacenamos únicamente las consultas enviadas y un identificador anónimo de sesión para responder tus dudas de compatibilidad de discos y mejorar el servicio.
        </p>
        <h2 className="pt-3 font-display text-xl font-bold text-slate-900">2. Cookies, Publicidad y Afiliados</h2>
        <p>
          Este sitio utiliza Google AdSense para mostrar publicidad automatizada y enlaces del Programa de Afiliados de Amazon (Amazon.es y Amazon.com). Estos proveedores pueden utilizar cookies o identificadores locales conforme a sus propias políticas de privacidad. La preferencia local de tienda Amazon se guarda exclusivamente en tu navegador mediante <code>localStorage</code>.
        </p>
        <h2 className="pt-3 font-display text-xl font-bold text-slate-900">3. Derechos del Usuario</h2>
        <p>
          Puedes ejercer tus derechos de acceso, rectificación, cancelación o supresión enviando un correo electrónico a{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#0284c7] underline">
            {LEGAL_OWNER.email}
          </a>{" "}
          indicando el asunto &quot;Privacidad {SITE_DOMAIN}&quot;.
        </p>
      </div>
    </div>
  );
}
