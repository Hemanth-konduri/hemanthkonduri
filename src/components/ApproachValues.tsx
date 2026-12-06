"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  AnimatePresence,
  MotionValue,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import { ABOUT_VALUES } from "@/data/portfolio";
import { useSiteContext } from "./SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

const EASE = [0.53, 0, 0.44, 1] as const;

const APPROACH =
  "Always curious, always shipping, enjoying every step of engineering. Even the debugging hours.";

const STEPS = [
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

/* ------------------------------------------------------------------ */
/* Approach statement: each word lights up with the scroll             */
/* ------------------------------------------------------------------ */
function Word({
  word,
  progress,
  i,
  n,
}: {
  word: string;
  progress: MotionValue<number>;
  i: number;
  n: number;
}) {
  const a = (i / n) * 0.85;
  const opacity = useTransform(progress, [a, a + 0.15], [0.18, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.22em] inline-block">
      {word}
    </motion.span>
  );
}

function Lead({ reducedMotion }: { reducedMotion: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 85%", "end 50%"],
  });
  const words = APPROACH.split(" ");

  return (
    <div ref={ref} className="mx-auto max-w-[1440px] px-5 md:px-10">
      <p className="type-meta uppercase tracking-widest text-[#bfdb39]">
        Approach
      </p>
      <h3 className="mt-6 max-w-[1180px] text-[clamp(34px,5.6vw,92px)] font-normal leading-[1] tracking-[-0.04em]">
        {words.map((w, i) =>
          reducedMotion ? (
            <span key={`${w}-${i}`} className="mr-[0.22em] inline-block">
              {w}
            </span>
          ) : (
            <Word
              key={`${w}-${i}`}
              word={w}
              progress={scrollYProgress}
              i={i}
              n={words.length}
            />
          )
        )}
      </h3>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Sticky build scene: one word + one diagram per step                 */
/* ------------------------------------------------------------------ */
function StepVisual({ index }: { index: number }) {
  const draw = (delay: number, duration = 0.8) => ({
    initial: { pathLength: 0 },
    animate: { pathLength: 1 },
    transition: { duration, delay, ease: EASE },
  });

  if (index === 0) {
    const boxes = [
      { x: 24, y: 30 },
      { x: 236, y: 30 },
      { x: 130, y: 190 },
    ];
    return (
      <svg viewBox="0 0 400 320" fill="none" className="h-full w-full text-[#fafafa]">
        <motion.path
          d="M94 126V158H200V190"
          stroke="#bfdb39"
          strokeWidth="2"
          strokeLinecap="round"
          {...draw(0.9)}
        />
        <motion.path
          d="M306 126V158H200"
          stroke="#bfdb39"
          strokeWidth="2"
          strokeLinecap="round"
          {...draw(1.1)}
        />
        {boxes.map((b, i) => (
          <g key={i}>
            <motion.rect
              x={b.x}
              y={b.y}
              width="140"
              height="96"
              rx="14"
              stroke="currentColor"
              strokeWidth="1.6"
              {...draw(i * 0.2, 0.9)}
            />
            {[0, 1, 2].map((r) => (
              <motion.line
                key={r}
                x1={b.x + 16}
                x2={b.x + 16 + (r === 0 ? 60 : 100 - r * 24)}
                y1={b.y + 28 + r * 22}
                y2={b.y + 28 + r * 22}
                stroke={r === 0 ? "#bfdb39" : "currentColor"}
                strokeOpacity={r === 0 ? 1 : 0.4}
                strokeWidth="3"
                strokeLinecap="round"
                {...draw(0.6 + i * 0.2 + r * 0.1, 0.5)}
              />
            ))}
          </g>
        ))}
      </svg>
    );
  }

  if (index === 1) {
    const path = "M24 270C120 270 160 50 376 50";
    return (
      <svg viewBox="0 0 400 320" fill="none" className="h-full w-full text-[#fafafa]">
        <line x1="24" x2="376" y1="270" y2="270" stroke="currentColor" strokeOpacity="0.2" />
        <line x1="24" x2="24" y1="40" y2="270" stroke="currentColor" strokeOpacity="0.2" />
        {[1, 2, 3].map((g) => (
          <line
            key={g}
            x1="24"
            x2="376"
            y1={270 - g * 55}
            y2={270 - g * 55}
            stroke="currentColor"
            strokeOpacity="0.08"
          />
        ))}
        <motion.path
          d={path}
          stroke="#bfdb39"
          strokeWidth="3"
          strokeLinecap="round"
          {...draw(0.1, 1.4)}
        />
        <circle r="9" fill="#fafafa">
          <animateMotion dur="3s" repeatCount="indefinite" path={path} />
        </circle>
        <text
          x="376"
          y="302"
          textAnchor="end"
          fill="currentColor"
          fillOpacity="0.55"
          fontSize="14"
          fontFamily="ui-monospace, monospace"
        >
          60fps
        </text>
      </svg>
    );
  }

  const rows = ["Measured", "Accessible", "Production-ready"];
  return (
    <svg viewBox="0 0 400 320" fill="none" className="h-full w-full text-[#fafafa]">
      {rows.map((t, i) => (
        <g key={t} transform={`translate(32 ${50 + i * 78})`}>
          <motion.rect
            width="336"
            height="56"
            rx="28"
            stroke="currentColor"
            strokeOpacity="0.3"
            strokeWidth="1.4"
            {...draw(i * 0.3, 0.7)}
          />
          <motion.circle
            cx="28"
            cy="28"
            r="14"
            fill="#bfdb39"
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.4 + i * 0.35 }}
          />
          <motion.path
            d="M21 28.5l5 5 9-10"
            stroke="#18231d"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            {...draw(0.6 + i * 0.35, 0.4)}
          />
          <text x="56" y="34" fill="currentColor" fontSize="17">
            {t}
          </text>
        </g>
      ))}
    </svg>
  );
}

