"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { SITE_INFO } from "@/data/portfolio";
import { useSiteContext } from "./SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

interface PolicyClause {
  number: string;
  title: string;
  body: string;
  bullets?: string[];
}

const DPDP_CLAUSES: PolicyClause[] = [
  {
    number: "01",
    title: "Data Fiduciary & Scope",
    body: `This Privacy Policy explains how ${SITE_INFO.brandName} ("Data Fiduciary") collects, uses, stores, and protects personal data submitted through this portfolio website in accordance with India's Digital Personal Data Protection Act, 2023 (DPDP Act) and applicable rules.`,
  },
  {
    number: "02",
    title: "Personal Data We Collect",
    body: "We practice strict data minimization and collect only the details you voluntarily provide through the Contact page:",
    bullets: [
      "Email address (used strictly to reply to your inquiry).",
      "Inquiry topic (optional context such as Website, Web app, or Collaboration).",
      "Message content you choose to share with us.",
      "No third-party behavioral advertising cookies or cross-site trackers are used.",
    ],
  },
  {
    number: "03",
    title: "Purpose & Affirmative Consent (Sections 5 & 6)",
    body: "Your personal data is processed solely on the basis of your explicit, informed, and affirmative consent before submitting the contact form, for the specific purpose of:",
    bullets: [
      "Reviewing and responding to your project, internship, or collaboration inquiry.",
      "Communicating directly via email regarding the topic you initiated.",
      "Your details are never sold, rented, or shared with third-party marketers or data brokers.",
    ],
  },
  {
    number: "04",
    title: "Retention & Security Safeguards",
    body: "Submitted details are retained only for as long as required to fulfill the purpose of your inquiry or ongoing professional communication, after which they are erased. Reasonable technical safeguards are maintained to prevent unauthorized access or disclosure.",
  },
  {
    number: "05",
    title: "Your Rights Under the DPDP Act (Sections 11–14)",
    body: "As a Data Principal, you have the right to exercise full control over your personal data at any time:",
    bullets: [
      "Right to Access: Request a summary of the personal data processed about you.",
      "Right to Correction & Erasure: Ask for inaccurate details to be updated or your data to be permanently deleted.",
      "Right to Withdraw Consent: Withdraw your consent at any time by emailing us (withdrawal does not affect prior lawful processing).",
      "Right to Grievance Redressal: Raise any concern regarding how your data is handled.",
    ],
  },
  {
    number: "06",
    title: "Grievance Redressal & Contact",
    body: `To access, update, or erase your personal data, withdraw consent, or raise a privacy grievance under the DPDP Act, please write directly to ${SITE_INFO.email}. All requests are acknowledged and addressed promptly within 7 business days.`,
  },
];

export function PrivacyPolicyClient() {
  const { setHeaderTheme } = useSiteContext();
  const pageRef = useRef<HTMLDivElement>(null);
  const clausesRef = useRef<HTMLDivElement>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyFiduciaryEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_INFO.email);
    } catch {
      /* fallback */
    }
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 1800);
  };

  useEffect(() => {
    setHeaderTheme("dark");
  }, [setHeaderTheme]);

  useLayoutEffect(() => {
    const clauses = clausesRef.current;
    if (!clauses) return;

    const ctx = gsap.context(() => {
      const dividers = clauses.querySelectorAll(".policy-divider");
      gsap.fromTo(
        dividers,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: "power3.out",
          transformOrigin: "left center",
          scrollTrigger: {
            trigger: clauses,
            start: "top 85%",
            once: true,
          },
        }
      );
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={pageRef}
      className="relative min-h-screen rounded-b-[28px] bg-[#e9e8e8] px-5 pt-32 pb-24 text-[#18231d] md:px-10 md:pt-44 md:pb-32"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* ================= HEADER ================= */}
        <section className="flex flex-col justify-between gap-8 border-b border-[#c2c2c2] pb-14 md:flex-row md:items-end md:pb-16">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="font-mono text-[11px] uppercase tracking-widest text-[#1a5241]"
            >
              [DPDP ACT, 2023 · PRIVACY NOTICE]
            </motion.span>

            <div className="mt-4 overflow-hidden py-1">
              <motion.h1
                initial={{ y: 120 }}
                animate={{ y: 0 }}
                transition={{
                  delay: 0.1,
                  duration: 0.75,
                  ease: [0.53, 0, 0.44, 1],
                }}
                className="type-h1-relaxed text-[#17231d]"
              >
                Privacy Policy
              </motion.h1>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.6 }}
            className="flex flex-col items-start gap-3 md:items-end"
          >
            <span className="type-meta rounded-full border border-[#18231d]/15 bg-[#fafafa] px-4 py-1.5 text-[#18231d]">
              Last updated · December 2026
            </span>
            <Link
              href="/contact"
              className="type-meta inline-flex items-center gap-2 text-[#1a5241] underline decoration-[#bfdb39] decoration-2 underline-offset-4 transition-colors hover:text-[#18231d]"
            >
              <span>← Back to Contact</span>
            </Link>
          </motion.div>
        </section>

        {/* ================= DPDP CLAUSES ================= */}
        <section ref={clausesRef} className="mt-8 md:mt-12">
          {DPDP_CLAUSES.map((clause) => (
            <div key={clause.number} className="py-10">
              <div className="policy-divider mb-8 h-[1px] w-full bg-[#c2c2c2]" />

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, ease: [0.53, 0, 0.44, 1] }}
                className="grid grid-cols-1 gap-6 md:grid-cols-12"
              >
                <div className="flex items-baseline gap-4 md:col-span-5">
                  <span className="font-mono text-[12px] text-[#1a5241]">
                    [{clause.number}]
                  </span>
                  <h2 className="type-h5 text-[#17231d]">{clause.title}</h2>
                </div>

                <div className="md:col-span-7">
                  <p className="type-body text-[#3b3b3b]">{clause.body}</p>

                  {clause.bullets && (
                    <ul className="mt-4 space-y-2.5">
                      {clause.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="type-body flex items-start gap-3 text-[#3b3b3b]"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#bfdb39] ring-1 ring-[#18231d]/25" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </motion.div>
            </div>
          ))}
        </section>

        {/* ================= BOTTOM CTA CARD ================= */}
        <section className="mt-10 rounded-[24px] bg-[#18231d] p-8 text-[#fafafa] md:p-12">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-widest text-[#bfdb39]">
                [DATA PRINCIPAL REQUESTS]
              </span>
              <h3 className="type-h4 mt-2 text-[#fafafa]">
                Want to update, access, or delete your submitted inquiry?
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/data-request"
                className="type-meta rounded-full bg-[#bfdb39] px-5 py-2.5 text-[#18231d] transition-transform duration-200 hover:scale-105"
              >
                Submit Data Request →
              </Link>
              <button
                type="button"
                onClick={handleCopyFiduciaryEmail}
                className="type-meta cursor-pointer rounded-full border border-[#fafafa]/25 px-5 py-2.5 text-[#fafafa] transition-colors hover:border-[#bfdb39] hover:text-[#bfdb39]"
              >
                {copiedEmail ? "Email Copied ✓" : `Copy ${SITE_INFO.email}`}
              </button>
              <Link
                href="/contact"
                className="type-meta rounded-full border border-[#fafafa]/25 px-5 py-2.5 text-[#fafafa] transition-colors hover:border-[#bfdb39] hover:text-[#bfdb39]"
              >
                Return to Contact
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
