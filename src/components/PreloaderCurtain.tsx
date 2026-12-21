"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { BRAND } from "@/data/greenwood";

export default function PreloaderCurtain() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (done) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [done]);

  useGSAP(
    () => {
      if (done || !overlayRef.current) return;

      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reduced) {
        gsap.to(overlayRef.current, {
          opacity: 0,
          duration: 0.35,
          delay: 0.25,
          onComplete: () => {
            setDone(true);
            ScrollTrigger.refresh();
          },
        });
        return;
      }

      const tl = gsap.timeline({
        onComplete: () => {
          setDone(true);
          ScrollTrigger.refresh();
        },
      });

      // 1. Emblem & editorial crest emerge gently
      tl.from(".curtain-crest", {
        scale: 0.88,
        opacity: 0,
        duration: 0.6,
        ease: "power3.out",
      });

      // 2. Counter-revolving celestial/compass orbits around the logo
      tl.fromTo(
        ".orbit-outer",
        { rotation: -22, scale: 0.92, opacity: 0 },
        {
          rotation: 28,
          scale: 1,
          opacity: 1,
          duration: 1.45,
          ease: "power2.inOut",
        },
        "-=0.45"
      );

      tl.fromTo(
        ".orbit-inner",
        { rotation: 30, scale: 0.95, opacity: 0 },
        {
          rotation: -36,
          scale: 1.03,
          opacity: 0.9,
          duration: 1.45,
          ease: "power2.inOut",
        },
        "<"
      );

      // 3. Masked editorial greeting line
      tl.from(
        ".curtain-wordmark",
        {
          yPercent: 105,
          opacity: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: "power4.out",
        },
        "-=1.15"
      );

      // 4. Serene lift before curtain opens
      tl.to(".curtain-stage", {
        y: -26,
        opacity: 0,
        duration: 0.42,
        ease: "power2.in",
      });

      // 5. Architectural curtain sweep upward
      tl.to(
        overlayRef.current,
        {
          yPercent: -100,
          duration: 0.85,
          ease: "power4.inOut",
        },
        "-=0.14"
      );
    },
    { scope: overlayRef, dependencies: [done] }
  );

  if (done) return null;

  return (
    <div
      ref={overlayRef}
      aria-label="Welcome to Greenwood Sri Lanka"
      className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-canopy text-ivory will-change-transform"
    >
      <div className="curtain-stage flex flex-col items-center px-6 text-center">
        {/* Emblem with Counter-Revolving Botanical Compass Orbits */}
        <div className="relative flex h-48 w-48 items-center justify-center sm:h-52 sm:w-52">
          {/* Outer Revolving Orbit with Cardinal Diamonds */}
          <svg
            className="orbit-outer pointer-events-none absolute inset-0 h-full w-full"
            viewBox="0 0 200 200"
            aria-hidden="true"
          >
            <circle
              cx="100"
              cy="100"
              r="90"
              fill="none"
              stroke="rgba(184, 147, 86, 0.24)"
              strokeWidth="1"
              strokeDasharray="3 7"
            />
            <circle
              cx="100"
              cy="100"
              r="82"
              fill="none"
              stroke="rgba(247, 244, 238, 0.14)"
              strokeWidth="0.75"
              strokeDasharray="110 42 50 42"
            />
            {/* Cardinal Accent Nodes */}
            <rect
              x="97.5"
              y="7.5"
              width="5"
              height="5"
              transform="rotate(45 100 10)"
              fill="#b89356"
            />
            <rect
              x="97.5"
              y="187.5"
              width="5"
              height="5"
              transform="rotate(45 100 190)"
              fill="#b89356"
            />
            <circle cx="10" cy="100" r="2.2" fill="rgba(247, 244, 238, 0.55)" />
            <circle cx="190" cy="100" r="2.2" fill="rgba(247, 244, 238, 0.55)" />
          </svg>

          {/* Inner Counter-Revolving Gold Arcs */}
          <svg
            className="orbit-inner pointer-events-none absolute inset-0 h-full w-full"
            viewBox="0 0 200 200"
            aria-hidden="true"
          >
            <path
              d="M 100 32 A 68 68 0 0 1 168 100"
              fill="none"
              stroke="#b89356"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <path
              d="M 100 168 A 68 68 0 0 1 32 100"
              fill="none"
              stroke="#b89356"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <circle cx="168" cy="100" r="2.8" fill="#b89356" />
            <circle cx="32" cy="100" r="2.8" fill="#b89356" />
          </svg>

          {/* Centered Circular Logo Crest */}
          <div className="curtain-crest relative h-28 w-28 overflow-hidden rounded-full border border-gold/50 bg-white shadow-2xl sm:h-32 sm:w-32">
            <Image
              src={BRAND.logo}
              alt="Greenwood Sri Lanka Emblem"
              fill
              sizes="128px"
              priority
              className="scale-[1.06] object-cover"
            />
          </div>
        </div>

        {/* Masked Editorial Title */}
        <div className="mt-7 space-y-2">
          <div className="overflow-hidden">
            <p className="curtain-wordmark font-mono text-[10px] uppercase tracking-[0.34em] text-gold">
              Ayubowan · {BRAND.coordinates}
            </p>
          </div>
          <div className="overflow-hidden">
            <p className="curtain-wordmark font-serif text-3xl font-normal tracking-tight text-ivory sm:text-4xl">
              {BRAND.name}{" "}
              <span className="italic text-gold">{BRAND.subname}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
