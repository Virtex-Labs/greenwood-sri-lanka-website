"use client";

import { useEffect, useState } from "react";
import { SCROLL_STATIONS } from "@/data/greenwood";

export default function ScrollProgressHud() {
  const [progress, setProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const updateHud = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      setProgress(ratio);

      let current = 0;
      SCROLL_STATIONS.forEach((station, idx) => {
        const el = document.getElementById(station.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.45) {
            current = idx;
          }
        }
      });
      setActiveIndex(current);
    };

    updateHud();
    window.addEventListener("scroll", updateHud, { passive: true });
    window.addEventListener("resize", updateHud);
    return () => {
      window.removeEventListener("scroll", updateHud);
      window.removeEventListener("resize", updateHud);
    };
  }, []);

  const currentStation = SCROLL_STATIONS[activeIndex] ?? SCROLL_STATIONS[0];

  return (
    <aside
      aria-label="Scroll progress and coordinates"
      className="pointer-events-none fixed right-6 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-4 min-[1440px]:flex"
    >
      <div className="pointer-events-auto flex flex-col items-end gap-3 rounded-2xl border border-foreground/10 bg-card/85 px-3.5 py-4 shadow-lg backdrop-blur-md">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold">
          {currentStation.label}
        </span>

        {/* Station Dots */}
        <div className="flex flex-col items-center gap-2.5 py-1">
          {SCROLL_STATIONS.map((station, idx) => {
            const isActive = idx === activeIndex;
            return (
              <a
                key={station.id}
                href={`#${station.id}`}
                title={`${station.label} — ${station.coords}`}
                className="group flex items-center gap-2"
              >
                <span
                  className={`block rounded-full transition-all duration-300 ${
                    isActive
                      ? "h-2.5 w-2.5 bg-gold ring-4 ring-gold/20"
                      : "h-1.5 w-1.5 bg-forest/30 group-hover:bg-forest"
                  }`}
                />
              </a>
            );
          })}
        </div>

        {/* Vertical Progress Track */}
        <div className="h-14 w-0.5 overflow-hidden rounded-full bg-foreground/10">
          <div
            className="w-full rounded-full bg-gold transition-all duration-150"
            style={{ height: `${Math.round(progress * 100)}%` }}
          />
        </div>

        <span className="font-mono text-[9px] tracking-[0.14em] text-muted">
          {Math.round(progress * 100)}%
        </span>
      </div>
    </aside>
  );
}
