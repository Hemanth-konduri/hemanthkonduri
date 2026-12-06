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
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import {
  ABOUT_CAPABILITIES,
  ABOUT_VALUES,
  CapabilityItem,
  SITE_INFO,
} from "@/data/portfolio";
import { useSiteContext } from "./SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

const EASE = [0.53, 0, 0.44, 1] as const;
const HERO_WORDS = ["Living", "and", "breathing", "code", "&", "design"];
const APPROACH =
  "Always curious, always shipping, enjoying every step of engineering. Even the debugging hours.";
const BUILD_LOOP = [
  { step: "01", title: "Architect", note: "Clear data models, types & APIs" },
  { step: "02", title: "Animate", note: "60fps GSAP + Lenis motion UI" },
  { step: "03", title: "Ship", note: "Measured, accessible, production-ready" },
] as const;
const VALUE_TITLES = [
  "Systems First",
  "Readable by Design",
  "Speed & Iteration",
  "Endless Curiosity",
] as const;
const PORTRAIT_TAGS = ["Full-stack", "Clean APIs", "Interactive UI"];

const STUDENT_SNAPSHOT = [
  { label: "Degree", value: "B.Tech Computer Science" },
  { label: "Year", value: "3rd Year · Class of 2027" },
  { label: "Status", value: "Open to Internships & Collab", live: true },
] as const;

const EDUCATION_ITEMS = [
  {
    period: "2023 — 2027",
    badge: "Ongoing · 3rd Year",
    degree: "B.Tech in Computer Science & Engineering",
    institution: "Your University / Institute Name",
    score: "CGPA: 8.8 / 10",
    highlights: [
      "Data Structures & Algorithms",
      "Operating Systems",
      "DBMS",
      "Computer Networks",
      "Web Engineering",
    ],
  },
  {
    period: "2021 — 2023",
    badge: "Completed",
    degree: "Higher Secondary (Class XII · Science & CS)",
    institution: "Your Junior College / School Name",
    score: "Percentage: 94%",
    highlights: ["Mathematics", "Physics", "Computer Science"],
  },
] as const;

