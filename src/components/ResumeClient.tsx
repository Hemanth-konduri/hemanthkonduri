"use client";

import React, {
  useEffect,
  useLayoutEffect,
  useRef,
  useSyncExternalStore,
} from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  CERTIFICATES_LIST,
  SITE_INFO,
  WORKS_PROJECTS,
} from "@/data/portfolio";
import { useSiteContext } from "./SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

const SKILL_GROUPS = [
  {
    category: "Languages",
    items: ["TypeScript", "JavaScript (ES6+)", "Python", "C / C++", "SQL", "Go"],
  },
  {
    category: "Frontend & Motion",
    items: [
      "Next.js (App Router)",
      "React 19",
      "Tailwind CSS",
      "GSAP & ScrollTrigger",
      "Lenis",
      "Framer Motion",
    ],
  },
  {
    category: "Backend & Databases",
    items: [
      "Node.js",
      "PostgreSQL (Neon)",
      "Redis",
      "REST APIs",
      "Server-Sent Events",
      "Nodemailer / SMTP",
    ],
  },
  {
    category: "Tools & Infrastructure",
    items: ["Docker", "Git & GitHub", "Linux", "AWS Basics", "Vercel", "Postman"],
  },
] as const;

const EDUCATION_LIST = [
  {
    degree: "B.Tech in Computer Science & Engineering",
    institution: "Your University / Institute Name",
    period: "2023 — 2027 (Expected)",
    score: "CGPA: 8.8 / 10",
    details:
      "Relevant Coursework: Data Structures & Algorithms, Operating Systems, DBMS, Computer Networks, Software Engineering.",
  },
  {
    degree: "Higher Secondary (Class XII · MPC & CS)",
    institution: "Your Junior College / School Name",
    period: "2021 — 2023",
    score: "Percentage: 94%",
    details: "Core Focus: Mathematics, Physics, Computer Science Fundamentals.",
  },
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

export function ResumeClient() {
  const { setHeaderTheme } = useSiteContext();
  const rootRef = useRef<HTMLDivElement>(null);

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
        ".resume-reveal",
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: root,
            start: "top 85%",
            once: true,
          },
        }
      );
    }, root);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handlePrintPdf = () => {
    window.print();
  };

  return (
    <div
      ref={rootRef}
      className="relative min-h-screen rounded-b-[28px] bg-[#e9e8e8] px-5 pt-28 pb-24 text-[#18231d] md:px-10 md:pt-36 md:pb-28 print:min-h-0 print:rounded-none print:bg-white print:p-0 print:text-black"
    >
      <div className="mx-auto max-w-[1060px] print:max-w-none">
        {/* Screen-only Action Toolbar */}
        <div className="resume-reveal mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#18231d]/12 pb-6 print:hidden">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#1a5241]">
              [CURRICULUM VITAE · RESUME]
            </p>
            <p className="type-meta mt-1 text-[#5c5c5c]">
              Updated for 2026–27 SWE Internship Applications
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handlePrintPdf}
              className="type-meta group inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#18231d] px-5 py-2.5 text-[#fafafa] transition-colors duration-200 hover:bg-[#bfdb39] hover:text-[#18231d]"
            >
              <svg
                viewBox="0 0 16 16"
                fill="none"
                className="h-3.5 w-3.5"
                aria-hidden="true"
              >
                <path
                  d="M8 2.5V10.5M8 10.5L4.5 7M8 10.5L11.5 7M3 13.5H13"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Download / Print PDF</span>
            </button>

            <Link
              href="/contact"
              className="type-meta rounded-full border border-[#18231d]/20 bg-[#fafafa] px-5 py-2.5 text-[#17231d] transition-colors hover:border-[#18231d]"
            >
              Contact Me
            </Link>
          </div>
        </div>

        {/* Resume Paper Sheet */}
        <article className="resume-reveal rounded-[24px] border border-[#18231d]/12 bg-[#fafafa] p-7 shadow-[0_24px_60px_-36px_rgba(24,35,29,0.28)] md:p-12 print:rounded-none print:border-0 print:bg-white print:p-0 print:shadow-none">
          {/* Header Identity */}
          <header className="flex flex-col justify-between gap-6 border-b border-[#18231d]/15 pb-8 md:flex-row md:items-end print:pb-5">
            <div>
              <h1 className="type-h2 text-[#17231d] print:text-[32px] print:leading-tight">
                {SITE_INFO.brandName}
              </h1>
              <p className="type-h5 mt-1.5 text-[#1a5241] print:text-[15px] print:text-black">
                Full-Stack Developer &amp; UI Engineer · 3rd-Year B.Tech CS
              </p>
              <p className="type-body mt-3 max-w-[600px] text-[#3b3b3b] print:text-[12px]">
                3rd-year Computer Science student building full-stack web
                applications, clean APIs, and 60fps motion interfaces with Next.js,
                TypeScript, PostgreSQL, GSAP, and Lenis.
              </p>
            </div>

            <div className="flex flex-col gap-1.5 text-left md:text-right print:text-[11px]">
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="type-meta font-medium text-[#17231d] underline decoration-[#bfdb39] decoration-2 underline-offset-4 print:no-underline"
              >
                {SITE_INFO.email}
              </a>
              <span className="type-meta text-[#5c5c5c]">
                India · Open to SWE Internships
              </span>
              <div className="mt-1 flex flex-wrap gap-3 md:justify-end">
                {SITE_INFO.socials.map((soc) => (
                  <a
                    key={soc.label}
                    href={soc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="type-micro text-[#1a5241] underline underline-offset-4 hover:text-[#17231d] print:text-black print:no-underline"
                  >
                    {soc.label}
                  </a>
                ))}
              </div>
            </div>
          </header>

          {/* Education */}
          <section className="border-b border-[#18231d]/12 py-8 print:py-4">
            <h2 className="font-mono text-[11px] uppercase tracking-widest text-[#1a5241] print:text-black">
              01 · Education
            </h2>
            <div className="mt-4 space-y-5 print:space-y-3">
              {EDUCATION_LIST.map((edu) => (
                <div
                  key={edu.degree}
                  className="flex flex-col justify-between gap-1 md:flex-row md:items-start"
                >
                  <div>
                    <h3 className="type-h5 text-[#17231d] print:text-[14px]">
                      {edu.degree}
                    </h3>
                    <p className="type-body-medium text-[#3b3b3b] print:text-[12px]">
                      {edu.institution}
                    </p>
                    <p className="type-meta mt-1 text-[#5c5c5c] print:text-[11px]">
                      {edu.details}
                    </p>
                  </div>
                  <div className="shrink-0 text-left md:text-right">
                    <p className="type-meta font-medium text-[#17231d] print:text-[12px]">
                      {edu.period}
                    </p>
                    <p className="type-meta text-[#1a5241] print:text-[11px] print:text-black">
                      {edu.score}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Technical Skills */}
          <section className="border-b border-[#18231d]/12 py-8 print:py-4">
            <h2 className="font-mono text-[11px] uppercase tracking-widest text-[#1a5241] print:text-black">
              02 · Technical Skills
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 print:gap-2">
              {SKILL_GROUPS.map((group) => (
                <div
                  key={group.category}
                  className="rounded-[14px] border border-[#18231d]/10 bg-[#e9e8e8]/45 p-4 print:rounded-none print:border-0 print:bg-transparent print:p-0"
                >
                  <p className="type-meta font-medium text-[#17231d] print:text-[12px]">
                    {group.category}
                  </p>
                  <p className="type-meta mt-1.5 text-[#3b3b3b] print:text-[11px]">
                    {group.items.join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Selected Projects */}
          <section className="border-b border-[#18231d]/12 py-8 print:py-4">
            <div className="flex items-center justify-between">
              <h2 className="font-mono text-[11px] uppercase tracking-widest text-[#1a5241] print:text-black">
                03 · Selected Engineering Projects
              </h2>
              <Link
                href="/works"
                className="type-meta text-[#5c5c5c] underline underline-offset-4 hover:text-[#17231d] print:hidden"
              >
                Explore interactive stack &rarr;
              </Link>
            </div>

            <div className="mt-5 space-y-6 print:mt-3 print:space-y-3">
              {WORKS_PROJECTS.slice(0, 4).map((project) => (
                <div key={project.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="flex flex-wrap items-baseline gap-2.5">
                      <h3 className="type-h5 text-[#17231d] print:text-[14px]">
                        {project.title}
                      </h3>
                      <span className="type-meta text-[#1a5241] print:text-[11px] print:text-black">
                        {project.role}
                      </span>
                    </div>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="type-micro text-[#5c5c5c] underline underline-offset-4 hover:text-[#17231d] print:text-black print:no-underline"
                    >
                      {project.liveUrl.replace(/^https?:\/\//, "")}
                    </a>
                  </div>
                  <p className="type-body mt-1.5 text-[#3b3b3b] print:text-[11.5px]">
                    {project.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Certifications & Recognition */}
          <section className="pt-8 print:pt-4">
            <h2 className="font-mono text-[11px] uppercase tracking-widest text-[#1a5241] print:text-black">
              04 · Certifications &amp; Milestones
            </h2>
            <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 print:mt-2 print:gap-2">
              {CERTIFICATES_LIST.slice(0, 4).map((cert) => (
                <li
                  key={cert.id}
                  className="flex flex-col justify-between rounded-[14px] border border-[#18231d]/10 bg-[#e9e8e8]/35 px-4 py-3 print:rounded-none print:border-0 print:bg-transparent print:p-0"
                >
                  <span className="type-meta font-medium text-[#17231d] print:text-[12px]">
                    {cert.title}
                  </span>
                  <span className="type-micro mt-0.5 text-[#5c5c5c] print:text-[11px]">
                    {cert.issuer} · {cert.date}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </article>
      </div>
    </div>
  );
}
