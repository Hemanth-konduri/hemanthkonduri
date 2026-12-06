"use client";

import React from "react";
import { CertificateItem, CertificateThemeVariant } from "@/data/portfolio";

interface ThemePalette {
  panelBg: string;
  numberColor: string;
  badgeBg: string;
  badgeText: string;
  pinTopGradient: string;
  pinCollarColor: string;
  pinGlow: string;
}

export const CERTIFICATE_THEMES: Record<CertificateThemeVariant, ThemePalette> = {
  lime: {
    panelBg: "#f3f8dd",
    numberColor: "#5e750c",
    badgeBg: "rgba(191, 219, 57, 0.35)",
    badgeText: "#18231d",
    pinTopGradient:
      "radial-gradient(circle at 34% 28%, #ebfa96 0%, #bfdb39 48%, #779214 100%)",
    pinCollarColor: "#637b0e",
    pinGlow: "rgba(191, 219, 57, 0.45)",
  },
  emerald: {
    panelBg: "#e7f1ed",
    numberColor: "#1a5241",
    badgeBg: "rgba(26, 82, 65, 0.12)",
    badgeText: "#1a5241",
    pinTopGradient:
      "radial-gradient(circle at 34% 28%, #479e83 0%, #1a5241 52%, #0d2b22 100%)",
    pinCollarColor: "#0e3127",
    pinGlow: "rgba(26, 82, 65, 0.36)",
  },
  sage: {
    panelBg: "#eaf4f1",
    numberColor: "#286654",
    badgeBg: "rgba(54, 125, 104, 0.14)",
    badgeText: "#1e5142",
    pinTopGradient:
      "radial-gradient(circle at 34% 28%, #6ec0a7 0%, #367d68 52%, #19483a 100%)",
    pinCollarColor: "#19483a",
    pinGlow: "rgba(54, 125, 104, 0.36)",
  },
  stone: {
    panelBg: "#f1f0ed",
    numberColor: "#18231d",
    badgeBg: "rgba(24, 35, 29, 0.1)",
    badgeText: "#18231d",
    pinTopGradient:
      "radial-gradient(circle at 34% 28%, #4b5d53 0%, #18231d 55%, #090e0b 100%)",
    pinCollarColor: "#0d1410",
    pinGlow: "rgba(24, 35, 29, 0.28)",
  },
};

interface CertificateCardProps {
  item: CertificateItem;
  onSelect: (item: CertificateItem) => void;
  onHoverStart: () => void;
  onHoverEnd: () => void;
  setCardRef: (el: HTMLDivElement | null) => void;
  setPinRef: (el: HTMLDivElement | null) => void;
  setPinShadowRef: (el: HTMLDivElement | null) => void;
}

export function CertificateCard({
  item,
  onSelect,
  onHoverStart,
  onHoverEnd,
  setCardRef,
  setPinRef,
  setPinShadowRef,
}: CertificateCardProps) {
  const palette = CERTIFICATE_THEMES[item.theme];

  return (
    <div
      ref={setCardRef}
      style={{
        willChange: "transform, opacity",
      }}
      className="relative w-[84%] max-w-[340px] select-none md:w-full"
    >
      {/* Card Drop Shadow on Pin Contact */}
      <div
        ref={setPinShadowRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-2 left-1/2 z-20 h-3 w-7 -translate-x-1/2 rounded-full bg-[#18231d]/25 blur-[4px]"
      />

      {/* Glossy 3D Push-Pin */}
      <div
        ref={setPinRef}
        aria-hidden="true"
        style={{ willChange: "transform, opacity" }}
        className="pointer-events-none absolute -top-4 left-1/2 z-30 flex -translate-x-1/2 flex-col items-center"
      >
        {/* Top Pin Cap */}
        <div
          className="relative h-7 w-7 rounded-full border border-white/35"
          style={{
            background: palette.pinTopGradient,
            boxShadow: `0 6px 14px ${palette.pinGlow}, inset 0 -2px 4px rgba(0,0,0,0.25)`,
          }}
        >
          {/* Specular Gloss Highlight */}
          <span className="absolute top-1.5 left-1.5 h-2 w-2.5 -rotate-25 rounded-full bg-white/70 blur-[0.4px]" />
        </div>
        {/* Pin Collar / Stem */}
        <div
          className="-mt-1.5 h-2.5 w-3 rounded-b-full"
          style={{ backgroundColor: palette.pinCollarColor }}
        />
      </div>

      {/* Outer Soft Rounded White Card Frame */}
      <button
        type="button"
        onClick={() => {
          onHoverEnd();
          onSelect(item);
        }}
        onMouseEnter={onHoverStart}
        onMouseLeave={onHoverEnd}
        className="group block w-full cursor-pointer rounded-[22px] border border-[#18231d]/[0.07] bg-[#ffffff] p-3 text-left shadow-[0_20px_48px_rgba(24,35,29,0.08),0_4px_12px_rgba(24,35,29,0.04)] transition-shadow duration-300 hover:shadow-[0_26px_60px_rgba(24,35,29,0.13)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1a5241] md:cursor-none md:p-3.5"
      >
        {/* Tinted Inner Panel */}
        <div
          className="rounded-[15px] p-4 transition-transform duration-300 group-hover:scale-[0.992] md:p-5"
          style={{ backgroundColor: palette.panelBg }}
        >
          {/* Top Row: Number & Date */}
          <div className="flex items-center justify-between gap-2">
            <span
              className="type-h5 font-normal tracking-tight"
              style={{ color: palette.numberColor }}
            >
              {item.number}
            </span>

            <span
              className="type-micro rounded-full px-2.5 py-0.5 font-medium"
              style={{
                backgroundColor: palette.badgeBg,
                color: palette.badgeText,
              }}
            >
              {item.date}
            </span>
          </div>

          {/* Title & Issuer */}
          <h3 className="type-h5 mt-2.5 text-[#17231d]">{item.title}</h3>
          <p className="type-meta mt-0.5 text-[#5c5c5c]">{item.issuer}</p>

          {/* Description */}
          <p className="type-body mt-2.5 text-[14px] leading-[1.42] text-[#3b3b3b]">
            {item.description}
          </p>

          {/* Footer: Credential ID & Preview Action */}
          <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#18231d]/10 pt-3">
            <span className="font-mono text-[11px] text-[#5c5c5c]">
              {item.credentialId}
            </span>
            <span className="type-micro inline-flex items-center gap-1 font-medium text-[#1a5241] transition-transform duration-200 group-hover:translate-x-0.5">
              <span>Inspect</span>
              <span>→</span>
            </span>
          </div>
        </div>
      </button>
    </div>
  );
}
