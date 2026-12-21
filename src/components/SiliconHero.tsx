"use client";

import Link from "next/link";
import { openChat, selectDeviceInFinder } from "@/lib/chat-constants";

const QUICK_JUMPS = [
  { label: "PS5 / Slim / Pro", category: "Consolas", query: "PS5" },
  { label: "Steam Deck / ROG Ally", category: "Consolas", query: "2230" },
  { label: "Laptops Lenovo / HP / ASUS", category: "Laptops Windows", query: "" },
  { label: "Revivir Laptop HDD", category: "Laptops Windows", query: "Antigua" },
  { label: "MacBook / Mac mini", category: "Apple Mac", query: "" },
  { label: "NAS Synology / QNAP", category: "PC Escritorio, Mini PC y NAS", query: "NAS" },
];

export default function SiliconHero({ publishedCount }: { publishedCount: number }) {
  return (
    <section className="silicon-stage py-14 sm:py-20 lg:py-24">
      <div className="hero-aurora" aria-hidden="true" />
      <div className="hero-grid" aria-hidden="true" />

      <div className="wrap relative z-10 grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/35 bg-cyan-500/10 px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#22d3ee]">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Laboratorio Técnico de Almacenamiento · {publishedCount} Guías Activas
          </span>

          <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.03] tracking-tight text-white sm:text-5xl lg:text-6xl">
            ¿Qué disco SSD o HDD{" "}
            <span className="bg-gradient-to-r from-[#22d3ee] via-[#38bdf8] to-[#fbbf24] bg-clip-text text-transparent">
              le pongo a mi equipo
            </span>{" "}
            sin equivocarme?
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Comprueba al instante qué ranura admite tu laptop, PC de escritorio, Mac, NAS o consola{" "}
            <strong className="text-white">(M.2 NVMe 2280/2230/2242, SATA 2.5&quot; o HDD CMR)</strong>, sus límites físicos de disipador y las mejores ofertas verificadas en Amazon España y USA/Latam.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#buscador" className="btn btn-cyan shine text-sm sm:text-base" data-magnetic>
              Abrir Buscador de Compatibilidad
            </a>
            <button
              type="button"
              onClick={() => openChat()}
              className="btn btn-glass text-sm sm:text-base"
              data-magnetic
            >
              Consultar mi modelo por Chat IA
            </button>
          </div>

          <div className="mt-7">
            <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
              Accesos rápidos por hardware:
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {QUICK_JUMPS.map((j) => (
                <button
                  key={j.label}
                  type="button"
                  onClick={() => selectDeviceInFinder(j.category, j.query)}
                  className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-[11px] font-semibold text-slate-200 transition-colors hover:border-[#06b6d4] hover:bg-cyan-500/15 hover:text-white"
                >
                  {j.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Technical Specs Matrix Card */}
        <div className="rounded-3xl border border-white/15 bg-[#0b1322]/90 p-6 shadow-2xl backdrop-blur-md">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#22d3ee]">
                Matriz Rápida de Interfaces
              </p>
              <p className="font-display text-lg font-extrabold text-white">
                Estándares que debes comprobar
              </p>
            </div>
            <span className="rounded-lg bg-emerald-500/15 px-2.5 py-1 font-mono text-[11px] font-bold text-emerald-300">
              48 Equipos
            </span>
          </div>

          <div className="mt-4 space-y-3 font-mono text-xs">
            {[
              {
                name: "M.2 2280 NVMe PCIe 4.0",
                speed: "Hasta 7.450 MB/s",
                tag: "PC · Laptops · PS5",
                color: "text-[#22d3ee]",
              },
              {
                name: "M.2 2230 / 2242 NVMe",
                speed: "Hasta 7.100 MB/s",
                tag: "Steam Deck · Ally · Surface",
                color: "text-[#a78bfa]",
              },
              {
                name: "SSD SATA III 2.5\" (7 mm)",
                speed: "Hasta 560 MB/s",
                tag: "Revivir Laptops & PS4",
                color: "text-[#34d399]",
              },
              {
                name: "HDD 3.5\" CMR 24/7",
                speed: "4 TB – 20 TB",
                tag: "NAS Synology · CCTV",
                color: "text-[#fbbf24]",
              },
            ].map((row) => (
              <div
                key={row.name}
                className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-3"
              >
                <div>
                  <p className={`font-bold ${row.color}`}>{row.name}</p>
                  <p className="text-[11px] text-slate-400">{row.tag}</p>
                </div>
                <span className="rounded-md bg-white/10 px-2 py-1 text-[11px] font-bold text-white">
                  {row.speed}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-xs">
            <span className="text-slate-400">Samsung · WD · Crucial · Kingston · Seagate</span>
            <Link href="/guias/" className="font-mono font-bold text-[#fbbf24] hover:underline">
              Ver guías →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
