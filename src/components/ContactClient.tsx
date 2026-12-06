"use client";

import React, {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { SITE_INFO } from "@/data/portfolio";
import { useSiteContext } from "./SmoothScrollProvider";

const CONTACT_IMAGES = [
  { src: SITE_INFO.heroPortrait, alt: "Hemanth studio portrait" },
  {
    src: "https://framerusercontent.com/images/cqp62wPuBm8NzpnOvVuNdNKJA.jpg?width=2000&height=1585",
    alt: "Interactive workspace showcase",
  },
  {
    src: "https://framerusercontent.com/images/sxKqSIqa8G1m6UReiXyzbXcwiLA.jpg?width=2000&height=2666",
    alt: "Mobile product design study",
  },
  {
    src: "https://framerusercontent.com/images/cCGilJr9mhid0I2gKBqI36owCUM.jpg?width=5760&height=3840",
    alt: "Tablet interface engineering",
  },
  { src: SITE_INFO.aboutPortrait, alt: "Developer portrait" },
];

// Edit these to match you.
const AVAILABILITY = "Available for new projects";
const TIME_ZONE = "Asia/Kolkata";
const TIME_LABEL = "IST";
const MARQUEE_WORDS = [
  "Say hello",
  "Let's build",
  "Start a project",
  "Collaborate",
  "Coffee chat",
];
const TOPICS = [
  "Website",
  "Web app",
  "Mobile app",
  "Collaboration",
  "Just saying hi",
];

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

/** Letters rise out of a mask one by one. */
function RevealText({
  text,
  delay = 0,
  reduced,
}: {
  text: string;
  delay?: number;
  reduced: boolean;
}) {
  return (
    <span className="inline-block overflow-hidden pb-[0.08em] align-bottom">
      {Array.from(text).map((ch, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={reduced ? false : { y: "115%" }}
          animate={{ y: 0 }}
          transition={{
            duration: 0.85,
            delay: delay + i * 0.045,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {ch}
        </motion.span>
      ))}
    </span>
  );
}

/** Button that leans toward the cursor. */
function Magnetic({
  children,
  onClick,
  className,
  ariaLabel,
}: {
  children: React.ReactNode;
  onClick: () => void;
  className?: string;
  ariaLabel?: string;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 320, damping: 20 });
  const sy = useSpring(y, { stiffness: 320, damping: 20 });
  return (
    <motion.button
      type="button"
      aria-label={ariaLabel}
      onClick={onClick}
      style={{ x: sx, y: sy }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * 0.35);
        y.set((e.clientY - (r.top + r.height / 2)) * 0.35);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      className={className}
    >
      {children}
    </motion.button>
  );
}

export function ContactClient() {
  const { setHeaderTheme } = useSiteContext();

  const [imgIndex, setImgIndex] = useState(0);
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [topic, setTopic] = useState<string | null>(null);
  const [consentChecked, setConsentChecked] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [now, setNow] = useState("");

  const rootRef = useRef<HTMLDivElement>(null);
  const glowX = useMotionValue(-400);
  const glowY = useMotionValue(-400);
  const sGlowX = useSpring(glowX, { stiffness: 90, damping: 22 });
  const sGlowY = useSpring(glowY, { stiffness: 90, damping: 22 });

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  useEffect(() => {
    setHeaderTheme("dark");
  }, [setHeaderTheme]);

  // Cycle the portrait inside the rotating badge
  useEffect(() => {
    if (reducedMotion) return;
    const timer = setInterval(() => {
      setImgIndex((prev) => (prev + 1) % CONTACT_IMAGES.length);
    }, 2600);
    return () => clearInterval(timer);
  }, [reducedMotion]);

  // Live local time
  useEffect(() => {
    const tick = () =>
      setNow(
        new Intl.DateTimeFormat("en-IN", {
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
          timeZone: TIME_ZONE,
        }).format(new Date())
      );
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (reducedMotion || !rootRef.current) return;
    const r = rootRef.current.getBoundingClientRect();
    glowX.set(e.clientX - r.left);
    glowY.set(e.clientY - r.top);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_INFO.email);
    } catch {
      /* clipboard may be blocked; still show feedback */
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !message.trim()) {
      setErrorMsg("Please enter your email and a short message.");
      return;
    }
    if (!consentChecked) {
      setErrorMsg(
        "Please provide consent under the Privacy Policy (DPDP Act) before sending."
      );
      return;
    }

    setErrorMsg(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          message,
          topic,
          consent: consentChecked,
        }),
      });
      const data = (await res.json().catch(() => null)) as {
        error?: string;
      } | null;

      if (!res.ok) {
        setErrorMsg(
          data?.error || "Unable to send your message right now. Please try again."
        );
        return;
      }

      setSubmitted(true);
    } catch {
      setErrorMsg(
        "Network error while sending your message. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const mailtoHref = `mailto:${SITE_INFO.email}?subject=${encodeURIComponent(
    `${topic ?? "Portfolio Inquiry"} from ${email}`
  )}&body=${encodeURIComponent(`From: ${email}\n\n${message}`)}`;

  const currentImage = CONTACT_IMAGES[imgIndex];

  return (
    <div
      ref={rootRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen overflow-hidden rounded-b-[28px] bg-[#e9e8e8] pt-28 pb-20 text-[#18231d] md:pt-32 md:pb-24"
    >
      {/* Soft lime glow that trails the cursor */}
      {!reducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{ x: sGlowX, y: sGlowY }}
          className="pointer-events-none absolute top-0 left-0 z-0 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(191,219,57,0.35),rgba(191,219,57,0)_65%)]"
        />
      )}

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 md:px-10">
        {/* ================= HERO ================= */}
        <section className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <motion.span
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="font-mono text-[11px] uppercase tracking-widest text-[#1a5241]"
            >
              [CONTACT]
            </motion.span>

            <h1
              aria-label="Let's chat"
              className="mt-4 font-normal uppercase leading-[0.86] tracking-[-0.045em] text-[#17231d] text-[clamp(56px,12.2vw,184px)]"
            >
              <span aria-hidden="true">
                <RevealText text="LET'S" reduced={reducedMotion} />{" "}
                <RevealText text="CHAT" delay={0.25} reduced={reducedMotion} />
              </span>
            </h1>

            {/* Status row */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <span className="type-meta inline-flex items-center gap-2.5 rounded-full bg-[#fafafa] px-4 py-2 text-[#17231d] shadow-sm">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#bfdb39] opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#1a5241]" />
                </span>
                {AVAILABILITY}
              </span>
              <span className="type-meta rounded-full border border-[#18231d]/15 px-4 py-2 text-[#3b3b3b]">
                Local time · {now || "--:--"} {TIME_LABEL}
              </span>
            </motion.div>
          </div>

          {/* Rotating text badge with cycling portrait */}
          <motion.button
            type="button"
            aria-label="Cycle preview image"
            onClick={() =>
              setImgIndex((prev) => (prev + 1) % CONTACT_IMAGES.length)
            }
            initial={reducedMotion ? false : { opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative h-[190px] w-[190px] shrink-0 cursor-pointer self-start md:h-[230px] md:w-[230px] md:self-auto"
          >
            <motion.svg
              viewBox="0 0 200 200"
              aria-hidden="true"
              animate={reducedMotion ? undefined : { rotate: 360 }}
              transition={{ duration: 22, ease: "linear", repeat: Infinity }}
              className="absolute inset-0 h-full w-full"
            >
              <defs>
                <path
                  id="contact-ring"
                  d="M 100,100 m -80,0 a 80,80 0 1,1 160,0 a 80,80 0 1,1 -160,0"
                />
              </defs>
              <text
                fontSize="12.5"
                letterSpacing="3"
                fill="#17231d"
                className="font-mono uppercase"
              >
                <textPath
                  href="#contact-ring"
                  textLength="496"
                  lengthAdjust="spacing"
                >
                  Available for new projects • Say hello •
                </textPath>
              </text>
            </motion.svg>

            <span className="absolute inset-[24%] overflow-hidden rounded-full border border-[#18231d]/10 bg-[#fafafa] shadow-md">
              <AnimatePresence mode="wait">
                <motion.span
                  key={currentImage.src}
                  initial={reducedMotion ? false : { opacity: 0, scale: 1.12 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reducedMotion ? undefined : { opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.55, ease: [0.53, 0, 0.44, 1] }}
                  className="absolute inset-0 block"
                >
                  <Image
                    src={currentImage.src}
                    alt={currentImage.alt}
                    fill
                    priority
                    sizes="120px"
                    className="object-cover"
                  />
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.button>
        </section>
      </div>

      {/* ================= MARQUEE STRIP ================= */}
      <div
        aria-hidden="true"
        className="relative z-10 my-14 -rotate-[1.2deg] scale-x-[1.04] overflow-hidden bg-[#17231d] py-4 text-[#e9e8e8] md:my-20 md:py-5"
      >
        <motion.div
          animate={reducedMotion ? undefined : { x: ["0%", "-50%"] }}
          transition={{ duration: 26, ease: "linear", repeat: Infinity }}
          className="flex w-max items-center whitespace-nowrap"
        >
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center">
              {MARQUEE_WORDS.map((w) => (
                <span
                  key={`${dup}-${w}`}
                  className="flex items-center text-[clamp(22px,3.4vw,44px)] tracking-[-0.02em]"
                >
                  <span className="px-6 md:px-10">{w}</span>
                  <span className="h-2.5 w-2.5 rounded-full bg-[#bfdb39]" />
                </span>
              ))}
            </div>
          ))}
        </motion.div>
      </div>

      {/* ================= LOWER SPLIT ================= */}
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 md:px-10">
        <section className="grid grid-cols-1 gap-14 md:grid-cols-12 md:gap-10">
          {/* Left: big email + socials */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65 }}
            className="flex flex-col gap-12 md:col-span-6"
          >
            <div>
              <p className="type-meta text-[#5c5c5c]">Write to me at</p>
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="group mt-3 block break-all text-[clamp(26px,3.6vw,52px)] leading-[1.08] tracking-[-0.03em] text-[#17231d]"
              >
                <span className="bg-gradient-to-r from-[#bfdb39] to-[#bfdb39] bg-[length:0%_0.14em] bg-[position:0_100%] bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_0.14em]">
                  {SITE_INFO.email}
                </span>
              </a>

              <Magnetic
                onClick={handleCopyEmail}
                ariaLabel="Copy email address"
                className="type-meta mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#17231d] px-5 py-2.5 text-[#e9e8e8] transition-colors hover:bg-[#1a5241]"
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    copied ? "bg-[#bfdb39]" : "bg-[#e9e8e8]"
                  }`}
                />
                {copied ? "Copied to clipboard" : "Copy email"}
              </Magnetic>
            </div>

            <div>
              <p className="type-micro mb-2 uppercase tracking-widest text-[#969696]">
                Find me elsewhere
              </p>
              <ul className="border-t border-[#18231d]/15">
                {SITE_INFO.socials.map((soc, i) => (
                  <li key={soc.label} className="border-b border-[#18231d]/15">
                    <a
                      href={soc.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between py-4"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="font-mono text-[11px] text-[#969696]">
                          0{i + 1}
                        </span>
                        <span className="text-[clamp(20px,2.2vw,30px)] tracking-[-0.02em] text-[#17231d] transition-transform duration-300 group-hover:translate-x-2">
                          {soc.label}
                        </span>
                      </span>
                      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#18231d]/20 text-[#17231d] transition-all duration-300 group-hover:rotate-45 group-hover:border-[#bfdb39] group-hover:bg-[#bfdb39]">
                        <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5">
                          <path
                            d="M4 12L12 4M5.5 4H12v6.5"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Right: simple form */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="md:col-span-5 md:col-start-8"
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="submitted"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col items-start gap-6 py-4"
                >
                  <svg viewBox="0 0 56 56" className="h-14 w-14" fill="none">
                    <motion.circle
                      cx="28"
                      cy="28"
                      r="26"
                      stroke="#1a5241"
                      strokeWidth="2"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.6 }}
                    />
                    <motion.path
                      d="M17 29l7 7 15-16"
                      stroke="#1a5241"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ delay: 0.5, duration: 0.4 }}
                    />
                  </svg>
                  <h2 className="type-h3 text-[#17231d]">
                    Message sent &amp; saved.
                  </h2>
                  <p className="type-body max-w-[440px] text-[#3b3b3b]">
                    Thanks for reaching out—your inquiry has been delivered and a
                    confirmation copy was sent to{" "}
                    <span className="text-[#18231d] underline decoration-[#bfdb39] decoration-2 underline-offset-4">
                      {email}
                    </span>
                    .
                  </p>

                  <div className="mt-2 flex flex-wrap items-center gap-6">
                    <a
                      href={mailtoHref}
                      className="group type-meta inline-flex items-center gap-2.5 border-b-2 border-[#1a5241] pb-1.5 font-medium uppercase tracking-wider text-[#17231d] transition-colors hover:border-[#bfdb39] hover:text-[#1a5241]"
                    >
                      <span className="h-2 w-2 bg-[#bfdb39]" />
                      <span>OPEN EMAIL APP ↗</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setEmail("");
                        setMessage("");
                        setTopic(null);
                        setConsentChecked(false);
                      }}
                      className="type-meta cursor-pointer text-[#5c5c5c] underline underline-offset-4 hover:text-[#18231d]"
                    >
                      Write another
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="flex flex-col gap-9"
                >
                  <p className="type-h4 text-[#17231d]">
                    Tell me about your idea.
                  </p>

                  {/* Optional topic chips */}
                  <div
                    role="group"
                    aria-label="What is this about? (optional)"
                    className="flex flex-wrap gap-2"
                  >
                    {TOPICS.map((t) => (
                      <button
                        key={t}
                        type="button"
                        aria-pressed={topic === t}
                        onClick={() => setTopic(topic === t ? null : t)}
                        className={`type-meta cursor-pointer rounded-full border px-4 py-1.5 transition-colors ${
                          topic === t
                            ? "border-[#17231d] bg-[#17231d] text-[#e9e8e8]"
                            : "border-[#18231d]/20 text-[#17231d] hover:border-[#bfdb39] hover:bg-[#bfdb39]"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="type-meta block font-medium text-[#17231d]"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@domain.com"
                      className="type-body mt-2 w-full border-b border-[#c2c2c2] bg-transparent py-2.5 text-[#17231d] transition-colors placeholder:text-[#969696] focus:border-[#1a5241] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="type-meta block font-medium text-[#17231d]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Enter your message"
                      className="type-body mt-2 w-full resize-y border-b border-[#c2c2c2] bg-transparent py-2.5 text-[#17231d] transition-colors placeholder:text-[#969696] focus:border-[#1a5241] focus:outline-none"
                    />
                  </div>

                  {/* Affirmative DPDP Act Consent Checkbox */}
                  <label
                    htmlFor="dpdp-consent"
                    className="flex cursor-pointer items-start gap-3 select-none"
                  >
                    <input
                      id="dpdp-consent"
                      type="checkbox"
                      checked={consentChecked}
                      onChange={(e) => {
                        setConsentChecked(e.target.checked);
                        if (e.target.checked && errorMsg) setErrorMsg(null);
                      }}
                      className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-[#1a5241]"
                    />
                    <span className="type-micro leading-[1.45] text-[#3b3b3b]">
                      I consent to the processing of my email and message solely
                      to respond to my inquiry under the{" "}
                      <Link
                        href="/privacy-policy"
                        className="font-medium text-[#1a5241] underline decoration-[#bfdb39] decoration-2 underline-offset-4 transition-colors hover:text-[#17231d]"
                      >
                        Privacy Policy
                      </Link>{" "}
                      (DPDP Act, 2023).
                    </span>
                  </label>

                  <p aria-live="polite" className="type-meta text-[#1a5241]">
                    {errorMsg}
                  </p>

                  <div className="-mt-4 flex flex-col items-start gap-5">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="group type-meta inline-flex cursor-pointer items-center gap-2.5 border-b-2 border-[#1a5241] pb-1.5 font-medium uppercase tracking-wider text-[#17231d] transition-colors hover:border-[#bfdb39] disabled:cursor-not-allowed disabled:opacity-55"
                    >
                      <span className="h-2 w-2 bg-[#1a5241] transition-colors group-hover:bg-[#bfdb39]" />
                      <span>{submitting ? "SENDING..." : "SEND"}</span>
                    </button>

                    <p className="type-micro text-[#5c5c5c]">
                      I&apos;ll only use your information to respond to your
                      message. See our{" "}
                      <Link
                        href="/privacy-policy"
                        className="text-[#1a5241] underline underline-offset-4 hover:text-[#18231d]"
                      >
                        Privacy Policy
                      </Link>{" "}
                      or{" "}
                      <Link
                        href="/data-request"
                        className="text-[#1a5241] underline underline-offset-4 hover:text-[#18231d]"
                      >
                        request data update / deletion
                      </Link>
                      .
                    </p>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </section>
      </div>
    </div>
  );
}