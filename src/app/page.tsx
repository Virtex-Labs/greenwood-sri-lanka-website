"use client";

import { useState } from "react";
import PreloaderCurtain from "@/components/PreloaderCurtain";
import Navbar from "@/components/Navbar";
import ScrollProgressHud from "@/components/ScrollProgressHud";
import HeroParallax from "@/components/HeroParallax";
import EthosPinned from "@/components/EthosPinned";
import SanctuariesHorizontal from "@/components/SanctuariesHorizontal";
import CraftGallery from "@/components/CraftGallery";
import ClosingCtaFooter from "@/components/ClosingCtaFooter";
import ImageLightbox, {
  type LightboxOpenPayload,
} from "@/components/ImageLightbox";
import {
  SanctuaryDetailModal,
  InquiryModal,
} from "@/components/DemoModals";
import type { SanctuaryItem } from "@/data/greenwood";

export default function Home() {
  const [inspectedSanctuary, setInspectedSanctuary] =
    useState<SanctuaryItem | null>(null);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquirySanctuary, setInquirySanctuary] = useState<string | undefined>(
    undefined
  );
  const [lightboxPayload, setLightboxPayload] =
    useState<LightboxOpenPayload | null>(null);

  const handleOpenInquiry = (sanctuaryName?: string) => {
    setInquirySanctuary(sanctuaryName);
    setInquiryOpen(true);
  };

  return (
    <div className="relative flex min-h-screen flex-col">
      <PreloaderCurtain />
      <Navbar onOpenInquiry={handleOpenInquiry} />
      <ScrollProgressHud />

      <main className="flex-1">
        <HeroParallax
          onOpenInquiry={() => handleOpenInquiry()}
          onOpenLightbox={setLightboxPayload}
        />
        <EthosPinned onOpenLightbox={setLightboxPayload} />
        <SanctuariesHorizontal
          onInspectSanctuary={setInspectedSanctuary}
          onOpenInquiry={handleOpenInquiry}
          onOpenLightbox={setLightboxPayload}
        />
        <CraftGallery onOpenLightbox={setLightboxPayload} />
        <ClosingCtaFooter
          onOpenInquiry={handleOpenInquiry}
          onOpenLightbox={setLightboxPayload}
        />
      </main>

      <SanctuaryDetailModal
        sanctuary={inspectedSanctuary}
        onClose={() => setInspectedSanctuary(null)}
        onSelectForStay={(name) => handleOpenInquiry(name)}
        onOpenLightbox={setLightboxPayload}
      />

      {inquiryOpen && (
        <InquiryModal
          key={inquirySanctuary ?? "default"}
          defaultSanctuary={inquirySanctuary}
          onClose={() => setInquiryOpen(false)}
        />
      )}

      {lightboxPayload && (
        <ImageLightbox
          key={`${lightboxPayload.index}-${lightboxPayload.items[lightboxPayload.index]?.src}`}
          payload={lightboxPayload}
          onClose={() => setLightboxPayload(null)}
        />
      )}
    </div>
  );
}
