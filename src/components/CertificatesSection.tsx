"use client";

import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import {
  CERTIFICATES_LIST,
  CertificateItem,
  IssuerLogoKey,
} from "@/data/portfolio";
import { CERTIFICATE_THEMES, CertificateCard } from "./CertificateCard";
import { useSiteContext } from "./SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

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

function subscribeMobile(callback: () => void) {
  const mq = window.matchMedia("(max-width: 767px)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}
function getMobileSnapshot() {
  return window.matchMedia("(max-width: 767px)").matches;
}
function getMobileServerSnapshot() {
  return false;
}

interface ConnectorPath {
  id: string;
  d: string;
}

function IssuerLogo({ issuerKey }: { issuerKey: IssuerLogoKey }) {
  switch (issuerKey) {
    case "aws":
    case "cloud":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
          <path
            d="M7.5 17H17C19.2 17 21 15.3 21 13.2C21 11.3 19.6 9.8 17.7 9.5C17 6.8 14.5 5 11.5 5C8.1 5 5.4 7.5 5.2 10.7C3.8 11.3 3 12.6 3 14.1C3 15.8 4.4 17 7.5 17Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "meta":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
          <path
            d="M4.5 14.5C4.5 11.2 6.5 8.5 8.5 8.5C10.2 8.5 11.4 10.6 12 12C12.6 10.6 13.8 8.5 15.5 8.5C17.5 8.5 19.5 11.2 19.5 14.5C19.5 16.4 18.2 17.5 16.7 17.5C14.9 17.5 13.5 15.2 12 12.8C10.5 15.2 9.1 17.5 7.3 17.5C5.8 17.5 4.5 16.4 4.5 14.5Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "hackathon":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
          <path
            d="M7 5H17V10C17 12.8 14.8 15 12 15C9.2 15 7 12.8 7 10V5ZM7 7H4.5C4.5 9.5 5.5 10.8 7 11M17 7H19.5C19.5 9.5 18.5 10.8 17 11M12 15V19M9 19H15"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "postman":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
          <path
            d="M8 8L4 12L8 16M16 8L20 12L16 16M13.5 6.5L10.5 17.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "opensource":
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
          <circle cx="7" cy="6" r="2" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="7" cy="18" r="2" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="17" cy="9" r="2" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M7 8V16M7 14C7 11.5 17 13 17 11"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

export function CertificatesSection() {
  const { setHeaderTheme, lenisRef } = useSiteContext();
  const sectionRef = useRef<HTMLElement>(null);
  const panWrapperRef = useRef<HTMLDivElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const slotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const pinRefs = useRef<(HTMLDivElement | null)[]>([]);
  const pinShadowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const maskPathRefs = useRef<(SVGPathElement | null)[]>([]);

  const [connectors, setConnectors] = useState<ConnectorPath[]>([]);
  const [boardSize, setBoardSize] = useState({ width: 0, height: 0 });
  const [panDistance, setPanDistance] = useState(0);
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);
  const [cursorActive, setCursorActive] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springX = useSpring(cursorX, { stiffness: 420, damping: 32, mass: 0.5 });
  const springY = useSpring(cursorY, { stiffness: 420, damping: 32, mass: 0.5 });

  const handleMouseMove = (e: React.MouseEvent) => {
    cursorX.set(e.clientX - 35);
    cursorY.set(e.clientY - 17);
  };

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
  const isMobile = useSyncExternalStore(
    subscribeMobile,
    getMobileSnapshot,
    getMobileServerSnapshot
  );

  // Measure resting slot + card positions for 3-per-row (desktop) or stacked (mobile) curved dashed connectors
  const computeConnectors = useCallback(() => {
    const board = boardRef.current;
    if (!board) return;

    const width = board.clientWidth;
    const height = board.clientHeight;
    const nextPaths: ConnectorPath[] = [];

    for (let i = 0; i < CERTIFICATES_LIST.length - 1; i++) {
      const slotA = slotRefs.current[i];
      const slotB = slotRefs.current[i + 1];
      const cardA = cardRefs.current[i];
      const cardB = cardRefs.current[i + 1];
      if (!slotA || !slotB || !cardA || !cardB) continue;

      const aLeft = cardA.offsetLeft;
      const aTop = cardA.offsetTop;
      const aWidth = cardA.offsetWidth;
      const aHeight = cardA.offsetHeight;

      const bLeft = cardB.offsetLeft;
      const bTop = cardB.offsetTop;
      const bWidth = cardB.offsetWidth;
      const bHeight = cardB.offsetHeight;

      if (!isMobile) {
        const isRowWrap = (i + 1) % 3 === 0;
        if (isRowWrap) {
          // Graceful sweeping S-curve from bottom of card 03 across the open gutter to card 04
          const x1 = aLeft + aWidth * 0.45;
          const y1 = aTop + aHeight + 6;
          const x2 = bLeft + bWidth * 0.5;
          const y2 = bTop - 12;
          const dy = y2 - y1;
          const c1x = x1 - 48;
          const c1y = y1 + Math.max(46, dy * 0.62);
          const c2x = x2 + 64;
          const c2y = y2 - Math.max(46, dy * 0.62);
          nextPaths.push({
            id: `conn-${i}`,
            d: `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`,
          });
        } else {
          // Pronounced arch/dip curves between adjacent cards in a 3-card row
          const x1 = aLeft + aWidth - 4;
          const y1 = aTop + aHeight * 0.45;
          const x2 = bLeft + 4;
          const y2 = bTop + bHeight * 0.48;
          const goingDown = i % 3 === 0;
          const dx = x2 - x1;
          const c1x = x1 + dx * 0.48;
          const c2x = x2 - dx * 0.48;
          const c1y = goingDown ? y1 - 36 : y1 + 42;
          const c2y = goingDown ? y2 - 28 : y2 + 34;
          nextPaths.push({
            id: `conn-${i}`,
            d: `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`,
          });
        }
      } else {
        // Mobile alternating vertical connector with richer curve
        const isALeft = CERTIFICATES_LIST[i].side === "left";
        const x1 = isALeft ? aLeft + aWidth - 8 : aLeft + 8;
        const y1 = aTop + aHeight * 0.62;
        const x2 = isALeft ? bLeft + bWidth * 0.25 : bLeft + bWidth * 0.75;
        const y2 = bTop + 10;
        const c1x = isALeft ? x1 + 36 : x1 - 36;
        const c1y = y1 + 14;
        const c2x = x2;
        const c2y = y2 - 44;
        nextPaths.push({
          id: `conn-${i}`,
          d: `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`,
        });
      }
    }

    setBoardSize((prev) =>
      prev.width === width && prev.height === height ? prev : { width, height }
    );
    setConnectors((prev) =>
      prev.length === nextPaths.length &&
      prev.every((p, i) => p.d === nextPaths[i].d)
        ? prev
        : nextPaths
    );
    if (panWrapperRef.current) {
      const needed = Math.max(
        0,
        panWrapperRef.current.scrollHeight - window.innerHeight + 56
      );
      setPanDistance((prev) => (Math.abs(prev - needed) > 2 ? needed : prev));
    }
  }, [isMobile]);

  // Recompute SVG paths cleanly on mount and resize
  useLayoutEffect(() => {
    const raf = requestAnimationFrame(() => {
      computeConnectors();
    });

    const board = boardRef.current;
    if (!board) return () => cancelAnimationFrame(raf);

    let refreshTimer: number | undefined;
    const observer = new ResizeObserver(() => {
      computeConnectors();
      window.clearTimeout(refreshTimer);
      refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 80);
    });
    observer.observe(board);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(refreshTimer);
      observer.disconnect();
    };
  }, [computeConnectors]);

  // GSAP ScrollTrigger: Scrubbed one-by-one card pin animation from Card 01 every scroll pass
  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Keep header dark (#18231d) over pure white section
      ScrollTrigger.create({
        trigger: section,
        start: "top 80px",
        end: "bottom 80px",
        onEnter: () => setHeaderTheme("dark"),
        onEnterBack: () => setHeaderTheme("dark"),
      });

      if (reducedMotion) {
        CERTIFICATES_LIST.forEach((_, idx) => {
          const cardEl = cardRefs.current[idx];
          const pinEl = pinRefs.current[idx];
          const shadowEl = pinShadowRefs.current[idx];
          if (cardEl) {
            gsap.set(cardEl, { opacity: 1, y: 0, scale: 1 });
          }
          if (pinEl) gsap.set(pinEl, { opacity: 1, y: 0, scale: 1 });
          if (shadowEl) gsap.set(shadowEl, { opacity: 1, scale: 1 });
        });

        maskPathRefs.current.forEach((maskPath) => {
          if (!maskPath) return;
          const len = maskPath.getTotalLength();
          gsap.set(maskPath, { strokeDasharray: len, strokeDashoffset: 0 });
        });
        return;
      }

      // GSAP entrance for "Proof of Learning" heading, lime rule & subtitle
      const headerTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 78%",
          once: true,
        },
      });

      headerTl
        .fromTo(
          ".cert-eyebrow",
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, ease: "power3.out" },
          0
        )
        .fromTo(
          ".cert-title-word",
          { yPercent: 115, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.08,
            ease: "power3.out",
          },
          0.08
        )
        .fromTo(
          ".cert-title-rule",
          { scaleX: 0 },
          { scaleX: 1, duration: 0.7, ease: "power3.inOut" },
          0.25
        )
        .fromTo(
          ".cert-subtitle",
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" },
          0.32
        );

      // Initialize all 6 cards, pins, shadows & connectors hidden (no tilt/rotation)
      CERTIFICATES_LIST.forEach((_, idx) => {
        const cardEl = cardRefs.current[idx];
        const pinEl = pinRefs.current[idx];
        const shadowEl = pinShadowRefs.current[idx];
        const incomingMask = idx > 0 ? maskPathRefs.current[idx - 1] : null;

        if (cardEl) {
          gsap.set(cardEl, {
            opacity: 0,
            y: 36,
            scale: 0.88,
          });
        }
        if (pinEl) {
          gsap.set(pinEl, {
            opacity: 0,
            y: -40,
            scale: 1.2,
          });
        }
        if (shadowEl) {
          gsap.set(shadowEl, {
            opacity: 0,
            scale: 0.35,
          });
        }
        if (incomingMask) {
          const len = incomingMask.getTotalLength();
          gsap.set(incomingMask, {
            strokeDasharray: len,
            strokeDashoffset: len,
          });
        }
      });

      if (!isMobile) {
        // Desktop: Scrubbed sticky board — Row 1 pins -> board pans down with 03->04 curve -> Row 2 pins
        if (panWrapperRef.current) {
          gsap.set(panWrapperRef.current, { y: 0 });
        }

        const masterTl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 15%",
            end: () => `+=${Math.round(window.innerHeight * 2.95)}`,
            scrub: true,
            invalidateOnRefresh: true,
          },
        });

        const buildCardStep = (idx: number) => {
          const item = CERTIFICATES_LIST[idx];
          const cardEl = cardRefs.current[idx];
          const pinEl = pinRefs.current[idx];
          const shadowEl = pinShadowRefs.current[idx];
          const incomingMask = idx > 0 ? maskPathRefs.current[idx - 1] : null;
          const stepTl = gsap.timeline();
          if (!cardEl || !pinEl || !shadowEl || !item) return stepTl;

          if (incomingMask && idx !== 3) {
            stepTl.to(
              incomingMask,
              {
                strokeDashoffset: 0,
                duration: 0.5,
                ease: "power3.out",
              },
              0
            );
          }

          stepTl
            .to(
              cardEl,
              {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.65,
                ease: "back.out(1.7)",
              },
              incomingMask && idx !== 3 ? 0.12 : 0
            )
            .to(
              pinEl,
              {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.45,
                ease: "back.out(2.2)",
              },
              "-=0.35"
            )
            .to(
              shadowEl,
              {
                opacity: 1,
                scale: 1,
                duration: 0.25,
                ease: "power2.out",
              },
              "<"
            );

          if (idx > 0) {
            const prevCard = cardRefs.current[idx - 1];
            if (prevCard) {
              stepTl.to(
                prevCard,
                {
                  opacity: 0.9,
                  duration: 0.35,
                  ease: "power2.out",
                },
                0.2
              );
            }
          }

          return stepTl;
        };

        // Row 1: Cards 01, 02, 03
        masterTl.add(buildCardStep(0));
        masterTl.add(buildCardStep(1));
        masterTl.add(buildCardStep(2));

        // Transition: Board pans down smoothly while 03->04 curved dotted connector draws to Row 2
        const panTl = gsap.timeline();
        const rowConnectorMask = maskPathRefs.current[2];
        if (panWrapperRef.current && panDistance > 0) {
          panTl.to(
            panWrapperRef.current,
            {
              y: -panDistance,
              duration: 1.1,
              ease: "power2.inOut",
            },
            0
          );
        }
        if (rowConnectorMask) {
          panTl.to(
            rowConnectorMask,
            {
              strokeDashoffset: 0,
              duration: 1.1,
              ease: "power1.inOut",
            },
            0
          );
        }
        masterTl.add(panTl);

        // Row 2: Cards 04, 05, 06 now framed cleanly inside viewport
        masterTl.add(buildCardStep(3));
        masterTl.add(buildCardStep(4));
        masterTl.add(buildCardStep(5));
      } else {
        // Mobile: Per-card ScrollTrigger with single bounce on pin, resets when scrolling back up
        CERTIFICATES_LIST.forEach((_, idx) => {
          const slotEl = slotRefs.current[idx];
          const cardEl = cardRefs.current[idx];
          const pinEl = pinRefs.current[idx];
          const shadowEl = pinShadowRefs.current[idx];
          const incomingMask = idx > 0 ? maskPathRefs.current[idx - 1] : null;
          if (!slotEl || !cardEl || !pinEl || !shadowEl) return;

          const cardTl = gsap.timeline({
            scrollTrigger: {
              trigger: slotEl,
              start: "top 78%",
              end: "bottom top",
              toggleActions: "play none none reset",
            },
          });

          if (incomingMask) {
            cardTl.to(
              incomingMask,
              {
                strokeDashoffset: 0,
                duration: 0.5,
                ease: "power3.out",
              },
              0
            );
          }

          cardTl
            .to(
              cardEl,
              {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.6,
                ease: "back.out(1.7)",
              },
              incomingMask ? 0.1 : 0
            )
            .to(
              pinEl,
              {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.42,
                ease: "back.out(2.2)",
              },
              "-=0.3"
            )
            .to(
              shadowEl,
              {
                opacity: 1,
                scale: 1,
                duration: 0.25,
                ease: "power2.out",
              },
              "<"
            );
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [connectors.length, isMobile, panDistance, reducedMotion, setHeaderTheme]);

  // Pause Lenis and handle Escape key when certificate modal is open
  useEffect(() => {
    if (lenisRef.current) {
      if (selectedCert) lenisRef.current.stop();
      else lenisRef.current.start();
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCert(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedCert, lenisRef]);

  return (
    <section
      id="certificates-section"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      aria-label="Certificates timeline"
      className={`relative z-[4] -mt-6 overflow-clip rounded-t-[24px] rounded-b-[28px] bg-[#ffffff] text-[#18231d] ${
        !reducedMotion && !isMobile ? "h-[440vh]" : "py-24"
      }`}
    >
      {/* Custom "View" Pill Cursor on Card Hover (Desktop, matching Works page) */}
      <motion.div
        style={{ x: springX, y: springY }}
        animate={{
          scale: cursorActive && !selectedCert ? 1 : 0,
          opacity: cursorActive && !selectedCert ? 1 : 0,
        }}
        transition={{ type: "spring", stiffness: 360, damping: 28 }}
        className="pointer-events-none fixed top-0 left-0 z-50 hidden h-[34px] w-[70px] items-center justify-center rounded-full bg-[#bfdb39] text-[#18231d] shadow-md md:flex"
      >
        <span className="type-body">View</span>
      </motion.div>
      <div
        className={`rounded-t-[24px] rounded-b-[28px] bg-[#ffffff] ${
          !reducedMotion && !isMobile
            ? "sticky top-0 h-[100svh] transform-gpu overflow-hidden px-5 will-change-transform md:px-10"
            : "px-5 md:px-10"
        }`}
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, transparent 0px, transparent 35px, rgba(24, 35, 29, 0.045) 35px, rgba(24, 35, 29, 0.045) 36px)",
        }}
      >
        <div
          ref={panWrapperRef}
          style={{ willChange: "transform" }}
          className={`mx-auto w-full max-w-[1160px] ${
            !reducedMotion && !isMobile ? "pt-24 pb-16" : ""
          }`}
        >
          {/* Animated Section Heading */}
          <div className="flex flex-col items-center text-center">
            <span className="cert-eyebrow font-mono text-[11px] uppercase tracking-widest text-[#1a5241]">
              [MILESTONES · CREDENTIALS]
            </span>
            <h2 className="type-h2 mt-2 flex flex-wrap justify-center gap-x-[0.26em] text-[#17231d]">
              {["Proof", "of", "Learning"].map((word) => (
                <span
                  key={word}
                  className="inline-block overflow-hidden py-[0.05em] align-bottom"
                >
                  <span className="cert-title-word inline-block">{word}</span>
                </span>
              ))}
            </h2>
            <span
              aria-hidden="true"
              className="cert-title-rule mt-3 block h-[3px] w-20 origin-center rounded-full bg-[#bfdb39]"
            />
            <p className="cert-subtitle type-h4 mt-3 max-w-[680px] text-[#5c5c5c]">
              Verified certificates &amp; hackathon milestones pinned in sequence.
            </p>
          </div>

          {/* 3-Per-Row Pinboard Grid (Desktop) / Alternating Stack (Mobile) */}
          <div ref={boardRef} className="relative mt-10 md:mt-12">
            {/* Curved Dashed SVG Connectors Layer */}
            {boardSize.width > 0 && connectors.length > 0 && (
              <svg
                width={boardSize.width}
                height={boardSize.height}
                viewBox={`0 0 ${boardSize.width} ${boardSize.height}`}
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10 overflow-visible"
              >
                <defs>
                  {connectors.map((conn, idx) => (
                    <mask
                      key={`mask-${conn.id}`}
                      id={`cert-line-mask-${idx}`}
                      maskUnits="userSpaceOnUse"
                    >
                      <path
                        ref={(el) => {
                          maskPathRefs.current[idx] = el;
                        }}
                        d={conn.d}
                        stroke="#ffffff"
                        strokeWidth="4"
                        fill="none"
                      />
                    </mask>
                  ))}
                </defs>

                {connectors.map((conn, idx) => (
                  <path
                    key={conn.id}
                    d={conn.d}
                    stroke="#18231d"
                    strokeOpacity="0.34"
                    strokeWidth="1.75"
                    strokeDasharray="5 7"
                    strokeLinecap="round"
                    mask={`url(#cert-line-mask-${idx})`}
                  />
                ))}
              </svg>
            )}

            {/* Cards Grid: 3 per row on desktop with generous vertical gap & center card staggered */}
            <div className="relative z-20 grid grid-cols-1 gap-y-16 md:grid-cols-3 md:gap-x-10 md:gap-y-32">
              {CERTIFICATES_LIST.map((item, idx) => {
                const isMiddleCol = idx % 3 === 1;
                const isLeftMobile = item.side === "left";
                return (
                  <div
                    key={item.id}
                    ref={(el) => {
                      slotRefs.current[idx] = el;
                    }}
                    className={`flex w-full ${
                      isLeftMobile ? "justify-start" : "justify-end"
                    } md:justify-center ${isMiddleCol ? "md:mt-10" : ""}`}
                  >
                    <CertificateCard
                      item={item}
                      onSelect={setSelectedCert}
                      onHoverStart={() => setCursorActive(true)}
                      onHoverEnd={() => setCursorActive(false)}
                      setCardRef={(el) => {
                        cardRefs.current[idx] = el;
                      }}
                      setPinRef={(el) => {
                        pinRefs.current[idx] = el;
                      }}
                      setPinShadowRef={(el) => {
                        pinShadowRefs.current[idx] = el;
                      }}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Click-to-Expand Redesigned Certificate Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedCert(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selectedCert.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#000000]/75 p-4 backdrop-blur-[3px]"
          >
            {/* Hover Wrapper Covering Card + Top & Sides: reveals outside X button on hover */}
            <motion.div
              initial={{ y: 40, opacity: 0, scale: 0.96 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 24, opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.35, ease: [0.53, 0, 0.44, 1] }}
              className="group/modal relative w-[92vw] max-w-[860px] px-4 pt-16 pb-6 md:px-14"
            >
              {/* Outside X Close Button above card (visible on hover over card or sides, always visible on mobile) */}
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate preview"
                className="absolute top-1 left-1/2 z-[60] flex h-11 w-11 -translate-x-1/2 cursor-pointer items-center justify-center rounded-full bg-[#fafafa] text-[#18231d] opacity-100 shadow-lg transition-all duration-200 hover:bg-[#bfdb39] focus-visible:opacity-100 md:scale-90 md:opacity-0 md:group-hover/modal:scale-100 md:group-hover/modal:opacity-100"
              >
                <svg viewBox="0 0 16 16" fill="none" className="h-4 w-4">
                  <path
                    d="M3.5 3.5L12.5 12.5M12.5 3.5L3.5 12.5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
              </button>

              {/* Redesigned Spacious Popup Card */}
              <div
                onClick={(e) => e.stopPropagation()}
                data-lenis-prevent
                className="relative max-h-[82svh] w-full overflow-y-auto rounded-[28px] bg-[#ffffff] p-4 shadow-2xl md:max-h-[86vh] md:p-6"
              >
                <div
                  className="rounded-[20px] p-6 md:p-10"
                  style={{
                    backgroundColor: CERTIFICATE_THEMES[selectedCert.theme].panelBg,
                  }}
                >
                  {/* Top Bar: Circular Company Logo + Issuer + Number */}
                  <div className="flex items-center justify-between gap-4 border-b border-[#18231d]/10 pb-6">
                    <div className="flex items-center gap-3.5">
                      {/* Small Circle Containing Company/Issuer Logo */}
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#18231d]/12 bg-[#ffffff] text-[#18231d] shadow-xs">
                        <IssuerLogo issuerKey={selectedCert.issuerKey} />
                      </div>
                      <div>
                        <p className="type-body-medium text-[#17231d]">
                          {selectedCert.issuer}
                        </p>
                        <p className="type-micro text-[#5c5c5c]">
                          Issued {selectedCert.date}
                        </p>
                      </div>
                    </div>

                    <span
                      className="type-h3"
                      style={{
                        color: CERTIFICATE_THEMES[selectedCert.theme].numberColor,
                      }}
                    >
                      {selectedCert.number}
                    </span>
                  </div>

                  {/* Main Body: Title & Copy on Left + Small Square Certificate Image on Right */}
                  <div className="mt-7 flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
                    <div className="flex-1">
                      <h3 className="type-h3 text-[#17231d]">
                        {selectedCert.title}
                      </h3>
                      <p className="type-body mt-4 max-w-[520px] text-[#3b3b3b]">
                        {selectedCert.description}
                      </p>
                    </div>

                    {/* Small Square Certificate Image */}
                    <div className="relative aspect-square w-28 shrink-0 overflow-hidden rounded-[18px] border border-[#18231d]/12 bg-[#ffffff] shadow-sm md:w-40">
                      <Image
                        src={selectedCert.image}
                        alt={selectedCert.title}
                        fill
                        sizes="(max-width: 768px) 112px, 160px"
                        className="object-cover"
                      />
                    </div>
                  </div>

                  {/* Bottom Footer: Credential ID + View Credential Button */}
                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#18231d]/12 pt-6">
                    <div>
                      <span className="type-micro block text-[#5c5c5c]">
                        Credential ID
                      </span>
                      <span className="font-mono text-[13px] text-[#18231d]">
                        {selectedCert.credentialId}
                      </span>
                    </div>

                    <a
                      href={selectedCert.verifyUrl}
                      target={
                        selectedCert.verifyUrl.startsWith("http")
                          ? "_blank"
                          : undefined
                      }
                      rel={
                        selectedCert.verifyUrl.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      onClick={() => {
                        if (!selectedCert.verifyUrl.startsWith("http")) {
                          setSelectedCert(null);
                        }
                      }}
                      className="type-meta inline-flex items-center gap-2 rounded-full bg-[#18231d] px-6 py-3 text-[#fafafa] transition-colors duration-200 hover:bg-[#bfdb39] hover:text-[#18231d]"
                    >
                      <span>View Credential</span>
                      <span>↗</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
