"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import AmazonButton from "@/components/AmazonButton";
import { STORAGE_COMPATIBILITY_DB, type StorageCompatibilityEntry } from "@/lib/amazon";
import { openChat, SELECT_DEVICE_EVENT } from "@/lib/chat-constants";

const CATEGORIES = [
  "Todas",
  "Consolas",
  "Laptops Windows",
  "Apple Mac",
  "PC Escritorio, Mini PC y NAS",
] as const;

export default function StorageCompatibilityFinder() {
  const [category, setCategory] = useState<string>("Todas");
  const [brand, setBrand] = useState<string>("Todas");
  const [query, setQuery] = useState<string>("");
  const [selectedId, setSelectedId] = useState<string>(STORAGE_COMPATIBILITY_DB[0].id);

  useEffect(() => {
    const onSelect = (ev: Event) => {
      const detail = (ev as CustomEvent<{ brand?: string; query?: string }>).detail;
      if (detail?.brand) {
        if (CATEGORIES.includes(detail.brand as (typeof CATEGORIES)[number])) {
          setCategory(detail.brand);
          setBrand("Todas");
        } else {
          setCategory("Todas");
          setBrand(detail.brand);
        }
      }
      if (typeof detail?.query === "string") {
        setQuery(detail.query);
      }
    };
    window.addEventListener(SELECT_DEVICE_EVENT, onSelect);
    return () => window.removeEventListener(SELECT_DEVICE_EVENT, onSelect);
  }, []);

  const brands = useMemo(() => {
    const set = new Set<string>(["Todas"]);
    STORAGE_COMPATIBILITY_DB.forEach((d) => {
      if (category === "Todas" || d.category === category) set.add(d.brand);
    });
    return Array.from(set);
  }, [category]);

  const filteredDevices = useMemo(() => {
    const q = query.trim().toLowerCase();
    return STORAGE_COMPATIBILITY_DB.filter((d) => {
      if (category !== "Todas" && d.category !== category) return false;
      if (brand !== "Todas" && d.brand !== brand) return false;
      if (q) {
        const hay = `${d.category} ${d.brand} ${d.line} ${d.modelName} ${d.formFactor} ${d.interfaceBus} ${d.slotsSummary}`.toLowerCase();
        return hay.includes(q);
      }
      return true;
    });
  }, [category, brand, query]);

  const activeDevice: StorageCompatibilityEntry =
    filteredDevices.find((d) => d.id === selectedId) || filteredDevices[0] || STORAGE_COMPATIBILITY_DB[0];

  const resetFilters = () => {
    setCategory("Todas");
    setBrand("Todas");
    setQuery("");
  };

  return (
    <div id="buscador" className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5 sm:p-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <span className="inline-flex rounded-full bg-cyan-100 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-cyan-900">
            Buscador Interactivo de Compatibilidad ({STORAGE_COMPATIBILITY_DB.length} Equipos Verificados)
          </span>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Selecciona tu equipo y descubre qué disco admite exactamente
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Filtra por tipo de dispositivo, marca o busca por modelo/ranura (ej.{" "}
            <strong className="font-mono text-slate-900">PS5</strong>,{" "}
            <strong className="font-mono text-slate-900">IdeaPad</strong>,{" "}
            <strong className="font-mono text-slate-900">2230</strong>,{" "}
            <strong className="font-mono text-slate-900">Mac mini</strong>,{" "}
            <strong className="font-mono text-slate-900">Synology</strong>,{" "}
            <strong className="font-mono text-slate-900">B450</strong>).
          </p>
        </div>
        {(category !== "Todas" || brand !== "Todas" || query) && (
          <button
            type="button"
            onClick={resetFilters}
            className="font-mono text-xs font-semibold text-slate-500 underline hover:text-slate-900"
          >
            Limpiar filtros
          </button>
        )}
      </div>

      {/* Controls Grid */}
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <label className="block">
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-500">
            1. Tipo de Equipo
          </span>
          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setBrand("Todas");
            }}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm font-semibold text-slate-900 focus:border-[#06b6d4] focus:bg-white"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-500">
            2. Marca / Familia
          </span>
          <select
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm font-semibold text-slate-900 focus:border-[#06b6d4] focus:bg-white"
          >
            {brands.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-500">
            3. Buscar Modelo o Interfaz
          </span>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ej: PS5, Nitro 5, ThinkPad, MacBook, NAS..."
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#06b6d4] focus:bg-white"
          />
        </label>
      </div>

      {/* Matching Device Chips */}
      <div className="mt-5">
        <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-500">
          Modelos coincidentes ({filteredDevices.length}):
        </p>
        {filteredDevices.length === 0 ? (
          <div className="mt-2 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
            No encontramos ese código exacto en la lista rápida.{" "}
            <button
              type="button"
              onClick={() => openChat(`¿Qué disco SSD o HDD es compatible con mi equipo ${query}?`)}
              className="font-bold underline"
            >
              Pregúntale al Asesor IA ahora
            </button>{" "}
            y te confirmamos el tipo de ranura y medidas exactas.
          </div>
        ) : (
          <div className="mt-2.5 flex max-h-40 flex-wrap gap-2 overflow-y-auto pr-1">
            {filteredDevices.map((d) => {
              const isSelected = activeDevice.id === d.id;
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setSelectedId(d.id)}
                  className={`rounded-xl border px-3 py-1.5 text-left text-xs font-semibold transition-all ${
                    isSelected
                      ? "border-[#06b6d4] bg-[#080d16] text-[#22d3ee] shadow-sm"
                      : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-400 hover:bg-white"
                  }`}
                >
                  {d.modelName}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Active Hardware Technical Result Panel */}
      <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50/90 p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#080d16] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[#22d3ee]">
                {activeDevice.category}
              </span>
              <span className="rounded-full bg-slate-200 px-2.5 py-0.5 font-mono text-[10px] font-bold text-slate-700">
                {activeDevice.yearsOrGen}
              </span>
            </div>
            <h3 className="mt-2 font-display text-xl font-extrabold text-slate-900 sm:text-2xl">
              {activeDevice.modelName}
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href={`/${activeDevice.recommendedGuideSlug}/`}
              className="rounded-xl border border-[#0284c7] bg-white px-3.5 py-2 font-mono text-xs font-bold text-[#0284c7] hover:bg-[#0284c7] hover:text-white"
            >
              Leer guía completa →
            </Link>
            <button
              type="button"
              onClick={() =>
                openChat(`Tengo un equipo ${activeDevice.modelName}. ¿Qué disco SSD o HDD me recomiendas instalar?`)
              }
              className="rounded-xl bg-[#080d16] px-3.5 py-2 font-mono text-xs font-bold text-[#22d3ee] hover:bg-[#0d1726]"
            >
              Duda específica IA
            </button>
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-white p-3.5">
            <p className="font-mono text-[10px] font-bold uppercase text-slate-400">Factor de Forma</p>
            <p className="mt-1 text-sm font-bold text-slate-900">{activeDevice.formFactor}</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-3.5">
            <p className="font-mono text-[10px] font-bold uppercase text-slate-400">Conexión / Protocolo</p>
            <p className="mt-1 text-sm font-bold text-[#0284c7]">{activeDevice.interfaceBus}</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-3.5">
            <p className="font-mono text-[10px] font-bold uppercase text-slate-400">Ranuras Disponibles</p>
            <p className="mt-1 text-xs font-medium text-slate-700">{activeDevice.slotsSummary}</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-3.5">
            <p className="font-mono text-[10px] font-bold uppercase text-slate-400">Dimensiones / Disipador</p>
            <p className="mt-1 text-xs font-medium text-slate-700">{activeDevice.maxDimensionsMm}</p>
          </div>
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/80 p-4">
            <p className="font-mono text-[11px] font-bold uppercase text-emerald-800">
              ✓ Posibilidades de Ampliación
            </p>
            <p className="mt-1 text-xs leading-relaxed text-emerald-950 sm:text-sm">
              {activeDevice.upgradeCapabilities}
            </p>
          </div>
          <div className="rounded-xl border border-amber-200 bg-amber-50/80 p-4">
            <p className="font-mono text-[11px] font-bold uppercase text-amber-900">
              ⚠ Advertencia de Incompatibilidad
            </p>
            <p className="mt-1 text-xs leading-relaxed text-amber-950 sm:text-sm">
              {activeDevice.incompatibleWarnings}
            </p>
          </div>
        </div>

        {/* 4 Direct Verified Amazon Slots */}
        <div className="mt-5">
          <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Discos y accesorios compatibles verificados en Amazon:
          </p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              activeDevice.recommendations.primaryDrive,
              activeDevice.recommendations.highEndDrive,
              activeDevice.recommendations.accessory,
              activeDevice.recommendations.externalOption,
            ].map((slot) => (
              <div
                key={slot.slotLabel + slot.productName}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
              >
                <div>
                  <span className="inline-block rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-[#0284c7]">
                    {slot.slotLabel}
                  </span>
                  <h4 className="mt-2 font-display text-sm font-extrabold text-slate-900">
                    {slot.productName}
                  </h4>
                  <p className="mt-1 text-xs text-slate-600">{slot.shortNote}</p>
                </div>
                <div className="mt-3 pt-2">
                  <AmazonButton spec={slot} label="Ver en Amazon" compact />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
