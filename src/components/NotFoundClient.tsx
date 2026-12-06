"use client";

import React, {
  useEffect,
  useLayoutEffect,
  useRef,
  useSyncExternalStore,
} from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useSiteContext } from "./SmoothScrollProvider";

const QUICK_ROUTES = [
  { href: "/", label: "Home", note: "Overview & featured work" },
  { href: "/works", label: "Works", note: "Stacked project archive" },
  { href: "/about", label: "About", note: "Education, stack & ethos" },
  { href: "/contact", label: "Contact", note: "Start a conversation" },
] as const;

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

export function NotFoundClient() {
  const { setHeaderTheme } = useSiteContext();
  const pathname = usePathname();
  const router = useRouter();
  const rootRef = useRef<HTMLDivElement>(null);

  const glowX = useMotionValue(-400);
  const glowY = useMotionValue(-400);
  const sGlowX = useSpring(glowX, { stiffness: 90, damping: 22 });
  const sGlowY = useSpring(glowY, { stiffness: 90, damping: 22 });

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  useEffect(() => {
    setHeaderTheme("dark");
  }, [setHeaderTheme]);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".nf-digit",
        { y: "112%", opacity: 0 },
        {
          y: "0%",
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
        }
      );

      gsap.fromTo(
        ".nf-stagger",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          delay: 0.2,
          ease: "power3.out",
        }
      );
    }, root);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (reducedMotion || !rootRef.current) return;
    const rect = rootRef.current.getBoundingClientRect();
    glowX.set(e.clientX - rect.left);
    glowY.set(e.clientY - rect.top);
  };

  const handleGoBack = () => {
    if (window.history.length > 1) {
      router.back();
    } else {
      router.push("/");
    }
  };

  return (
    <div
      ref={rootRef}
      onMouseMove={handleMouseMove}
      className="relative flex min-h-screen flex-col justify-between overflow-hidden rounded-b-[28px] bg-[#e9e8e8] px-5 pt-28 pb-16 text-[#18231d] md:px-10 md:pt-36 md:pb-24"
    >
      {/* Subtle lime cursor aura */}
      {!reducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{ x: sGlowX, y: sGlowY }}
          className="pointer-events-none absolute top-0 left-0 z-0 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(191,219,57,0.34),rgba(191,219,57,0)_65%)]"
        />
      )}

      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between gap-12">
        {/* Top status row */}
        <div className="nf-stagger flex flex-wrap items-center justify-between gap-4 border-b border-[#18231d]/12 pb-6">
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#1a5241]">
            [ERROR · 404]
          </span>
          <span className="type-meta inline-flex items-center gap-2.5 rounded-full bg-[#18231d] px-4 py-1.5 text-[#fafafa]">
            <span className="h-2 w-2 rounded-full bg-[#bfdb39]" />
            Route not found
          </span>
        </div>

        {/* Center split: Giant 404 + Route Recovery Bento */}
        <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1
              aria-label="404 Page not found"
              className="flex items-center gap-2 font-normal leading-[0.82] tracking-[-0.055em] text-[#17231d] text-[clamp(96px,20vw,240px)] select-none"
            >
              <span className="inline-block overflow-hidden py-2">
                <span className="nf-digit inline-block">4</span>
              </span>

              {/* Interactive kinetic middle zero */}
              <span className="inline-block overflow-hidden py-2">
                <motion.span
                  whileHover={reducedMotion ? undefined : { rotate: 180, scale: 1.04 }}
                  transition={{ type: "spring", stiffness: 220, damping: 16 }}
                  className="nf-digit relative inline-flex h-[0.76em] w-[0.76em] items-center justify-center rounded-full border-[0.06em] border-[#17231d] bg-[#bfdb39] text-[#17231d]"
                >
                  <span className="font-mono text-[12px] font-medium uppercase tracking-widest md:text-[14px]">
                    NULL
                  </span>
                </motion.span>
              </span>

              <span className="inline-block overflow-hidden py-2">
                <span className="nf-digit inline-block">4</span>
              </span>
            </h1>

            <h2 className="nf-stagger type-h3 mt-6 max-w-[640px] text-[#17231d]">
              This route took an unscheduled detour.
            </h2>
            <p className="nf-stagger type-body mt-4 max-w-[520px] text-[#3b3b3b]">
              The page you requested doesn’t exist, moved during a refactor, or
              never made it to production.
            </p>

            <div className="nf-stagger mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/"
                className="type-meta group inline-flex items-center gap-2.5 rounded-full bg-[#18231d] px-6 py-3.5 text-[#fafafa] transition-colors duration-200 hover:bg-[#bfdb39] hover:text-[#18231d]"
              >
                <span>Back to Home</span>
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                >
                  <path
                    d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>

              <button
                type="button"
                onClick={handleGoBack}
                className="type-meta cursor-pointer rounded-full border border-[#18231d]/25 px-6 py-3.5 text-[#17231d] transition-colors duration-200 hover:border-[#18231d] hover:bg-[#fafafa]"
              >
                Go back
              </button>
            </div>
          </div>

          {/* Right dark bento: live missing path + destination directory */}
          <div className="nf-stagger lg:col-span-5">
            <div className="rounded-[20px] bg-[#18231d] p-6 text-[#fafafa] shadow-[0_24px_60px_-30px_rgba(24,35,29,0.55)] md:p-8">
              <div className="flex items-center justify-between border-b border-[#fafafa]/12 pb-4">
                <span className="font-mono text-[11px] uppercase tracking-widest text-[#bfdb39]">
                  Request Trace
                </span>
                <span className="rounded-full bg-[#fafafa]/10 px-2.5 py-1 font-mono text-[11px] text-[#fafafa]/80">
                  HTTP 404
                </span>
              </div>

              <div className="mt-4 rounded-[12px] border border-[#fafafa]/10 bg-[#111915] px-4 py-3 font-mono text-[13px] text-[#fafafa]/90">
                <span className="text-[#bfdb39]">GET</span>{" "}
                <span className="break-all">{pathname || "/unknown"}</span>{" "}
                <span className="text-[#fafafa]/50">&rarr; not found</span>
              </div>

              <p className="type-meta mt-6 uppercase tracking-widest text-[#fafafa]/55">
                Jump straight to
              </p>

              <ul className="mt-3 flex flex-col divide-y divide-[#fafafa]/10">
                {QUICK_ROUTES.map((route) => (
                  <li key={route.href}>
                    <Link
                      href={route.href}
                      className="group flex items-center justify-between py-3.5 transition-colors"
                    >
                      <div>
                        <p className="type-body-medium text-[#fafafa] transition-colors group-hover:text-[#bfdb39]">
                          {route.label}
                        </p>
                        <p className="type-meta text-[#fafafa]/55">
                          {route.note}
                        </p>
                      </div>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#fafafa]/15 text-[#fafafa]/75 transition-all duration-200 group-hover:border-[#bfdb39] group-hover:bg-[#bfdb39] group-hover:text-[#18231d]">
                        <svg
                          viewBox="0 0 16 16"
                          fill="none"
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        >
                          <path
                            d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
