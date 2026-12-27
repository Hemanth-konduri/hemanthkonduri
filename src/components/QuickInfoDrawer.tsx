"use client";

import React, {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { AnimatePresence, motion } from "framer-motion";
import { useSiteContext } from "./SmoothScrollProvider";
import { QUICK_INFO_DATA, SITE_INFO, WORKS_PROJECTS } from "@/data/portfolio";

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}
function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function getReducedMotionServerSnapshot() {
  return false;
}

function DrawerContent({
  onClose,
  reducedMotion,
}: {
  onClose: () => void;
  reducedMotion: boolean;
}) {
  const panelRef = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);
  const [istTime, setIstTime] = useState("");

  useEffect(() => {
    const updateClock = () =>
      setIstTime(
        new Intl.DateTimeFormat("en-IN", {
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
          timeZone: "Asia/Kolkata",
        }).format(new Date())
      );

    const raf = requestAnimationFrame(updateClock);
    const interval = setInterval(updateClock, 30000);
    return () => {
      cancelAnimationFrame(raf);
      clearInterval(interval);
    };
  }, []);

  useLayoutEffect(() => {
    const panel = panelRef.current;
    if (!panel || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".qi-block",
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.06,
          delay: 0.16,
          ease: "power3.out",
        }
      );
    }, panel);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_INFO.email);
    } catch {
      /* clipboard may be blocked; still show visual feedback */
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <motion.aside
      ref={panelRef}
      initial={reducedMotion ? { opacity: 0 } : { x: "100%" }}
      animate={reducedMotion ? { opacity: 1 } : { x: 0 }}
      exit={reducedMotion ? { opacity: 0 } : { x: "100%" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      data-lenis-prevent
      className="relative z-10 flex h-full w-full max-w-[580px] flex-col overflow-y-auto bg-[#e9e8e8] text-[#18231d] shadow-2xl md:rounded-l-[24px]"
    >
      {/* Sticky Top Header */}
      <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[#18231d]/12 bg-[#e9e8e8]/92 px-6 py-5 backdrop-blur-md md:px-8">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#1a5241] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#bfdb39] ring-1 ring-[#18231d]/40" />
          </span>
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#17231d]">
            [QUICK INFO · {SITE_INFO.brandName}]
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick info"
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#18231d] text-[#fafafa] transition-colors duration-200 hover:bg-[#bfdb39] hover:text-[#18231d]"
        >
          <svg viewBox="0 0 16 16" fill="none" className="h-4 w-4">
            <path
              d="M3.5 3.5L12.5 12.5M12.5 3.5L3.5 12.5"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      {/* Main Content Stack */}
      <div className="flex flex-1 flex-col gap-5 p-6 md:p-8">
        {/* Dark Identity Hero Card */}
        <div className="qi-block rounded-[20px] bg-[#18231d] p-6 text-[#fafafa]">
          <div className="flex items-center gap-4">
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-[#bfdb39]/50">
              <Image
                src={SITE_INFO.heroPortrait}
                alt="Hemanth portrait"
                fill
                sizes="56px"
                className="object-cover object-[50%_23%] scale-150"
              />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="type-h5 text-[#fafafa]">{SITE_INFO.brandName}</h2>
                <span className="font-mono text-[11px] text-[#bfdb39]">
                  {istTime ? `${istTime} IST` : "IST"}
                </span>
              </div>
              <p className="type-meta mt-0.5 text-[#fafafa]/65">
                3rd-Year B.Tech CS · Full-Stack &amp; Motion UI
              </p>
            </div>
          </div>

          <p className="type-body mt-5 text-[#fafafa]/85">
            {QUICK_INFO_DATA.intro}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-[#fafafa]/12 pt-4">
            <Link
              href="/contact"
              onClick={onClose}
              className="type-meta inline-flex items-center gap-2 rounded-full bg-[#bfdb39] px-4 py-2 font-medium text-[#18231d] transition-transform duration-200 hover:-translate-y-0.5"
            >
              <span>Let&apos;s chat</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-live="polite"
              className="type-meta cursor-pointer rounded-full border border-[#fafafa]/20 px-4 py-2 text-[#fafafa] transition-colors hover:border-[#bfdb39] hover:text-[#bfdb39]"
            >
              {copied ? "Email copied ✓" : "Copy email"}
            </button>

            <Link
              href="/resume"
              onClick={onClose}
              className="type-meta rounded-full border border-[#fafafa]/20 px-4 py-2 text-[#fafafa] transition-colors hover:border-[#bfdb39] hover:text-[#bfdb39]"
            >
              Resume ↗
            </Link>
          </div>
        </div>

        {/* Focus Areas Card */}
        <div className="qi-block rounded-[20px] border border-[#18231d]/12 bg-[#fafafa] p-6">
          <div className="flex items-center justify-between">
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#1a5241]">
              Focus Areas
            </p>
            <Link
              href="/about"
              onClick={onClose}
              className="type-meta text-[#5c5c5c] underline underline-offset-4 hover:text-[#17231d]"
            >
              About me
            </Link>
          </div>

          <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {QUICK_INFO_DATA.services.map((service) => (
              <li
                key={service}
                className="type-meta flex items-center gap-2.5 text-[#17231d]"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#1a5241]" />
                {service}
              </li>
            ))}
          </ul>

          <div className="mt-5 border-t border-[#18231d]/10 pt-5">
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#5c5c5c]">
              Core Stack
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {QUICK_INFO_DATA.tools.map((tool) => (
                <span
                  key={tool}
                  className="type-micro rounded-full border border-[#18231d]/15 bg-[#e9e8e8]/70 px-3 py-1 text-[#17231d] transition-colors hover:border-[#bfdb39] hover:bg-[#bfdb39]"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Featured Builds Index */}
        <div className="qi-block rounded-[20px] border border-[#18231d]/12 bg-[#fafafa] p-6">
          <div className="flex items-center justify-between">
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#1a5241]">
              Recent Builds
            </p>
            <Link
              href="/works"
              onClick={onClose}
              className="type-meta text-[#5c5c5c] underline underline-offset-4 hover:text-[#17231d]"
            >
              All ({WORKS_PROJECTS.length})
            </Link>
          </div>

          <div className="mt-3 divide-y divide-[#18231d]/10 border-t border-[#18231d]/10">
            {WORKS_PROJECTS.slice(0, 4).map((project, idx) => (
              <Link
                key={project.id}
                href={"/works?project=" + project.id}
                onClick={onClose}
                className="group flex items-center justify-between gap-4 py-3.5 transition-colors"
              >
                <div className="flex min-w-0 items-baseline gap-3">
                  <span className="font-mono text-[11px] text-[#5c5c5c]">
                    0{idx + 1}
                  </span>
                  <span className="type-body-medium truncate text-[#17231d] transition-colors group-hover:text-[#1a5241]">
                    {project.title}
                  </span>
                </div>
                <span className="type-meta shrink-0 text-[#5c5c5c] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#17231d]">
                  ↗
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom Connect & Privacy Strip */}
        <div className="qi-block mt-auto flex flex-col gap-4 border-t border-[#18231d]/12 pt-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {SITE_INFO.socials.map((soc) => (
                <a
                  key={soc.label}
                  href={soc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="type-meta rounded-full border border-[#18231d]/20 bg-[#fafafa] px-3.5 py-1.5 text-[#17231d] transition-colors hover:border-[#bfdb39] hover:bg-[#bfdb39]"
                >
                  {soc.label}
                </a>
              ))}
            </div>

            <div className="flex items-center gap-3 text-[#5c5c5c]">
              <Link
                href="/privacy-policy"
                onClick={onClose}
                className="type-micro underline underline-offset-4 hover:text-[#17231d]"
              >
                Privacy
              </Link>
              <Link
                href="/data-request"
                onClick={onClose}
                className="type-micro underline underline-offset-4 hover:text-[#17231d]"
              >
                Data Rights
              </Link>
            </div>
          </div>
        </div>
      </div>
    </motion.aside>
  );
}

export function QuickInfoDrawer() {
  const { quickInfoOpen, closeQuickInfo } = useSiteContext();

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && quickInfoOpen) {
        closeQuickInfo();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [quickInfoOpen, closeQuickInfo]);

  return (
    <AnimatePresence>
      {quickInfoOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Quick info"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            onClick={closeQuickInfo}
            className="absolute inset-0 bg-[#18231d]/70 backdrop-blur-[3px]"
          />

          <DrawerContent
            onClose={closeQuickInfo}
            reducedMotion={reducedMotion}
          />
        </div>
      )}
    </AnimatePresence>
  );
}
