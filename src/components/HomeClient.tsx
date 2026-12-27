"use client";

import React, {
  useEffect,
  useLayoutEffect,
  useRef,
  useSyncExternalStore,
} from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { useSiteContext } from "./SmoothScrollProvider";
import { CertificatesSection } from "./CertificatesSection";
import { HOME_HORIZONTAL_WORKS, SITE_INFO } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

const EASE = [0.22, 1, 0.36, 1] as const;

// Scroll length (in viewport heights) of the pinned hero story.
const HERO_SCROLL_VH = 180;

const FOCUS_MODES = [
  {
    id: "frontend",
    step: "01",
    heading: "Responsive interfaces",
    summary:
      "Responsive layouts and scroll-driven choreography where every transition feels tactile and purposeful.",
    stack: ["Next.js", "React", "TypeScript", "GSAP", "Lenis", "Tailwind CSS"],
  },
  {
    id: "backend",
    step: "02",
    heading: "Clean contracts, reliable storage",
    summary:
      "Relational schemas, server-side validation and REST endpoints backed by serverless Postgres.",
    stack: ["Node.js", "PostgreSQL", "Neon", "REST APIs", "Auth", "Validation"],
  },
  {
    id: "shipping",
    step: "03",
    heading: "From prototype to production",
    summary:
      "Containerized workflows, clean Git history, accessible markup and performance profiling before every deploy.",
    stack: ["Docker", "Git", "Linux", "AWS Basics", "Type Safety", "CI/CD"],
  },
] as const;

const STATEMENT: { w: string; hl?: boolean }[] = [
  { w: "Just" },
  { w: "custom-built,", hl: true },
  { w: "scalable" },
  { w: "web" },
  { w: "apps" },
  { w: "–" },
  { w: "engineered" },
  { w: "with" },
  { w: "modern" },
  { w: "code", hl: true },
  { w: "&", hl: true },
  { w: "motion.", hl: true },
];

const STACK_WORDS = FOCUS_MODES.flatMap((m) => [...m.stack]);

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

/** Text link with an underline that draws in on hover. */
function InkLink({
  href,
  children,
  light = false,
}: {
  href: string;
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`type-meta group relative inline-flex items-center gap-1.5 py-1 ${
        light ? "text-[#fafafa]" : "text-[#17231d]"
      }`}
    >
      <span>{children}</span>
      <span
        aria-hidden="true"
        className="transition-transform duration-300 group-hover:translate-x-1"
      >
        &rarr;
      </span>
      <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[#bfdb39] transition-transform duration-500 ease-out group-hover:scale-x-100" />
    </Link>
  );
}

