"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function ClientEffects() {
  const pathname = usePathname();

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          }
        },
        { rootMargin: "0px 0px -40px 0px", threshold: 0.05 }
      );
      els.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.98) {
          el.classList.add("is-visible");
        } else {
          io.observe(el);
        }
      });

      const spots = Array.from(document.querySelectorAll<HTMLElement>(".spot"));
      const onPointerMove = (e: PointerEvent) => {
        const el = e.currentTarget as HTMLElement;
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
      };
      spots.forEach((s) => s.addEventListener("pointermove", onPointerMove));

      return () => {
        io.disconnect();
        spots.forEach((s) => s.removeEventListener("pointermove", onPointerMove));
      };
    } else {
      els.forEach((el) => el.classList.add("is-visible"));
    }
  }, [pathname]);

  return null;
}
