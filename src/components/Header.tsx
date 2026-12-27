"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { useSiteContext } from "./SmoothScrollProvider";

const NAV_LINKS = [
  { label: "HOME", href: "/" },
  { label: "WORKS", href: "/works" },
  { label: "ABOUT", href: "/about" },
];

const SHELL_SPRING = {
  type: "spring",
  stiffness: 240,
  damping: 28,
  mass: 0.9,
} as const;

const SWAP = {
  initial: { opacity: 0, filter: "blur(6px)" },
  animate: { opacity: 1, filter: "blur(0px)" },
  exit: { opacity: 0, filter: "blur(6px)" },
  transition: { duration: 0.22, ease: [0.65, 0, 0.35, 1] as const },
};

export function BrandLogo({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Hemanth monogram"
    >
      {/* Editorial minimalist H monogram mark */}
      <path
        d="M4 3V25M18 3V25M4 14H18"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="25" cy="23" r="2.5" fill="#bfdb39" />
    </svg>
  );
}

function DualArrowIcon() {
  return (
    <span className="relative inline-flex h-4 w-4 items-center justify-center overflow-hidden">
      <svg
        viewBox="0 0 16 16"
        fill="none"
        className="h-3.5 w-3.5 transition-transform duration-300 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:-translate-y-4 group-hover:translate-x-4"
      >
        <path
          d="M4 12L12 4M12 4H5.5M12 4V10.5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <svg
        viewBox="0 0 16 16"
        fill="none"
        className="absolute h-3.5 w-3.5 -translate-x-4 translate-y-4 transition-transform duration-300 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:translate-x-0 group-hover:translate-y-0"
      >
        <path
          d="M4 12L12 4M12 4H5.5M12 4V10.5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export function Header() {
  const pathname = usePathname();
  const { headerTheme, openQuickInfo } = useSiteContext();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [opened, setOpened] = useState(false); // user expanded the nav while scrolled
  const shellRef = useRef<HTMLDivElement>(null);
  const openedAtY = useRef(0);

  const isLight = headerTheme === "light";
  const expanded = !isScrolled || opened;

  /* Scroll: collapse past 80px, re-expand under 30px (hysteresis stops flicker).
     If the user opened the nav, fold it away again after ~160px of scrolling. */
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setIsScrolled((prev) => (prev ? y > 30 : y > 80));
      if (y <= 30) setOpened(false);
      else if (Math.abs(y - openedAtY.current) > 160) setOpened(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpened(false);
        setMobileMenuOpen(false);
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  /* Click outside the expanded (scrolled) nav closes it */
  useEffect(() => {
    if (!isScrolled || !opened) return;
    const onDown = (e: MouseEvent) => {
      if (!shellRef.current?.contains(e.target as Node)) setOpened(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [isScrolled, opened]);

  const closeAllMenus = () => {
    setOpened(false);
    setMobileMenuOpen(false);
  };

  const expand = () => {
    openedAtY.current = window.scrollY;
    setOpened(true);
  };

  const shellTone = expanded
    ? isLight
      ? "border-[#fafafa]/15 bg-[#fafafa]/12 text-[#fafafa]"
      : "border-[#18231d]/10 bg-[#fafafa]/85 text-[#18231d] shadow-[0_8px_30px_rgba(24,35,29,0.08)]"
    : isLight
      ? "border-[#fafafa]/20 bg-[#fafafa] text-[#18231d] shadow-lg hover:bg-[#bfdb39]"
      : "border-[#18231d]/10 bg-[#18231d] text-[#fafafa] shadow-lg hover:bg-[#bfdb39] hover:text-[#18231d]";

  return (
    <MotionConfig reducedMotion="user">
      <motion.header
        initial={{ opacity: 0.001, y: -90 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.45,
          duration: 0.45,
          ease: [0.65, -0.01, 0.38, 1],
        }}
        className="pointer-events-none fixed inset-x-0 top-0 z-40 [body:has(main_[aria-modal=true])_&]:hidden px-5 py-5 md:px-10 md:py-7 print:hidden"
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4">
          {/* Brand monogram */}
          <Link
            href="/"
            onClick={closeAllMenus}
            aria-label="Go to homepage"
            className={`pointer-events-auto inline-flex items-center gap-2 transition-colors duration-300 ${
              isLight ? "text-[#fafafa]" : "text-[#18231d]"
            }`}
          >
            <BrandLogo className="h-7 w-10" />
          </Link>

          {/* Desktop: ONE shell that morphs between full nav and the Menu pill */}
          <div
            className={`pointer-events-auto hidden flex-1 md:flex ${
              isScrolled ? "justify-end" : "justify-center"
            }`}
          >
            <motion.div
              ref={shellRef}
              layout
              transition={{ layout: SHELL_SPRING }}
              style={{ borderRadius: 9999 }}
              className={`relative overflow-hidden border backdrop-blur-md transition-colors duration-300 ${shellTone}`}
            >
              <AnimatePresence initial={false} mode="popLayout">
                {expanded ? (
                  <motion.nav
                    key="full"
                    layout="position"
                    aria-label="Primary navigation"
                    {...SWAP}
                    className="flex items-center gap-1 px-2 py-1.5"
                  >
                    {NAV_LINKS.map((item) => {
                      const isActive = pathname === item.href;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={closeAllMenus}
                          className={`type-meta relative rounded-full px-3.5 py-1.5 transition-colors duration-200 hover:text-[#bfdb39] ${
                            isActive
                              ? isLight
                                ? "bg-[#fafafa]/15 text-[#bfdb39]"
                                : "bg-[#18231d] text-[#fafafa]"
                              : ""
                          }`}
                        >
                          {item.label}
                        </Link>
                      );
                    })}

                    <span
                      className={`mx-1 h-3.5 w-[1px] ${
                        isLight ? "bg-[#fafafa]/20" : "bg-[#18231d]/15"
                      }`}
                    />

                    <button
                      type="button"
                      onClick={() => {
                        setOpened(false);
                        openQuickInfo();
                      }}
                      className="type-meta cursor-pointer whitespace-nowrap rounded-full px-3.5 py-1.5 transition-colors duration-200 hover:text-[#bfdb39]"
                    >
                      Quick info
                    </button>

                    <Link
                      href="/contact"
                      onClick={closeAllMenus}
                      className={`group ml-1 inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-1.5 type-meta transition-all duration-300 ${
                        pathname === "/contact"
                          ? "bg-[#bfdb39] text-[#18231d]"
                          : isLight
                            ? "bg-[#fafafa] text-[#18231d] hover:bg-[#bfdb39]"
                            : "bg-[#18231d] text-[#fafafa] hover:bg-[#bfdb39] hover:text-[#18231d]"
                      }`}
                    >
                      <span>Contact</span>
                      <DualArrowIcon />
                    </Link>

                    {isScrolled && (
                      <button
                        type="button"
                        onClick={() => setOpened(false)}
                        aria-label="Collapse navigation menu"
                        className={`ml-0.5 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition-colors ${
                          isLight
                            ? "bg-[#fafafa]/15 text-[#fafafa] hover:bg-[#bfdb39] hover:text-[#18231d]"
                            : "bg-[#e9e8e8] text-[#18231d] hover:bg-[#bfdb39]"
                        }`}
                      >
                        <svg
                          viewBox="0 0 16 16"
                          fill="none"
                          className="h-3.5 w-3.5"
                        >
                          <path
                            d="M4 4L12 12M12 4L4 12"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                          />
                        </svg>
                      </button>
                    )}
                  </motion.nav>
                ) : (
                  <motion.button
                    key="pill"
                    layout="position"
                    type="button"
                    onClick={expand}
                    aria-label="Expand full navigation"
                    aria-expanded={false}
                    {...SWAP}
                    className="type-meta flex cursor-pointer items-center gap-2.5 whitespace-nowrap px-4 py-2.5"
                  >
                    <span className="h-2 w-2 rounded-full bg-[#bfdb39]" />
                    <span>Menu</span>
                    <svg
                      viewBox="0 0 16 12"
                      fill="none"
                      className="h-3 w-3.5"
                      aria-hidden="true"
                    >
                      <path
                        d="M1 2.5H15M1 9.5H15"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                      />
                    </svg>
                  </motion.button>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Mobile toggle */}
          <div className="pointer-events-auto flex items-center md:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle mobile menu"
              aria-expanded={mobileMenuOpen}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 type-meta transition-colors duration-300 ${
                isLight
                  ? "bg-[#fafafa] text-[#18231d]"
                  : "bg-[#18231d] text-[#fafafa]"
              }`}
            >
              <span>{mobileMenuOpen ? "Close" : "Menu"}</span>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 z-20 bg-[#18231d]/40 backdrop-blur-[2px] md:hidden"
            />
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35, ease: [0.67, 0, 0.39, 1] }}
              className="fixed inset-x-4 top-20 z-30 rounded-[20px] bg-[#18231d] p-6 text-[#fafafa] shadow-2xl md:hidden"
            >
              <div className="flex flex-col gap-3">
                {NAV_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`type-h5 rounded-xl px-3 py-2 transition-colors ${
                      pathname === item.href
                        ? "text-[#bfdb39]"
                        : "text-[#fafafa] hover:text-[#bfdb39]"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openQuickInfo();
                  }}
                  className="type-h5 cursor-pointer rounded-xl px-3 py-2 text-left text-[#fafafa] hover:text-[#bfdb39]"
                >
                  Quick info
                </button>
                <Link
                  href="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="mt-2 flex cursor-pointer items-center justify-between rounded-full bg-[#bfdb39] px-5 py-3 type-body text-[#18231d]"
                >
                  <span>Contact</span>
                  <span>→</span>
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}