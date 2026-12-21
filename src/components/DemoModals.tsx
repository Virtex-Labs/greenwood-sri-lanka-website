"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { SANCTUARIES, type SanctuaryItem } from "@/data/greenwood";
import type { LightboxOpenPayload } from "@/components/ImageLightbox";

interface SanctuaryDetailModalProps {
  sanctuary: SanctuaryItem | null;
  onClose: () => void;
  onSelectForStay: (sanctuaryName: string) => void;
  onOpenLightbox: (payload: LightboxOpenPayload) => void;
}

export function SanctuaryDetailModal({
  sanctuary,
  onClose,
  onSelectForStay,
  onOpenLightbox,
}: SanctuaryDetailModalProps) {
  useEffect(() => {
    if (!sanctuary) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [sanctuary, onClose]);

  if (!sanctuary) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-canopy/80 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={sanctuary.name}
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-gold/30 bg-card p-6 text-foreground shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-foreground/10 pb-5">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold">
              {sanctuary.index} · {sanctuary.region} · {sanctuary.coords}
            </p>
            <h3 className="mt-2 font-serif text-3xl font-medium text-forest sm:text-4xl">
              {sanctuary.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sanctuary preview"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-foreground/15 text-sm text-forest transition-colors hover:bg-forest hover:text-background"
          >
            ✕
          </button>
        </div>

        {/* Dual Image Preview */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <button
            type="button"
            onClick={(e) => {
              const items = [
                {
                  src: sanctuary.image,
                  alt: sanctuary.tagline,
                  title: `${sanctuary.name} — Exterior`,
                  subtitle: `${sanctuary.region} · ${sanctuary.coords}`,
                  imageClass:
                    sanctuary.id === "kandy"
                      ? "scale-[1.18] origin-top-left object-[40%_25%]"
                      : sanctuary.imagePosition,
                },
                {
                  src: sanctuary.secondaryImage,
                  alt: `${sanctuary.name} interior view`,
                  title: `${sanctuary.name} — Suite & Interior`,
                  subtitle: `${sanctuary.suites} · ${sanctuary.elevation}`,
                },
              ];
              onOpenLightbox({
                items,
                index: 0,
                sourceRect: e.currentTarget.getBoundingClientRect(),
              });
            }}
            className="group relative block aspect-[16/10] cursor-zoom-in overflow-hidden rounded-2xl bg-sand text-left"
          >
            <Image
              src={sanctuary.image}
              alt={sanctuary.name}
              fill
              sizes="(max-width: 640px) 100vw, 360px"
              className={`object-cover transition-transform duration-500 group-hover:scale-105 ${
                sanctuary.id === "kandy"
                  ? "scale-[1.18] origin-top-left object-[40%_25%]"
                  : sanctuary.imagePosition ?? "object-center"
              }`}
            />
            <span className="absolute right-3 top-3 rounded-full border border-white/25 bg-forest/70 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-background opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
              Expand ↗
            </span>
          </button>
          <button
            type="button"
            onClick={(e) => {
              const items = [
                {
                  src: sanctuary.image,
                  alt: sanctuary.tagline,
                  title: `${sanctuary.name} — Exterior`,
                  subtitle: `${sanctuary.region} · ${sanctuary.coords}`,
                  imageClass:
                    sanctuary.id === "kandy"
                      ? "scale-[1.18] origin-top-left object-[40%_25%]"
                      : sanctuary.imagePosition,
                },
                {
                  src: sanctuary.secondaryImage,
                  alt: `${sanctuary.name} interior view`,
                  title: `${sanctuary.name} — Suite & Interior`,
                  subtitle: `${sanctuary.suites} · ${sanctuary.elevation}`,
                },
              ];
              onOpenLightbox({
                items,
                index: 1,
                sourceRect: e.currentTarget.getBoundingClientRect(),
              });
            }}
            className="group relative block aspect-[16/10] cursor-zoom-in overflow-hidden rounded-2xl bg-sand text-left"
          >
            <Image
              src={sanctuary.secondaryImage}
              alt={`${sanctuary.name} interior view`}
              fill
              sizes="(max-width: 640px) 100vw, 360px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span className="absolute right-3 top-3 rounded-full border border-white/25 bg-forest/70 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-background opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
              Expand ↗
            </span>
          </button>
        </div>

        <p className="mt-6 font-serif text-xl italic text-gold">
          {sanctuary.tagline}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
          {sanctuary.description}
        </p>

        {/* Key Details */}
        <div className="mt-6 grid gap-4 rounded-2xl border border-foreground/10 bg-sand/60 p-5 sm:grid-cols-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              Accommodation
            </p>
            <p className="mt-1 font-serif text-xl text-forest">
              {sanctuary.suites}
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              Elevation
            </p>
            <p className="mt-1 font-serif text-xl text-forest">
              {sanctuary.elevation}
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              Region
            </p>
            <p className="mt-1 font-serif text-xl text-forest">
              {sanctuary.region}
            </p>
          </div>
        </div>

        <ul className="mt-6 space-y-2">
          {sanctuary.highlights.map((item) => (
            <li
              key={item}
              className="flex items-center gap-3 text-sm text-forest"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-foreground/10 pt-5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-foreground/20 px-6 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-muted hover:text-forest"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onSelectForStay(sanctuary.name);
            }}
            className="rounded-full bg-canopy border border-gold/40 px-7 py-2.5 text-xs font-medium uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-gold hover:text-canopy"
          >
            Request This Sanctuary
          </button>
        </div>
      </div>
    </div>
  );
}

interface InquiryModalProps {
  defaultSanctuary?: string;
  onClose: () => void;
}

export function InquiryModal({
  defaultSanctuary,
  onClose,
}: InquiryModalProps) {
  const [selectedSanctuary, setSelectedSanctuary] = useState(
    defaultSanctuary || SANCTUARIES[0].name
  );
  const [guests, setGuests] = useState(2);
  const [nights, setNights] = useState(4);
  const [guestName, setGuestName] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const resetAndClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-canopy/80 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Request Private Stay"
      onClick={resetAndClose}
    >
      <div
        className="relative w-full max-w-xl rounded-3xl border border-gold/30 bg-card p-6 text-foreground shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-foreground/10 pb-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold">
              Interactive Demo Concierge
            </p>
            <h3 className="mt-1.5 font-serif text-3xl font-medium text-forest">
              Curate Your Stay
            </h3>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close inquiry dialog"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-foreground/15 text-sm text-forest transition-colors hover:bg-forest hover:text-background"
          >
            ✕
          </button>
        </div>

        {submitted ? (
          <div className="py-8 text-center">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 bg-canopy text-lg text-gold">
              ✓
            </span>
            <h4 className="mt-4 font-serif text-3xl text-forest">
              Itinerary Preview Prepared
            </h4>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
              {guestName ? `${guestName}, your` : "Your"} demo request for{" "}
              <span className="font-medium text-forest">
                {selectedSanctuary}
              </span>{" "}
              ({guests} guests · {nights} nights) is captured in this UI
              preview.
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="mt-7 rounded-full border border-gold/40 bg-canopy px-8 py-3 text-xs font-medium uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-gold hover:text-canopy"
            >
              Return to Showcase
            </button>
          </div>
        ) : (
          <form
            className="mt-6 space-y-5"
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
          >
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                Primary Sanctuary
              </label>
              <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {SANCTUARIES.map((item) => {
                  const active = selectedSanctuary === item.name;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedSanctuary(item.name)}
                      className={`rounded-xl border px-3.5 py-2.5 text-left text-xs transition-all ${
                        active
                          ? "border-gold/70 bg-canopy text-ivory"
                          : "border-foreground/15 bg-sand/50 text-forest hover:border-gold"
                      }`}
                    >
                      <span className="block font-serif text-base font-medium">
                        {item.name.replace("Greenwood ", "")}
                      </span>
                      <span
                        className={`font-mono text-[10px] uppercase tracking-[0.14em] ${
                          active ? "text-gold" : "text-muted"
                        }`}
                      >
                        {item.region}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-foreground/15 bg-sand/30 p-3.5">
                <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                  Guests
                </span>
                <div className="mt-2 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setGuests((g) => Math.max(1, g - 1))}
                    className="h-7 w-7 rounded-full border border-foreground/20 text-sm text-forest hover:bg-forest hover:text-background"
                  >
                    −
                  </button>
                  <span className="font-serif text-2xl text-forest">
                    {guests}
                  </span>
                  <button
                    type="button"
                    onClick={() => setGuests((g) => Math.min(12, g + 1))}
                    className="h-7 w-7 rounded-full border border-foreground/20 text-sm text-forest hover:bg-forest hover:text-background"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="rounded-xl border border-foreground/15 bg-sand/30 p-3.5">
                <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                  Nights
                </span>
                <div className="mt-2 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setNights((n) => Math.max(1, n - 1))}
                    className="h-7 w-7 rounded-full border border-foreground/20 text-sm text-forest hover:bg-forest hover:text-background"
                  >
                    −
                  </button>
                  <span className="font-serif text-2xl text-forest">
                    {nights}
                  </span>
                  <button
                    type="button"
                    onClick={() => setNights((n) => Math.min(21, n + 1))}
                    className="h-7 w-7 rounded-full border border-foreground/20 text-sm text-forest hover:bg-forest hover:text-background"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            <div>
              <label
                htmlFor="guest-name"
                className="block font-mono text-[11px] uppercase tracking-[0.18em] text-muted"
              >
                Guest Name (Optional Demo Input)
              </label>
              <input
                id="guest-name"
                type="text"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="e.g., Amaya Perera"
                className="mt-2 w-full rounded-xl border border-foreground/15 bg-background px-4 py-3 text-sm text-forest placeholder:text-muted/60 focus:border-gold focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-full border border-gold/40 bg-canopy px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-gold hover:text-canopy"
            >
              Preview Itinerary Summary
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
