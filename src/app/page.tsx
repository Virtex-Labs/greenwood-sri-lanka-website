"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

const SANCTUARIES = [
  {
    region: "Central Highlands",
    coords: "6.9497° N, 80.7891° E",
    name: "Greenwood Nuwara Eliya",
    description:
      "Mist-draped tea estate bungalows perched at 1,868 meters, crafted from reclaimed Burma teak and hand-dressed highland granite.",
  },
  {
    region: "Southern Coast",
    coords: "5.9485° N, 80.4589° E",
    name: "Greenwood Weligama Cliff",
    description:
      "Oceanfront pavilions suspended above the Indian Ocean, where monsoon breezes meet quiet courtyard pools.",
  },
  {
    region: "Cultural Triangle",
    coords: "7.9570° N, 80.7603° E",
    name: "Greenwood Sigiriya Forest",
    description:
      "Treetop villas woven into dry-zone canopy overlooking ancient monoliths and lotus-filled reservoirs.",
  },
];

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from(".hero-stagger", {
        y: 28,
        opacity: 0,
        duration: 1,
        stagger: 0.14,
        ease: "power3.out",
      });

      gsap.from(".sanctuary-card", {
        y: 36,
        opacity: 0,
        duration: 0.9,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".sanctuary-grid",
          start: "top 82%",
          once: true,
        },
      });
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="flex min-h-screen flex-col">
      {/* Minimal Header */}
      <header className="sticky top-0 z-40 border-b border-foreground/10 bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <span className="font-serif text-2xl font-semibold tracking-tight text-forest">
            Greenwood{" "}
            <span className="italic font-normal text-gold">Sri Lanka</span>
          </span>
          <nav className="hidden gap-8 text-xs font-medium uppercase tracking-[0.2em] text-muted sm:flex">
            <a href="#sanctuaries" className="transition-colors hover:text-forest">
              Sanctuaries
            </a>
            <a href="#ethos" className="transition-colors hover:text-forest">
              Ethos
            </a>
          </nav>
          <a
            href="#sanctuaries"
            className="rounded-full border border-forest/20 px-5 py-2 text-xs font-medium uppercase tracking-[0.16em] text-forest transition-colors hover:bg-forest hover:text-background"
          >
            Explore
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1">
        <section className="mx-auto max-w-6xl px-6 pb-24 pt-20 sm:pt-28">
          <p className="hero-stagger font-mono text-xs uppercase tracking-[0.25em] text-gold">
            7.8731° N, 80.7718° E — Island Collection
          </p>
          <h1 className="hero-stagger mt-6 max-w-4xl font-serif text-5xl font-normal leading-[1.06] tracking-tight text-forest sm:text-7xl">
            Architectural sanctuaries rooted in{" "}
            <span className="italic text-gold">wild Ceylon</span>.
          </h1>
          <p className="hero-stagger mt-8 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            From mist-wrapped tea estates in the central highlands to quiet
            headlands along the southern coast, Greenwood curates intimate stays
            shaped by local craft and landscape.
          </p>
          <div className="hero-stagger mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#sanctuaries"
              className="rounded-full bg-forest px-7 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-background transition-colors hover:bg-forest-light"
            >
              Discover Properties
            </a>
            <span className="font-mono text-xs text-muted">
              Next.js · Tailwind v4 · GSAP · Lenis
            </span>
          </div>
        </section>

        {/* Sanctuaries Grid */}
        <section
          id="sanctuaries"
          className="border-t border-foreground/10 bg-sand/60 py-24"
        >
          <div className="mx-auto max-w-6xl px-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-gold">
                  The Collection
                </p>
                <h2 className="mt-3 font-serif text-3xl font-normal text-forest sm:text-5xl">
                  Three landscapes, one quiet rhythm
                </h2>
              </div>
              <p className="max-w-sm text-sm text-muted">
                Scroll-triggered reveals powered by GSAP and synchronized with
                Lenis smooth scrolling.
              </p>
            </div>

            <div className="sanctuary-grid mt-14 grid gap-8 md:grid-cols-3">
              {SANCTUARIES.map((item) => (
                <article
                  key={item.name}
                  className="sanctuary-card flex flex-col justify-between rounded-2xl border border-foreground/10 bg-background p-8 transition-colors hover:border-gold/50"
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                      <span>{item.region}</span>
                      <span className="text-gold">{item.coords}</span>
                    </div>
                    <h3 className="mt-6 font-serif text-2xl font-medium text-forest">
                      {item.name}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-8 border-t border-foreground/10 pt-4">
                    <span className="text-xs font-medium uppercase tracking-[0.18em] text-forest">
                      View Sanctuary →
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Ethos Section */}
        <section id="ethos" className="mx-auto max-w-6xl px-6 py-24">
          <div className="rounded-3xl bg-forest px-8 py-16 text-background sm:px-14 sm:py-20">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-gold">
              Typography & Motion Foundation
            </p>
            <h2 className="mt-4 max-w-2xl font-serif text-3xl font-normal leading-snug sm:text-5xl">
              Crafted with <span className="italic text-gold">Cormorant Garamond</span>,{" "}
              Plus Jakarta Sans, and JetBrains Mono.
            </h2>
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-background/75 sm:text-base">
              Your Next.js App Router foundation is ready for full property pages,
              booking flows, editorial galleries, and custom GSAP timelines.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
