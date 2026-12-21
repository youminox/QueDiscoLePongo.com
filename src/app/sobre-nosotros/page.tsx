import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Sobre Nosotros y Metodología Editorial — ${SITE_DOMAIN}`,
  description: `Conoce cómo el equipo de ${SITE_DOMAIN} verifica compatibilidad física, protocolos PCIe/SATA/CMR y especificaciones reales de discos SSD y HDD.`,
  alternates: { canonical: `${SITE_URL}/sobre-nosotros/` },
  robots: { index: true, follow: true },
};

export default function SobreNosotrosPage() {
  return (
    <div className="wrap max-w-4xl py-12 sm:py-16">
      <span className="eyebrow">Transparencia y Rigor Técnico</span>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
        Sobre {SITE_DOMAIN} y Cómo Evaluamos Cada Disco
      </h1>

      <div className="mt-6 space-y-5 text-base leading-relaxed text-slate-700">
        <p>
          <strong>{SITE_DOMAIN}</strong> es una guía tecnológica independiente en español creada para resolver una duda concreta y costosa: comprar el disco SSD, disco duro HDD, carcasa o adaptador exactamente compatible con tu laptop, computadora de escritorio, Mac, servidor NAS o consola de videojuegos.
        </p>

        <h2 className="pt-4 font-display text-2xl font-extrabold text-slate-900">
          Nuestra Metodología de Verificación Hardware
        </h2>
        <ul className="list-disc space-y-2 pl-6 text-sm sm:text-base">
          <li>
            <strong>Validación física y eléctrica:</strong> Contrastamos manuales de servicio técnico (Hardware Maintenance Manuals de Lenovo, HP, ASUS, Acer, Dell, Apple y Sony) para confirmar factor de forma (M.2 2280, 2242, 2230, SATA 2.5&quot; 7 mm, HDD 3.5&quot;), tipo de muesca (Key M NVMe vs Key B+M SATA) y altura máxima de disipador.
          </li>
          <li>
            <strong>Arquitectura real más allá del marketing:</strong> Evaluamos tipo de memoria NAND (TLC vs QLC), presencia de caché DRAM o HMB, tecnología magnética real en HDD (CMR obligatorio para NAS frente a SMR), durabilidad en TBW y comportamiento térmico sostenido bajo cargas largas.
          </li>
          <li>
            <strong>Independencia comercial:</strong> Ningún fabricante paga por aparecer primero en nuestras tablas. Si un modelo económico sin DRAM o un disco SMR no conviene para un uso determinado, lo advertimos abiertamente.
          </li>
        </ul>

        <h2 className="pt-4 font-display text-2xl font-extrabold text-slate-900">
          Titularidad y Contacto
        </h2>
        <p>
          Este sitio web pertenece a <strong>{LEGAL_OWNER.name}</strong>, domiciliado en <strong>{LEGAL_OWNER.address}</strong>. Para consultas técnicas, correcciones de fichas de compatibilidad o comunicaciones editoriales puedes escribir a{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#0284c7] underline">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>

        <div className="pt-4">
          <Link href="/buscador/" className="btn btn-cyan text-sm">
            Probar el Buscador de Compatibilidad
          </Link>
        </div>
      </div>
    </div>
  );
}
