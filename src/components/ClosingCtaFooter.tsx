"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";
import { animateSectionEditorial } from "@/lib/editorialMotion";
import { BRAND } from "@/data/greenwood";
import type { LightboxOpenPayload } from "@/components/ImageLightbox";

interface ClosingCtaFooterProps {
  onOpenInquiry: (sanctuaryName?: string) => void;
  onOpenLightbox: (payload: LightboxOpenPayload) => void;
}

export default function ClosingCtaFooter({
  onOpenInquiry,
  onOpenLightbox,
}: ClosingCtaFooterProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      animateSectionEditorial(sectionRef.current);

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".cta-parallax-bg",
          { yPercent: -12, scale: 1.15 },
          {
            yPercent: 12,
            scale: 1.03,
            ease: "none",
            scrollTrigger: {
              trigger: ".cta-banner",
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

  return (
    <section id="inquire" ref={sectionRef} className="bg-background">
      {/* Parallax Monochrome Safari CTA Banner */}
      <div className="mx-auto max-w-7xl px-6 pb-20 lg:px-10">
        <div className="cta-banner group relative overflow-hidden rounded-[2rem] border border-foreground/10 bg-canopy px-8 py-24 text-ivory shadow-xl sm:px-16 sm:py-32">
          <div className="cta-parallax-bg pointer-events-none absolute inset-0 h-[120%] w-full will-change-transform">
            <Image
              src={BRAND.ctaBackdrop}
              alt="Monochrome herd of wild Sri Lankan elephants along the water"
              fill
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover object-center opacity-55"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-canopy via-canopy/80 to-canopy/45" />
          </div>

          <button
            type="button"
            onClick={(e) =>
              onOpenLightbox({
                items: [
                  {
                    src: BRAND.ctaBackdrop,
                    alt: "Monochrome herd of wild Sri Lankan elephants along the water",
                    title: "Udawalawe Elephant Corridor",
                    subtitle: "Monochrome Field Study · 6.4388° N, 80.8886° E",
                  },
                ],
                index: 0,
                sourceRect: e.currentTarget.getBoundingClientRect(),
              })
            }
            aria-label="Expand monochrome elephant photograph"
            className="absolute right-6 top-6 z-20 rounded-full border border-white/25 bg-canopy/70 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ivory/85 backdrop-blur-sm transition-all hover:border-gold hover:text-gold"
          >
            Expand ↗
          </button>

          <div className="relative z-10 max-w-2xl">
            <p className="editorial-eyebrow font-mono text-xs uppercase tracking-[0.26em] text-gold">
              Private Journeys · 2026 / 2027 Season
            </p>
            <h2 className="mt-4 font-serif text-4xl font-normal leading-[1.08] sm:text-6xl">
              <span className="editorial-mask block">
                <span className="editorial-line block">
                  Step into Ceylon&apos;s
                </span>
              </span>
              <span className="editorial-mask block">
                <span className="editorial-line block">
                  <span className="editorial-highlight italic text-gold">
                    <span className="editorial-highlight-clip inline-block">
                      quietest wilds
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
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-ivory/80 sm:text-base">
              Combine private Udawalawe wildlife safaris with forest stays in
              Sigiriya, highland heritage in Kandy, and ocean breezes in
              Weligama—arranged around your pace.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenInquiry()}
                className="rounded-full bg-gold px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-canopy transition-transform duration-300 hover:-translate-y-0.5 hover:bg-ivory"
              >
                Begin Itinerary Inquiry
              </button>
              <a
                href="#hero"
                className="rounded-full border border-white/25 px-7 py-4 text-xs font-medium uppercase tracking-[0.18em] text-ivory transition-colors hover:border-gold hover:text-gold"
              >
                Back to Top ↑
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Editorial Footer */}
      <footer className="border-t border-foreground/10 bg-sand/60 py-14 text-foreground">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-10 px-6 lg:flex-row lg:items-center lg:px-10">
          <div className="flex items-center gap-4">
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-gold/40 bg-white shadow-sm">
              <Image
                src={BRAND.logo}
                alt="Greenwood Sri Lanka Emblem"
                fill
                sizes="56px"
                className="scale-[1.06] object-cover"
              />
            </div>
            <div>
              <p className="font-serif text-2xl font-semibold text-forest">
                {BRAND.name}{" "}
                <span className="font-normal italic text-gold">
                  {BRAND.subname}
                </span>
              </p>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                Udawalawe · Sigiriya · Weligama · Kandy
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-8 text-xs font-medium uppercase tracking-[0.18em] text-muted">
            <a href="#ethos" className="transition-colors hover:text-forest">
              Ethos
            </a>
            <a
              href="#sanctuaries"
              className="transition-colors hover:text-forest"
            >
              Sanctuaries
            </a>
            <a href="#craft" className="transition-colors hover:text-forest">
              Craft
            </a>
            <button
              type="button"
              onClick={() => onOpenInquiry()}
              className="uppercase tracking-[0.18em] transition-colors hover:text-forest"
            >
              Reserve
            </button>
          </div>

          <div className="font-mono text-[11px] text-muted lg:text-right">
            <p className="text-forest">{BRAND.coordinates}</p>
            <p className="mt-1">Interactive Concept Demo · Greenwood Sri Lanka</p>
          </div>
        </div>
      </footer>
    </section>
  );
}
