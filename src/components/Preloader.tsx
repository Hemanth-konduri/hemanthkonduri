"use client";

import React, {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BrandLogo } from "./Header";
import { useSiteContext } from "./SmoothScrollProvider";
import { SITE_INFO } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

const WORDS = ["Design", "Build", "Animate"];
const BG = "#18231d";
const FAILSAFE_MS = 6500;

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

/** Resolves quickly once DOM is interactive/complete (capped so slow external media never stalls). */
function whenReady(maxWaitMs = 900) {
  return new Promise<void>((resolve) => {
    if (document.readyState === "complete") {
      resolve();
      return;
    }
    const timer = window.setTimeout(resolve, maxWaitMs);
    window.addEventListener(
      "load",
      () => {
        window.clearTimeout(timer);
        resolve();
      },
      { once: true }
    );
  });
}

export function Preloader() {
  const { lenisRef } = useSiteContext();
  const [done, setDone] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const countWrapRef = useRef<HTMLDivElement>(null);
  const digitRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const brandRef = useRef<HTMLDivElement>(null);
  const wordsRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const lipSvgRef = useRef<SVGSVGElement>(null);

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  // Stop Lenis once parent SmoothScrollProvider has initialized it after commit
  useEffect(() => {
    if (reducedMotion || done) return;
    let activeLenis: (typeof lenisRef)["current"] = null;
    const raf = requestAnimationFrame(() => {
      activeLenis = lenisRef.current;
      activeLenis?.stop();
    });
    return () => {
      cancelAnimationFrame(raf);
      activeLenis?.start();
    };
  }, [done, lenisRef, reducedMotion]);

  useLayoutEffect(() => {
    if (reducedMotion) {
      const raf = requestAnimationFrame(() => setDone(true));
      return () => cancelAnimationFrame(raf);
    }

    const root = rootRef.current;
    const inner = innerRef.current;
    const countWrap = countWrapRef.current;
    const brand = brandRef.current;
    const words = wordsRef.current;
    const bar = barRef.current;
    const lipSvg = lipSvgRef.current;

    if (!root || !inner || !countWrap || !brand || !words || !bar || !lipSvg) {
      const raf = requestAnimationFrame(() => setDone(true));
      return () => cancelAnimationFrame(raf);
    }

    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    let killed = false;
    let finished = false;
    const state = { v: 0 };

    const release = () => {
      if (finished) return;
      finished = true;
      document.documentElement.style.overflow = prevOverflow;
      lenisRef.current?.start();
      try {
        ScrollTrigger.refresh();
      } catch {
        /* ignore */
      }
      window.dispatchEvent(new CustomEvent("preloader:done"));
      setDone(true);
    };

    const failsafe = window.setTimeout(release, FAILSAFE_MS);

    let lastShown = -1;
    const paint = () => {
      const rounded = Math.min(100, Math.max(0, Math.round(state.v)));
      gsap.set(bar, { scaleX: state.v / 100 });
      if (rounded === lastShown) return;
      lastShown = rounded;

      const s = String(rounded).padStart(3, "0");
      const zeros = Math.min((s.match(/^0*/) ?? [""])[0].length, 2);
      digitRefs.current.forEach((el, i) => {
        if (!el) return;
        el.textContent = s[i];
        el.style.opacity = i < zeros ? "0.22" : "1";
      });
    };

    paint();

    let ctx: gsap.Context | undefined;
    try {
      ctx = gsap.context(() => {
        gsap.set(brand, { yPercent: 115 });
        gsap.set(countWrap, { yPercent: 105 });
        gsap.set(bar, { scaleX: 0, transformOrigin: "left center" });
        gsap.set(lipSvg, { scaleY: 1, transformOrigin: "top center" });

        /* ---- Phase 2: 88 -> 100, brand reveal, smooth GPU curtain lift ---- */
        const finish = gsap.timeline({ paused: true, onComplete: release });

        finish
          .to(state, {
            v: 100,
            duration: 0.35,
            ease: "power2.out",
            onUpdate: paint,
          })
          .to(
            countWrap,
            { yPercent: -110, duration: 0.55, ease: "power3.inOut" },
            ">+0.08"
          )
          .to(
            brand,
            { yPercent: 0, duration: 0.65, ease: "power4.out" },
            "<+0.12"
          )
          .to(
            [".pre-meta", ".pre-foot"],
            { opacity: 0, duration: 0.28, ease: "power2.in" },
            ">+0.18"
          )
          .to(
            brand,
            { yPercent: -115, duration: 0.5, ease: "power3.inOut" },
            ">-0.05"
          )
          .addLabel("lift", ">-0.15")
          .to(
            inner,
            {
              yPercent: -14,
              duration: 0.85,
              ease: "power4.inOut",
            },
            "lift"
          )
          .to(
            root,
            {
              yPercent: -108,
              duration: 0.85,
              ease: "power4.inOut",
            },
            "lift"
          )
          .to(
            lipSvg,
            {
              scaleY: 0,
              duration: 0.75,
              ease: "power2.in",
            },
            "lift"
          )
          .call(
            () => window.dispatchEvent(new CustomEvent("preloader:reveal")),
            [],
            "lift+=0.1"
          );

        /* ---- Phase 1: single continuous fluid climb 0 -> 88 ---- */
        const intro = gsap.timeline({
          onComplete: () => {
            whenReady().then(() => {
              if (!killed) finish.play();
            });
          },
        });

        intro
          .fromTo(
            ".pre-meta",
            { y: 16, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.5,
              stagger: 0.06,
              ease: "power3.out",
            },
            0
          )
          .to(countWrap, { yPercent: 0, duration: 0.7, ease: "power4.out" }, 0.04)
          .fromTo(
            ".pre-foot",
            { y: 12, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.5,
              stagger: 0.06,
              ease: "power3.out",
            },
            0.12
          )
          .to(
            state,
            {
              v: 88,
              duration: 1.25,
              ease: "power2.inOut",
              onUpdate: paint,
            },
            0.05
          )
          .to(
            words,
            { yPercent: -33.333, duration: 0.42, ease: "power3.inOut" },
            0.42
          )
          .to(
            words,
            { yPercent: -66.666, duration: 0.42, ease: "power3.inOut" },
            0.88
          );
      }, root);
    } catch {
      release();
    }

    return () => {
      killed = true;
      window.clearTimeout(failsafe);
      ctx?.revert();
      document.documentElement.style.overflow = prevOverflow;
    };
  }, [lenisRef, reducedMotion]);

  if (done || reducedMotion) return null;

  return (
    <div
      ref={rootRef}
      aria-label="Loading portfolio"
      role="status"
      className="fixed inset-0 z-[100] text-[#fafafa] will-change-transform print:hidden"
      style={{ backgroundColor: BG }}
    >
      <div
        ref={innerRef}
        className="relative flex h-full w-full flex-col justify-between overflow-hidden px-5 py-7 will-change-transform md:px-10 md:py-9"
      >
        {/* Top row */}
        <div className="mx-auto flex w-full max-w-[1440px] items-start justify-between">
          <div className="pre-meta flex items-center gap-4">
            <BrandLogo className="h-9 w-12 text-[#fafafa]" />
            <span className="type-meta text-[#fafafa]/60">
              {SITE_INFO.copyright}
            </span>
          </div>
          <span className="pre-meta type-meta inline-flex items-center gap-2 text-[#fafafa]/60">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#bfdb39]" />
            Loading
          </span>
        </div>

        {/* Center brand name inside its own tight overflow mask */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-5">
          <div className="overflow-hidden py-2">
            <div ref={brandRef} className="will-change-transform">
              <p className="whitespace-nowrap text-center text-[clamp(44px,11vw,180px)] font-normal leading-[1] tracking-[-0.045em]">
                {SITE_INFO.brandName}
                <span className="text-[#bfdb39]">.</span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom row: word cycle (left) and stabilized counter (right) */}
        <div className="mx-auto flex w-full max-w-[1440px] items-end justify-between gap-6 pb-4">
          <div className="pre-foot hidden pb-3 sm:block">
            <p className="type-meta mb-2 text-[#fafafa]/50">Loading</p>
            <div className="h-[1.3em] overflow-hidden text-[clamp(22px,3vw,40px)] leading-[1.3] tracking-[-0.02em]">
              <div ref={wordsRef} className="will-change-transform">
                {WORDS.map((w) => (
                  <div key={w} className="h-[1.3em]">
                    {w}
                    <span className="text-[#bfdb39]">.</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="ml-auto overflow-hidden pt-4">
            <div ref={countWrapRef} className="will-change-transform">
              <div className="flex text-[clamp(110px,26vw,380px)] font-normal leading-[0.8] tracking-[-0.04em] tabular-nums">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    ref={(el) => {
                      digitRefs.current[i] = el;
                    }}
                    className="inline-block w-[0.62em] text-center"
                  >
                    0
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* GPU-composited scaleX progress line */}
        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-[#fafafa]/10">
          <div
            ref={barRef}
            className="h-full w-full origin-left bg-[#bfdb39] will-change-transform"
          />
        </div>
      </div>

      {/* Curved lip that scales flat as the curtain lifts */}
      <svg
        ref={lipSvgRef}
        aria-hidden="true"
        viewBox="0 0 100 10"
        preserveAspectRatio="none"
        className="absolute left-0 top-[calc(100%-1px)] h-[8vw] w-full will-change-transform"
      >
        <path fill={BG} d="M0 0H100Q50 10 0 0Z" />
      </svg>
    </div>
  );
}