export function HomeClient() {
  const { setHeaderTheme, lenisRef } = useSiteContext();

  const rootRef = useRef<HTMLDivElement>(null);
  const heroStageRef = useRef<HTMLDivElement>(null);
  const slotRef = useRef<HTMLSpanElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const section02Ref = useRef<HTMLElement>(null);
  const section03Ref = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const recentHeadingRef = useRef<HTMLHeadingElement>(null);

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
    if (!root) return;

    const ctx = gsap.context(() => {
      /* ---------- Header theme follows the section underneath ---------- */
      if (section02Ref.current) {
        ScrollTrigger.create({
          trigger: section02Ref.current,
          start: "top 80px",
          end: "bottom 80px",
          onEnter: () => setHeaderTheme("light"),
          onEnterBack: () => setHeaderTheme("light"),
          // Back into the hero's final (dark photo) frame.
          onLeaveBack: () => setHeaderTheme("light"),
        });
      }

      /* ---------- Works rail (runs even with reduced motion: it is navigation) ---------- */
      const sec3 = section03Ref.current;
      const track = trackRef.current;
      if (sec3 && track) {
        const distance = () =>
          Math.max(
            0,
            track.scrollWidth -
              window.innerWidth +
              (window.innerWidth < 768 ? 40 : 120)
          );

        gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: sec3,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
            invalidateOnRefresh: true,
          },
        });

        gsap.fromTo(
          sec3,
          { backgroundColor: "#18231d" },
          {
            backgroundColor: "#e9e8e8",
            ease: "none",
            scrollTrigger: {
              trigger: sec3,
              start: "top 65%",
              end: "top 15%",
              scrub: true,
            },
          }
        );

        ScrollTrigger.create({
          trigger: sec3,
          start: "top 35%",
          end: "bottom top",
          onEnter: () => setHeaderTheme("dark"),
          onEnterBack: () => setHeaderTheme("dark"),
          onLeaveBack: () => setHeaderTheme("light"),
        });

        if (recentHeadingRef.current) {
          gsap.fromTo(
            recentHeadingRef.current,
            { color: "#fafafa" },
            {
              color: "#18231d",
              ease: "none",
              scrollTrigger: {
                trigger: sec3,
                start: "top 55%",
                end: "top 10%",
                scrub: true,
              },
            }
          );
        }
      }

      if (reducedMotion) return;

      /* ---------- HERO: background fades cleanly away, portrait expands 60fps ---------- */
      const stage = heroStageRef.current;
      const slot = slotRef.current;
      const img = imgRef.current;
      if (stage && slot && img) {
        const getSlotInset = () => {
          const r = slot.getBoundingClientRect();
          const vw = window.innerWidth;
          const vh = window.innerHeight;
          const top = Math.max(0, r.top);
          const left = Math.max(0, r.left);
          const right = Math.max(0, vw - r.right);
          const bottom = Math.max(0, vh - r.bottom);
          const radius = Math.round(r.height / 2);
          return `inset(${top}px ${right}px ${bottom}px ${left}px round ${radius}px)`;
        };

        // Guarantee the fullscreen overlay text & CTAs are hidden at scroll 0
        gsap.set(".hero-overlay-word", { yPercent: 115, opacity: 0 });
        gsap.set(".hero-cta", { opacity: 0, y: 18, pointerEvents: "none" });

        const hero = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: stage,
            start: "top top",
            end: () => `+=${(window.innerHeight * HERO_SCROLL_VH) / 100}`,
            scrub: true,
            invalidateOnRefresh: true,
            onUpdate: (self) =>
              setHeaderTheme(self.progress > 0.45 ? "light" : "dark"),
          },
        });

        hero
          .to(
            ".hero-chrome",
            {
              opacity: 0,
              y: -14,
              pointerEvents: "none",
              duration: 0.22,
              ease: "power2.out",
            },
            0
          )
          .to(
            ".hero-line1",
            {
              x: () => -window.innerWidth * 0.08,
              opacity: 0,
              duration: 0.25,
              ease: "power2.out",
            },
            0
          )
          .to(
            ".hero-line2text",
            {
              x: () => -window.innerWidth * 0.04,
              opacity: 0,
              duration: 0.25,
              ease: "power2.out",
            },
            0
          )
          .fromTo(
            img,
            { clipPath: getSlotInset },
            {
              clipPath: "inset(0px 0px 0px 0px round 0px)",
              duration: 0.48,
              ease: "power2.inOut",
            },
            0.04
          )
          .fromTo(
            ".hero-photo-img",
            {
              // Keep the face in the opening pill as the viewport changes.
              transformOrigin: "50% 100%",
              scale: () => (slot.offsetHeight * 3.8) / Math.min(img.clientHeight, img.clientWidth * 1.5),
              x: () => slot.getBoundingClientRect().left + slot.offsetWidth / 2 - img.clientWidth / 2,
              y: () => slot.getBoundingClientRect().top + slot.offsetHeight * 3.72 - img.clientHeight,
            },
            { scale: 1, x: 0, y: 0, duration: 0.48, ease: "power2.inOut" },
            0.04
          )
          .to(".hero-shade", { opacity: 1, duration: 0.24 }, 0.32)
          .to(
            ".hero-overlay-word",
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.24,
              stagger: 0.01,
              ease: "power2.out",
            },
            0.46
          )
          .to(
            ".hero-cta",
            {
              opacity: 1,
              y: 0,
              pointerEvents: "auto",
              duration: 0.16,
              ease: "power2.out",
            },
            0.62
          )
          .to({}, { duration: 0.001 }, 1);
      }

      /* ---------- Statement: words light up as you read ---------- */
      const words = gsap.utils.toArray<HTMLElement>(".stmt-word");
      if (words.length) {
        gsap.set(words, { opacity: 0.18 });
        gsap.to(words, {
          opacity: 1,
          stagger: 0.6,
          ease: "none",
          scrollTrigger: {
            trigger: ".stmt",
            start: "top 78%",
            end: "bottom 50%",
            scrub: true,
          },
        });
      }

      /* ---------- Capability rows ---------- */
      gsap.utils.toArray<HTMLElement>(".cap-row").forEach((row) => {
        const head = row.querySelector(".cap-head");
        const rest = row.querySelectorAll(".cap-rest");
        const line = row.querySelector(".cap-line");
        const tl = gsap.timeline({
          scrollTrigger: { trigger: row, start: "top 82%", once: true },
        });
        if (line)
          tl.fromTo(line, { scaleX: 0 }, { scaleX: 1, duration: 1, ease: "power3.inOut" }, 0);
        if (head)
          tl.fromTo(head, { yPercent: 110 }, { yPercent: 0, duration: 0.9, ease: "power4.out" }, 0.1);
        tl.fromTo(rest, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: "power3.out" }, 0.3);
      });

      /* ---------- Stack marquee driven by scroll ---------- */
      gsap.fromTo(
        ".mq-a",
        { xPercent: 0 },
        {
          xPercent: -28,
          ease: "none",
          scrollTrigger: { trigger: ".mq", start: "top bottom", end: "bottom top", scrub: true },
        }
      );
      gsap.fromTo(
        ".mq-b",
        { xPercent: -28 },
        {
          xPercent: 0,
          ease: "none",
          scrollTrigger: { trigger: ".mq", start: "top bottom", end: "bottom top", scrub: true },
        }
      );
    }, root);

    return () => ctx.revert();
  }, [reducedMotion, setHeaderTheme]);

  const handleScrollDown = () => {
    const target = section02Ref.current;
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { duration: 1.4 });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const overlayWords = SITE_INFO.heroSubtext.split(" ");
  const stageStyle = reducedMotion
    ? undefined
    : { height: `${HERO_SCROLL_VH + 200}svh` };

  return (
    <div ref={rootRef} className="relative text-[#18231d]">
      <div className="bg-[#e9e8e8]">
        {/* ================= HERO ================= */}
        <div
          ref={heroStageRef}
          style={stageStyle}
          className={reducedMotion ? "relative" : "relative w-full"}
        >
          <section
            className={
              reducedMotion
                ? "relative flex min-h-[100svh] w-full flex-col justify-between px-5 pt-28 pb-8 md:px-10"
                : "sticky top-0 flex h-[100svh] w-full flex-col justify-between overflow-hidden px-5 pt-28 pb-8 md:px-10"
            }
          >
            {/* Top meta (GSAP .hero-chrome wrapper separate from motion.div so opacities never collide) */}
            <div className="hero-chrome relative z-10 mx-auto w-full max-w-[1440px]">
              <motion.div
                initial={reducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="flex w-full items-start justify-between gap-6"
              >
                <p className="type-meta max-w-[320px] text-[#3b3b3b]">
                  {SITE_INFO.heroRoleCaption}
                </p>
                <p className="type-meta text-right text-[#5c5c5c]">
                  {SITE_INFO.brandName}
                  <br />
                  {SITE_INFO.copyright}
                </p>
              </motion.div>
            </div>

            {/* Full-viewport portrait layer: clipped to the pill slot at rest, smoothly unclipped to full-screen on scroll */}
            {!reducedMotion && (
              <div
                ref={imgRef}
                className="pointer-events-none absolute inset-0 z-20 bg-[#c7cec7] will-change-[clip-path]"
              >
                <Image
                  src={SITE_INFO.heroPortrait}
                  alt="Hemanth developer portrait"
                  fill
                  priority
                  sizes="100vw"
                  className="hero-photo-img object-contain object-bottom will-change-transform"
                />
                <span className="hero-shade absolute inset-0 bg-gradient-to-t from-[#18231d]/85 via-[#18231d]/40 to-[#18231d]/25 opacity-0" />
              </div>
            )}

            {/* Headline with layout slot for the portrait */}
            <h1 className="relative z-10 mx-auto my-auto w-full max-w-[1440px] text-[clamp(42px,11.2vw,200px)] font-normal leading-[0.9] tracking-[-0.045em] text-[#17231d]">
              <span className="hero-line1 block overflow-hidden py-[0.05em]">
                <motion.span
                  className="block"
                  initial={reducedMotion ? false : { y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.15, duration: 1, ease: EASE }}
                >
                  {SITE_INFO.heroHeadlineLine1}
                </motion.span>
              </span>

              <span className="flex flex-wrap items-center gap-x-[0.18em] py-[0.05em]">
                <span className="hero-line2text block overflow-hidden">
                  <motion.span
                    className="block"
                    initial={reducedMotion ? false : { y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{ delay: 0.3, duration: 1, ease: EASE }}
                  >
                    {SITE_INFO.heroHeadlineLine2}
                  </motion.span>
                </span>

                {/* Measurement slot inside the headline */}
                <span
                  ref={slotRef}
                  aria-hidden={!reducedMotion}
                  className="relative inline-block h-[0.74em] w-[1.5em] overflow-hidden rounded-full"
                >
                  {reducedMotion && (
                    <Image
                      src={SITE_INFO.heroPortrait}
                      alt="Hemanth developer portrait"
                      fill
                      priority
                      sizes="320px"
                      className="bg-[#c7cec7] object-cover object-[50%_6%]"
                    />
                  )}
                </span>
              </span>
            </h1>

            {/* Bottom bar */}
            <div className="hero-chrome relative z-10 mx-auto w-full max-w-[1440px]">
              <motion.div
                initial={reducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.9 }}
                className="flex w-full items-end justify-between gap-6"
              >
                <button
                  type="button"
                  onClick={handleScrollDown}
                  className="type-meta group inline-flex cursor-pointer items-center gap-3 text-[#18231d]"
                >
                  <span className="relative block h-10 w-px overflow-hidden bg-[#18231d]/20">
                    <span className="absolute inset-x-0 top-0 h-1/2 animate-bounce bg-[#18231d]" />
                  </span>
                  <span>Scroll</span>
                </button>

                <div className="flex items-center gap-3.5 sm:gap-6">
                  <InkLink href="/works">Works</InkLink>
                  <InkLink href="/contact">Contact</InkLink>
                  <InkLink href="/resume">Resume</InkLink>
                </div>
              </motion.div>
            </div>

            {/* Overlay that appears once the portrait fills the screen */}
            <div
              className={
                reducedMotion
                  ? "relative z-10 mt-10 text-[#17231d]"
                  : "pointer-events-none absolute inset-0 z-30 flex flex-col justify-end px-5 pb-12 text-[#fafafa] md:px-10 md:pb-16"
              }
            >
              <div className="mx-auto w-full max-w-[1440px]">
                <p className="max-w-[1000px] text-[clamp(26px,4.4vw,64px)] leading-[1.08] tracking-[-0.03em]">
                  {overlayWords.map((w, i) => (
                    <span
                      key={`${w}-${i}`}
                      className="mr-[0.24em] inline-block overflow-hidden align-bottom pb-[0.08em]"
                    >
                      <span
                        className={`hero-overlay-word inline-block ${
                          reducedMotion ? "" : "opacity-0"
                        }`}
                      >
                        {w}
                      </span>
                    </span>
                  ))}
                </p>
                <div
                  className={`hero-cta mt-8 flex flex-wrap items-center gap-8 ${
                    reducedMotion ? "pointer-events-auto" : "pointer-events-none opacity-0"
                  }`}
                >
                  <InkLink href="/works" light={!reducedMotion}>
                    Explore works
                  </InkLink>
                  <InkLink href="/about" light={!reducedMotion}>
                    About me
                  </InkLink>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* ================= SECTION 02: STATEMENT + CAPABILITIES + STACK ================= */}
        <section
          id="section02"
          ref={section02Ref}
          className={`relative z-[4] w-full bg-[#18231d] text-[#fafafa] ${
            reducedMotion ? "" : "-mt-[100svh]"
          }`}
        >
          <div className="mx-auto w-full max-w-[1440px] px-5 pt-[24vh] md:px-10">
            {/* Statement */}
            <p className="stmt max-w-[1200px] text-[clamp(32px,6vw,92px)] leading-[1.04] tracking-[-0.035em]">
              {STATEMENT.map((s, i) => (
                <span
                  key={i}
                  className={`stmt-word mr-[0.24em] inline-block ${
                    s.hl ? "text-[#bfdb39]" : ""
                  }`}
                >
                  {s.w}
                </span>
              ))}
            </p>

            {/* Capabilities */}
            <ul className="mt-[22vh] md:mt-[28vh]">
              {FOCUS_MODES.map((m) => (
                <li
                  key={m.id}
                  className="cap-row group relative grid grid-cols-1 gap-6 py-10 md:grid-cols-12 md:gap-8 md:py-14"
                >
                  <span className="cap-line absolute inset-x-0 top-0 h-px origin-left bg-[#fafafa]/20" />
                  <span className="cap-rest font-mono text-[12px] text-[#bfdb39] md:col-span-1 md:pt-3">
                    {m.step}
                  </span>
                  <div className="overflow-hidden md:col-span-6">
                    <h3 className="cap-head text-[clamp(30px,4.6vw,68px)] leading-[1.02] tracking-[-0.035em] transition-[color,transform] duration-500 group-hover:translate-x-3 group-hover:text-[#bfdb39]">
                      {m.heading}
                    </h3>
                  </div>
                  <div className="md:col-span-5">
                    <p className="cap-rest type-body text-[#fafafa]/65">
                      {m.summary}
                    </p>
                    <p className="cap-rest type-meta mt-4 leading-relaxed text-[#bfdb39]">
                      {m.stack.join("  /  ")}
                    </p>
                  </div>
                </li>
              ))}
              <li className="h-px bg-[#fafafa]/20" aria-hidden="true" />
            </ul>
          </div>

          {/* Stack marquee, moves with scroll */}
          <div
            aria-hidden="true"
            className="mq mt-[16vh] flex flex-col gap-2 overflow-hidden pb-[16vh] md:gap-4"
          >
            {[0, 1].map((row) => (
              <div
                key={row}
                className={`${row === 0 ? "mq-a" : "mq-b"} flex w-max items-center whitespace-nowrap`}
              >
                {[...STACK_WORDS, ...STACK_WORDS].map((w, i) => {
                  const filled = (i + row) % 2 === 0;
                  return (
                    <span
                      key={`${row}-${i}`}
                      className="flex items-center text-[clamp(56px,10vw,160px)] leading-[1.02] tracking-[-0.04em]"
                    >
                      <span
                        className={
                          filled
                            ? "px-5 text-[#fafafa] md:px-8"
                            : "px-5 text-transparent [-webkit-text-stroke:1.5px_rgba(250,250,250,0.4)] md:px-8"
                        }
                      >
                        {w}
                      </span>
                      <span className="h-3 w-3 rounded-full bg-[#bfdb39] md:h-4 md:w-4" />
                    </span>
                  );
                })}
              </div>
            ))}
          </div>
        </section>

        {/* ================= SECTION 03: RECENT WORKS RAIL ================= */}
        <section
          id="section03"
          ref={section03Ref}
          className="relative z-[4] h-[300vh] w-full bg-[#18231d]"
        >
          <div className="sticky top-0 flex h-[100svh] w-full flex-col justify-center overflow-hidden">
            <div className="mx-auto flex w-full max-w-[1440px] items-end justify-between px-5 pt-10 md:px-10">
              <h2
                ref={recentHeadingRef}
                className="text-[clamp(40px,7vw,104px)] font-normal leading-[0.95] tracking-[-0.04em] text-[#fafafa]"
              >
                Recent works
              </h2>
              <InkLink href="/works">All works</InkLink>
            </div>

            <div
              ref={trackRef}
              className="mt-10 flex w-max items-center gap-6 px-5 will-change-transform md:gap-10 md:px-10"
            >
              {HOME_HORIZONTAL_WORKS.map((item) => (
                <Link
                  key={item.id}
                  href={"/works?project=" + item.id}
                  className={`group relative flex-none overflow-hidden rounded-[18px] bg-[#123c2f]/20 shadow-lg transition-transform duration-700 ease-out hover:-translate-y-2 ${item.widthClass} ${item.aspectClass} ${item.offsetClass}`}
                >
                  {item.type === "video" ? (
                    <video
                      src={item.src}
                      autoPlay
                      loop
                      muted
                      playsInline
                      preload="metadata"
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 768px) 330px, 440px"
                      className="object-contain"
                    />
                  )}
                </Link>
              ))}

              <Link
                href="/works"
                className="group ml-4 flex h-[220px] w-[220px] flex-none flex-col items-center justify-center rounded-full bg-[#bfdb39] text-[#18231d] transition-transform duration-500 hover:scale-95 md:h-[260px] md:w-[260px]"
              >
                <span className="type-h5">All works</span>
                <span className="mt-2 inline-block text-2xl transition-transform duration-500 group-hover:-rotate-45">
                  &rarr;
                </span>
              </Link>
            </div>
          </div>
        </section>
      </div>

      {/* ================= CERTIFICATES ================= */}
      <CertificatesSection />
    </div>
  );
}