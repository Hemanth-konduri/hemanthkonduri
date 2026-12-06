"use client";

import React, { useState } from "react";
import Link from "next/link";
import { SITE_INFO } from "@/data/portfolio";
import { useSiteContext } from "./SmoothScrollProvider";

/* Brand icons – matched by social label, with a generic fallback */
function SocialIcon({ label }: { label: string }) {
  const key = label.toLowerCase();
  const base = "h-4 w-4 shrink-0";

  if (key.includes("github")) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={base} aria-hidden="true">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
      </svg>
    );
  }

  if (key.includes("linkedin")) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={base} aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    );
  }

  if (key === "x" || key.includes("twitter")) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={base} aria-hidden="true">
        <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
      </svg>
    );
  }

  if (key.includes("instagram")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={base} aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (key.includes("youtube")) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={base} aria-hidden="true">
        <path d="M21.6 7.2a2.5 2.5 0 0 0-1.76-1.77C18.27 5 12 5 12 5s-6.27 0-7.84.43A2.5 2.5 0 0 0 2.4 7.2C2 8.78 2 12 2 12s0 3.22.4 4.8a2.5 2.5 0 0 0 1.76 1.77C5.73 19 12 19 12 19s6.27 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77C22 15.22 22 12 22 12s0-3.22-.4-4.8ZM10 15V9l5.2 3L10 15Z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 16 16" fill="none" className={base} aria-hidden="true">
      <path
        d="M4 12L12 4M12 4H5.5M12 4V10.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const FOOTER_NAV = [
  { label: "Home", href: "/" },
  { label: "Works", href: "/works" },
  { label: "About", href: "/about" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "/contact" },
] as const;

const FOOTER_LEGAL = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Data Request", href: "/data-request" },
] as const;

