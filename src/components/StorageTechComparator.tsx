"use client";

import { useState } from "react";
import Link from "next/link";

const TECH_PROFILES = [
  {
    id: "nvme",
    label: "SSD M.2 NVMe",
    badge: "PCIe 4.0 / 5.0",
    seqSpeed: "5.000 – 14.500 MB/s",
    barPct: 100,
    bootTime: "8 – 12 segundos",
    idealFor: "PC gaming moderno, laptops desde 2019, PS5/Slim/Pro, Steam Deck (2230) y edición de vídeo 4K/8K.",
    connector: "Ranura M.2 Key M (1 muesca) · 2280 / 2242 / 2230",
    pricePerTb: "~60 – 105 € / USD por TB",
    warning: "Comprueba siempre si tu placa admite NVMe PCIe o solo M.2 SATA (2 muescas B+M).",
    guideSlug: "/ssd-nvme-m2/",
  },
  {
    id: "sata",
    label: "SSD SATA 2.5\"",
    badge: "SATA III 6 Gbps",
    seqSpeed: "520 – 560 MB/s",
    barPct: 38,
    bootTime: "13 – 18 segundos",
    idealFor: "Revivir laptops y PCs antiguos (2010–2019), PS4/PS4 Pro y bahías secundarias de escritorio.",
    connector: "Conector plano SATA datos + alimentación (grosor 7 mm)",
    pricePerTb: "~55 – 85 € / USD por TB",
    warning: "Si tienes un equipo muy viejo, evita SSDs baratos sin DRAM si trabajas con archivos muy pesados; prioriza 870 EVO o MX500.",
    guideSlug: "/ssd-sata-revivir-pc/",
  },
  {
    id: "hdd",
    label: "HDD 3.5\" CMR",
    badge: "Almacenamiento Masivo",
    seqSpeed: "160 – 260 MB/s",
    barPct: 18,
    bootTime: "No recomendado para SO",
    idealFor: "Servidores NAS Synology/QNAP 24/7, bibliotecas Plex, copias de seguridad masivas (4 TB–20 TB) y cámaras CCTV.",
    connector: "SATA III + alimentación 12V (no funciona solo con cable USB pasivo)",
    pricePerTb: "~20 – 32 € / USD por TB",
    warning: "Jamás mezcles discos SMR dentro de un RAID o NAS; exige siempre tecnología CMR (WD Red Plus, Seagate IronWolf).",
    guideSlug: "/hdd-internos-nas-vigilancia/",
  },
  {
    id: "external",
    label: "SSD Externo USB-C",
    badge: "10 – 40 Gbps",
    seqSpeed: "1.050 – 3.800 MB/s",
    barPct: 68,
    bootTime: "Plug & Play multiplataforma",
    idealFor: "MacBook / Mac mini Apple Silicon, iPhone 15/16 Pro ProRes, edición portátil y copias rápidas sin abrir el equipo.",
    connector: "USB-C (USB 3.2 Gen 2 10Gbps o USB4/Thunderbolt 40Gbps)",
    pricePerTb: "~75 – 120 € / USD por TB",
    warning: "Los Mac Apple Silicon limitan discos USB 3.2 Gen 2x2 (20 Gbps) a 10 Gbps; para superar 3.000 MB/s usa carcasa USB4.",
    guideSlug: "/ssd-y-discos-externos/",
  },
];

export default function StorageTechComparator() {
  const [activeId, setActiveId] = useState("nvme");
  const current = TECH_PROFILES.find((t) => t.id === activeId) || TECH_PROFILES[0];

  return (
    <div className="rounded-3xl border border-slate-800 bg-[#0b1322] p-6 text-white shadow-2xl sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#22d3ee]">
            Comparador Interactivo de Tecnologías
          </span>
          <h3 className="mt-1 font-display text-2xl font-extrabold text-white">
            NVMe vs SATA 2.5&quot; vs HDD CMR vs Externo USB-C
          </h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {TECH_PROFILES.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveId(t.id)}
              className={`rounded-full px-3.5 py-1.5 font-mono text-xs font-bold transition-all ${
                t.id === activeId
                  ? "bg-[#06b6d4] text-[#06101b]"
                  : "border border-white/15 bg-white/5 text-slate-300 hover:bg-white/10"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-cyan-500/20 px-2.5 py-1 font-mono text-xs font-bold text-[#22d3ee]">
              {current.badge}
            </span>
            <span className="font-mono text-xs text-slate-400">{current.pricePerTb}</span>
          </div>

          <p className="mt-4 font-mono text-xs uppercase text-slate-400">Velocidad Secuencial Real</p>
          <p className="mt-1 font-display text-3xl font-extrabold text-white">{current.seqSpeed}</p>
          <div className="mt-2.5 h-3 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#06b6d4] to-[#fbbf24] transition-all duration-500"
              style={{ width: `${current.barPct}%` }}
            />
          </div>

          <p className="mt-5 text-sm leading-relaxed text-slate-300">
            <strong className="text-white">Ideal para:</strong> {current.idealFor}
          </p>
          <p className="mt-3 rounded-xl border border-amber-400/25 bg-amber-500/10 p-3.5 text-xs text-amber-200">
            <strong>Clave de compatibilidad:</strong> {current.warning}
          </p>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-5">
          <div className="space-y-4 text-sm">
            <div>
              <p className="font-mono text-[10px] uppercase text-slate-400">Conector / Formato</p>
              <p className="mt-1 font-semibold text-white">{current.connector}</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase text-slate-400">Arranque de Sistema</p>
              <p className="mt-1 font-semibold text-emerald-300">{current.bootTime}</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase text-slate-400">Costo Orientativo por TB</p>
              <p className="mt-1 font-semibold text-[#fbbf24]">{current.pricePerTb}</p>
            </div>
          </div>
          <Link
            href={current.guideSlug}
            className="mt-6 inline-flex items-center justify-center rounded-xl bg-white/10 px-4 py-2.5 font-mono text-xs font-bold text-[#22d3ee] hover:bg-white/20"
          >
            Explorar guías de {current.label} →
          </Link>
        </div>
      </div>
    </div>
  );
}
