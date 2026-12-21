"use client";

import { useState, useEffect, useSyncExternalStore } from "react";
import Image from "next/image";
import { BRAND } from "@/data/greenwood";

interface NavbarProps {
  onOpenInquiry: (defaultSanctuary?: string) => void;
}

const NAV_LINKS = [
  { label: "Ethos", href: "#ethos" },
  { label: "Sanctuaries", href: "#sanctuaries" },
  { label: "Craft", href: "#craft" },
  { label: "Inquire", href: "#inquire" },
];

const THEME_EVENT = "greenwood-theme-change";

function subscribeTheme(callback: () => void) {
  window.addEventListener(THEME_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(THEME_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function getThemeSnapshot() {
  return document.documentElement.classList.contains("dark");
}

function getThemeServerSnapshot() {
  return false;
}

export default function Navbar({ onOpenInquiry }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const isDark = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getThemeServerSnapshot
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const saved = window.localStorage.getItem("greenwood-theme");
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;
    const initialDark = saved ? saved === "dark" : prefersDark;
    document.documentElement.classList.toggle("dark", initialDark);
    window.dispatchEvent(new Event(THEME_EVENT));
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    document.documentElement.classList.toggle("dark", nextDark);
    window.localStorage.setItem("greenwood-theme", nextDark ? "dark" : "light");
    window.dispatchEvent(new Event(THEME_EVENT));
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        scrolled
          ? "border-b border-foreground/10 bg-background/90 text-foreground backdrop-blur-md shadow-sm"
          : "border-b border-white/10 bg-canopy/30 text-ivory backdrop-blur-xs"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5 lg:px-10">
        {/* Brand Emblem & Wordmark */}
        <a href="#hero" className="group flex items-center gap-3.5">
          <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-gold/45 bg-white shadow-sm transition-transform duration-300 group-hover:scale-105">
            <Image
              src={BRAND.logo}
              alt="Greenwood Sri Lanka Logo"
              fill
              sizes="44px"
              className="scale-[1.06] object-cover"
              priority
            />
          </div>
          <div className="flex flex-col leading-none">
            <span
              className={`font-serif text-xl font-semibold tracking-tight transition-colors sm:text-2xl ${
                scrolled ? "text-forest" : "text-ivory"
              }`}
            >
              {BRAND.name}{" "}
              <span className="font-normal italic text-gold">
                {BRAND.subname}
              </span>
            </span>
            <span
              className={`mt-0.5 hidden font-mono text-[9px] uppercase tracking-[0.24em] lg:block ${
                scrolled ? "text-muted" : "text-ivory/75"
              }`}
            >
              Island Sanctuary Collection
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-9 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`relative text-xs font-medium uppercase tracking-[0.2em] transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-gold after:transition-all after:duration-300 hover:after:w-full ${
                scrolled
                  ? "text-muted hover:text-forest"
                  : "text-ivory/80 hover:text-ivory"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          {/* Editorial Theme Switcher */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            title={isDark ? "Light Sanctuary Mode" : "Dusk Dark Mode"}
            className={`flex h-9 items-center gap-2 rounded-full border px-3 text-[10px] font-mono uppercase tracking-[0.16em] transition-all ${
              scrolled
                ? "border-foreground/15 bg-card/60 text-forest hover:border-gold"
                : "border-white/25 bg-canopy/40 text-ivory hover:border-gold"
            }`}
          >
            <span aria-hidden="true" className="text-sm text-gold">
              {isDark ? "☀" : "☾"}
            </span>
            <span className="hidden sm:inline">
              {isDark ? "Day" : "Dusk"}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onOpenInquiry()}
            className={`hidden rounded-full px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.18em] transition-all lg:inline-flex ${
              scrolled
                ? "border border-forest bg-forest text-background hover:border-gold hover:bg-gold hover:text-canopy"
                : "border border-gold/60 bg-gold/15 text-ivory backdrop-blur-sm hover:bg-gold hover:text-canopy"
            }`}
          >
            Request Stay
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className={`flex h-10 w-10 items-center justify-center rounded-full border lg:hidden ${
              scrolled
                ? "border-foreground/15 text-forest"
                : "border-white/25 text-ivory"
            }`}
          >
            <span className="font-mono text-xs">{mobileOpen ? "✕" : "≡"}</span>
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Drawer */}
      {mobileOpen && (
        <div className="border-t border-foreground/10 bg-background px-6 py-6 text-foreground lg:hidden">
          <nav className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="font-serif text-2xl text-forest transition-colors hover:text-gold"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenInquiry();
              }}
              className="mt-2 w-full rounded-full bg-forest px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] text-background"
            >
              Request Stay
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
