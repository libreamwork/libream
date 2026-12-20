"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, CheckCircle2, Mail } from "lucide-react";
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
    <div className="bg-white text-slate-900">
      <PageHero
        eyebrow={LAB_CONTENT.eyebrow}
        heading={LAB_CONTENT.heading}
        subheading={LAB_CONTENT.subheading}
      />

      <section className="border-b border-slate-200 bg-slate-50 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-7 md:grid-cols-2">
            {LAB_CONTENT.tools.map((tool, index) => (
              <motion.div
                key={tool.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.06 + index * 0.1,
                  ease: LIBREAM_EASE,
                }}
              >
                <SpotlightCard
                  className="h-full"
                  innerClassName="bg-white flex flex-col"
                >
                  <div className="aspect-[16/9] w-full overflow-hidden border-b border-slate-200 bg-slate-100">
                    <img
                      src={tool.image}
                      alt={tool.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-7">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-cyan-600">
                        {tool.focusArea}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-700">
                        <span className="h-2 w-2 rounded-full libream-gradient" />
                        {tool.badge}
                      </span>
                    </div>

                    <h2 className="mt-3 font-heading text-2xl font-extrabold text-slate-900">
                      {tool.label}
                    </h2>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-500">
                      {tool.summary}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-slate-200 pt-5">
                      {tool.milestones.map((m, i) => (
                        <React.Fragment key={m.label}>
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                              m.state === "done"
                                ? "border border-slate-200 bg-slate-50 text-slate-700"
                                : "libream-gradient text-white"
                            }`}
                          >
                            {m.state === "done" && (
                              <Check className="h-3.5 w-3.5 text-cyan-600" />
                            )}
                            <span>{m.label}</span>
                          </span>
                          {i < tool.milestones.length - 1 && (
                            <span className="text-xs text-slate-400" aria-hidden="true">
                              →
                            </span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-200 bg-white shadow-[0_10px_30px_-12px_rgba(15,23,42,0.18)] p-7 sm:p-9">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div>
                <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-cyan-600">
                  <Mail className="h-3.5 w-3.5" />
                  <span>Waitlist</span>
                </p>
                <h2 className="mt-1.5 font-heading text-2xl font-extrabold text-slate-900">
                  {LAB_CONTENT.waitlist.title}
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  {LAB_CONTENT.waitlist.subtitle}
                </p>
              </div>

              <div className="w-full max-w-md shrink-0">
                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div
                      key="confirmed"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center gap-2.5 rounded-full border border-cyan-500/40 bg-cyan-50 px-5 py-3 text-sm font-medium text-slate-900"
                    >
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-cyan-600" />
                      <span>Added {email} to early access.</span>
                    </motion.div>
                  ) : (
                    <form
                      onSubmit={handleWaitlistSubmit}
                      noValidate
                      className="space-y-2"
                    >
                      <div className="flex flex-col gap-2.5 sm:flex-row">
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
                          className="h-11 flex-1 rounded-full border border-slate-300 bg-white px-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none"
                        />
                        <button
                          type="submit"
                          className="group inline-flex h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full libream-gradient px-5 text-sm font-semibold text-white"
                        >
                          <span>{LAB_CONTENT.waitlist.buttonLabel}</span>
                          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                        </button>
                      </div>
                      {error && (
                        <p role="alert" className="text-xs font-medium text-rose-600">
                          {error}
                        </p>
                      )}
                    </form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
