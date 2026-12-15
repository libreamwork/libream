"use client";

import React, { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  FlaskConical,
  Mail,
} from "lucide-react";
import { LAB_CONTENT, type LabTool } from "@/data/libream";
import { LIBREAM_EASE, PageHero } from "@/components/MotionPrimitives";

function BlueprintLensCard({ tool, index }: { tool: LabTool; index: number }) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);
  const rawRx = useMotionValue(0);
  const rawRy = useMotionValue(0);
  const rotateX = useSpring(rawRx, { stiffness: 220, damping: 24 });
  const rotateY = useSpring(rawRy, { stiffness: 220, damping: 24 });
  const [hovered, setHovered] = useState(false);

  const lensMask = useMotionTemplate`radial-gradient(210px circle at ${mouseX}px ${mouseY}px, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 78%)`;
  const borderGlow = useMotionTemplate`radial-gradient(300px circle at ${mouseX}px ${mouseY}px, rgba(6, 182, 212, 0.6), rgba(37, 99, 235, 0.35) 50%, transparent 80%)`;

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouseX.set(x);
    mouseY.set(y);
    rawRx.set(-((y / rect.height) - 0.5) * 4.5);
    rawRy.set(((x / rect.width) - 0.5) * 4.5);
  }

  function handleLeave() {
    setHovered(false);
    rawRx.set(0);
    rawRy.set(0);
  }

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.08 + index * 0.1, ease: LIBREAM_EASE }}
      onMouseMove={handleMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleLeave}
      style={{ rotateX, rotateY, transformPerspective: 1100 }}
      className="group relative rounded-3xl p-[1px] shadow-[0_22px_55px_-28px_rgba(11,17,32,0.16)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-3xl bg-[#E2E8F0]"
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-3xl transition-opacity duration-300"
        style={{ background: borderGlow, opacity: hovered ? 1 : 0 }}
      />

      <div className="relative overflow-hidden rounded-[23px] bg-[#F8FAFC]">
        {/* Pointer-Tracked Blueprint Wireframe Lens Overlay */}
        <motion.div
          aria-hidden="true"
          style={{
            WebkitMaskImage: lensMask,
            maskImage: lensMask,
            opacity: hovered ? 1 : 0,
          }}
          className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
        >
          <div
            className="h-full w-full"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(6,182,212,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(37,99,235,0.22) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
              backgroundColor: "rgba(6, 182, 212, 0.04)",
            }}
          />
          <svg
            viewBox="0 0 600 420"
            className="absolute inset-0 h-full w-full opacity-55"
            fill="none"
          >
            <rect
              x="28"
              y="28"
              width="544"
              height="364"
              rx="14"
              stroke="#06B6D4"
              strokeDasharray="6 6"
              strokeWidth="1.2"
            />
            <rect
              x="48"
              y="56"
              width="160"
              height="18"
              rx="4"
              stroke="#2563EB"
              strokeWidth="1.2"
            />
            <rect
              x="48"
              y="92"
              width="504"
              height="108"
              rx="10"
              stroke="#06B6D4"
              strokeWidth="1.2"
            />
            <rect
              x="48"
              y="220"
              width="242"
              height="148"
              rx="10"
              stroke="#2563EB"
              strokeWidth="1.2"
            />
            <rect
              x="310"
              y="220"
              width="242"
              height="148"
              rx="10"
              stroke="#06B6D4"
              strokeWidth="1.2"
            />
          </svg>
        </motion.div>

        {/* Pure text-free image */}
        <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#E2E8F0] bg-slate-100">
          <motion.img
            src={tool.image}
            alt={tool.imageAlt}
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.55, ease: LIBREAM_EASE }}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="relative z-10 p-6 sm:p-8">
          {/* Status + Focus Row (cleanly below image, never overlapping photo) */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#2563EB]">
              {tool.focusArea}
            </p>
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/25 bg-white px-3 py-1 text-xs font-semibold text-[#0B1120]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full libream-gradient" />
              </span>
              {tool.badge}
            </span>
          </div>

          <h2 className="mt-3 font-heading text-2xl font-extrabold text-[#0B1120]">
            {tool.label}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#475569]">
            {tool.summary}
          </p>

          {/* Real Build Milestones Strip */}
          <div className="mt-6 rounded-2xl border border-[#E2E8F0] bg-white p-4">
            <p className="mb-3 font-mono text-[11px] font-bold uppercase tracking-wider text-[#475569]">
              Build Milestones
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {tool.milestones.map((m, i) => (
                <React.Fragment key={m.label}>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold ${
                      m.state === "done"
                        ? "border border-cyan-500/25 bg-cyan-50/70 text-[#0B1120]"
                        : "libream-gradient text-white"
                    }`}
                  >
                    {m.state === "done" ? (
                      <Check className="h-3.5 w-3.5 text-[#06B6D4]" />
                    ) : (
                      <span className="h-1.5 w-1.5 rounded-full bg-white" />
                    )}
                    <span>
                      {m.label} {m.state === "next" ? "• Next" : ""}
                    </span>
                  </span>
                  {i < tool.milestones.length - 1 && (
                    <span className="text-xs text-slate-300" aria-hidden="true">
                      →
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[#475569]">
              {tool.architectureNote}
            </p>
          </div>

          <ul className="mt-5 space-y-2.5 border-t border-[#E2E8F0] pt-5">
            {tool.capabilities.map((cap) => (
              <li
                key={cap}
                className="flex items-start gap-2.5 text-xs font-medium leading-relaxed text-[#0B1120] sm:text-[13px]"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full libream-gradient" />
                <span>{cap}</span>
              </li>
            ))}
          </ul>

          <p className="mt-5 font-mono text-[11px] text-slate-400">
            Hover across card to activate Blueprint Lens wireframe grid
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function OurLabPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function handleWaitlistSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setSubmitted(true);
  }

  return (
    <div>
      <PageHero
        eyebrow={LAB_CONTENT.eyebrow}
        heading={LAB_CONTENT.heading}
        subheading={LAB_CONTENT.subheading}
        rightSlot={
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2 text-xs font-semibold text-[#0B1120]">
            <FlaskConical className="h-3.5 w-3.5 text-[#06B6D4]" />
            <span>Active R&amp;D • Pre-Launch</span>
          </div>
        }
      />

      {/* Cursor-Tracking Blueprint Lens Concept Cards */}
      <section className="border-b border-[#E2E8F0]/80 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-7 md:grid-cols-2">
            {LAB_CONTENT.tools.map((tool, index) => (
              <BlueprintLensCard key={tool.id} tool={tool} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Early Access Waitlist */}
      <section className="bg-[#F8FAFC]/70 py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-[#E2E8F0] bg-white p-7 shadow-[0_24px_60px_-30px_rgba(11,17,32,0.14)] sm:p-10">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.08em] text-[#2563EB]">
              <Mail className="h-3.5 w-3.5 text-[#06B6D4]" />
              <span>Private Beta</span>
            </div>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#0B1120] sm:text-3xl">
              {LAB_CONTENT.waitlist.title}
            </h2>
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#475569] sm:text-base">
              {LAB_CONTENT.waitlist.subtitle}
            </p>

            <div className="mt-7">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="confirmed"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex items-start gap-3.5 rounded-2xl border border-cyan-500/30 bg-cyan-50/40 p-5"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#06B6D4]" />
                    <div className="text-sm leading-relaxed">
                      <p className="font-semibold text-[#0B1120]">
                        You&apos;re on the Private Beta waitlist.
                      </p>
                      <p className="mt-1 text-[#475569]">
                        We logged{" "}
                        <strong className="font-semibold text-[#0B1120]">
                          {email}
                        </strong>{" "}
                        and will send your direct invite when testing opens.
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onSubmit={handleWaitlistSubmit}
                    noValidate
                    className="space-y-2.5"
                  >
                    <div className="flex flex-col gap-3 sm:flex-row">
                      <label htmlFor="our-lab-email" className="sr-only">
                        Email address
                      </label>
                      <input
                        id="our-lab-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (error) setError("");
                        }}
                        placeholder={LAB_CONTENT.waitlist.placeholder}
                        className="h-12 flex-1 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 text-sm text-[#0B1120] placeholder:text-slate-400 focus:border-[#06B6D4] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/25"
                      />
                      <motion.button
                        type="submit"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.97 }}
                        className="group inline-flex h-12 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl libream-gradient px-6 text-sm font-semibold text-white shadow-[0_12px_26px_-12px_rgba(37,99,235,0.6)]"
                      >
                        <span>{LAB_CONTENT.waitlist.buttonLabel}</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                      </motion.button>
                    </div>
                    {error && (
                      <p role="alert" className="text-xs font-medium text-rose-600">
                        {error}
                      </p>
                    )}
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