const TECH_STACK = [
  "Next.js",
  "TypeScript",
  "React",
  "Node.js",
  "PostgreSQL",
  "GSAP",
  "Lenis",
  "Tailwind CSS",
  "Python",
  "Docker",
  "REST APIs",
  "Git",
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

/* ------------------------------------------------------------------ */
/* Capability badges (unchanged motion language)                       */
/* ------------------------------------------------------------------ */
function CapabilityMotionBadge({
  variant,
}: {
  variant: CapabilityItem["variant"];
}) {
  const shell =
    "flex h-14 w-14 items-center justify-center rounded-full border border-[#18231d]/15 bg-[#fafafa] md:h-16 md:w-16";

  if (variant === "design") {
    return (
      <div className={shell}>
        <motion.svg
          viewBox="0 0 36 36"
          fill="none"
          className="h-8 w-8 text-[#18231d]"
          animate={{ rotate: [0, 90, 90, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        >
          <rect
            x="6"
            y="6"
            width="10"
            height="10"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <circle cx="25" cy="11" r="5" fill="#bfdb39" />
          <path
            d="M6 26C6 22.6863 8.68629 20 12 20H24C27.3137 20 30 22.6863 30 26V30H6V26Z"
            stroke="currentColor"
            strokeWidth="1.6"
          />
        </motion.svg>
      </div>
    );
  }

  if (variant === "framer") {
    return (
      <div className={shell}>
        <motion.svg
          viewBox="0 0 36 36"
          fill="none"
          className="h-8 w-8 text-[#18231d]"
          animate={{ scale: [1, 1.12, 1] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
        >
          <path d="M9 6H27V15H18L9 6Z" fill="#18231d" />
          <path d="M9 15H18L27 24H9V15Z" fill="#bfdb39" />
          <path d="M9 24H18V31L9 24Z" fill="#1a5241" />
        </motion.svg>
      </div>
    );
  }

  return (
    <div className={shell}>
      <motion.svg
        viewBox="0 0 36 36"
        fill="none"
        className="h-8 w-8 text-[#18231d]"
        animate={{ y: [0, -3, 0] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
      >
        <circle
          cx="18"
          cy="18"
          r="11"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path
          d="M13 18.5L16.5 22L23.5 14"
          stroke="#1a5241"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </motion.svg>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Lenis-velocity + GSAP ticker driven tech stack marquee              */
/* ------------------------------------------------------------------ */
function TechStackMarquee({ reducedMotion }: { reducedMotion: boolean }) {
  const { lenisRef } = useSiteContext();
  const trackRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);

  useLayoutEffect(() => {
    if (reducedMotion || !trackRef.current) return;

    const track = trackRef.current;
    let xPercent = 0;
    let direction = -1;
    let smoothBoost = 0;

    const wrapX = gsap.utils.wrap(-50, 0);

    const tick = (_time: number, deltaTime: number) => {
      const dt = Math.min(deltaTime, 50) / 1000;
      const velocity = lenisRef.current?.velocity ?? 0;

      if (Math.abs(velocity) > 0.25) {
        direction = velocity > 0 ? -1 : 1;
      }

      const targetBoost = Math.min(Math.abs(velocity) * 0.42, 14);
      smoothBoost += (targetBoost - smoothBoost) * 0.12;

      const baseSpeed = pausedRef.current ? 1.1 : 3.2;
      xPercent = wrapX(xPercent + direction * (baseSpeed + smoothBoost) * dt);
      gsap.set(track, { xPercent });
    };

    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
    };
  }, [lenisRef, reducedMotion]);

  if (reducedMotion) {
    return (
      <div className="rounded-[20px] border border-[#18231d]/12 bg-[#18231d] px-6 py-5 text-[#fafafa]">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {TECH_STACK.map((tech) => (
            <span
              key={tech}
              className="type-meta inline-flex items-center gap-2.5 text-[#fafafa]/90"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#bfdb39]" />
              {tech}
            </span>
          ))}
        </div>
      </div>
    );
  }

  const renderGroup = (prefix: string, ariaHidden?: boolean) => (
    <div
      aria-hidden={ariaHidden}
      className="flex shrink-0 items-center gap-8 pr-8 md:gap-12 md:pr-12"
    >
      {TECH_STACK.map((tech) => (
        <span
          key={`${prefix}-${tech}`}
          className="inline-flex shrink-0 items-center gap-4 md:gap-6"
        >
          <span className="type-h5 whitespace-nowrap font-normal tracking-tight text-[#fafafa]/90">
            {tech}
          </span>
          <span className="h-2 w-2 shrink-0 rounded-full bg-[#bfdb39]" />
        </span>
      ))}
    </div>
  );

  return (
    <div
      onMouseEnter={() => {
        pausedRef.current = true;
      }}
      onMouseLeave={() => {
        pausedRef.current = false;
      }}
      aria-label="Core technologies and tools"
      className="relative overflow-hidden rounded-[20px] bg-[#18231d] py-5 text-[#fafafa] shadow-[0_20px_50px_-30px_rgba(24,35,29,0.5)] md:py-6"
    >
      <div
        className="pointer-events-none"
        style={{
          WebkitMaskImage:
            "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
          maskImage:
            "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
        }}
      >
        <div ref={trackRef} className="flex w-max will-change-transform">
          {renderGroup("a")}
          {renderGroup("b", true)}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Education section (GSAP ScrollTrigger + Lenis)                      */
/* ------------------------------------------------------------------ */
function EducationSection({ reducedMotion }: { reducedMotion: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      const rows = gsap.utils.toArray<HTMLElement>(".education-card");
      const lines = gsap.utils.toArray<HTMLElement>(".education-line");

      gsap.fromTo(
        rows,
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.14,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        lines,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 78%",
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-24"
    >
      <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-32">
            <p className="type-meta uppercase tracking-widest text-[#1a5241]">
              Academic Background
            </p>
            <h3 className="type-h3 mt-2 text-[#17231d]">Education</h3>
          </div>
        </div>

        <div className="flex flex-col gap-5 md:col-span-8">
          {EDUCATION_ITEMS.map((edu) => (
            <article
              key={edu.degree}
              className="education-card rounded-[20px] border border-[#18231d]/12 bg-[#fafafa]/65 p-6 transition-colors duration-500 hover:border-[#18231d]/30 hover:bg-[#fafafa] md:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="type-meta inline-flex items-center gap-2 text-[#1a5241]">
                  <span className="h-2 w-2 rounded-full bg-[#bfdb39]" />
                  {edu.period}
                </span>
                <span className="type-micro rounded-full border border-[#18231d]/12 bg-[#e9e8e8]/70 px-3 py-1 uppercase tracking-wider text-[#17231d]">
                  {edu.badge}
                </span>
              </div>

              <h4 className="type-h4 mt-4 text-[#17231d]">{edu.degree}</h4>

              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[#3b3b3b]">
                <p className="type-body-medium">{edu.institution}</p>
                <p className="type-meta text-[#17231d]">{edu.score}</p>
              </div>

              <div className="education-line my-5 h-px w-full origin-left bg-[#18231d]/12" />

              <div className="flex flex-wrap gap-2">
                {edu.highlights.map((topic) => (
                  <span
                    key={topic}
                    className="type-meta rounded-full border border-[#18231d]/12 bg-[#e9e8e8]/55 px-3 py-1 text-[#3b3b3b]"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Capabilities: click a row to open it                                */
/* ------------------------------------------------------------------ */
function CapabilityList() {
  const [active, setActive] = useState(0);

  return (
    <div className="flex flex-col gap-3">
      {ABOUT_CAPABILITIES.map((cap, idx) => {
        const open = active === idx;
        return (
          <motion.div
            key={cap.number}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: idx * 0.06, ease: EASE }}
          >
            <button
              type="button"
              onClick={() => setActive(idx)}
              onFocus={() => setActive(idx)}
              aria-expanded={open}
              className={`relative w-full overflow-hidden rounded-[20px] border text-left transition-colors duration-500 ${
                open
                  ? "border-[#18231d] bg-[#18231d] text-[#fafafa]"
                  : "border-[#18231d]/12 bg-[#fafafa]/50 text-[#17231d] hover:border-[#18231d]/35"
              }`}
            >
              <span
                className={`absolute left-0 top-0 h-full w-1.5 origin-top bg-[#bfdb39] transition-transform duration-500 ${
                  open ? "scale-y-100" : "scale-y-0"
                }`}
              />
              <span className="flex items-center gap-4 px-5 py-5 md:gap-6 md:px-10 md:py-8">
                <span
                  className={`type-meta w-8 shrink-0 transition-colors duration-500 ${
                    open ? "text-[#bfdb39]" : "text-[#5c5c5c]"
                  }`}
                >
                  {cap.number}
                </span>
                <span className="type-h5 flex-1">{cap.title}</span>
                <span className="shrink-0">
                  <CapabilityMotionBadge variant={cap.variant} />
                </span>
              </span>

              <AnimatePresence initial={false}>
                {open && (
                  <motion.span
                    key="detail"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.5, ease: EASE }}
                    className="block overflow-hidden"
                  >
                    <span className="type-body block max-w-[640px] pb-6 pl-14 pr-5 text-[#fafafa]/75 md:pb-10 md:pl-[6rem] md:pr-6">
                      {cap.description}
                    </span>
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </motion.div>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */
export function AboutClient() {
  const { setHeaderTheme } = useSiteContext();
  const rootRef = useRef<HTMLDivElement>(null);
  const darkSectionRef = useRef<HTMLElement>(null);
  const approachRef = useRef<HTMLHeadingElement>(null);

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  useEffect(() => {
    setHeaderTheme("dark");

    const ctx = gsap.context(() => {
      if (darkSectionRef.current) {
        ScrollTrigger.create({
          trigger: darkSectionRef.current,
          start: "top 80px",
          end: "bottom 80px",
          onEnter: () => setHeaderTheme("light"),
          onEnterBack: () => setHeaderTheme("light"),
          onLeaveBack: () => setHeaderTheme("dark"),
        });
      }

      if (approachRef.current) {
        gsap.to(".approach-word", {
          opacity: 1,
          stagger: 0.12,
          ease: "none",
          scrollTrigger: {
            trigger: approachRef.current,
            start: "top 80%",
            end: "bottom 50%",
            scrub: true,
          },
        });
      }
    }, rootRef);

    return () => ctx.revert();
  }, [setHeaderTheme]);

  useLayoutEffect(() => {
    const darkEl = darkSectionRef.current;
    if (!darkEl || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".loop-pill",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".loop-grid",
            start: "top 82%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".value-card",
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".values-grid",
            start: "top 80%",
            once: true,
          },
        }
      );
    }, darkEl);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div
      ref={rootRef}
      className="relative rounded-b-[20px] bg-[#e9e8e8] text-[#18231d]"
    >
      {/* ===== 01 HERO + SNAPSHOT + TECH MARQUEE + YEAR-BY-YEAR JOURNEY ===== */}
      <section className="mx-auto max-w-[1440px] px-5 pt-32 pb-12 md:px-10 md:pt-44 md:pb-16">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <h1 className="type-h1-relaxed flex max-w-[1060px] flex-wrap gap-x-[0.25em] text-[#17231d]">
            {HERO_WORDS.map((word, i) => (
              <span
                key={`${word}-${i}`}
                className="inline-block overflow-hidden py-[0.06em] align-bottom"
              >
                <motion.span
                  className="inline-block"
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{
                    delay: 0.1 + i * 0.07,
                    duration: 0.8,
                    ease: EASE,
                  }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          <div className="flex flex-wrap items-center gap-3">
            <motion.span
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="type-meta inline-flex items-center gap-2.5 rounded-full bg-[#18231d] px-4 py-2 text-[#fafafa]"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#bfdb39] opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#bfdb39]" />
              </span>
              3rd-year CS
            </motion.span>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.68, duration: 0.6 }}
            >
              <Link
                href="/resume"
                className="type-meta inline-flex items-center gap-2 rounded-full border border-[#18231d]/20 bg-[#fafafa] px-4 py-2 text-[#17231d] transition-colors hover:border-[#bfdb39] hover:bg-[#bfdb39]"
              >
                <span>Resume</span>
                <span aria-hidden="true">&nearr;</span>
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Degree / Year / Status snapshot */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.7, ease: EASE }}
          className="mt-12 grid grid-cols-1 divide-y divide-[#18231d]/12 border-y border-[#18231d]/12 md:mt-14 md:grid-cols-3 md:divide-x md:divide-y-0"
        >
          {STUDENT_SNAPSHOT.map((item) => (
            <div
              key={item.label}
              className="py-5 md:px-8 md:py-6 first:md:pl-0 last:md:pr-0"
            >
              <p className="type-meta uppercase tracking-widest text-[#5c5c5c]">
                {item.label}
              </p>
              <p className="type-h5 mt-2 flex items-center gap-2.5 text-[#17231d]">
                {"live" in item && item.live && (
                  <span className="h-2 w-2 shrink-0 rounded-full bg-[#1a5241]" />
                )}
                {item.value}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Lenis-velocity driven GSAP Tech Stack Marquee */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.75, ease: EASE }}
          className="mt-10 md:mt-12"
        >
          <TechStackMarquee reducedMotion={reducedMotion} />
        </motion.div>
      </section>

      {/* ===== 02 BIO + PORTRAIT ===== */}
      <section className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28">
        <div className="grid grid-cols-1 items-center gap-16 md:grid-cols-12">
          <motion.div
            initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
            whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 1, ease: EASE }}
            className="md:col-span-5"
          >
            <div className="group relative mx-auto w-full max-w-[420px]">
              <div className="absolute inset-0 -rotate-[5deg] rounded-[20px] bg-[#bfdb39] transition-transform duration-700 group-hover:-rotate-[1deg]" />
              <div className="relative aspect-[2/3] overflow-hidden rounded-[20px] bg-[#c2c2c2]/30">
                <Image
                  src={SITE_INFO.aboutPortrait}
                  alt="Hemanth developer portrait"
                  fill
                  sizes="(max-width: 768px) 100vw, 420px"
                  className="object-cover transition-transform duration-[1200ms] group-hover:scale-[1.04]"
                />
              </div>
              <div className="absolute -right-2 bottom-10 flex flex-col items-end gap-2 md:-right-6">
                {PORTRAIT_TAGS.map((tag, i) => (
                  <span
                    key={tag}
                    className="type-meta rounded-full border border-[#18231d]/15 bg-[#fafafa] px-3.5 py-1.5 text-[#17231d] shadow-[0_10px_24px_-14px_rgba(24,35,29,0.5)]"
                    style={{ transform: `rotate(${i % 2 ? -2 : 2}deg)` }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="md:col-span-7 md:pl-6"
          >
            <h3 className="type-h3 text-[#17231d]">
              3rd-year CS student building full-stack products, clean APIs, and
              interactive web experiences.
            </h3>
            <h4 className="type-h4 mt-7 max-w-[560px] text-[#3b3b3b]">
              I combine software engineering fundamentals with modern UI
              motion—turning complex ideas into fast, reliable applications.
            </h4>
          </motion.div>
        </div>
      </section>

      {/* ===== 03 EDUCATION ===== */}
      <EducationSection reducedMotion={reducedMotion} />

      {/* ===== 04 I CAN HELP YOU WITH ===== */}
      <section className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-24">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <motion.h3
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6 }}
              className="type-h3 text-[#17231d] md:sticky md:top-32"
            >
              I can help you with
            </motion.h3>
          </div>
          <div className="md:col-span-8">
            <CapabilityList />
          </div>
        </div>
      </section>

      {/* ===== 05 APPROACH & VALUES (DARK BAND) ===== */}
      <section
        ref={darkSectionRef}
        className="rounded-[20px] bg-[#18231d] px-5 py-20 text-[#fafafa] md:px-10 md:py-28"
      >
        <div className="mx-auto max-w-[1440px]">
          <div className="grid grid-cols-1 gap-10 border-b border-[#fafafa]/15 pb-16 md:grid-cols-12 md:pb-20">
            <div className="md:col-span-4">
              <div className="md:sticky md:top-32">
                <p className="type-meta uppercase tracking-widest text-[#bfdb39]">
                  Approach
                </p>
                <p className="type-body mt-3 max-w-[260px] text-[#fafafa]/60">
                  How I take an idea from first wireframe to deployed code.
                </p>
              </div>
            </div>

            <div className="md:col-span-8">
              <h3 ref={approachRef} className="type-h3 text-[#fafafa]">
                {APPROACH.split(" ").map((word, i) => (
                  <span
                    key={`${word}-${i}`}
                    className="approach-word mr-[0.25em] inline-block opacity-25"
                  >
                    {word}
                  </span>
                ))}
              </h3>

              {/* 3-step build loop */}
              <div className="loop-grid mt-10 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                {BUILD_LOOP.map((item) => (
                  <div
                    key={item.step}
                    className="loop-pill rounded-[16px] border border-[#fafafa]/12 bg-[#fafafa]/[0.04] p-5 transition-colors duration-300 hover:border-[#bfdb39]/45"
                  >
                    <div className="flex items-center justify-between">
                      <span className="type-meta font-medium text-[#bfdb39]">
                        {item.step}
                      </span>
                      <span className="h-1.5 w-1.5 rounded-full bg-[#bfdb39]" />
                    </div>
                    <p className="type-h5 mt-3 text-[#fafafa]">{item.title}</p>
                    <p className="type-meta mt-1.5 text-[#fafafa]/65">
                      {item.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-10 pt-16 md:grid-cols-12 md:pt-20">
            <div className="md:col-span-4">
              <div className="md:sticky md:top-32">
                <p className="type-meta uppercase tracking-widest text-[#bfdb39]">
                  Values
                </p>
                <h4 className="type-h4 mt-2 text-[#fafafa]">
                  Principles behind every commit
                </h4>
              </div>
            </div>

            <div className="values-grid grid grid-cols-1 gap-4 sm:grid-cols-2 md:col-span-8">
              {ABOUT_VALUES.map((val, idx) => (
                <article
                  key={val}
                  className="value-card group relative flex flex-col justify-between overflow-hidden rounded-[20px] border border-[#fafafa]/12 bg-[#fafafa]/[0.04] p-6 transition-colors duration-500 hover:border-[#bfdb39]/60 hover:bg-[#fafafa]/[0.07] md:p-7"
                >
                  <span className="absolute left-0 top-0 h-[2px] w-0 bg-[#bfdb39] transition-all duration-500 group-hover:w-full" />

                  <div className="flex items-center justify-between gap-3">
                    <span className="type-meta font-medium text-[#bfdb39]">
                      0{idx + 1}
                    </span>
                    <span className="type-micro rounded-full border border-[#fafafa]/15 px-2.5 py-1 uppercase tracking-wider text-[#fafafa]/70 transition-colors duration-300 group-hover:border-[#bfdb39]/50 group-hover:text-[#bfdb39]">
                      {VALUE_TITLES[idx] ?? "Principle"}
                    </span>
                  </div>

                  <p className="type-h5 mt-8 text-[#fafafa] transition-transform duration-500 group-hover:translate-x-1">
                    {val}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}