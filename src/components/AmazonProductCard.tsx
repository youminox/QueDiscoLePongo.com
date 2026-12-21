"use client";

import AmazonButton from "@/components/AmazonButton";
import type { AmazonProductRecommendation } from "@/lib/amazon";

export default function AmazonProductCard({
  product,
  compact = false,
}: {
  product: AmazonProductRecommendation;
  compact?: boolean;
}) {
  return (
    <div className="tech-card spot flex flex-col justify-between p-5 sm:p-6">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex rounded-full bg-amber-100 px-3 py-1 font-mono text-[11px] font-bold text-amber-900">
            {product.badge}
          </span>
          <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            Enlace Afiliado Amazon
          </span>
        </div>
        <h3 className={`mt-3 font-display font-extrabold text-slate-900 ${compact ? "text-lg" : "text-xl"}`}>
          {product.title}
        </h3>
        <p className="mt-1.5 text-sm text-slate-600">{product.subtitle}</p>
        <ul className="mt-3.5 space-y-1.5 text-xs text-slate-700 sm:text-sm">
          {product.features.map((f) => (
            <li key={f} className="flex items-start gap-2">
              <span className="mt-0.5 text-[#0284c7] font-bold">✓</span>
              <span>{f}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-5 border-t border-slate-100 pt-4">
        <AmazonButton spec={product} label={product.ctaLabel} compact={compact} />
      </div>
    </div>
  );
}
