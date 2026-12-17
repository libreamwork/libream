"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { WHY_US_CONTENT } from "@/data/libream";
import {
  LIBREAM_EASE,
  PageHero,
  Reveal3D,
  SectionHeading,
  WorkplacePhotoFrame,
} from "@/components/MotionPrimitives";

export default function WhyUsPage() {
  const [activePillarId, setActivePillarId] = useState(
    WHY_US_CONTENT.pillars[0].id
  );
  const activePillar =
    WHY_US_CONTENT.pillars.find((p) => p.id === activePillarId) ??
    WHY_US_CONTENT.pillars[0];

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
            <span>Start a Conversation</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        }
      />

      {/* 1. Our 5-Step Commitment (100% about Libream's own standards) */}
      <section className="border-b border-[#E2E8F0]/80 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            number="01"
            label="Our Commitment"
            heading="With You From First Idea to Steady Growth"
            subheading="Every project follows five clear stages so you always feel supported—from initial planning and design all the way through live launch and customer growth."
          />

          <Reveal3D className="mt-10">
            <div className="rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 sm:p-8 lg:p-10">
              <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] pb-5">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#0B1120]">
                  <ShieldCheck className="h-4 w-4 text-[#06B6D4]" />
                  <span>Full End-to-End Care by One Team</span>
                </div>
                <span className="font-mono text-xs font-bold text-[#2563EB]">
                  5 CLEAR STAGES
                </span>
              </div>

              <div className="relative">
                {/* Animated SVG Gradient Connector Beam */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 1000 12"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute left-[10%] right-[10%] top-[18px] hidden h-3 w-[80%] md:block"
                >
                  <defs>
                    <linearGradient
                      id="libreamWhyGrad"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="0%"
                    >
                      <stop offset="0%" stopColor="#06B6D4" />
                      <stop offset="100%" stopColor="#2563EB" />
                    </linearGradient>
                  </defs>
                  <line
                    x1="0"
                    y1="6"
                    x2="1000"
                    y2="6"
                    stroke="#E2E8F0"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                  <motion.line
                    x1="0"
                    y1="6"
                    x2="1000"
                    y2="6"
                    stroke="url(#libreamWhyGrad)"
                    strokeWidth="6"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 1.05, ease: LIBREAM_EASE }}
                  />
                </svg>

                <div className="relative grid grid-cols-1 gap-5 md:grid-cols-5 md:gap-4">
                  {WHY_US_CONTENT.stages.map((stage, idx) => (
                    <motion.div
                      key={stage.number}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{
                        duration: 0.5,
                        delay: idx * 0.08,
                        ease: LIBREAM_EASE,
                      }}
                      className="relative flex items-start gap-4 md:flex-col md:items-center md:text-center"
                    >
                      <div className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full libream-gradient font-mono text-xs font-bold text-white shadow-[0_8px_22px_-6px_rgba(37,99,235,0.65)] ring-4 ring-white">
                        {stage.number}
                      </div>
                      <div className="flex-1 md:mt-3">
                        <h3 className="font-heading text-base font-bold text-[#0B1120]">
                          {stage.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                          {stage.summary}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal3D>
        </div>
      </section>

      {/* 2. Interactive 4-Pillar Libream Standards Explorer */}
      <section className="border-b border-[#E2E8F0]/80 bg-[#F8FAFC]/70 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            number="02"
            label="What You Can Expect"
            heading="Four Pillars Behind Every Project We Deliver"
            subheading="Select any pillar below to see how we keep communication simple, quality high, and results measurable."
          />

          <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
            <div className="space-y-2.5 lg:col-span-5">
              {WHY_US_CONTENT.pillars.map((pillar) => {
                const isSelected = pillar.id === activePillarId;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => setActivePillarId(pillar.id)}
                    aria-pressed={isSelected}
                    className={`relative flex w-full cursor-pointer items-start gap-4 overflow-hidden rounded-2xl border p-5 text-left transition-all duration-200 ${
                      isSelected
                        ? "border-[#06B6D4] bg-white shadow-[0_14px_34px_-22px_rgba(37,99,235,0.35)]"
                        : "border-[#E2E8F0] bg-white/70 hover:border-[#CBD5E1] hover:bg-white"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="whyUsPillarBar"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                        className="absolute bottom-3 left-0 top-3 w-1 rounded-r-full libream-gradient"
                      />
                    )}
                    <span className="font-mono text-sm font-bold libream-gradient-text">
                      {pillar.number}
                    </span>
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#2563EB]">
                        {pillar.shortTag}
                      </span>
                      <h3 className="mt-1 font-heading text-base font-bold text-[#0B1120]">
                        {pillar.title}
                      </h3>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-[#E2E8F0] bg-white p-7 shadow-[0_24px_60px_-30px_rgba(11,17,32,0.14)] sm:p-9">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePillar.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.28, ease: LIBREAM_EASE }}
                  >
                    <span className="inline-block rounded-full border border-cyan-500/25 bg-cyan-50 px-3 py-1 text-xs font-semibold text-[#2563EB]">
                      Pillar {activePillar.number} • {activePillar.shortTag}
                    </span>

                    <h3 className="mt-4 font-heading text-2xl font-extrabold text-[#0B1120] sm:text-3xl">
                      {activePillar.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
                      {activePillar.summary}
                    </p>

                    <ul className="mt-6 space-y-3 border-t border-[#E2E8F0] pt-6">
                      {activePillar.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-sm font-medium text-[#0B1120]"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#06B6D4]" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Authentic Studio Environment */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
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
        </div>
      </section>
    </div>
  );
}
