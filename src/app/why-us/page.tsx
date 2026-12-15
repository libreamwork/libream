"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  Minus,
  ShieldCheck,
} from "lucide-react";
import { SITE_META, WHY_US_CONTENT } from "@/data/libream";
import {
  LIBREAM_EASE,
  PageHero,
  Reveal3D,
  SectionHeading,
  SpotlightCard,
  WorkplacePhotoFrame,
} from "@/components/MotionPrimitives";

export default function WhyUsPage() {
  const [mode, setMode] = useState<"libream" | "freelancer">("libream");
  const isLibream = mode === "libream";
  const activeSim = WHY_US_CONTENT.simulator[mode];

  return (
    <div>
      <PageHero
        eyebrow={WHY_US_CONTENT.eyebrow}
        heading={WHY_US_CONTENT.heading}
        subheading={WHY_US_CONTENT.subheading}
        rightSlot={
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 rounded-xl libream-gradient px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_26px_-12px_rgba(37,99,235,0.6)]"
          >
            <span>{SITE_META.primaryCtaLabel}</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        }
      />

      {/* 1. Interactive "Handoff Gap" Simulator with SVG Gradient Beam */}
      <section className="border-b border-[#E2E8F0]/80 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              number="01"
              label="Handoff Gap Simulator"
              heading="Idea → Design → Code → Launch → Scale"
              subheading="Switch modes to compare where a typical freelance handoff disconnects versus Libream's full-lifecycle production coverage."
            />

            {/* Mode Toggle */}
            <div
              role="tablist"
              aria-label="Handoff gap simulator mode"
              className="inline-flex w-fit rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-1.5 shadow-sm"
            >
              {(["freelancer", "libream"] as const).map((m) => {
                const isActive = mode === m;
                return (
                  <button
                    key={m}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setMode(m)}
                    className={`relative cursor-pointer rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors sm:text-sm ${
                      isActive
                        ? "text-white"
                        : "text-[#475569] hover:text-[#0B1120]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="handoffSimToggle"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                        className={`absolute inset-0 rounded-xl ${
                          m === "libream" ? "libream-gradient" : "bg-[#0B1120]"
                        }`}
                      />
                    )}
                    <span className="relative z-10">
                      {WHY_US_CONTENT.simulator[m].label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Pipeline Simulator Stage */}
          <Reveal3D className="mt-10">
            <div className="rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 sm:p-8 lg:p-10">
              {/* Live Mode Banner */}
              <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#E2E8F0] pb-6">
                <div className="flex items-center gap-2.5 text-xs font-semibold sm:text-sm">
                  {isLibream ? (
                    <ShieldCheck className="h-4 w-4 text-[#06B6D4]" />
                  ) : (
                    <AlertTriangle className="h-4 w-4 text-amber-600" />
                  )}
                  <span className="text-[#0B1120]">{activeSim.statusText}</span>
                </div>

                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#475569]">
                  {isLibream ? "5 / 5 STAGES ACTIVE" : "3 / 5 STAGES ONLY"}
                </span>
              </div>

              {/* 5-Node Track with Animated SVG Gradient Beam */}
              <div className="relative">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 1000 12"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute left-[10%] right-[10%] top-[18px] hidden h-3 w-[80%] md:block"
                >
                  <defs>
                    <linearGradient
                      id="libreamBeamGrad"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="0%"
                    >
                      <stop offset="0%" stopColor="#06B6D4" />
                      <stop offset="100%" stopColor="#2563EB" />
                    </linearGradient>
                  </defs>
                  {/* Base track */}
                  <line
                    x1="0"
                    y1="6"
                    x2="1000"
                    y2="6"
                    stroke="#E2E8F0"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                  {/* Freelancer grey track (0 -> 500 = Idea -> Code) */}
                  <motion.line
                    x1="0"
                    y1="6"
                    x2="500"
                    y2="6"
                    stroke={isLibream ? "url(#libreamBeamGrad)" : "#94A3B8"}
                    strokeWidth="6"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.75, ease: LIBREAM_EASE }}
                  />
                  {/* Libream Launch -> Scale beam (500 -> 1000) */}
                  <motion.line
                    x1="500"
                    y1="6"
                    x2="1000"
                    y2="6"
                    stroke="url(#libreamBeamGrad)"
                    strokeWidth="6"
                    strokeLinecap="round"
                    animate={{
                      pathLength: isLibream ? 1 : 0,
                      opacity: isLibream ? 1 : 0.15,
                    }}
                    transition={{ duration: 0.65, ease: LIBREAM_EASE }}
                  />
                </svg>

                <div className="relative grid grid-cols-1 gap-5 md:grid-cols-5 md:gap-3">
                  {WHY_US_CONTENT.pipeline.map((step, index) => {
                    const isActiveNode =
                      isLibream || step.freelancerIncluded;
                    const isIlluminated = isLibream && step.libreamHighlight;
                    const isDropoff = !isLibream && step.id === "code";

                    return (
                      <motion.div
                        key={step.id}
                        animate={{
                          opacity: isActiveNode ? 1 : 0.42,
                          scale: isIlluminated ? 1.03 : 1,
                        }}
                        transition={{ duration: 0.35, ease: LIBREAM_EASE }}
                        className="relative flex items-start gap-4 md:flex-col md:items-center md:text-center"
                      >
                        <div className="relative z-10 flex shrink-0 items-center justify-center">
                          {isIlluminated && (
                            <motion.span
                              aria-hidden="true"
                              animate={{
                                scale: [1, 1.4, 1],
                                opacity: [0.45, 0, 0.45],
                              }}
                              transition={{
                                duration: 2.5,
                                repeat: Infinity,
                                delay: index * 0.25,
                                ease: "easeInOut",
                              }}
                              className="absolute h-11 w-11 rounded-full bg-cyan-400/35"
                            />
                          )}

                          <div
                            className={`relative flex h-11 w-11 items-center justify-center rounded-full font-mono text-xs font-bold transition-all duration-300 ${
                              isIlluminated
                                ? "libream-gradient text-white shadow-[0_8px_22px_-6px_rgba(37,99,235,0.68)] ring-4 ring-white"
                                : isLibream
                                ? "border-2 border-[#06B6D4] bg-white text-[#0B1120] ring-4 ring-[#F8FAFC]"
                                : isActiveNode
                                ? "border-2 border-slate-400 bg-white text-[#0B1120] ring-4 ring-[#F8FAFC]"
                                : "border-2 border-dashed border-slate-300 bg-[#F8FAFC] text-slate-400 ring-4 ring-[#F8FAFC]"
                            }`}
                          >
                            {step.number}
                          </div>
                        </div>

                        <div className="flex-1 md:mt-4">
                          <div className="flex flex-wrap items-center gap-2 md:justify-center">
                            <h3 className="font-heading text-base font-bold text-[#0B1120]">
                              {step.label}
                            </h3>
                            {isDropoff && (
                              <span className="rounded-md border border-amber-300 bg-amber-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-800">
                                Stops Here
                              </span>
                            )}
                            {isIlluminated && (
                              <span className="rounded-md bg-cyan-500/12 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#2563EB]">
                                Owned
                              </span>
                            )}
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                            {step.caption}
                          </p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {/* Dynamic Breakdown Grid */}
              <div className="mt-10 border-t border-[#E2E8F0] pt-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSim.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: LIBREAM_EASE }}
                  >
                    <h3 className="font-heading text-xl font-extrabold text-[#0B1120] sm:text-2xl">
                      {activeSim.headline}
                    </h3>
                    <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#475569]">
                      {activeSim.summary}
                    </p>

                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                      {activeSim.items.map((item) => (
                        <div
                          key={item.area}
                          className={`rounded-2xl border p-5 transition-colors ${
                            isLibream
                              ? "border-cyan-500/20 bg-white shadow-[0_10px_28px_-22px_rgba(37,99,235,0.3)]"
                              : "border-[#E2E8F0] bg-white/75"
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <span
                              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                                isLibream
                                  ? "libream-gradient text-white"
                                  : "bg-slate-200 text-slate-600"
                              }`}
                            >
                              {isLibream ? (
                                <Check className="h-3.5 w-3.5" />
                              ) : (
                                <Minus className="h-3.5 w-3.5" />
                              )}
                            </span>
                            <h4 className="font-heading text-base font-bold text-[#0B1120]">
                              {item.area}
                            </h4>
                          </div>
                          <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                            {item.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </Reveal3D>
        </div>
      </section>

      {/* 2. Studio Craft Section: Distinct Photos + 4 Engineering Standards */}
      <section className="bg-[#F8FAFC]/65 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            number="02"
            label="Studio Craft"
            heading="Four Engineering Standards We Never Skip"
            subheading="Disciplined system boundaries, shared design tokens, strict typing, and ongoing accountability after launch."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {WHY_US_CONTENT.craftPhotos.map((photo, idx) => (
              <Reveal3D key={photo.id} delay={idx * 0.08}>
                <WorkplacePhotoFrame
                  src={photo.src}
                  alt={photo.alt}
                  caption={photo.caption}
                />
              </Reveal3D>
            ))}
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_US_CONTENT.principles.map((p, idx) => (
              <Reveal3D key={p.number} delay={idx * 0.08}>
                <SpotlightCard
                  className="h-full"
                  innerClassName="bg-white p-6 flex flex-col"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm font-bold libream-gradient-text">
                      {p.number}
                    </span>
                    <span className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#475569]">
                      {p.metricTag}
                    </span>
                  </div>
                  <h3 className="mt-5 font-heading text-lg font-bold text-[#0B1120]">
                    {p.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                    {p.description}
                  </p>
                </SpotlightCard>
              </Reveal3D>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