function BuildScene() {
  const ref = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const s = Math.min(STEPS.length - 1, Math.max(0, Math.floor(v * STEPS.length)));
    setStep((prev) => (prev === s ? prev : s));
  });

  return (
    <div
      ref={ref}
      style={{ height: `${STEPS.length * 100}vh` }}
      className="relative hidden md:block"
    >
      <div className="sticky top-0 flex h-screen items-center">
        <div className="mx-auto grid w-full max-w-[1440px] grid-cols-12 items-center gap-10 px-10 pt-20">
          <div className="col-span-6">
            <p className="type-meta max-w-[360px] text-[#fafafa]/55">
              How I take an idea from first wireframe to deployed code.
            </p>

            <div className="relative mt-6 h-[clamp(110px,13vw,210px)] overflow-hidden">
              <AnimatePresence mode="wait" initial={false}>
                <motion.h4
                  key={step}
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  exit={{ y: "-100%" }}
                  transition={{ duration: 0.55, ease: EASE }}
                  className="absolute inset-0 text-[clamp(72px,11vw,176px)] font-normal leading-[1.1] tracking-[-0.05em] text-[#bfdb39]"
                >
                  {STEPS[step].title}
                </motion.h4>
              </AnimatePresence>
            </div>

            <div className="mt-4 h-14">
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={step}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="type-h5 max-w-[460px] text-[#fafafa]"
                >
                  {STEPS[step].note}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

          <div className="col-span-6">
            <div className="relative aspect-[5/4] w-full overflow-hidden rounded-[28px] border border-[#fafafa]/12 bg-[#1a5241]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={step}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.03 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="absolute inset-0 p-8"
                >
                  <StepVisual index={step} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* Mobile + reduced-motion version of the three steps */
function StepsList() {
  return (
    <ol className="mx-auto grid max-w-[1440px] gap-4 px-5 sm:grid-cols-3 md:px-10">
      {STEPS.map((s, i) => (
        <motion.li
          key={s.step}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, delay: i * 0.08, ease: EASE }}
          className="rounded-[24px] border border-[#fafafa]/12 bg-[#fafafa]/[0.04] p-6"
        >
          <span className="type-meta text-[#fafafa]/60">{s.step}</span>
          <p className="mt-6 text-[clamp(40px,10vw,64px)] leading-[1.05] tracking-[-0.04em] text-[#bfdb39]">
            {s.title}
          </p>
          <p className="type-body mt-3 text-[#fafafa]/70">{s.note}</p>
        </motion.li>
      ))}
    </ol>
  );
}

