"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import { gsap } from "@/lib/gsap";

export interface LightboxImage {
  src: string;
  alt: string;
  title?: string;
  subtitle?: string;
  imageClass?: string;
}

export interface LightboxOpenPayload {
  items: LightboxImage[];
  index: number;
  sourceRect?: DOMRect;
}

interface ImageLightboxProps {
  payload: LightboxOpenPayload | null;
  onClose: () => void;
}

export default function ImageLightbox({
  payload,
  onClose,
}: ImageLightboxProps) {
  const backdropRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const closingRef = useRef(false);

  const [currentIndex, setCurrentIndex] = useState(payload?.index ?? 0);

  const items = payload?.items ?? [];
  const activeItem = items[currentIndex] ?? items[0];

  const handleClose = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduced || !backdropRef.current || !stageRef.current) {
      onClose();
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        closingRef.current = false;
        onClose();
      },
    });

    tl.to(stageRef.current, {
      scale: 0.94,
      y: 14,
      opacity: 0,
      duration: 0.28,
      ease: "power3.in",
    }).to(
      backdropRef.current,
      {
        opacity: 0,
        duration: 0.24,
        ease: "power2.out",
      },
      "-=0.14"
    );
  }, [onClose]);

  const stepSlide = useCallback(
    (dir: 1 | -1) => {
      if (items.length <= 1) return;
      const next = (currentIndex + dir + items.length) % items.length;
      setCurrentIndex(next);

      if (imageWrapRef.current) {
        gsap.fromTo(
          imageWrapRef.current,
          { opacity: 0.35, x: dir * 28, scale: 0.985 },
          {
            opacity: 1,
            x: 0,
            scale: 1,
            duration: 0.42,
            ease: "power3.out",
          }
        );
      }
    },
    [currentIndex, items.length]
  );

  // Entry animation lifted from clicked element bounds when available
  useEffect(() => {
    if (!payload || !backdropRef.current || !stageRef.current) return;
    closingRef.current = false;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!reduced) {
      gsap.fromTo(
        backdropRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.38, ease: "power2.out" }
      );

      const stageEl = stageRef.current;
      const rect = payload.sourceRect;

      if (rect && rect.width > 0 && rect.height > 0) {
        const targetRect = stageEl.getBoundingClientRect();
        const dx =
          rect.left +
          rect.width / 2 -
          (targetRect.left + targetRect.width / 2);
        const dy =
          rect.top +
          rect.height / 2 -
          (targetRect.top + targetRect.height / 2);
        const scaleX = Math.min(1, Math.max(0.25, rect.width / targetRect.width));
        const scaleY = Math.min(
          1,
          Math.max(0.25, rect.height / targetRect.height)
        );
        const startScale = Math.min(scaleX, scaleY);

        gsap.fromTo(
          stageEl,
          { x: dx, y: dy, scale: startScale, opacity: 0.5 },
          {
            x: 0,
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.56,
            ease: "power4.out",
            clearProps: "transform",
          }
        );
      } else {
        gsap.fromTo(
          stageEl,
          { y: 24, scale: 0.94, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.45,
            ease: "power3.out",
            clearProps: "transform",
          }
        );
      }
    }

    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [payload]);

  // Keyboard navigation
  useEffect(() => {
    if (!payload) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
      if (e.key === "ArrowRight") stepSlide(1);
      if (e.key === "ArrowLeft") stepSlide(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [payload, handleClose, stepSlide]);

  if (!payload || !activeItem) return null;

  return (
    <div
      ref={backdropRef}
      role="dialog"
      aria-modal="true"
      aria-label={activeItem.title ?? activeItem.alt}
      onClick={handleClose}
      className="fixed inset-0 z-[65] flex flex-col items-center justify-center bg-canopy/92 p-4 text-ivory backdrop-blur-xl sm:p-8"
    >
      {/* Top Bar */}
      <div
        className="mb-4 flex w-full max-w-6xl items-center justify-between gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-gold">
          <span>
            {String(currentIndex + 1).padStart(2, "0")} /{" "}
            {String(items.length).padStart(2, "0")}
          </span>
          {activeItem.subtitle && (
            <>
              <span className="h-px w-6 bg-gold/40" />
              <span className="text-ivory/80">{activeItem.subtitle}</span>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={handleClose}
          aria-label="Close fullscreen image"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/5 text-sm text-ivory transition-all hover:border-gold hover:bg-gold hover:text-canopy"
        >
          ✕
        </button>
      </div>

      {/* Main Image Stage */}
      <div
        ref={stageRef}
        onClick={(e) => e.stopPropagation()}
        className="relative flex w-full max-w-6xl items-center justify-center"
      >
        <div
          ref={imageWrapRef}
          className="relative h-[62vh] w-full overflow-hidden rounded-3xl border border-white/15 bg-canopy-light/30 shadow-2xl sm:h-[72vh]"
        >
          <Image
            src={activeItem.src}
            alt={activeItem.alt}
            fill
            priority
            sizes="92vw"
            className={`object-contain sm:object-cover ${
              activeItem.imageClass ?? "object-center"
            }`}
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-canopy/80 via-canopy/20 to-transparent" />
        </div>

        {/* Prev / Next Controls */}
        {items.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => stepSlide(-1)}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-canopy/75 text-base text-ivory backdrop-blur-md transition-all hover:scale-105 hover:border-gold hover:bg-gold hover:text-canopy sm:left-5"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => stepSlide(1)}
              aria-label="Next image"
              className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-canopy/75 text-base text-ivory backdrop-blur-md transition-all hover:scale-105 hover:border-gold hover:bg-gold hover:text-canopy sm:right-5"
            >
              →
            </button>
          </>
        )}
      </div>

      {/* Caption & Thumbnail Dots */}
      <div
        className="mt-4 flex w-full max-w-6xl flex-col items-start justify-between gap-3 sm:flex-row sm:items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <p className="font-serif text-2xl font-normal text-ivory">
            {activeItem.title ?? activeItem.alt}
          </p>
          <p className="mt-0.5 text-xs text-ivory/65">{activeItem.alt}</p>
        </div>

        {items.length > 1 && (
          <div className="flex items-center gap-2">
            {items.map((item, idx) => (
              <button
                key={`${item.src}-${idx}`}
                type="button"
                aria-label={`View image ${idx + 1}`}
                onClick={() => {
                  if (idx === currentIndex) return;
                  const dir = idx > currentIndex ? 1 : -1;
                  setCurrentIndex(idx);
                  if (imageWrapRef.current) {
                    gsap.fromTo(
                      imageWrapRef.current,
                      { opacity: 0.4, x: dir * 20, scale: 0.99 },
                      {
                        opacity: 1,
                        x: 0,
                        scale: 1,
                        duration: 0.38,
                        ease: "power3.out",
                      }
                    );
                  }
                }}
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === currentIndex
                    ? "w-7 bg-gold"
                    : "w-2 bg-white/30 hover:bg-white/60"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
