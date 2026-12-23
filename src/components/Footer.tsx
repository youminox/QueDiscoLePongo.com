import Link from "next/link";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-800 bg-[#080d16] text-slate-300">
      <div className="wrap py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Link href="/" className="font-display text-xl font-extrabold text-white">
              {SITE_DOMAIN}
            </Link>
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              Guía tecnológica independiente en español especializada en compatibilidad de discos SSD M.2 NVMe, SSD SATA 2.5&quot;, HDD CMR, almacenamiento para consolas (PS5, Xbox, Steam Deck, ROG Ally, Switch), laptops, Mac, carcasas y clonación.
            </p>
            <p className="mt-4 rounded-xl border border-white/10 bg-white/5 p-3 font-mono text-[11px] text-slate-400">
              Participamos en el Programa de Afiliados de Amazon (España: <strong className="text-slate-200">charlielingan-21</strong> · USA/Latam: <strong className="text-slate-200">charlielingan-20</strong>).
            </p>
          </div>

          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#22d3ee]">
              Categorías Principales
            </h3>
            <ul className="mt-3 space-y-2 text-xs">
              {CLUSTERS.slice(0, 4).map((c) => (
                <li key={c.id}>
                  <Link href={`/${c.id}/`} className="hover:text-white">
                    {c.icon} {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#f59e0b]">
              Almacenamiento &amp; Guías
            </h3>
            <ul className="mt-3 space-y-2 text-xs">
              {CLUSTERS.slice(4).map((c) => (
                <li key={c.id}>
                  <Link href={`/${c.id}/`} className="hover:text-white">
                    {c.icon} {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-200">
              Transparencia y Legal
            </h3>
            <ul className="mt-3 space-y-2 text-xs">
              <li><Link href="/buscador/" className="hover:text-white">Buscador de Compatibilidad</Link></li>
              <li><Link href="/guias/" className="hover:text-white">Índice de Guías Activas</Link></li>
              <li><Link href="/sobre-nosotros/" className="hover:text-white">Sobre Nosotros y Metodología</Link></li>
              <li><Link href="/aviso-de-afiliados/" className="hover:text-white">Aviso de Afiliados de Amazon</Link></li>
              <li><Link href="/politica-de-privacidad/" className="hover:text-white">Política de Privacidad</Link></li>
              <li><Link href="/terminos-y-condiciones/" className="hover:text-white">Términos y Condiciones</Link></li>
              <li><Link href="/aviso-legal/" className="hover:text-white">Aviso Legal y Contacto</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {SITE_DOMAIN} · Esta web es Propiedad de{" "}
            <Link
              href="/carlos-eden-lingan-borja/"
              className="font-semibold text-slate-200 underline decoration-[#22d3ee]/60 underline-offset-2 transition-colors hover:text-white"
            >
              CARLOS EDEN LINGAN BORJA
            </Link>
            . Contacto:{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="text-[#22d3ee] hover:underline">
              {LEGAL_OWNER.email}
            </a>
          </p>
          <p className="font-mono text-[11px] text-slate-500">
            Verificación de Hardware · Español (ES / Latam)
          </p>
        </div>
      </div>
    </footer>
  );
}
