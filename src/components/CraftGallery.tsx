"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";
import { animateSectionEditorial } from "@/lib/editorialMotion";
import { CRAFT_FRAMES } from "@/data/greenwood";
import type { LightboxOpenPayload } from "@/components/ImageLightbox";

interface CraftGalleryProps {
  onOpenLightbox: (payload: LightboxOpenPayload) => void;
}

const CRAFT_GALLERY = CRAFT_FRAMES.map((frame) => ({
  src: frame.image,
  alt: frame.detail,
  title: frame.title,
  subtitle: frame.category,
}));

const STATS = [
  { value: "43", countTo: 43, pad: 0, suffix: "", label: "Private Suites & Chalets" },
  { value: "04", countTo: 4, pad: 2, suffix: "", label: "Distinct Sri Lankan Terrains" },
  { value: "6:00 AM", countTo: null, pad: 0, suffix: "", label: "Private Reserve Departures" },
  { value: "100%", countTo: 100, pad: 0, suffix: "%", label: "Locally Sourced Timber & Craft" },
];

export default function CraftGallery({ onOpenLightbox }: CraftGalleryProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      animateSectionEditorial(sectionRef.current);

      // Editorial numeric count-up for key metrics
      gsap.utils.toArray<HTMLElement>(".stat-count").forEach((el) => {
        const target = Number(el.dataset.target ?? "0");
        const pad = Number(el.dataset.pad ?? "0");
        const suffix = el.dataset.suffix ?? "";
        const counter = { val: 0 };

        gsap.to(counter, {
          val: target,
          duration: 1.25,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
          onUpdate: () => {
            const rounded = Math.round(counter.val);
            const formatted =
              pad > 0 ? String(rounded).padStart(pad, "0") : String(rounded);
            el.textContent = `${formatted}${suffix}`;
          },
        });
      });

      // Clip-path & image settle reveal
      gsap.utils.toArray<HTMLElement>(".craft-card").forEach((card) => {
        const img = card.querySelector(".craft-img");
        gsap.from(card, {
          y: 44,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            once: true,
          },
        });

        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.15 },
            {
              scale: 1.02,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }
      });

      // Opposing vertical parallax between staggered columns on desktop
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.to(".craft-col-left", {
          yPercent: -6,
          ease: "none",
          scrollTrigger: {
            trigger: ".craft-grid",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });

        gsap.to(".craft-col-right", {
          yPercent: 7,
          ease: "none",
          scrollTrigger: {
            trigger: ".craft-grid",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  const leftFrames = CRAFT_FRAMES.filter((_, i) => i % 2 === 0);
  const rightFrames = CRAFT_FRAMES.filter((_, i) => i % 2 === 1);

  return (
    <section
      id="craft"
      ref={sectionRef}
      className="relative border-t border-foreground/10 bg-background py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Heading */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="editorial-eyebrow font-mono text-xs uppercase tracking-[0.25em] text-gold">
              Materiality & Atmosphere
            </p>
            <h2 className="mt-4 font-serif text-4xl font-normal leading-[1.08] text-forest sm:text-6xl">
              <span className="editorial-mask block">
                <span className="editorial-line block">
                  Shaped by hand, framed
                </span>
              </span>
              <span className="editorial-mask block">
                <span className="editorial-line block">
                  for{" "}
                  <span className="editorial-highlight italic text-gold">
                    <span className="editorial-highlight-clip inline-block">
                      tropical light
                    </span>
                    <span
                      aria-hidden="true"
                      className="editorial-highlight-rule"
                    />
                  </span>
                  .
                </span>
              </span>
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-muted lg:col-span-5 lg:text-base">
            Every threshold—from louver-shuttered suites to palm-fringed pools
            and open-air salons—is proportioned to slow the pace of arrival.
          </p>
        </div>

        {/* Opposing-Speed Two-Column Parallax Gallery */}
        <div className="craft-grid mt-16 grid gap-10 md:grid-cols-2 md:gap-12 lg:gap-16">
          {/* Left Column */}
          <div className="craft-col-left space-y-12 md:space-y-16">
            {leftFrames.map((frame) => {
              const galleryIndex = CRAFT_FRAMES.findIndex(
                (f) => f.id === frame.id
              );
              return (
                <article key={frame.id} className="craft-card group">
                  <button
                    type="button"
                    onClick={(e) =>
                      onOpenLightbox({
                        items: CRAFT_GALLERY,
                        index: Math.max(0, galleryIndex),
                        sourceRect: e.currentTarget.getBoundingClientRect(),
                      })
                    }
                    aria-label={`Expand ${frame.title}`}
                    className={`relative block ${frame.aspect} w-full cursor-zoom-in overflow-hidden rounded-3xl border border-foreground/10 bg-sand text-left shadow-sm`}
                  >
                    <Image
                      src={frame.image}
                      alt={frame.title}
                      fill
                      sizes="(max-width: 767px) 100vw, 45vw"
                      className="craft-img object-cover will-change-transform"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-canopy/45 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    <span className="absolute right-4 top-4 rounded-full border border-white/25 bg-canopy/75 px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-ivory opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                      Expand ↗
                    </span>
                  </button>
                  <div className="mt-5 flex items-baseline justify-between gap-4">
                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold">
                        {frame.category}
                      </span>
                      <h3 className="mt-1.5 font-serif text-2xl font-medium text-forest sm:text-3xl">
                        {frame.title}
                      </h3>
                      <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
                        {frame.detail}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Right Column (Staggered downward offset) */}
          <div className="craft-col-right space-y-12 md:mt-20 md:space-y-16">
            {rightFrames.map((frame) => {
              const galleryIndex = CRAFT_FRAMES.findIndex(
                (f) => f.id === frame.id
              );
              return (
                <article key={frame.id} className="craft-card group">
                  <button
                    type="button"
                    onClick={(e) =>
                      onOpenLightbox({
                        items: CRAFT_GALLERY,
                        index: Math.max(0, galleryIndex),
                        sourceRect: e.currentTarget.getBoundingClientRect(),
                      })
                    }
                    aria-label={`Expand ${frame.title}`}
                    className={`relative block ${frame.aspect} w-full cursor-zoom-in overflow-hidden rounded-3xl border border-foreground/10 bg-sand text-left shadow-sm`}
                  >
                    <Image
                      src={frame.image}
                      alt={frame.title}
                      fill
                      sizes="(max-width: 767px) 100vw, 45vw"
                      className="craft-img object-cover will-change-transform"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-canopy/45 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    <span className="absolute right-4 top-4 rounded-full border border-white/25 bg-canopy/75 px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-ivory opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                      Expand ↗
                    </span>
                  </button>
                  <div className="mt-5">
                    <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold">
                      {frame.category}
                    </span>
                    <h3 className="mt-1.5 font-serif text-2xl font-medium text-forest sm:text-3xl">
                      {frame.title}
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
                      {frame.detail}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Key Numbers Band */}
        <div className="mt-24 grid grid-cols-2 gap-8 border-y border-foreground/10 py-12 lg:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label}>
              {stat.countTo !== null ? (
                <p
                  className="stat-count font-serif text-4xl font-normal text-forest sm:text-5xl"
                  data-target={stat.countTo}
                  data-pad={stat.pad}
                  data-suffix={stat.suffix}
                >
                  {stat.value}
                </p>
              ) : (
                <p className="font-serif text-4xl font-normal text-forest sm:text-5xl">
                  {stat.value}
                </p>
              )}
              <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
