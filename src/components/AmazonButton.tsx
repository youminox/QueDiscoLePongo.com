"use client";

import { useEffect, useState } from "react";
import {
  buildAmazonUrl,
  detectUserAmazonRegion,
  saveUserAmazonRegion,
  type AmazonLinkSpec,
  type AmazonStoreRegion,
} from "@/lib/amazon";

export default function AmazonButton({
  spec,
  label = "Ver precio en Amazon",
  compact = false,
  className = "",
}: {
  spec: AmazonLinkSpec;
  label?: string;
  compact?: boolean;
  className?: string;
}) {
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  const toggleRegion = () => {
    const next: AmazonStoreRegion = region === "ES" ? "US" : "ES";
    setRegion(next);
    saveUserAmazonRegion(next);
  };

  const href = buildAmazonUrl(spec, region);
  const storeName = region === "ES" ? "Amazon.es" : "Amazon.com";

  return (
    <div className={`inline-flex flex-wrap items-center gap-2 ${className}`}>
      <a
        href={href}
        target="_blank"
        rel="nofollow sponsored noopener noreferrer"
        className={`shine inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#f59e0b] to-[#d97706] font-display font-extrabold text-[#080d16] shadow-md shadow-amber-500/20 transition-transform hover:-translate-y-0.5 ${
          compact ? "px-3.5 py-2 text-xs" : "px-5 py-2.5 text-sm"
        }`}
      >
        <span>{label}</span>
        <span className="rounded bg-black/15 px-1.5 py-0.5 font-mono text-[10px] font-bold">
          {storeName}
        </span>
      </a>
      <button
        type="button"
        onClick={toggleRegion}
        className="rounded-lg border border-slate-300 bg-white px-2 py-1 font-mono text-[10px] font-semibold text-slate-600 hover:border-[#06b6d4] hover:text-slate-900"
        title="Cambiar tienda Amazon entre España (Amazon.es) y USA/Latinoamérica (Amazon.com)"
      >
        {region === "ES" ? "Cambiar a USA/Latam" : "Cambiar a España"}
      </button>
    </div>
  );
}
