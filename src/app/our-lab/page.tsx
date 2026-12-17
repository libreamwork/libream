"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  FlaskConical,
  Mail,
} from "lucide-react";
import { LAB_CONTENT } from "@/data/libream";
import {
  LIBREAM_EASE,
  PageHero,
  SpotlightCard,
} from "@/components/MotionPrimitives";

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
            <span>In Active Development</span>
          </div>
        }
      />

      {/* Clean Lab Tool Cards (Grid animation removed) */}
      <section className="border-b border-[#E2E8F0]/80 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-7 md:grid-cols-2">
            {LAB_CONTENT.tools.map((tool, index) => (
              <motion.div
                key={tool.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.08 + index * 0.1,
                  ease: LIBREAM_EASE,
                }}
              >
                <SpotlightCard innerClassName="bg-[#F8FAFC] flex flex-col">
                  <div className="aspect-[16/9] w-full overflow-hidden border-b border-[#E2E8F0] bg-slate-100">
                    <motion.img
                      src={tool.image}
                      alt={tool.imageAlt}
                      whileHover={{ scale: 1.03 }}
                      transition={{ duration: 0.55, ease: LIBREAM_EASE }}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="p-6 sm:p-8">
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

                    <div className="mt-6 rounded-2xl border border-[#E2E8F0] bg-white p-4">
                      <p className="mb-3 text-[11px] font-bold uppercase tracking-wider text-[#475569]">
                        Current Progress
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
                              <span
                                className="text-xs text-slate-300"
                                aria-hidden="true"
                              >
                                →
                              </span>
                            )}
                          </React.Fragment>
                        ))}
                      </div>
                      <p className="mt-3 text-xs leading-relaxed text-[#475569]">
                        {tool.behindTheScenes}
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
                  </div>
                </SpotlightCard>
              </motion.div>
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
              <span>Early Access</span>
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
                        You&apos;re on the early access list.
                      </p>
                      <p className="mt-1 text-[#475569]">
                        We saved{" "}
                        <strong className="font-semibold text-[#0B1120]">
                          {email}
                        </strong>{" "}
                        and will invite you as soon as early testing opens.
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
