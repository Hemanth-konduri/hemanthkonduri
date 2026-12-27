"use client";

import React, {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { ProjectItem, WORKS_PROJECTS } from "@/data/portfolio";
import { useSiteContext } from "./SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

const EASE = [0.53, 0, 0.44, 1] as const;

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */
const FILTERS = ["All", "Full-Stack", "Motion", "Real-time"] as const;
type Filter = (typeof FILTERS)[number];

function matches(project: ProjectItem, filter: Filter): boolean {
  if (filter === "All") return true;
  if (filter === "Full-Stack") return project.role === "full-stack developer";
  if (filter === "Motion") return project.services.includes("GSAP");
  return project.services.includes("Socket.IO");
}

const MANIFESTO_TEXT =
  "Good software feels effortless because the engineering underneath isn’t.";

const EXPERIMENTS = WORKS_PROJECTS.slice(0, 3).map((project, i) => ({
  code: "LAB // 0" + (i + 1),
  title: project.title,
  note: project.approach,
  stack: project.services.slice(0, 3).join(" · "),
}));

const TONES = [
  { panel: "bg-[#1a5241] text-[#fafafa]", chip: "border-[#fafafa]/25" },
  { panel: "bg-[#fafafa] text-[#18231d]", chip: "border-[#18231d]/20" },
  { panel: "bg-[#bfdb39] text-[#18231d]", chip: "border-[#18231d]/25" },
] as const;

const DISCIPLINE_ITEMS = [
  "Full-stack architecture",
  "GSAP motion",
  "Lenis smooth scroll",
  "Serverless Postgres",
  "Clean REST APIs",
  "Docker containers",
] as const;

/* ------------------------------------------------------------------ */
/* Small animated diagrams for the lab panels (use currentColor)       */
/* ------------------------------------------------------------------ */
function LabGraphic({ index }: { index: number }) {
  if (index === 0) {
    return (
      <svg viewBox="0 0 240 160" fill="none" className="h-full w-full" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <line
              x1="16"
              x2="224"
              y1={24 + i * 28}
              y2={24 + i * 28}
              stroke="currentColor"
              strokeOpacity="0.25"
            />
            <motion.circle
              r="5"
              cy={24 + i * 28}
              fill="currentColor"
              initial={{ cx: 16 }}
              animate={{ cx: [16, 224, 16] }}
              transition={{
                duration: 4 + i * 0.7,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </g>
        ))}
      </svg>
    );
  }

  if (index === 1) {
    return (
      <svg viewBox="0 0 240 160" fill="none" className="h-full w-full" aria-hidden="true">
        {[14, 98, 182].map((x) => (
          <rect
            key={x}
            x={x}
            y="58"
            width="44"
            height="44"
            rx="12"
            stroke="currentColor"
            strokeWidth="1.6"
          />
        ))}
        <line x1="58" x2="98" y1="80" y2="80" stroke="currentColor" strokeOpacity="0.4" />
        <line x1="142" x2="182" y1="80" y2="80" stroke="currentColor" strokeOpacity="0.4" />
        <motion.circle
          r="6"
          cy="80"
          fill="currentColor"
          initial={{ cx: 36 }}
          animate={{ cx: [36, 120, 204] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 240 160" fill="none" className="h-full w-full" aria-hidden="true">
      {Array.from({ length: 14 }).map((_, i) => {
        const r = (Math.sin(i * 12.9898) * 43758.5453) % 1;
        const seed = Math.abs(r);
        return (
          <motion.rect
            key={i}
            x={14 + i * 15.5}
            y="20"
            width="9"
            height="120"
            rx="2"
            fill="currentColor"
            style={{ transformOrigin: "50% 100%", transformBox: "fill-box" }}
            initial={{ scaleY: 0.3 }}
            animate={{ scaleY: [0.25 + seed * 0.35, 1, 0.3 + seed * 0.3] }}
            transition={{
              duration: 1.1 + seed * 1.3,
              repeat: Infinity,
              repeatType: "mirror",
              ease: "easeInOut",
            }}
          />
        );
      })}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* ARCHIVE: big editorial index with a floating cover preview          */
/* ------------------------------------------------------------------ */
function Archive({
  projects,
  onOpen,
}: {
  projects: ProjectItem[];
  onOpen: (p: ProjectItem) => void;
}) {
  const [filter, setFilter] = useState<Filter>("All");
  const [hoverId, setHoverId] = useState<ProjectItem["id"] | null>(null);
  const list = useMemo(
    () => projects.filter((p) => matches(p, filter)),
    [projects, filter]
  );

  const px = useMotionValue(-400);
  const py = useMotionValue(-400);
  const sx = useSpring(px, { stiffness: 260, damping: 30, mass: 0.6 });
  const sy = useSpring(py, { stiffness: 260, damping: 30, mass: 0.6 });
  const rot = useSpring(useTransform(useVelocity(px), [-2400, 2400], [-9, 9]), {
    stiffness: 180,
    damping: 18,
  });

  // Filtering changes the page height, so re-measure every ScrollTrigger after it settles.
  useEffect(() => {
    const t = setTimeout(() => ScrollTrigger.refresh(), 750);
    return () => clearTimeout(t);
  }, [filter]);

  return (
    <section
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        px.set(e.clientX - 140);
        py.set(e.clientY - 175);
      }}
      className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-36"
    >
      {/* Floating cover preview (desktop mouse only) */}
      <motion.div
        aria-hidden="true"
        style={{ x: sx, y: sy, rotate: rot }}
        animate={{
          opacity: hoverId !== null ? 1 : 0,
          scale: hoverId !== null ? 1 : 0.8,
        }}
        transition={{ duration: 0.35, ease: EASE }}
        className="pointer-events-none fixed left-0 top-0 z-30 hidden h-[350px] w-[280px] overflow-hidden rounded-[18px] bg-[#c2c2c2] shadow-[0_30px_60px_-24px_rgba(24,35,29,0.55)] md:block"
      >
        {projects.map((p) => (
          <motion.div
            key={p.id}
            className="absolute inset-0"
            initial={false}
            animate={{
              opacity: hoverId === p.id ? 1 : 0,
              scale: hoverId === p.id ? 1 : 1.12,
            }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <Image
              src={p.coverImage}
              alt=""
              fill
              sizes="280px"
              className="object-contain"
            />
          </motion.div>
        ))}
      </motion.div>

      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <h2 className="text-[clamp(40px,6.4vw,104px)] font-normal leading-[0.95] tracking-[-0.04em] text-[#17231d]">
            Everything
            <br />
            I’ve shipped
          </h2>
          <p className="type-body mt-5 max-w-[420px] text-[#3b3b3b]">
            Filter by the discipline I leaned on most. Hover a row to peek at
            the cover, click to open the case study.
          </p>
        </motion.div>

        <div className="flex flex-col items-start gap-3 md:items-end">
          <span className="type-meta tabular-nums text-[#5c5c5c]">
            {String(list.length).padStart(2, "0")} /{" "}
            {String(projects.length).padStart(2, "0")} projects
          </span>
          <div
            role="group"
            aria-label="Filter projects by discipline"
            className="inline-flex flex-wrap rounded-full border border-[#18231d]/12 bg-[#fafafa]/70 p-1"
          >
            {FILTERS.map((f) => {
              const on = filter === f;
              return (
                <button
                  key={f}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setFilter(f)}
                  className="type-meta relative z-10 cursor-pointer rounded-full px-4 py-2"
                >
                  {on && (
                    <motion.span
                      layoutId="archive-filter-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-[#18231d]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span
                    className={`transition-colors duration-300 ${
                      on ? "text-[#fafafa]" : "text-[#17231d]"
                    }`}
                  >
                    {f}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <ul
        onPointerLeave={() => setHoverId(null)}
        className="mt-12 border-b border-[#18231d]/15 md:mt-16"
      >
        <AnimatePresence initial={false} mode="popLayout">
          {list.map((p, i) => (
            <motion.li
              key={p.id}
              layout
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="relative"
            >
              <motion.span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px origin-left bg-[#18231d]/15"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease: EASE }}
              />
              <div
                className="flex items-center gap-4 transition-opacity duration-300"
                style={{
                  opacity: hoverId !== null && hoverId !== p.id ? 0.3 : 1,
                }}
              >
                <button
                  type="button"
                  onClick={() => onOpen(p)}
                  onPointerEnter={(e) => {
                    if (e.pointerType === "mouse") setHoverId(p.id);
                  }}
                  onFocus={() => setHoverId(p.id)}
                  onBlur={() => setHoverId(null)}
                  className="group flex flex-1 cursor-pointer items-center gap-4 py-6 text-left md:gap-8 md:py-9"
                >
                  <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl md:hidden">
                    <Image
                      src={p.coverImage}
                      alt={p.coverAlt}
                      fill
                      sizes="56px"
                      className="object-contain"
                    />
                  </span>
                  <span className="type-meta hidden w-8 shrink-0 tabular-nums text-[#5c5c5c] md:block">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1 text-[clamp(24px,3.6vw,56px)] leading-[1.02] tracking-[-0.03em] text-[#17231d] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-3 group-hover:text-[#1a5241]">
                    {p.title}
                  </span>
                  <span className="type-meta hidden w-[190px] shrink-0 text-[#5c5c5c] lg:block">
                    {p.role}
                  </span>
                  <span className="type-meta hidden shrink-0 text-[#5c5c5c] md:block">
                    {p.locationYear}
                  </span>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#18231d]/20 transition-all duration-300 group-hover:border-[#bfdb39] group-hover:bg-[#bfdb39]">
                    <svg
                      viewBox="0 0 16 16"
                      fill="none"
                      className="h-4 w-4 -rotate-45 transition-transform duration-300 group-hover:rotate-0"
                      aria-hidden="true"
                    >
                      <path
                        d="M3 8H13M13 8L8.5 3.5M13 8L8.5 12.5"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </button>

                <a
                  href={p.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="type-meta hidden shrink-0 rounded-full border border-[#18231d]/20 px-4 py-2 text-[#17231d] transition-colors duration-200 hover:border-[#18231d] hover:bg-[#18231d] hover:text-[#fafafa] md:inline-flex"
                >
                  Live ↗
                </a>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* DARK BAND: manifesto → pinned horizontal lab → scrubbed words → CTA */
/* ------------------------------------------------------------------ */
function LabBand({ reducedMotion }: { reducedMotion: boolean }) {
  const { setHeaderTheme } = useSiteContext();
  const rootRef = useRef<HTMLElement>(null);
  const manifestoRef = useRef<HTMLHeadingElement>(null);
  const labRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progRef = useRef<HTMLDivElement>(null);
  const discRef = useRef<HTMLDivElement>(null);

  // ScrollTriggers are created top → bottom so the pin spacer is measured correctly.
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      if (!reducedMotion) {
        if (manifestoRef.current) {
          gsap.to(".manifesto-word", {
            opacity: 1,
            stagger: 0.1,
            ease: "none",
            scrollTrigger: {
              trigger: manifestoRef.current,
              start: "top 85%",
              end: "bottom 55%",
              scrub: true,
            },
          });
        }

        // Desktop: pin the lab and slide the panels sideways with the scroll.
        mm.add("(min-width: 768px)", () => {
          const track = trackRef.current;
          const wrap = labRef.current;
          if (!track || !wrap) return;
          const dist = () => Math.max(0, track.scrollWidth - wrap.clientWidth);

          gsap.to(track, {
            x: () => -dist(),
            ease: "none",
            scrollTrigger: {
              trigger: wrap,
              start: "top top",
              end: () => `+=${dist()}`,
              pin: true,
              scrub: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                if (progRef.current)
                  progRef.current.style.transform = `scaleX(${self.progress})`;
              },
            },
          });
        });

        if (discRef.current) {
          const st = {
            trigger: discRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          };
          gsap.fromTo(".disc-a", { xPercent: 0 }, { xPercent: -25, ease: "none", scrollTrigger: st });
          gsap.fromTo(".disc-b", { xPercent: -25 }, { xPercent: 0, ease: "none", scrollTrigger: st });
        }
      }

      ScrollTrigger.create({
        trigger: root,
        start: "top 80px",
        end: "bottom 80px",
        onEnter: () => setHeaderTheme("light"),
        onEnterBack: () => setHeaderTheme("light"),
        onLeaveBack: () => setHeaderTheme("dark"),
      });
    }, rootRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, [reducedMotion, setHeaderTheme]);

  const outline: React.CSSProperties = {
    WebkitTextStroke: "1.5px rgba(250,250,250,0.55)",
    color: "transparent",
  };

  const discRow = (cls: string, style?: React.CSSProperties) => (
    <div
      className={`${cls} flex w-max items-center gap-10 whitespace-nowrap text-[clamp(52px,9vw,140px)] leading-[1.05] tracking-[-0.04em] md:gap-16`}
      style={style}
    >
      {[...DISCIPLINE_ITEMS, ...DISCIPLINE_ITEMS].map((item, i) => (
        <React.Fragment key={`${cls}-${i}`}>
          <span>{item}</span>
          <span className="h-4 w-4 shrink-0 rounded-full bg-[#bfdb39] md:h-6 md:w-6" />
        </React.Fragment>
      ))}
    </div>
  );

  return (
    <section
      ref={rootRef}
      className="rounded-[20px] bg-[#18231d] py-24 text-[#fafafa] md:py-36"
    >
      {/* Manifesto */}
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <p className="type-meta text-[#bfdb39]">Engineering notes</p>
        <h3
          ref={manifestoRef}
          className="mt-6 max-w-[1180px] text-[clamp(36px,6.2vw,104px)] font-normal leading-[1] tracking-[-0.04em]"
        >
          {MANIFESTO_TEXT.split(" ").map((word, i) => (
            <span
              key={`${word}-${i}`}
              className={`manifesto-word mr-[0.22em] inline-block ${
                reducedMotion ? "opacity-100" : "opacity-[0.18]"
              }`}
            >
              {word}
            </span>
          ))}
        </h3>
      </div>

      {/* Horizontal lab (pinned on desktop, stacked on mobile / reduced motion) */}
      <div
        ref={labRef}
        className={`relative mt-20 md:mt-28 ${
          reducedMotion ? "" : "md:flex md:h-screen md:items-center md:overflow-hidden"
        }`}
      >
        <div
          ref={trackRef}
          className={`flex flex-col gap-5 px-5 md:px-10 ${
            reducedMotion ? "mx-auto max-w-[1440px]" : "md:w-max md:flex-row md:gap-6 md:pr-[10vw]"
          }`}
        >
          <div
            className={`flex flex-col justify-between py-2 md:h-[min(66vh,540px)] ${
              reducedMotion ? "" : "md:w-[34vw] md:min-w-[360px]"
            }`}
          >
            <div>
              <h4 className="text-[clamp(30px,3.6vw,56px)] leading-[1.02] tracking-[-0.03em]">
                Small builds,
                <br />
                big lessons
              </h4>
              <p className="type-body mt-4 max-w-[340px] text-[#fafafa]/65">
                Built cleanly with GSAP, Lenis &amp; TypeScript
              </p>
            </div>
            {!reducedMotion && (
              <span className="type-meta hidden items-center gap-3 text-[#bfdb39] md:inline-flex">
                Keep scrolling
                <motion.span
                  aria-hidden="true"
                  animate={{ x: [0, 8, 0] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                >
                  →
                </motion.span>
              </span>
            )}
          </div>

          {EXPERIMENTS.map((item, idx) => {
            const tone = TONES[idx % TONES.length];
            return (
              <article
                key={item.code}
                className={`flex flex-col justify-between gap-8 rounded-[28px] p-7 md:h-[min(66vh,540px)] md:p-10 ${tone.panel} ${
                  reducedMotion ? "" : "md:w-[min(64vw,860px)] md:shrink-0"
                }`}
              >
                <span className="type-meta opacity-70">
                  {item.code.replace(" // ", " ")}
                </span>

                <div className="grid items-center gap-8 md:grid-cols-12">
                  <div className="md:col-span-7">
                    <h4 className="text-[clamp(28px,3.4vw,54px)] leading-[1.02] tracking-[-0.03em]">
                      {item.title}
                    </h4>
                    <p className="type-body mt-4 max-w-[460px] opacity-75">
                      {item.note}
                    </p>
                  </div>
                  <div className="h-36 md:col-span-5 md:h-56">
                    <LabGraphic index={idx} />
                  </div>
                </div>

                <ul className="flex flex-wrap gap-2">
                  {item.stack.split(" · ").map((s) => (
                    <li
                      key={s}
                      className={`type-meta rounded-full border px-3.5 py-1.5 ${tone.chip}`}
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        {!reducedMotion && (
          <div className="absolute inset-x-10 bottom-10 hidden h-px bg-[#fafafa]/15 md:block">
            <div
              ref={progRef}
              className="h-[3px] origin-left bg-[#bfdb39]"
              style={{ transform: "scaleX(0)" }}
            />
          </div>
        )}
      </div>

      {/* Discipline words drift in opposite directions as you scroll */}
      <div ref={discRef} className="mt-24 flex flex-col gap-2 overflow-hidden md:mt-36">
        {reducedMotion ? (
          <div className="mx-auto flex max-w-[1440px] flex-wrap gap-x-6 gap-y-3 px-5 md:px-10">
            {DISCIPLINE_ITEMS.map((d) => (
              <span key={d} className="type-h5 inline-flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-[#bfdb39]" />
                {d}
              </span>
            ))}
          </div>
        ) : (
          <>
            {discRow("disc-a")}
            {discRow("disc-b", outline)}
          </>
        )}
      </div>

      {/* Closing CTA */}
      <div className="mx-auto mt-24 max-w-[1440px] px-5 md:mt-36 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="flex flex-col items-start justify-between gap-10 border-t border-[#fafafa]/12 pt-14 md:flex-row md:items-end"
        >
          <div>
            <h3 className="max-w-[760px] text-[clamp(32px,5vw,76px)] font-normal leading-[1] tracking-[-0.035em]">
              Have a project or internship role in mind?
            </h3>
            <p className="type-body mt-4 text-[#fafafa]/65">
              Let’s build something fast and thoughtful together.
            </p>
          </div>

          <Link
            href="/contact"
            className="group relative flex h-36 w-36 shrink-0 items-center justify-center rounded-full bg-[#bfdb39] text-[#18231d] transition-transform duration-500 hover:scale-[1.06] md:h-44 md:w-44"
          >
            <span className="type-meta max-w-[96px] text-center leading-tight">
              Start a conversation
            </span>
            <svg
              viewBox="0 0 16 16"
              fill="none"
              className="absolute right-6 top-6 h-5 w-5 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1"
              aria-hidden="true"
            >
              <path
                d="M4 12L12 4M12 4H5.5M12 4V10.5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Public component                                                    */
/* ------------------------------------------------------------------ */
export function WorksBelow({
  projects,
  onOpen,
  reducedMotion,
}: {
  projects: ProjectItem[];
  onOpen: (p: ProjectItem) => void;
  reducedMotion: boolean;
}) {
  return (
    <>
      <Archive projects={projects} onOpen={onOpen} />
      <LabBand reducedMotion={reducedMotion} />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Stacked Cards + Full-Screen Case Study Page                        */
/* ------------------------------------------------------------------ */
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

const TITLE_SCROLL_VH = 90;
const CARD_SCROLL_VH = 100;
const HOLD_SCROLL_VH = 45;

export function WorksClient() {
  const { lenisRef, setHeaderTheme } = useSiteContext();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [cursorActive, setCursorActive] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const introRef = useRef<HTMLSpanElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const modalScrollRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springX = useSpring(cursorX, { stiffness: 420, damping: 32, mass: 0.5 });
  const springY = useSpring(cursorY, { stiffness: 420, damping: 32, mass: 0.5 });

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("project");
    const match = WORKS_PROJECTS.find(p => p.slug === slug);
    if (!match) return;
    const frame = requestAnimationFrame(() => {
      setSelectedProject(match);
      window.history.replaceState(null, "", "/works");
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  const total = WORKS_PROJECTS.length;
  const lastCardEndVh =
    TITLE_SCROLL_VH * 0.8 +
    (total - 1) * CARD_SCROLL_VH +
    CARD_SCROLL_VH * 0.95;
  const timelineVh = lastCardEndVh + HOLD_SCROLL_VH;
  const stageHeightVh = 100 + timelineVh;

  useEffect(() => {
    setHeaderTheme("dark");
  }, [setHeaderTheme]);

  useEffect(() => {
    if (lenisRef.current) {
      if (selectedProject) lenisRef.current.stop();
      else lenisRef.current.start();
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedProject, lenisRef]);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    const sync = () => ScrollTrigger.update();
    const off = lenis.on("scroll", sync);
    return () => off();
  }, [lenisRef]);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    const title = titleRef.current;
    const intro = introRef.current;
    const stack = stackRef.current;
    if (!stage || !title || !intro || !stack) return;

    const ctx = gsap.context(() => {
      if (reducedMotion) return;

      const cards = cardRefs.current.filter(Boolean) as HTMLElement[];
      const peek = () =>
        parseFloat(getComputedStyle(stack).getPropertyValue("--peek")) || 60;

      gsap.fromTo(
        intro,
        { opacity: 0, yPercent: 14 },
        { opacity: 1, yPercent: 0, duration: 0.9, ease: "power3.out" }
      );

      gsap.set(title, { y: 0, scale: 1, transformOrigin: "50% 50%" });
      gsap.set(cards, {
        y: () => window.innerHeight,
        scale: 1,
        transformOrigin: "50% 0%",
      });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: stage,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      tl.to(
        title,
        {
          y: () => {
            const topTarget = window.innerWidth < 768 ? 86 : 106;
            return -(window.innerHeight / 2 - topTarget);
          },
          scale: () => (window.innerWidth < 768 ? 0.5 : 0.24),
          duration: TITLE_SCROLL_VH,
          ease: "power2.inOut",
        },
        0
      );

      cards.forEach((card, idx) => {
        const start = TITLE_SCROLL_VH * 0.8 + idx * CARD_SCROLL_VH;

        tl.to(
          card,
          {
            y: () => idx * peek(),
            duration: CARD_SCROLL_VH * 0.95,
            ease: "power3.out",
          },
          start
        );

        for (let j = 0; j < idx; j++) {
          tl.to(
            cards[j],
            {
              scale: 1 - 0.025 * (idx - j),
              duration: CARD_SCROLL_VH * 0.8,
              ease: "power2.out",
            },
            start + CARD_SCROLL_VH * 0.08
          );
        }
      });

      tl.to({}, { duration: 0.001 }, timelineVh);
    }, stageRef);

    return () => ctx.revert();
  }, [reducedMotion, total, timelineVh]);

  const handleMouseMove = (e: React.MouseEvent) => {
    cursorX.set(e.clientX - 35);
    cursorY.set(e.clientY - 17);
  };

  const openProject = (project: ProjectItem) => {
    setCursorActive(false);
    setSelectedProject(project);
  };

  const selectedIndex = selectedProject
    ? WORKS_PROJECTS.findIndex((p) => p.id === selectedProject.id)
    : -1;

  const stepProject = (delta: number) => {
    if (selectedIndex < 0) return;
    const nextIdx = (selectedIndex + delta + total) % total;
    setSelectedProject(WORKS_PROJECTS[nextIdx]);
    modalScrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      className="relative rounded-b-[20px] bg-[#e9e8e8] text-[#18231d]"
    >
      {/* Custom "View" pill cursor (desktop) */}
      <motion.div
        style={{ x: springX, y: springY }}
        animate={{
          scale: cursorActive && !selectedProject ? 1 : 0,
          opacity: cursorActive && !selectedProject ? 1 : 0,
        }}
        transition={{ type: "spring", stiffness: 360, damping: 28 }}
        className="pointer-events-none fixed top-0 left-0 z-50 hidden h-[34px] w-[70px] items-center justify-center rounded-full bg-[#bfdb39] text-[#18231d] shadow-md md:flex"
      >
        <span className="type-body">View</span>
      </motion.div>

      {/* Scroll stage: tall wrapper + sticky 100vh viewport */}
      <div
        ref={stageRef}
        style={reducedMotion ? undefined : { height: `${stageHeightVh}vh` }}
        className={
          reducedMotion
            ? "mx-auto max-w-[1360px] px-4 pt-32 pb-24 md:px-10 md:pt-36"
            : "relative w-full"
        }
      >
        <div
          className={
            reducedMotion
              ? ""
              : "sticky top-0 h-[100svh] w-full overflow-hidden"
          }
        >
          {/* Title layer: giant and centered, then fixed at the top */}
          <div
            className={
              reducedMotion
                ? "mb-12 text-center"
                : "pointer-events-none absolute inset-0 z-30 flex items-center justify-center px-4"
            }
          >
            <h1
              ref={titleRef}
              style={{ willChange: "transform" }}
              className={
                reducedMotion
                  ? "type-h2 text-[#17231d]"
                  : "text-center font-normal leading-[0.92] tracking-[-0.04em] text-[#17231d] text-[clamp(64px,13vw,200px)]"
              }
            >
              <span ref={introRef} className="inline-block">
                My Works
              </span>
            </h1>
          </div>

          {/* Card stack */}
          <div
            ref={stackRef}
            className={
              reducedMotion
                ? "flex flex-col gap-10"
                : "absolute inset-x-6 top-[128px] bottom-8 mx-auto max-w-[1120px] [--peek:40px] md:inset-x-10 md:top-[168px] md:bottom-10 md:[--peek:36px]"
            }
          >
            {WORKS_PROJECTS.map((project, idx) => (
              <article
                key={project.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                onClick={() => openProject(project)}
                onMouseEnter={() => setCursorActive(true)}
                onMouseLeave={() => setCursorActive(false)}
                style={{
                  zIndex: 10 + idx,
                  willChange: "transform",
                  ...(reducedMotion
                    ? {}
                    : { height: `calc(100% - ${total - 1} * var(--peek))` }),
                }}
                className={`${
                  reducedMotion ? "relative" : "absolute inset-x-0 top-0"
                } group flex cursor-pointer flex-col overflow-hidden rounded-[24px] border border-[#18231d]/10 bg-[#fafafa] shadow-[0_-10px_40px_rgba(24,35,29,0.12)] md:cursor-none`}
              >
                <div
                  style={{ height: reducedMotion ? undefined : "var(--peek)" }}
                  className="flex shrink-0 items-center justify-between gap-3 px-5 md:px-7"
                >
                  <div className="flex min-w-0 items-baseline gap-3">
                    <span className="font-mono text-[12px] text-[#5c5c5c]">
                      0{idx + 1}
                    </span>
                    <h2 className="type-h5 truncate text-[#17231d] transition-colors duration-200 group-hover:text-[#1a5241]">
                      {project.title}
                    </h2>
                  </div>

                  <div className="flex shrink-0 items-center gap-3">
                    <h4 className="type-meta hidden text-[#5c5c5c] sm:block">
                      {project.role}
                    </h4>
                    <span className="type-micro rounded-full bg-[#bfdb39] px-3 py-1 text-[#18231d] md:hidden">
                      View
                    </span>
                  </div>
                </div>

                <div
                  className={`relative mx-3 mb-3 overflow-hidden rounded-[16px] bg-[#c2c2c2]/30 md:mx-4 md:mb-4 ${
                    reducedMotion ? "h-[40vh] min-h-[230px]" : "min-h-0 flex-1"
                  }`}
                >
                  <Image
                    src={project.coverImage}
                    alt={project.coverAlt}
                    fill
                    priority={idx === 0}
                    sizes="(max-width: 1120px) 100vw, 1120px"
                    className="object-contain transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Custom Archive & Dark Engineering Lab below the stack */}
      <WorksBelow
        projects={WORKS_PROJECTS}
        onOpen={openProject}
        reducedMotion={reducedMotion}
      />

      {/* Full-screen Editorial Project Detail Overlay */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={reducedMotion ? { opacity: 0 } : { y: "100%" }}
            animate={reducedMotion ? { opacity: 1 } : { y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { y: "100%" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            ref={modalScrollRef}
            data-lenis-prevent
            className="fixed inset-0 z-50 h-screen w-screen overflow-y-auto bg-[#e9e8e8] text-[#18231d]"
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title}
          >
            <div className="sticky top-0 z-30 border-b border-[#18231d]/12 bg-[#e9e8e8]/92 px-5 py-4 backdrop-blur-md md:px-10 md:py-5">
              <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-[#1a5241]">
                    [0{selectedIndex + 1} / 0{total}]
                  </span>
                  <span className="hidden text-[#18231d]/25 sm:inline">/</span>
                  <span className="type-meta truncate font-medium text-[#17231d]">
                    {selectedProject.title}
                  </span>
                </div>

                <div className="flex shrink-0 items-center gap-2.5">
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="type-meta group inline-flex items-center gap-2 rounded-full bg-[#18231d] px-4 py-2 text-[#fafafa] transition-colors duration-200 hover:bg-[#bfdb39] hover:text-[#18231d] md:px-5 md:py-2.5"
                  >
                    <span>
                      <span className="sm:hidden">Live Site</span>
                      <span className="hidden sm:inline">Visit Live Website</span>
                    </span>
                    <svg
                      viewBox="0 0 16 16"
                      fill="none"
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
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
                  </a>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    aria-label="Close project view"
                    className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#18231d]/20 bg-[#fafafa] text-[#18231d] transition-colors duration-200 hover:border-[#18231d] hover:bg-[#18231d] hover:text-[#fafafa]"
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
              </div>
            </div>

            <div className="mx-auto max-w-[1440px] px-5 pt-10 pb-20 md:px-10 md:pt-14 md:pb-24">
              <div className="border-b border-[#18231d]/12 pb-10 md:pb-12">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="type-meta text-[#1a5241]">
                    {selectedProject.role}
                  </p>
                  <p className="type-meta text-[#5c5c5c]">
                    {selectedProject.locationYear}
                  </p>
                </div>

                <div className="mt-4 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
                  <h2 className="font-normal leading-[0.95] tracking-[-0.04em] text-[#17231d] text-[clamp(40px,7vw,96px)]">
                    {selectedProject.title}
                  </h2>

                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="type-meta inline-flex shrink-0 items-center gap-2.5 border-b-2 border-[#18231d] pb-1.5 font-medium uppercase tracking-wider text-[#17231d] transition-colors hover:border-[#1a5241] hover:text-[#1a5241]"
                  >
                    <span>OPEN LIVE SITE</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-10 border-b border-[#18231d]/12 py-10 md:grid-cols-12 md:py-12">
                <div className="md:col-span-7">
                  <p className="font-mono text-[11px] uppercase tracking-widest text-[#5c5c5c]">
                    Overview
                  </p>
                  <p className="type-h4 mt-3 max-w-[680px] text-[#17231d]">
                    {selectedProject.description}
                  </p>
                  {(["challenge", "approach", "outcome"] as const).map(field => (
                    <div key={field} className="mt-6">
                      <h3 className="type-meta uppercase text-[#5c5c5c]">{field}</h3>
                      <p className="type-body mt-2">{selectedProject[field]}</p>
                    </div>
                  ))}
                </div>

                <div className="md:col-span-5">
                  <dl className="divide-y divide-[#18231d]/12 border-y border-[#18231d]/12">
                    <div className="flex items-start justify-between gap-6 py-4">
                      <dt className="type-meta text-[#5c5c5c]">Scope</dt>
                      <dd className="type-meta text-right text-[#17231d]">
                        {selectedProject.services.join(" · ")}
                      </dd>
                    </div>
                    <div className="flex items-start justify-between gap-6 py-4">
                      <dt className="type-meta text-[#5c5c5c]">Year</dt>
                      <dd className="type-meta text-right text-[#17231d]">
                        {selectedProject.locationYear}
                      </dd>
                    </div>
                    {selectedProject.credits && (
                      <div className="flex items-start justify-between gap-6 py-4">
                        <dt className="type-meta text-[#5c5c5c]">Context</dt>
                        <dd className="type-meta text-right text-[#17231d]">
                          {selectedProject.credits}
                        </dd>
                      </div>
                    )}
                    <div className="flex items-center justify-between gap-6 py-4">
                      <dt className="type-meta text-[#5c5c5c]">Source</dt>
                      <dd><a href={selectedProject.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline">GitHub ↗</a></dd>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 py-4 break-all">
                      <dt className="type-meta text-[#5c5c5c]">Live URL</dt>
                      <dd className="type-meta text-right">
                        <a
                          href={selectedProject.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#1a5241] underline decoration-[#bfdb39] decoration-2 underline-offset-4 hover:text-[#17231d]"
                        >
                          {selectedProject.liveUrl.replace(/^https?:\/\//, "")} ↗
                        </a>
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>

              {selectedProject.gallery.length > 0 && (
                <div className="mt-10 space-y-5 md:mt-12">
                  <div className="relative aspect-[16/9] max-h-[72vh] w-full overflow-hidden rounded-[20px] border border-[#18231d]/10 bg-[#fafafa]">
                    {selectedProject.gallery[0].type === "video" ? (
                      <video
                        src={selectedProject.gallery[0].src}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="h-full w-full object-contain"
                      />
                    ) : (
                      <Image
                        src={selectedProject.gallery[0].src}
                        alt={selectedProject.gallery[0].alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 1360px"
                        className="object-contain"
                      />
                    )}
                  </div>

                  {selectedProject.gallery.length > 1 && (
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                      {selectedProject.gallery.slice(1).map((media, idx) => (
                        <div
                          key={`${selectedProject.id}-sub-${idx}`}
                          className="relative aspect-[4/3] w-full overflow-hidden rounded-[18px] border border-[#18231d]/10 bg-[#fafafa]"
                        >
                          {media.type === "video" ? (
                            <video
                              src={media.src}
                              autoPlay
                              loop
                              muted
                              playsInline
                              className="h-full w-full object-contain"
                            />
                          ) : (
                            <Image
                              src={media.src}
                              alt={media.alt}
                              fill
                              sizes="(max-width: 768px) 100vw, 660px"
                              className="object-contain"
                            />
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-[#18231d]/12 pt-8">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => stepProject(-1)}
                    className="type-meta cursor-pointer rounded-full border border-[#18231d]/20 bg-[#fafafa] px-5 py-2.5 text-[#17231d] transition-colors hover:border-[#18231d] hover:bg-[#18231d] hover:text-[#fafafa]"
                  >
                    &larr; Previous
                  </button>
                  <button
                    type="button"
                    onClick={() => stepProject(1)}
                    className="type-meta cursor-pointer rounded-full border border-[#18231d]/20 bg-[#fafafa] px-5 py-2.5 text-[#17231d] transition-colors hover:border-[#18231d] hover:bg-[#18231d] hover:text-[#fafafa]"
                  >
                    Next Project &rarr;
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="type-meta cursor-pointer text-[#5c5c5c] underline underline-offset-4 hover:text-[#17231d]"
                >
                  Close [Esc]
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}