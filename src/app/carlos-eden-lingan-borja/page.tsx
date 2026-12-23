import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

const PAGE_URL = `${SITE_URL}/carlos-eden-lingan-borja/`;

export const metadata: Metadata = {
  title: `Carlos Eden Lingan Borja (Charlie Lingan) — Titular de ${SITE_DOMAIN}`,
  description:
    "Página oficial de titularidad y transparencia editorial de QueDiscoLePongo.com, proyecto propiedad de Carlos Eden Lingan Borja (Charlie Lingan).",
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: {
    type: "profile",
    url: PAGE_URL,
    title: `Carlos Eden Lingan Borja — Propietario de ${SITE_DOMAIN}`,
    description:
      "Identidad del propietario legal, propósito técnico en almacenamiento SSD/HDD, trayectoria empresarial y contacto oficial de QueDiscoLePongo.com.",
  },
};

export default function CarlosEdenLinganBorjaPage() {
  const profileSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${PAGE_URL}#profilepage`,
    url: PAGE_URL,
    name: `Titularidad y Dirección Editorial de ${SITE_DOMAIN} — Carlos Eden Lingan Borja`,
    inLanguage: "es",
    isPartOf: {
      "@type": "WebSite",
      name: SITE_DOMAIN,
      url: `${SITE_URL}/`,
    },
    mainEntity: {
      "@type": "Person",
      "@id": `${PAGE_URL}#person`,
      name: "Carlos Eden Lingan Borja",
      alternateName: "Charlie Lingan",
      email: "info@charlielingan.com",
      url: "https://charlielingan.com",
      sameAs: ["https://charlielingan.com"],
      jobTitle: "Fundador, Propietario Legal y Director Editorial",
      worksFor: {
        "@type": "Organization",
        name: SITE_DOMAIN,
        url: `${SITE_URL}/`,
      },
      knowsAbout: [
        "Compatibilidad de discos SSD M.2 NVMe y SATA",
        "Ampliación de almacenamiento en laptops, PC, Mac y consolas",
        "Discos duros HDD CMR para NAS y copias de seguridad",
        "Carcasas USB-C, USB4 y migración de sistemas",
      ],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema) }}
      />

      {/* Silicon Lab Dark Hero Stage */}
      <section className="silicon-stage border-b border-slate-800">
        <div className="hero-aurora" aria-hidden="true" />
        <div className="hero-grid" aria-hidden="true" />
        <div className="wrap py-14 sm:py-20">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#22d3ee]/30 bg-[#22d3ee]/10 px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-[#22d3ee]">
              Transparencia Editorial · E-E-A-T · {SITE_DOMAIN}
            </span>
            <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Carlos Eden Lingan Borja{" "}
              <span className="text-[#22d3ee]">(Charlie Lingan)</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Fundador, titular legal y director editorial responsable de{" "}
              <strong className="text-white">{SITE_DOMAIN}</strong>, guía tecnológica en
              español dedicada a la compatibilidad precisa de unidades SSD M.2 NVMe, SSD SATA
              de 2.5&quot;, discos HDD CMR, carcasas externas y ampliaciones para laptops, PC,
              Mac y consolas.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 font-mono text-xs text-slate-300">
              <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5">
                Propietario: <strong className="text-white">CARLOS EDEN LINGAN BORJA</strong>
              </span>
              <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5">
                Contacto: <strong className="text-[#22d3ee]">info@charlielingan.com</strong>
              </span>
              <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5">
                Sede operativa: <strong className="text-white">{LEGAL_OWNER.address}</strong>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Layout Variant 2: Asymmetric Editorial Column + Credentials Rail */}
      <div className="wrap py-12 sm:py-16">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Primary Column */}
          <div className="space-y-8 lg:col-span-7">
            <section className="tech-card p-6 sm:p-8">
              <span className="eyebrow">Propósito en Almacenamiento y Hardware</span>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Por qué creamos QueDiscoLePongo.com para elegir discos SSD y HDD sin errores
              </h2>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-700 sm:text-base">
                <p>
                  Actualizar el almacenamiento de una computadora o consola suele generar dudas
                  técnicas costosas: confundir un SSD M.2 NVMe Key M con un M.2 SATA Key B+M,
                  comprar una unidad 2280 para una consola portátil que solo admite formato 2230,
                  instalar un disipador demasiado alto en una PS5 o colocar un disco mecánico SMR
                  dentro de un servidor NAS donde se exige grabación magnética CMR.
                </p>
                <p>
                  QueDiscoLePongo.com nació precisamente para resolver esas incompatibilidades
                  antes de pasar por caja. Cada matriz de equipos, buscador y guía de clonación se
                  documenta cruzando manuales técnicos de fabricantes de laptops, placas base,
                  equipos Mac, consolas PlayStation, Xbox, Steam Deck y Nintendo Switch, con el
                  objetivo de ofrecer datos claros, análisis honestos y recomendaciones prácticas
                  que ahorran tiempo, devoluciones y dinero a cada lector.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/buscador/" className="btn btn-cyan text-sm">
                  Abrir Buscador de Compatibilidad
                </Link>
                <Link
                  href="/sobre-nosotros/"
                  className="inline-flex items-center rounded-full border border-slate-300 bg-white px-5 py-2.5 font-display text-sm font-bold text-slate-800 transition-colors hover:border-[#06b6d4] hover:text-[#0284c7]"
                >
                  Ver Metodología Técnica
                </Link>
              </div>
            </section>

            <section className="tech-card p-6 sm:p-8">
              <span className="eyebrow">Responsabilidad Legal y Estándares Editoriales</span>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Titularidad legal y dirección técnica de QueDiscoLePongo.com
              </h2>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-700 sm:text-base">
                <p>
                  De manera clara y verificable, el portal <strong>quediscolepongo.com</strong> es
                  propiedad de{" "}
                  <strong>
                    CARLOS EDEN LINGAN BORJA, más conocido como Charlie Lingan
                  </strong>
                  , quien asume los roles de fundador, propietario legal y director editorial
                  responsable de la línea técnica, la verificación de especificaciones y la
                  gestión íntegra del dominio.
                </p>
                <p>
                  Esta página de identidad pública garantiza el cumplimiento transparente frente a
                  las políticas de <strong>Google AdSense</strong>, el{" "}
                  <strong>Acuerdo Operativo de Amazon Afiliados</strong> (Amazon Associates
                  Operating Agreement) y las directrices <strong>E-E-A-T</strong> (Experiencia,
                  Conocimiento, Autoridad y Confianza) de Google. Las fichas de discos y enlaces
                  hacia Amazon.es o Amazon.com se señalan explícitamente y nunca alteran nuestro
                  criterio sobre durabilidad TBW, controladoras, memoria TLC/QLC ni refrigeración.
                </p>
              </div>
            </section>
          </div>

          {/* Right Rail: Credentials & Trajectory */}
          <aside className="space-y-8 lg:col-span-5">
            <section className="rounded-[20px] border border-slate-800 bg-[#0d1726] p-6 text-slate-200 shadow-lg sm:p-8">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-widest text-[#f59e0b]">
                Credenciales Profesionales
              </span>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-white">
                Recorrido empresarial de Charlie Lingan detrás de QueDiscoLePongo.com
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                Además de liderar publicaciones especializadas en tecnología de consumo y
                almacenamiento, Charlie Lingan es un emprendedor digital y constructor de marcas
                consolidadas con experiencia práctica en estrategia web, operación comercial y
                desarrollo de proyectos digitales propios.
              </p>

              <div className="mt-6 space-y-3">
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#22d3ee]">
                  Referencias de trayectoria empresarial
                </p>
                <div className="grid gap-3">
                  <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                    <p className="font-display text-base font-bold text-white">You Minox</p>
                    <p className="mt-0.5 text-xs text-slate-400">
                      Iniciativa vinculada a medios digitales, proyectos editoriales y crecimiento
                      de marcas en línea.
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                    <p className="font-display text-base font-bold text-white">Venzzio</p>
                    <p className="mt-0.5 text-xs text-slate-400">
                      Marca empresarial desarrollada dentro del portafolio de emprendimientos de
                      Charlie Lingan.
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                    <p className="font-display text-base font-bold text-white">Proflimsa</p>
                    <p className="mt-0.5 text-xs text-slate-400">
                      Referencia operativa en consolidación de negocio, gestión comercial y
                      posicionamiento de marca.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <section className="tech-card border-[#06b6d4]/30 bg-gradient-to-br from-white to-cyan-50/50 p-6 sm:p-8">
              <span className="eyebrow">Perfil Oficial del Fundador</span>
              <h2 className="mt-2 font-display text-xl font-extrabold text-slate-900 sm:text-2xl">
                Referencia web oficial del fundador de QueDiscoLePongo.com
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">
                Si deseas validar la trayectoria completa del propietario, explorar otros
                proyectos activos de su ecosistema digital o revisar su biografía actualizada,
                puedes visitar directamente{" "}
                <a
                  href="https://charlielingan.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#0284c7] underline decoration-[#06b6d4] decoration-2 underline-offset-2 hover:text-[#080d16]"
                >
                  charlielingan.com
                </a>
                , donde centraliza su trabajo como fundador y creador de activos web.
              </p>
            </section>
          </aside>
        </div>

        {/* Full-Width Direct Contact Band */}
        <section className="mt-10 rounded-[22px] border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <div className="grid items-center gap-6 md:grid-cols-12">
            <div className="md:col-span-8">
              <span className="eyebrow">Canal Directo con la Dirección</span>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Contacto directo para correcciones de hardware y consultas sobre QueDiscoLePongo.com
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
                Si detectas una revisión reciente en la placa base de un portátil, deseas sugerir
                la ficha de compatibilidad de una consola o modelo concreto, o tienes una
                consulta editorial o comercial relacionada con QueDiscoLePongo.com, puedes
                escribir directamente a la dirección oficial del titular.
              </p>
            </div>
            <div className="flex flex-col items-start gap-3 md:col-span-4 md:items-end">
              <a
                href="mailto:info@charlielingan.com"
                className="btn btn-amber text-sm"
              >
                info@charlielingan.com
              </a>
              <span className="font-mono text-[11px] text-slate-500">
                Atención directa · {LEGAL_OWNER.name}
              </span>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
