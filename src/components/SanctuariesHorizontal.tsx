"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";
import { animateSectionEditorial } from "@/lib/editorialMotion";
import { SANCTUARIES, type SanctuaryItem } from "@/data/greenwood";
import type { LightboxOpenPayload } from "@/components/ImageLightbox";

interface SanctuariesHorizontalProps {
  onInspectSanctuary: (sanctuary: SanctuaryItem) => void;
  onOpenInquiry: (sanctuaryName: string) => void;
  onOpenLightbox: (payload: LightboxOpenPayload) => void;
}

const SANCTUARY_GALLERY = SANCTUARIES.map((item) => ({
  src: item.image,
  alt: item.tagline,
  title: item.name,
  subtitle: `${item.region} · ${item.coords}`,
  imageClass:
    item.id === "kandy"
      ? "scale-[1.16] origin-top-left object-[40%_25%]"
      : item.imagePosition,
}));

export default function SanctuariesHorizontal({
  onInspectSanctuary,
  onOpenInquiry,
  onOpenLightbox,
}: SanctuariesHorizontalProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinWrapRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      animateSectionEditorial(sectionRef.current);

      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const track = trackRef.current;
        const viewport = viewportRef.current;
        if (!track || !viewport) return;

        const getScrollDistance = () =>
          Math.max(0, track.scrollWidth - viewport.clientWidth);

        const horizontalTween = gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: pinWrapRef.current,
            start: "top top",
            end: () => `+=${getScrollDistance() + 240}`,
            pin: true,
            scrub: 0.9,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });

        // Inner horizontal image parallax linked to horizontal containerAnimation
        gsap.utils.toArray<HTMLElement>(".sanctuary-parallax-img").forEach((img) => {
          gsap.fromTo(
            img,
            { xPercent: -6, scale: 1.12 },
            {
              xPercent: 6,
              scale: 1.12,
              ease: "none",
              scrollTrigger: {
                trigger: img.closest(".sanctuary-slide"),
                containerAnimation: horizontalTween,
                start: "left right",
                end: "right left",
                scrub: true,
              },
            }
          );
        });
      });

      // Mobile / reduced-motion gentle vertical card entrance
      mm.add("(max-width: 1023px)", () => {
        gsap.utils.toArray<HTMLElement>(".sanctuary-slide").forEach((card) => {
          gsap.from(card, {
            y: 36,
            opacity: 0,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              once: true,
            },
          });
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="sanctuaries"
      ref={sectionRef}
      className="relative border-t border-foreground/10 bg-sand/75 bg-grain text-foreground"
    >
      <div
        ref={pinWrapRef}
        className="flex flex-col justify-center overflow-hidden py-16 lg:min-h-screen lg:pt-20 lg:pb-8"
      >
        {/* Header */}
        <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <p className="editorial-eyebrow font-mono text-xs uppercase tracking-[0.25em] text-gold">
                The Collection · 04 Destinations
              </p>
              <h2 className="mt-2 font-serif text-4xl font-normal leading-tight text-forest sm:text-5xl">
                <span className="editorial-mask block">
                  <span className="editorial-line block">
                    Four terrains, one{" "}
                    <span className="editorial-highlight italic text-gold">
                      <span className="editorial-highlight-clip inline-block">
                        quiet rhythm
                      </span>
                      <span
                        aria-hidden="true"
                        className="editorial-highlight-rule"
                      />
                    </span>
                  </span>
                </span>
              </h2>
            </div>

            <div className="flex items-center gap-4">
              <p className="max-w-xs text-sm leading-relaxed text-muted">
                Scroll smoothly across Sri Lanka&apos;s dry-zone reserves,
                monoliths, highlands, and southern coast.
              </p>
              <span className="hidden rounded-full border border-foreground/15 bg-card/85 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-forest lg:inline-flex">
                Horizontal Scroll →
              </span>
            </div>
          </div>
        </div>

        {/* Horizontal Track Viewport */}
        <div
          ref={viewportRef}
          className="mx-auto mt-8 w-full max-w-7xl overflow-visible px-6 lg:mt-7 lg:px-10"
        >
          <div
            ref={trackRef}
            className="grid gap-8 lg:flex lg:w-max lg:gap-8 lg:pr-16"
          >
            {SANCTUARIES.map((item, idx) => (
              <article
                key={item.id}
                className="sanctuary-slide group flex flex-col justify-between overflow-hidden rounded-3xl border border-foreground/10 bg-card shadow-sm transition-colors duration-300 hover:border-gold/60 lg:w-[580px] lg:shrink-0"
              >
                {/* Landscape Image Frame with Inner Parallax */}
                <button
                  type="button"
                  onClick={(e) =>
                    onOpenLightbox({
                      items: SANCTUARY_GALLERY,
                      index: idx,
                      sourceRect: e.currentTarget.getBoundingClientRect(),
                    })
                  }
                  aria-label={`Expand ${item.name} photograph`}
                  className="relative block aspect-[16/10] w-full cursor-zoom-in overflow-hidden bg-canopy text-left lg:aspect-auto lg:h-[260px] xl:h-[290px]"
                >
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(max-width: 1023px) 100vw, 580px"
                    className={`sanctuary-parallax-img object-cover transition-transform duration-700 group-hover:scale-105 ${
                      item.imagePosition ?? "object-center"
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-canopy/75 via-transparent to-canopy/15" />

                  {/* Top Badges */}
                  <div className="absolute inset-x-5 top-4 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em]">
                    <span className="rounded-full bg-canopy/85 px-3.5 py-1 text-ivory backdrop-blur-sm">
                      {item.index} · {item.region}
                    </span>
                    <span className="rounded-full bg-card/90 px-3 py-1 text-forest backdrop-blur-sm">
                      {item.suites}
                    </span>
                  </div>

                  {/* Bottom Coordinates & Expand Cue */}
                  <div className="absolute inset-x-5 bottom-3.5 flex items-center justify-between font-mono text-[11px] tracking-[0.18em]">
                    <span className="text-gold">
                      {item.coords} · Elev. {item.elevation}
                    </span>
                    <span className="rounded-full border border-white/25 bg-canopy/75 px-3 py-1 text-[10px] uppercase text-ivory opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                      Expand ↗
                    </span>
                  </div>
                </button>

                {/* Card Content */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-serif text-2xl font-medium text-forest sm:text-3xl">
                      {item.name}
                    </h3>
                    <p className="mt-1.5 font-serif text-base italic text-gold sm:text-lg">
                      {item.tagline}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-foreground/10 pt-4">
                    <button
                      type="button"
                      onClick={() => onInspectSanctuary(item)}
                      className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-forest transition-colors hover:text-gold"
                    >
                      Inspect Sanctuary <span aria-hidden="true">→</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onOpenInquiry(item.name)}
                      className="rounded-full border border-forest/20 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-forest transition-colors hover:bg-forest hover:text-background"
                    >
                      Select Stay
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
