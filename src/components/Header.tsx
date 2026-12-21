"use client";

import { useState } from "react";
import Link from "next/link";
import { CLUSTERS, SITE_DOMAIN } from "@/lib/site";
import { openChat } from "@/lib/chat-constants";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#080d16]/95 text-white backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 group">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-[#06b6d4] to-[#0284c7] font-mono text-sm font-extrabold text-[#06101b] shadow-md shadow-cyan-500/20">
            M.2
          </span>
          <div>
            <span className="block font-display text-base font-extrabold tracking-tight text-white group-hover:text-[#22d3ee]">
              {SITE_DOMAIN}
            </span>
            <span className="block font-mono text-[10px] text-slate-400">
              Guía SSD · HDD · Consolas · Laptops
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-5 text-xs font-semibold text-slate-300 lg:flex" aria-label="Principal">
          <Link href="/buscador/" className="text-[#22d3ee] hover:text-white">
            Buscador Compatibilidad
          </Link>
          <Link href="/ssd-nvme-m2/" className="hover:text-white">
            SSD NVMe
          </Link>
          <Link href="/ssd-sata-revivir-pc/" className="hover:text-white">
            SSD SATA
          </Link>
          <Link href="/consolas-ps5-xbox-portatiles/" className="hover:text-white">
            PS5 & Consolas
          </Link>
          <Link href="/discos-compatibles-laptops-pc/" className="hover:text-white">
            Laptops & Mac
          </Link>
          <Link href="/hdd-internos-nas-vigilancia/" className="hover:text-white">
            HDD & NAS
          </Link>
          <Link href="/guias/" className="hover:text-white">
            Todas las Guías
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => openChat()}
            className="hidden rounded-full border border-cyan-400/40 bg-cyan-500/10 px-3.5 py-1.5 font-mono text-[11px] font-bold text-[#22d3ee] hover:bg-cyan-500/20 sm:inline-flex"
          >
            Chat IA
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="rounded-lg border border-white/15 px-3 py-1.5 font-mono text-xs font-bold text-slate-200 lg:hidden"
            aria-label="Abrir menú de navegación"
          >
            {menuOpen ? "Cerrar" : "Menú"}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-white/10 bg-[#0d1726] px-4 py-4 lg:hidden">
          <div className="grid gap-2 text-sm">
            <Link href="/buscador/" onClick={() => setMenuOpen(false)} className="rounded-lg bg-cyan-500/15 px-3 py-2 font-bold text-[#22d3ee]">
              Buscador de Compatibilidad (+48 Equipos)
            </Link>
            {CLUSTERS.map((c) => (
              <Link
                key={c.id}
                href={`/${c.id}/`}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-slate-200 hover:bg-white/5"
              >
                {c.icon} {c.shortName}
              </Link>
            ))}
            <Link href="/guias/" onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-2 text-slate-300 hover:bg-white/5">
              Catálogo Completo de Guías
            </Link>
            <Link href="/sobre-nosotros/" onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-2 text-slate-300 hover:bg-white/5">
              Sobre Nosotros y Metodología
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
