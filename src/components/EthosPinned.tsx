"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { animateSectionEditorial } from "@/lib/editorialMotion";
import { ETHOS_PILLARS } from "@/data/greenwood";
import type { LightboxOpenPayload } from "@/components/ImageLightbox";

interface EthosPinnedProps {
  onOpenLightbox: (payload: LightboxOpenPayload) => void;
}

const ETHOS_GALLERY = ETHOS_PILLARS.map((p) => ({
  src: p.image,
  alt: p.caption,
  title: p.title,
  subtitle: `${p.eyebrow} · ${p.coords}`,
}));

export default function EthosPinned({ onOpenLightbox }: EthosPinnedProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activePillar, setActivePillar] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      animateSectionEditorial(sectionRef.current);

      // Animate chapter text blocks on entry
      const chapters = gsap.utils.toArray<HTMLElement>(".ethos-chapter");
      chapters.forEach((chapter, index) => {
        ScrollTrigger.create({
          trigger: chapter,
          start: "top 55%",
          end: "bottom 45%",
          onEnter: () => setActivePillar(index),
          onEnterBack: () => setActivePillar(index),
        });

        gsap.from(chapter, {
          y: 36,
          opacity: 0.25,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: chapter,
            start: "top 80%",
            end: "top 40%",
            scrub: 0.6,
          },
        });
      });

      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        // Subtle scrub zoom on the pinned visual frame
        gsap.fromTo(
          ".ethos-pin-image",
          { scale: 1.12 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });
    },
    { scope: sectionRef }
  );

  const current = ETHOS_PILLARS[activePillar] ?? ETHOS_PILLARS[0];

  const jumpToChapter = (index: number) => {
    setActivePillar(index);
    const el = document.getElementById(`ethos-chapter-${index}`);
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <section
      id="ethos"
      ref={sectionRef}
      className="relative border-t border-white/10 bg-canopy py-24 text-ivory lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Intro */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-12 lg:flex-row lg:items-end">
          <div>
            <p className="editorial-eyebrow font-mono text-xs uppercase tracking-[0.26em] text-gold">
              Philosophy & Sense of Place
            </p>
            <h2 className="mt-4 max-w-3xl font-serif text-4xl font-normal leading-[1.08] sm:text-6xl">
              <span className="editorial-mask block">
                <span className="editorial-line block">
                  Architecture that{" "}
                  <span className="editorial-highlight italic text-gold">
                    <span className="editorial-highlight-clip inline-block">
                      listens
                    </span>
                    <span
                      aria-hidden="true"
                      className="editorial-highlight-rule"
                    />
                  </span>
                </span>
              </span>
              <span className="editorial-mask block">
                <span className="editorial-line block">to the landscape.</span>
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-ivory/75">
            Rather than imposing resort footprints onto fragile ecosystems,
            Greenwood weaves low-slung sanctuaries into Sri Lanka&apos;s natural
            contours.
          </p>
        </div>

        {/* Two-Column Pinned Layout */}
        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          {/* Left: Scrolling Chapters */}
          <div className="space-y-12 lg:col-span-5 lg:space-y-32 lg:py-10">
            {ETHOS_PILLARS.map((pillar, idx) => {
              const isActive = idx === activePillar;
              return (
                <article
                  key={pillar.id}
                  id={`ethos-chapter-${idx}`}
                  onClick={() => setActivePillar(idx)}
                  className={`ethos-chapter cursor-pointer rounded-2xl border p-6 transition-all duration-500 lg:border-0 lg:bg-transparent lg:p-0 ${
                    isActive
                      ? "border-gold/50 bg-canopy-light/50 opacity-100"
                      : "border-white/10 bg-canopy-light/25 opacity-65 hover:opacity-90"
                  }`}
                >
                  <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em]">
                    <span className="text-gold">{pillar.step}</span>
                    <span className="h-px w-8 bg-gold/40" />
                    <span className="text-ivory/80">{pillar.eyebrow}</span>
                  </div>

                  <h3 className="mt-5 font-serif text-3xl font-normal leading-snug text-ivory sm:text-4xl">
                    {pillar.title}
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed text-ivory/75 sm:text-base">
                    {pillar.description}
                  </p>

                  {/* Mobile-only image preview */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenLightbox({
                        items: ETHOS_GALLERY,
                        index: idx,
                        sourceRect: e.currentTarget.getBoundingClientRect(),
                      });
                    }}
                    className="group relative mt-6 block aspect-[16/10] w-full cursor-zoom-in overflow-hidden rounded-xl border border-white/10 text-left lg:hidden"
                    aria-label={`Expand ${pillar.caption}`}
                  >
                    <Image
                      src={pillar.image}
                      alt={pillar.caption}
                      fill
                      sizes="100vw"
                      className="object-cover"
                    />
                    <span className="absolute right-3 top-3 rounded-full border border-white/20 bg-canopy/75 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-ivory backdrop-blur-sm">
                      Expand ↗
                    </span>
                  </button>
                </article>
              );
            })}
          </div>

          {/* Right: Sticky Pinned Frame (Desktop) */}
          <div className="hidden lg:sticky lg:top-28 lg:col-span-7 lg:block">
            <div className="overflow-hidden rounded-3xl border border-white/15 bg-canopy-light/45 p-4 shadow-2xl">
              <button
                type="button"
                onClick={(e) =>
                  onOpenLightbox({
                    items: ETHOS_GALLERY,
                    index: activePillar,
                    sourceRect: e.currentTarget.getBoundingClientRect(),
                  })
                }
                aria-label={`Expand ${current.caption}`}
                className="group relative block aspect-[16/10] w-full cursor-zoom-in overflow-hidden rounded-2xl bg-canopy text-left"
              >
                {ETHOS_PILLARS.map((pillar, idx) => (
                  <div
                    key={pillar.id}
                    className={`absolute inset-0 transition-opacity duration-700 ${
                      idx === activePillar
                        ? "z-10 opacity-100"
                        : "pointer-events-none z-0 opacity-0"
                    }`}
                  >
                    <Image
                      src={pillar.image}
                      alt={pillar.caption}
                      fill
                      sizes="(max-width: 1280px) 55vw, 720px"
                      className="ethos-pin-image object-cover will-change-transform"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-canopy/85 via-transparent to-canopy/20" />
                  </div>
                ))}

                <span className="absolute right-5 top-5 z-20 rounded-full border border-white/25 bg-canopy/75 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ivory opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                  Expand ↗
                </span>

                {/* Frame Overlay Caption */}
                <div className="absolute inset-x-0 bottom-0 z-20 flex items-end justify-between gap-4 p-6">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-gold">
                      {current.coords}
                    </p>
                    <p className="mt-1 font-serif text-xl text-ivory">
                      {current.caption}
                    </p>
                  </div>
                  <span className="rounded-full border border-white/20 bg-canopy/75 px-3.5 py-1 font-mono text-xs text-gold backdrop-blur-sm">
                    {current.step} / 0{ETHOS_PILLARS.length}
                  </span>
                </div>
              </button>

              {/* Interactive Chapter Selector Pills */}
              <div className="mt-4 flex items-center justify-between gap-2 px-1">
                <div className="flex gap-2">
                  {ETHOS_PILLARS.map((pillar, idx) => (
                    <button
                      key={pillar.id}
                      type="button"
                      onClick={() => jumpToChapter(idx)}
                      className={`rounded-full px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] transition-all ${
                        idx === activePillar
                          ? "bg-gold text-canopy font-semibold"
                          : "border border-white/15 text-ivory/75 hover:border-gold/50 hover:text-ivory"
                      }`}
                    >
                      {pillar.step} · {pillar.eyebrow.split(" ")[0]}
                    </button>
                  ))}
                </div>
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ivory/50">
                  Pinned Scroll
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