/* ------------------------------------------------------------------ */
/* Values: expanding panels (desktop) / stacked cards (mobile)         */
/* ------------------------------------------------------------------ */
function Values() {
  const [active, setActive] = useState(0);

  return (
    <div className="mx-auto max-w-[1440px] px-5 md:px-10">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.7, ease: EASE }}
        className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
      >
        <div>
          <p className="type-meta uppercase tracking-widest text-[#bfdb39]">
            Values
          </p>
          <h3 className="mt-5 text-[clamp(36px,5.4vw,88px)] font-normal leading-[1] tracking-[-0.04em]">
            Principles behind
            <br />
            every commit
          </h3>
        </div>
        <p className="type-body hidden max-w-[260px] text-[#fafafa]/55 md:block">
          Hover or tap a principle to open it.
        </p>
      </motion.div>

      <div className="mt-12 flex flex-col gap-3 md:mt-16 md:h-[min(68vh,520px)] md:flex-row md:gap-4">
        {ABOUT_VALUES.map((text, i) => {
          const on = active === i;
          const title = VALUE_TITLES[i] ?? "Principle";
          return (
            <motion.div
              key={text}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: EASE }}
              role="button"
              tabIndex={0}
              aria-pressed={on}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setActive(i);
                }
              }}
              style={{ "--g": on ? 3.4 : 1 } as React.CSSProperties}
              className={`group relative min-h-[190px] cursor-pointer overflow-hidden rounded-[24px] border p-6 text-left outline-none transition-[flex,background-color,border-color,color] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:ring-2 focus-visible:ring-[#bfdb39] md:min-h-0 md:p-8 md:[flex:var(--g)_1_0%] ${
                on
                  ? "border-[#bfdb39] bg-[#bfdb39] text-[#18231d]"
                  : "border-[#fafafa]/12 bg-[#fafafa]/[0.04] text-[#fafafa] hover:border-[#fafafa]/30"
              }`}
            >
              <span
                className={`type-meta font-medium transition-colors duration-500 ${
                  on ? "text-[#18231d]" : "text-[#bfdb39]"
                }`}
              >
                0{i + 1}
              </span>

              {/* Collapsed state: vertical title (desktop) */}
              <span
                aria-hidden="true"
                className={`absolute bottom-8 left-7 hidden rotate-180 text-[clamp(20px,2vw,30px)] tracking-[-0.02em] transition-opacity duration-300 [writing-mode:vertical-rl] md:block ${
                  on ? "opacity-0" : "opacity-100 delay-300"
                }`}
              >
                {title}
              </span>

              {/* Expanded content (always visible on mobile) */}
              <div
                className={`mt-10 transition-all duration-500 md:absolute md:inset-x-8 md:bottom-8 md:mt-0 md:w-[min(460px,34vw)] ${
                  on
                    ? "md:translate-y-0 md:opacity-100 md:delay-300"
                    : "md:pointer-events-none md:translate-y-4 md:opacity-0"
                }`}
              >
                <h4 className="text-[clamp(28px,3.4vw,52px)] font-normal leading-[1.02] tracking-[-0.03em]">
                  {title}
                </h4>
                <p
                  className={`type-body mt-3 transition-colors duration-500 ${
                    on ? "text-[#18231d]/75" : "text-[#fafafa]/65"
                  }`}
                >
                  {text}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Public section (owns the dark header-theme trigger)                 */
/* ------------------------------------------------------------------ */
export function ApproachValues({ reducedMotion }: { reducedMotion: boolean }) {
  const { setHeaderTheme } = useSiteContext();
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!rootRef.current) return;
      ScrollTrigger.create({
        trigger: rootRef.current,
        start: "top 80px",
        end: "bottom 80px",
        onEnter: () => setHeaderTheme("light"),
        onEnterBack: () => setHeaderTheme("light"),
        onLeaveBack: () => setHeaderTheme("dark"),
      });
    }, rootRef);

    return () => ctx.revert();
  }, [setHeaderTheme]);

  return (
    <section
      ref={rootRef}
      className="rounded-[20px] bg-[#18231d] pb-24 pt-20 text-[#fafafa] md:pb-32 md:pt-28"
    >
      <Lead reducedMotion={reducedMotion} />

      <div className="mt-16 md:mt-24">
        {reducedMotion ? (
          <StepsList />
        ) : (
          <>
            <BuildScene />
            <div className="md:hidden">
              <StepsList />
            </div>
          </>
        )}
      </div>

      <div className="mt-24 md:mt-36">
        <Values />
      </div>
    </section>
  );
}