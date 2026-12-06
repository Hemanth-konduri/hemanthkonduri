"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { SITE_INFO } from "@/data/portfolio";
import { useSiteContext } from "./SmoothScrollProvider";

const REQUEST_TYPES = [
  {
    id: "access",
    label: "Access My Data",
    section: "Section 11",
    hint: "Request a summary of personal data processed from your previous inquiry.",
  },
  {
    id: "update",
    label: "Correct / Update Data",
    section: "Section 12",
    hint: "Update or correct an inaccurate email address or inquiry details.",
  },
  {
    id: "delete",
    label: "Erase / Delete Data",
    section: "Section 12",
    hint: "Permanently erase personal data submitted through the contact form.",
  },
  {
    id: "withdraw",
    label: "Withdraw Consent",
    section: "Section 6",
    hint: "Withdraw your consent for any ongoing processing of your inquiry.",
  },
  {
    id: "grievance",
    label: "Grievance Redressal",
    section: "Section 13",
    hint: "Raise a grievance regarding how your personal data is handled.",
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

export function DataRequestClient() {
  const { setHeaderTheme } = useSiteContext();

  const [selectedType, setSelectedType] = useState<(typeof REQUEST_TYPES)[number]>(
    REQUEST_TYPES[2]
  );
  const [email, setEmail] = useState("");
  const [details, setDetails] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedRefId, setSubmittedRefId] = useState<string | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  useEffect(() => {
    setHeaderTheme("dark");
  }, [setHeaderTheme]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      setErrorMsg("Please enter the email address associated with your data.");
      return;
    }
    if (!details.trim()) {
      setErrorMsg("Please describe what you would like accessed, updated, or erased.");
      return;
    }
    if (!confirmed) {
      setErrorMsg("Please confirm you are the Data Principal making this request.");
      return;
    }

    setErrorMsg(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/data-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          requestType: selectedType.id,
          email,
          details,
          confirmed,
        }),
      });
      const data = (await res.json().catch(() => null)) as {
        referenceId?: string;
        error?: string;
      } | null;

      if (!res.ok || !data?.referenceId) {
        setErrorMsg(
          data?.error || "Unable to submit your request right now. Please try again."
        );
        return;
      }

      setSubmittedRefId(data.referenceId);
    } catch {
      setErrorMsg(
        "Network error while submitting your request. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const summaryText = `DPDP Data Request [${submittedRefId ?? "PENDING"}]\nType: ${selectedType.label} (${selectedType.section})\nEmail: ${email}\nDetails: ${details}`;

  const mailtoHref = `mailto:${SITE_INFO.email}?subject=${encodeURIComponent(
    `[DPDP Request: ${selectedType.label}] ${submittedRefId ?? ""}`
  )}&body=${encodeURIComponent(summaryText)}`;

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
    } catch {
      /* fallback */
    }
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 2000);
  };

  return (
    <div className="relative min-h-screen rounded-b-[28px] bg-[#e9e8e8] px-5 pt-32 pb-24 text-[#18231d] md:px-10 md:pt-44 md:pb-32">
      <div className="mx-auto max-w-[1440px]">
        {/* ================= HEADER ================= */}
        <section className="flex flex-col justify-between gap-8 border-b border-[#c2c2c2] pb-14 md:flex-row md:items-end md:pb-16">
          <div>
            <motion.span
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="font-mono text-[11px] uppercase tracking-widest text-[#1a5241]"
            >
              [DPDP ACT, 2023 · DATA PRINCIPAL PORTAL]
            </motion.span>

            <div className="mt-4 overflow-hidden py-1">
              <motion.h1
                initial={reducedMotion ? false : { y: 110 }}
                animate={{ y: 0 }}
                transition={{
                  delay: 0.1,
                  duration: 0.75,
                  ease: [0.53, 0, 0.44, 1],
                }}
                className="type-h1-relaxed text-[#17231d]"
              >
                Data Rights
              </motion.h1>
            </div>
          </div>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="flex flex-col items-start gap-3 md:items-end"
          >
            <span className="type-meta rounded-full border border-[#18231d]/15 bg-[#fafafa] px-4 py-1.5 text-[#18231d]">
              Response SLA · Within 7 business days
            </span>
            <div className="flex items-center gap-5">
              <Link
                href="/privacy-policy"
                className="type-meta text-[#1a5241] underline decoration-[#bfdb39] decoration-2 underline-offset-4 hover:text-[#18231d]"
              >
                ← Privacy Policy
              </Link>
              <Link
                href="/contact"
                className="type-meta text-[#5c5c5c] underline underline-offset-4 hover:text-[#18231d]"
              >
                Contact Page
              </Link>
            </div>
          </motion.div>
        </section>

        {/* ================= FORM GRID ================= */}
        <section className="mt-14 grid grid-cols-1 gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-16">
          {/* Left: Request Type Picker */}
          <div className="lg:col-span-5">
            <p className="type-micro uppercase tracking-widest text-[#5c5c5c]">
              01 · Select Request Type
            </p>

            <div className="mt-4 flex flex-col gap-2.5">
              {REQUEST_TYPES.map((rt) => {
                const isActive = selectedType.id === rt.id;
                return (
                  <button
                    key={rt.id}
                    type="button"
                    onClick={() => setSelectedType(rt)}
                    className={`group flex cursor-pointer items-center justify-between rounded-[14px] border px-4 py-3.5 text-left transition-all duration-200 ${
                      isActive
                        ? "border-[#18231d] bg-[#18231d] text-[#fafafa]"
                        : "border-[#18231d]/15 bg-[#fafafa]/70 text-[#18231d] hover:border-[#18231d]"
                    }`}
                  >
                    <div>
                      <span className="type-body block font-medium">
                        {rt.label}
                      </span>
                      <span
                        className={`type-micro mt-0.5 block ${
                          isActive ? "text-[#fafafa]/70" : "text-[#5c5c5c]"
                        }`}
                      >
                        {rt.hint}
                      </span>
                    </div>
                    <span
                      className={`ml-3 shrink-0 rounded-full px-2.5 py-0.5 font-mono text-[10px] ${
                        isActive
                          ? "bg-[#bfdb39] text-[#18231d]"
                          : "bg-[#e9e8e8] text-[#5c5c5c]"
                      }`}
                    >
                      {rt.section}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Underlined Submission Form / Confirmation */}
          <div className="lg:col-span-6 lg:col-start-7">
            <AnimatePresence mode="wait">
              {submittedRefId ? (
                <motion.div
                  key="submitted"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35 }}
                  className="rounded-[24px] bg-[#18231d] p-7 text-[#fafafa] md:p-10"
                >
                  <div className="flex items-center justify-between border-b border-[#fafafa]/15 pb-4">
                    <span className="font-mono text-[11px] uppercase tracking-widest text-[#bfdb39]">
                      [REQUEST LOGGED]
                    </span>
                    <span className="font-mono text-[12px] text-[#fafafa]/80">
                      {submittedRefId}
                    </span>
                  </div>

                  <h2 className="type-h4 mt-6 text-[#fafafa]">
                    {selectedType.label} request logged.
                  </h2>
                  <p className="type-body mt-3 text-[#fafafa]/75">
                    Your request has been saved and an acknowledgment email was
                    sent to <span className="text-[#bfdb39]">{email}</span>. For
                    urgent follow-ups, reference{" "}
                    <span className="underline decoration-[#bfdb39] underline-offset-4">
                      {submittedRefId}
                    </span>
                    .
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="type-meta cursor-pointer rounded-full bg-[#bfdb39] px-5 py-2.5 text-[#18231d] transition-transform duration-200 hover:scale-105"
                    >
                      {copiedSummary
                        ? "Copied Summary ✓"
                        : "Copy Request Summary"}
                    </button>

                    <a
                      href={mailtoHref}
                      className="type-meta rounded-full border border-[#fafafa]/25 px-5 py-2.5 text-[#fafafa] transition-colors hover:border-[#bfdb39] hover:text-[#bfdb39]"
                    >
                      Open Email App ↗
                    </a>

                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedRefId(null);
                        setEmail("");
                        setDetails("");
                        setConfirmed(false);
                      }}
                      className="type-meta cursor-pointer px-3 py-2 text-[#fafafa]/65 underline underline-offset-4 hover:text-[#fafafa]"
                    >
                      New request
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="request-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="flex flex-col gap-8"
                >
                  <div>
                    <p className="type-micro uppercase tracking-widest text-[#5c5c5c]">
                      02 · Request Details ({selectedType.label})
                    </p>
                    <p className="type-h4 mt-2 text-[#17231d]">
                      {selectedType.hint}
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor="dpdp-email"
                      className="type-meta block font-medium text-[#17231d]"
                    >
                      Your Email Address
                    </label>
                    <input
                      id="dpdp-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@domain.com"
                      className="type-body mt-2 w-full border-b border-[#c2c2c2] bg-transparent py-2.5 text-[#17231d] transition-colors placeholder:text-[#969696] focus:border-[#1a5241] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="dpdp-details"
                      className="type-meta block font-medium text-[#17231d]"
                    >
                      What would you like us to do?
                    </label>
                    <textarea
                      id="dpdp-details"
                      rows={4}
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="Specify the inquiry date, corrected info, or deletion request..."
                      className="type-body mt-2 w-full resize-y border-b border-[#c2c2c2] bg-transparent py-2.5 text-[#17231d] transition-colors placeholder:text-[#969696] focus:border-[#1a5241] focus:outline-none"
                    />
                  </div>

                  <label
                    htmlFor="dpdp-confirm"
                    className="flex cursor-pointer items-start gap-3 select-none"
                  >
                    <input
                      id="dpdp-confirm"
                      type="checkbox"
                      checked={confirmed}
                      onChange={(e) => {
                        setConfirmed(e.target.checked);
                        if (e.target.checked && errorMsg) setErrorMsg(null);
                      }}
                      className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-[#1a5241]"
                    />
                    <span className="type-micro leading-[1.45] text-[#3b3b3b]">
                      I confirm that I am the Data Principal (or authorized
                      representative) making this request under the DPDP Act,
                      2023.
                    </span>
                  </label>

                  {errorMsg && (
                    <p aria-live="polite" className="type-meta text-[#1a5241]">
                      {errorMsg}
                    </p>
                  )}

                  <div className="pt-1">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="group type-meta inline-flex cursor-pointer items-center gap-2.5 border-b-2 border-[#1a5241] pb-1.5 font-medium uppercase tracking-wider text-[#17231d] transition-colors hover:border-[#bfdb39] disabled:cursor-not-allowed disabled:opacity-55"
                    >
                      <span className="h-2 w-2 bg-[#1a5241] transition-colors group-hover:bg-[#bfdb39]" />
                      <span>{submitting ? "SUBMITTING..." : "SUBMIT REQUEST"}</span>
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </section>
      </div>
    </div>
  );
}