export function Footer() {
  const { lenisRef } = useSiteContext();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SITE_INFO.email);
    } catch {
      // Clipboard API unavailable: still confirm so the UI never feels stuck
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleScrollTop = () => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, {
        duration: 1.4,
        easing: (t) => 1 - Math.pow(1 - t, 4),
      });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer
      id="contact-footer"
      data-lenis-prevent
      className="fixed inset-x-0 bottom-0 z-0 flex h-[100svh] min-h-[600px] flex-col justify-between overflow-y-auto bg-[#1a5241] px-5 pt-20 pb-5 text-[#fafafa] md:overflow-visible md:px-10 md:pt-28 md:pb-8 print:hidden"
    >
      {/* Top status bar */}
      <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-3 border-b border-[#fafafa]/15 pb-4 md:gap-4 md:pb-5">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#fafafa]/18 bg-[#18231d]/45 px-3.5 py-1.5 md:gap-2.5 md:px-4">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#bfdb39] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#bfdb39]" />
          </span>
          <span className="type-meta text-[#fafafa]/90">
            Open to SWE Internships
            <span className="hidden sm:inline"> &amp; Collaborations</span>
          </span>
        </div>

        <button
          type="button"
          onClick={handleScrollTop}
          aria-label="Scroll back to top"
          className="type-meta group inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#fafafa]/20 px-4 py-1.5 text-[#fafafa]/85 transition-colors duration-200 hover:border-[#bfdb39] hover:bg-[#bfdb39] hover:text-[#18231d]"
        >
          <span>Back to top</span>
          <svg
            viewBox="0 0 16 16"
            fill="none"
            className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5"
            aria-hidden="true"
          >
            <path
              d="M8 12.5V3.5M8 3.5L4 7.5M8 3.5L12 7.5"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      {/* Main architectural split */}
      <div className="mx-auto my-auto grid w-full max-w-[1440px] grid-cols-1 items-end gap-5 py-4 lg:grid-cols-12 lg:gap-12 lg:py-6">
        <div className="lg:col-span-7">
          <p className="type-meta uppercase tracking-widest text-[#bfdb39]">
            Hemanth · Full-Stack &amp; Motion UI
          </p>
          <h2 className="mt-2 max-w-[740px] text-[clamp(26px,4.9vw,70px)] font-normal leading-[1.08] tracking-[-0.04em] text-[#fafafa] md:mt-3">
            Have a role or product idea worth building together?
          </h2>

          <div className="mt-5 flex flex-wrap items-center gap-2.5 md:mt-7 md:gap-3">
            <Link
              href="/contact"
              className="type-meta inline-flex items-center gap-2.5 rounded-full bg-[#bfdb39] px-4 py-2.5 font-medium text-[#18231d] transition-transform duration-200 hover:-translate-y-0.5 md:px-5 md:py-3"
            >
              <span>Start a conversation</span>
              <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5" aria-hidden="true">
                <path
                  d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>

            <a
              href={`mailto:${SITE_INFO.email}`}
              className="type-meta rounded-full border border-[#fafafa]/25 px-4 py-2.5 text-[#fafafa] transition-colors hover:border-[#bfdb39] hover:text-[#bfdb39] md:px-5 md:py-3"
            >
              {SITE_INFO.email}
            </a>

            <button
              type="button"
              onClick={handleCopy}
              aria-label="Copy email address"
              aria-live="polite"
              className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-3.5 py-2.5 type-meta transition-all duration-200 md:px-4 md:py-3 ${
                copied
                  ? "bg-[#bfdb39] text-[#18231d]"
                  : "bg-[#18231d]/60 text-[#fafafa]/90 hover:bg-[#bfdb39] hover:text-[#18231d]"
              }`}
            >
              {copied ? (
                <>
                  <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5">
                    <path
                      d="M3 8.5L6.5 12L13 4.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5">
                    <rect
                      x="5"
                      y="5"
                      width="8"
                      height="8"
                      rx="1.5"
                      stroke="currentColor"
                      strokeWidth="1.4"
                    />
                    <path
                      d="M11 3H4.5C3.67 3 3 3.67 3 4.5V11"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span>Copy email</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Navigation & Socials Bento Card */}
        <div className="rounded-[20px] border border-[#fafafa]/15 bg-[#18231d]/75 p-4 backdrop-blur-sm md:p-7 lg:col-span-5">
          <div className="grid grid-cols-2 gap-4 md:gap-6">
            <div>
              <p className="type-micro uppercase tracking-widest text-[#bfdb39]">
                Navigation
              </p>
              <ul className="mt-3 flex flex-col gap-2">
                {FOOTER_NAV.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="type-body-medium inline-flex items-center gap-2 text-[#fafafa]/85 transition-colors hover:text-[#bfdb39]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="type-micro uppercase tracking-widest text-[#bfdb39]">
                Privacy &amp; Data
              </p>
              <ul className="mt-3 flex flex-col gap-2">
                {FOOTER_LEGAL.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="type-body-medium inline-flex items-center gap-2 text-[#fafafa]/85 transition-colors hover:text-[#bfdb39]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-4 border-t border-[#fafafa]/12 pt-4 md:mt-6 md:pt-5">
            <p className="type-micro uppercase tracking-widest text-[#fafafa]/55">
              Connect
            </p>
            <ul className="mt-3 flex flex-wrap items-center gap-2">
              {SITE_INFO.socials.map((soc) => (
                <li key={soc.label}>
                  <a
                    href={soc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="type-meta group inline-flex items-center gap-2 rounded-full border border-[#fafafa]/20 bg-[#fafafa]/[0.04] py-1.5 pl-2.5 pr-3.5 text-[#fafafa] transition-colors duration-200 hover:border-[#bfdb39] hover:bg-[#bfdb39] hover:text-[#18231d]"
                  >
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#fafafa]/12 transition-colors duration-200 group-hover:bg-[#18231d]/10">
                      <SocialIcon label={soc.label} />
                    </span>
                    {soc.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom signature & meta strip */}
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-2 border-t border-[#fafafa]/15 pt-5 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span className="type-meta font-medium text-[#fafafa]">
            {SITE_INFO.copyright} {SITE_INFO.brandName}
          </span>
          <span className="hidden text-[#fafafa]/30 md:inline">•</span>
          <span className="type-meta text-[#fafafa]/70">
            Crafted with Next.js, GSAP &amp; Lenis
          </span>
        </div>
        <span className="type-meta text-[#fafafa]/70">
          {SITE_INFO.locationBadge}
        </span>
      </div>
    </footer>
  );
}