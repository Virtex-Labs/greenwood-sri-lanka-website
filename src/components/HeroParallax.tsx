"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";
import { animateSectionEditorial } from "@/lib/editorialMotion";
import { BRAND } from "@/data/greenwood";
import type { LightboxOpenPayload } from "@/components/ImageLightbox";

interface HeroParallaxProps {
  onOpenInquiry: () => void;
  onOpenLightbox: (payload: LightboxOpenPayload) => void;
}

const HERO_GALLERY = [
  {
    src: BRAND.heroImage,
    alt: "Wild Sri Lankan elephants crossing the water at dusk",
    title: "Wild Ceylon Reserve",
    subtitle: BRAND.coordinates,
  },
];

export default function HeroParallax({
  onOpenInquiry,
  onOpenLightbox,
}: HeroParallaxProps) {
  const heroRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Editorial masked headline + highlight sweep timed to follow curtain lift
      animateSectionEditorial(heroRef.current, {
        immediate: true,
        delay: 1.55,
      });

      // Entrance reveal for secondary elements
      gsap.from(".hero-enter", {
        y: 28,
        opacity: 0,
        duration: 0.95,
        stagger: 0.11,
        delay: 1.65,
        ease: "power3.out",
        clearProps: "transform",
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Layer 1: Deep full-bleed elephant backdrop moves slower & scales subtly
        gsap.to(".hero-bg-layer", {
          yPercent: 20,
          scale: 1.12,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        // Layer 2: Foreground editorial copy drifts smoothly
        gsap.to(".hero-copy-layer", {
          yPercent: -14,
          opacity: 0.25,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    },
    { scope: heroRef }
  );

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative flex min-h-screen items-end overflow-hidden bg-canopy pt-28 pb-16 sm:pb-24"
    >
      {/* Background Parallax Image Layer */}
      <div className="hero-bg-layer pointer-events-none absolute inset-0 -top-10 h-[115%] w-full will-change-transform">
        <Image
          src={BRAND.heroImage}
          alt="Wild Sri Lankan elephants crossing the water at dusk"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center sm:object-[60%_55%]"
        />
        {/* Multi-stop forest scrim for crisp typography & wildlife clarity */}
        <div className="absolute inset-0 bg-gradient-to-t from-canopy via-canopy/50 to-canopy/65" />
        <div className="absolute inset-0 bg-gradient-to-r from-canopy/85 via-canopy/35 to-transparent" />
      </div>

      {/* Main Foreground Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col justify-end gap-10 px-6 lg:flex-row lg:items-end lg:justify-between lg:px-10">
        {/* Left: Editorial Copy */}
        <div className="hero-copy-layer max-w-3xl">
          <div className="editorial-eyebrow inline-flex items-center gap-3 rounded-full border border-gold/40 bg-canopy/65 px-4 py-1.5 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-gold">
              {BRAND.coordinates} — Wild Ceylon Collection
            </span>
          </div>

          <h1 className="mt-7 font-serif text-5xl font-normal leading-[1.04] tracking-tight text-ivory sm:text-7xl lg:text-[5.1rem]">
            <span className="editorial-mask block">
              <span className="editorial-line block">
                Architectural sanctuaries
              </span>
            </span>
            <span className="editorial-mask block">
              <span className="editorial-line block">
                rooted in{" "}
                <span className="editorial-highlight italic text-gold">
                  <span className="editorial-highlight-clip inline-block">
                    untamed Sri Lanka
                  </span>
                  <span
                    aria-hidden="true"
                    className="editorial-highlight-rule"
                  />
                </span>
                .
              </span>
            </span>
          </h1>

          <p className="hero-enter mt-7 max-w-xl text-base leading-relaxed text-ivory/85 sm:text-lg">
            From elephant-trailed dry-zone reservoirs in Udawalawe to misty rock
            citadels and southern coastal headlands, Greenwood curates intimate
            stays shaped by local craft and quiet wilderness.
          </p>

          <div className="hero-enter mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#sanctuaries"
              className="rounded-full bg-gold px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-canopy transition-transform duration-300 hover:-translate-y-0.5 hover:bg-ivory"
            >
              Explore Sanctuaries
            </a>
            <button
              type="button"
              onClick={onOpenInquiry}
              className="rounded-full border border-ivory/35 bg-canopy/40 px-7 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-ivory backdrop-blur-md transition-colors hover:border-gold hover:text-gold"
            >
              Curate a Journey
            </button>
            <button
              type="button"
              onClick={(e) =>
                onOpenLightbox({
                  items: HERO_GALLERY,
                  index: 0,
                  sourceRect: e.currentTarget.getBoundingClientRect(),
                })
              }
              className="rounded-full border border-white/20 bg-canopy/30 px-4 py-3.5 font-mono text-[11px] uppercase tracking-[0.16em] text-ivory/85 backdrop-blur-md transition-colors hover:border-gold hover:text-gold"
              aria-label="View hero wildlife photograph fullscreen"
            >
              Expand Frame ↗
            </button>
          </div>
        </div>

        {/* Right: Minimal Scroll Cue */}
        <a
          href="#ethos"
          className="hero-enter hidden items-center gap-3 rounded-full border border-white/20 bg-canopy/45 px-5 py-3 font-mono text-[11px] uppercase tracking-[0.2em] text-ivory/85 backdrop-blur-md transition-colors hover:border-gold hover:text-gold lg:inline-flex"
        >
          <span>Scroll to Explore</span>
          <span className="text-gold">↓</span>
        </a>
      </div>

      {/* Bottom Scroll Strip */}
      <div className="hero-enter relative z-10 mt-10 hidden w-full border-t border-white/10 pt-5 lg:hidden">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 font-mono text-[11px] uppercase tracking-[0.2em] text-ivory/70">
          <span>Scroll to explore</span>
          <span className="text-gold">4 Island Sanctuaries</span>
        </div>
      </div>
    </section>
  );
}
