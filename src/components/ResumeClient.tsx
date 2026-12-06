"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll } from "framer-motion";
import {
  CERTIFICATES_LIST,
  SITE_INFO,
  WORKS_PROJECTS,
} from "@/data/portfolio";
import { useSiteContext } from "./SmoothScrollProvider";

const EASE = [0.53, 0, 0.44, 1] as const;

// Animated elements must never stay hidden when the page is printed / saved as PDF.
const PRINT_SAFE = "print:!opacity-100 print:![transform:none]";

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

const SECTIONS = [
  { id: "education", number: "01", label: "Education" },
  { id: "skills", number: "02", label: "Technical Skills" },
  { id: "projects", number: "03", label: "Engineering Projects" },
  { id: "certifications", number: "04", label: "Certifications" },
] as const;

/* ------------------------------------------------------------------ */
/* One resume section: label column + content column                   */
/* ------------------------------------------------------------------ */
function Section({
  id,
  number,
  title,
  action,
  children,
}: {
  id: string;
  number: string;
  title: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.section
      id={id}
      initial={reduce ? false : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: EASE }}
      className={`grid scroll-mt-28 gap-6 border-t border-[#18231d]/12 px-6 py-9 first:border-t-0 md:grid-cols-12 md:gap-10 md:px-12 md:py-12 print:grid-cols-12 print:gap-4 print:break-inside-avoid print:border-black/20 print:px-0 print:py-3 ${PRINT_SAFE}`}
    >
      <div className="md:col-span-3 print:col-span-3">
        <p className="type-meta tabular-nums text-[#1a5241] print:text-black">
          {number}
        </p>
        <h3 className="type-h5 mt-1 text-[#17231d] print:text-[13px]">{title}</h3>
        {action && <div className="mt-4 print:hidden">{action}</div>}
      </div>
      <div className="md:col-span-9 print:col-span-9">{children}</div>
    </motion.section>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */
export function ResumeClient() {
  const { setHeaderTheme, lenisRef } = useSiteContext();
  const reduce = useReducedMotion();
  const paperRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState<string>(SECTIONS[0].id);

  const { scrollYProgress } = useScroll({
    target: paperRef,
    offset: ["start 30%", "end 60%"],
  });

  useEffect(() => {
    setHeaderTheme("dark");
  }, [setHeaderTheme]);

  // Scroll-spy for the side navigation
  useEffect(() => {
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter(
      Boolean
    ) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const goTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) lenisRef.current.scrollTo(el, { offset: -110 });
    else el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const heroWords = ["My", "resume"];

  return (
    <div className="relative min-h-screen rounded-b-[28px] bg-[#e9e8e8] px-5 pb-24 pt-28 text-[#18231d] md:px-10 md:pb-32 md:pt-40 print:min-h-0 print:rounded-none print:bg-white print:p-0 print:text-black">
      <div className="mx-auto max-w-[1280px] print:max-w-none">
        {/* ===== Screen-only hero + actions ===== */}
        <div className="mb-12 flex flex-col justify-between gap-8 md:mb-16 md:flex-row md:items-end print:hidden">
          <div>
            <h1 className="type-h1-relaxed flex flex-wrap gap-x-[0.25em] text-[#17231d]">
              {heroWords.map((w, i) => (
                <span
                  key={w}
                  className="inline-block overflow-hidden py-[0.06em] align-bottom"
                >
                  <motion.span
                    className="inline-block"
                    initial={reduce ? false : { y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{ delay: 0.1 + i * 0.1, duration: 0.8, ease: EASE }}
                  >
                    {w}
                  </motion.span>
                </span>
              ))}
            </h1>
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.6 }}
              className="type-body mt-4 text-[#3b3b3b]"
            >
              Updated for 2026–27 SWE Internship Applications
            </motion.p>
          </div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.6 }}
            className="flex flex-wrap items-center gap-3"
          >
            <button
              type="button"
              onClick={() => window.print()}
              className="type-meta group inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#18231d] py-2.5 pl-6 pr-2.5 text-[#fafafa] transition-colors duration-300 hover:bg-[#bfdb39] hover:text-[#18231d]"
            >
              <span>Download / Print PDF</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#bfdb39] text-[#18231d] transition-colors duration-300 group-hover:bg-[#18231d] group-hover:text-[#bfdb39]">
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5"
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
              </span>
            </button>
            <Link
              href="/contact"
              className="type-meta rounded-full border border-[#18231d]/20 bg-[#fafafa] px-6 py-3 text-[#17231d] transition-colors duration-300 hover:border-[#bfdb39] hover:bg-[#bfdb39]"
            >
              Contact Me
            </Link>
          </motion.div>
        </div>

        <div className="md:grid md:grid-cols-12 md:gap-10 print:block">
          {/* ===== Side navigation (scroll-spy) ===== */}
          <aside className="hidden md:col-span-3 md:block lg:col-span-2 print:hidden">
            <div className="sticky top-32">
              <p className="type-meta text-[#5c5c5c]">On this page</p>
              <div className="relative mt-5 pl-5">
                <span className="absolute left-0 top-0 h-full w-[2px] bg-[#18231d]/12" />
                <motion.span
                  style={{ scaleY: scrollYProgress }}
                  className="absolute left-0 top-0 h-full w-[2px] origin-top bg-[#1a5241]"
                />
                <ul className="space-y-4">
                  {SECTIONS.map((s) => {
                    const on = active === s.id;
                    return (
                      <li key={s.id}>
                        <button
                          type="button"
                          onClick={() => goTo(s.id)}
                          aria-current={on ? "true" : undefined}
                          className={`type-meta flex cursor-pointer items-center gap-3 text-left transition-all duration-300 ${
                            on
                              ? "translate-x-1 text-[#17231d]"
                              : "text-[#5c5c5c] hover:text-[#17231d]"
                          }`}
                        >
                          <span
                            className={`h-2 w-2 shrink-0 rounded-full transition-all duration-300 ${
                              on ? "scale-100 bg-[#bfdb39]" : "scale-50 bg-[#18231d]/25"
                            }`}
                          />
                          {s.label}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </aside>

          {/* ===== The resume sheet ===== */}
          <motion.article
            ref={paperRef}
            initial={reduce ? false : { opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8, ease: EASE }}
            className={`overflow-hidden rounded-[28px] border border-[#18231d]/10 bg-[#fafafa] shadow-[0_30px_70px_-40px_rgba(24,35,29,0.35)] md:col-span-9 lg:col-span-10 print:overflow-visible print:rounded-none print:border-0 print:bg-white print:shadow-none ${PRINT_SAFE}`}
          >
            {/* Identity band */}
            <header className="bg-[#18231d] px-6 py-10 text-[#fafafa] md:px-12 md:py-14 print:bg-white print:p-0 print:pb-4 print:text-black">
              <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
                <div className="max-w-[620px]">
                  <span className="type-meta inline-flex items-center gap-2.5 rounded-full bg-[#fafafa]/10 px-3.5 py-1.5 print:hidden">
                    <span className="h-2 w-2 rounded-full bg-[#bfdb39]" />
                    Open to SWE Internships
                  </span>
                  <h2 className="mt-5 text-[clamp(40px,6vw,88px)] font-normal leading-[0.95] tracking-[-0.04em] print:mt-0 print:text-[32px] print:leading-tight">
                    {SITE_INFO.brandName}
                  </h2>
                  <p className="type-h5 mt-3 text-[#bfdb39] print:text-[15px] print:text-black">
                    Full-Stack Developer &amp; UI Engineer · 3rd-Year B.Tech CS
                  </p>
                  <p className="type-body mt-4 text-[#fafafa]/70 print:text-[12px] print:text-black">
                    3rd-year Computer Science student building full-stack web
                    applications, clean APIs, and 60fps motion interfaces with
                    Next.js, TypeScript, PostgreSQL, GSAP, and Lenis.
                  </p>
                </div>

                <div className="flex flex-col gap-2 md:items-end print:items-start print:text-[11px]">
                  <a
                    href={`mailto:${SITE_INFO.email}`}
                    className="type-meta font-medium text-[#fafafa] underline decoration-[#bfdb39] decoration-2 underline-offset-4 transition-colors hover:text-[#bfdb39] print:text-black print:no-underline"
                  >
                    {SITE_INFO.email}
                  </a>
                  <span className="type-meta text-[#fafafa]/60 print:text-black">
                    India
                    <span className="hidden print:inline"> · Open to SWE Internships</span>
                  </span>
                  <div className="mt-2 flex flex-wrap gap-2 md:justify-end print:mt-0 print:gap-3">
                    {SITE_INFO.socials.map((soc) => (
                      <a
                        key={soc.label}
                        href={soc.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="type-meta rounded-full border border-[#fafafa]/25 px-3.5 py-1.5 text-[#fafafa] transition-colors hover:border-[#bfdb39] hover:bg-[#bfdb39] hover:text-[#18231d] print:border-0 print:p-0 print:text-black"
                      >
                        {soc.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </header>

            {/* 01 Education: timeline */}
            <Section id="education" number="01" title="Education">
              <ol className="relative space-y-9 border-l border-[#18231d]/15 pl-6 print:space-y-3 print:border-0 print:pl-0">
                {EDUCATION_LIST.map((edu) => (
                  <li key={edu.degree} className="relative">
                    <span className="absolute -left-[31px] top-2 h-3 w-3 rounded-full border-2 border-[#fafafa] bg-[#bfdb39] print:hidden" />
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="type-meta font-medium text-[#1a5241] print:text-[12px] print:text-black">
                        {edu.period}
                      </span>
                      <span className="type-meta rounded-full border border-[#18231d]/12 bg-[#e9e8e8]/60 px-3 py-1 text-[#17231d] print:border-0 print:bg-transparent print:p-0 print:text-[11px]">
                        {edu.score}
                      </span>
                    </div>
                    <h4 className="type-h4 mt-2 text-[#17231d] print:text-[14px]">
                      {edu.degree}
                    </h4>
                    <p className="type-body-medium mt-1 text-[#3b3b3b] print:text-[12px]">
                      {edu.institution}
                    </p>
                    <p className="type-meta mt-2 max-w-[600px] text-[#5c5c5c] print:text-[11px]">
                      {edu.details}
                    </p>
                  </li>
                ))}
              </ol>
            </Section>

            {/* 02 Skills: chips on screen, one clean line per group in print */}
            <Section id="skills" number="02" title="Technical Skills">
              <dl className="divide-y divide-[#18231d]/10 print:divide-y-0">
                {SKILL_GROUPS.map((group) => (
                  <div
                    key={group.category}
                    className="grid gap-3 py-5 first:pt-0 last:pb-0 sm:grid-cols-[170px_1fr] print:grid-cols-[150px_1fr] print:gap-2 print:py-1"
                  >
                    <dt className="type-meta font-medium text-[#17231d] print:text-[12px]">
                      {group.category}
                    </dt>
                    <dd>
                      <ul className="flex flex-wrap gap-2 print:hidden">
                        {group.items.map((item) => (
                          <li
                            key={item}
                            className="type-meta cursor-default rounded-full border border-[#18231d]/12 bg-[#e9e8e8]/50 px-3.5 py-1.5 text-[#17231d] transition-colors duration-300 hover:border-[#bfdb39] hover:bg-[#bfdb39]"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                      <p className="hidden text-[11px] print:block">
                        {group.items.join(" · ")}
                      </p>
                    </dd>
                  </div>
                ))}
              </dl>
            </Section>

            {/* 03 Projects */}
            <Section
              id="projects"
              number="03"
              title="Engineering Projects"
              action={
                <Link
                  href="/works"
                  className="type-meta text-[#5c5c5c] underline underline-offset-4 transition-colors hover:text-[#17231d]"
                >
                  Explore interactive stack &rarr;
                </Link>
              }
            >
              <ul className="divide-y divide-[#18231d]/10 print:divide-y-0">
                {WORKS_PROJECTS.slice(0, 4).map((project, i) => (
                  <li
                    key={project.id}
                    className="group py-6 first:pt-0 last:pb-0 print:py-2"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex min-w-0 items-baseline gap-3">
                        <span className="type-meta tabular-nums text-[#5c5c5c] print:hidden">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <div>
                          <h4 className="type-h5 text-[#17231d] transition-colors duration-300 group-hover:text-[#1a5241] print:text-[14px]">
                            {project.title}
                          </h4>
                          <p className="type-meta mt-0.5 text-[#1a5241] print:text-[11px] print:text-black">
                            {project.role}
                          </p>
                        </div>
                      </div>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="type-meta inline-flex items-center gap-2 rounded-full border border-[#18231d]/15 px-3.5 py-1.5 text-[#17231d] transition-colors hover:border-[#18231d] hover:bg-[#18231d] hover:text-[#fafafa] print:border-0 print:p-0 print:text-[11px] print:text-black"
                      >
                        {project.liveUrl.replace(/^https?:\/\//, "")}
                        <span aria-hidden="true" className="print:hidden">
                          ↗
                        </span>
                      </a>
                    </div>
                    <p className="type-body mt-3 max-w-[640px] text-[#3b3b3b] md:pl-8 print:mt-1 print:pl-0 print:text-[11.5px]">
                      {project.description}
                    </p>
                  </li>
                ))}
              </ul>
            </Section>

            {/* 04 Certifications */}
            <Section id="certifications" number="04" title="Certifications & Milestones">
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 print:gap-2">
                {CERTIFICATES_LIST.slice(0, 4).map((cert) => (
                  <li
                    key={cert.id}
                    className="flex flex-col justify-between rounded-[16px] border border-[#18231d]/10 bg-[#e9e8e8]/40 px-5 py-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#bfdb39] hover:bg-[#fafafa] print:rounded-none print:border-0 print:bg-transparent print:p-0"
                  >
                    <span className="type-meta font-medium text-[#17231d] print:text-[12px]">
                      {cert.title}
                    </span>
                    <span className="type-micro mt-1 text-[#5c5c5c] print:text-[11px]">
                      {cert.issuer} · {cert.date}
                    </span>
                  </li>
                ))}
              </ul>
            </Section>
          </motion.article>
        </div>
      </div>
    </div>
  );
}