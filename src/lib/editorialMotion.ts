"use client";

import { gsap } from "@/lib/gsap";

/**
 * Animates editorial masked display lines (.editorial-line),
 * gold highlight sweeps (.editorial-highlight-clip & .editorial-highlight-rule),
 * and subtle eyebrow tracking reveals inside a scoped container.
 */
export function animateSectionEditorial(
  root: HTMLElement | null,
  options?: { immediate?: boolean; delay?: number }
) {
  if (!root) return;

  const reduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  const triggerConfig = options?.immediate
    ? undefined
    : {
        trigger: root,
        start: "top 80%",
        once: true,
      };

  const lines = root.querySelectorAll<HTMLElement>(".editorial-line");
  if (lines.length > 0) {
    gsap.fromTo(
      lines,
      reduced
        ? { opacity: 0 }
        : { yPercent: 112, skewY: 2.5, opacity: 0.2 },
      {
        yPercent: 0,
        skewY: 0,
        opacity: 1,
        duration: reduced ? 0.35 : 1.05,
        stagger: 0.11,
        delay: options?.delay ?? 0,
        ease: "power4.out",
        clearProps: "transform",
        scrollTrigger: triggerConfig,
      }
    );
  }

  const eyebrows = root.querySelectorAll<HTMLElement>(".editorial-eyebrow");
  if (eyebrows.length > 0) {
    gsap.fromTo(
      eyebrows,
      reduced
        ? { opacity: 0 }
        : { opacity: 0, x: -18, letterSpacing: "0.34em" },
      {
        opacity: 1,
        x: 0,
        letterSpacing: "0.25em",
        duration: reduced ? 0.3 : 0.9,
        delay: options?.delay ?? 0,
        ease: "power3.out",
        clearProps: "transform,letterSpacing",
        scrollTrigger: triggerConfig,
      }
    );
  }

  const highlights = root.querySelectorAll<HTMLElement>(".editorial-highlight-clip");
  if (highlights.length > 0 && !reduced) {
    gsap.fromTo(
      highlights,
      { clipPath: "inset(0 100% 0 0)" },
      {
        clipPath: "inset(0 0% 0 0)",
        duration: 1.05,
        delay: (options?.delay ?? 0) + 0.22,
        ease: "power3.inOut",
        clearProps: "clipPath",
        scrollTrigger: triggerConfig,
      }
    );
  }

  const rules = root.querySelectorAll<HTMLElement>(".editorial-highlight-rule");
  if (rules.length > 0) {
    gsap.fromTo(
      rules,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: reduced ? 0.2 : 0.95,
        delay: (options?.delay ?? 0) + 0.35,
        ease: "power3.inOut",
        scrollTrigger: triggerConfig,
      }
    );
  }
}
