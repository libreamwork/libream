"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { WHY_US_CONTENT } from "@/data/libream";
import {
  LIBREAM_EASE,
  PageHero,
  Reveal3D,
  SectionHeading,
  SpotlightCard,
  WorkplacePhotoFrame,
} from "@/components/MotionPrimitives";

export default function WhyUsPage() {
  return (
    <div className="bg-[#060911] text-white">
      <PageHero
        eyebrow={WHY_US_CONTENT.eyebrow}
        heading={WHY_US_CONTENT.heading}
        subheading={WHY_US_CONTENT.subheading}
        rightSlot={
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 rounded-full libream-gradient px-5 py-3 text-sm font-semibold text-white shadow-[0_0_28px_-8px_rgba(6,182,212,0.7)]"
          >
            <span>Let&apos;s Talk</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        }
      />

      {/* 1. Glowing 5-Stage Track */}
      <section className="border-b border-white/10 bg-[#080C17] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            number="01"
            label="Process"
            heading="Five Clear Steps From Idea to Growth"
          />

          <div className="relative mt-14">
            <svg
              aria-hidden="true"
              viewBox="0 0 1000 12"
              preserveAspectRatio="none"
              className="pointer-events-none absolute left-[10%] right-[10%] top-[18px] hidden h-3 w-[80%] md:block"
            >
              <defs>
                <linearGradient id="libreamWhyDark" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#06B6D4" />
                  <stop offset="100%" stopColor="#2563EB" />
                </linearGradient>
              </defs>
              <line
                x1="0"
                y1="6"
                x2="1000"
                y2="6"
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <motion.line
                x1="0"
                y1="6"
                x2="1000"
                y2="6"
                stroke="url(#libreamWhyDark)"
                strokeWidth="5"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.95, ease: LIBREAM_EASE }}
              />
            </svg>

            <div className="relative grid grid-cols-1 gap-6 md:grid-cols-5 md:gap-4">
              {WHY_US_CONTENT.stages.map((stage, idx) => (
                <motion.div
                  key={stage.number}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.48,
                    delay: idx * 0.08,
                    ease: LIBREAM_EASE,
                  }}
                  className="flex items-start gap-4 md:flex-col md:items-center md:text-center"
                >
                  <div className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full libream-gradient font-mono text-xs font-bold text-white shadow-[0_0_24px_-4px_rgba(6,182,212,0.8)] ring-4 ring-[#080C17]">
                    {stage.number}
                  </div>
                  <div className="md:mt-3">
                    <h3 className="font-heading text-base font-bold text-white">
                      {stage.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-400">
                      {stage.summary}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Dark 2x2 Standards Grid */}
      <section className="border-b border-white/10 bg-[#060911] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            number="02"
            label="Standards"
            heading="What You Can Count On"
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {WHY_US_CONTENT.pillars.map((pillar, idx) => (
              <Reveal3D key={pillar.id} delay={idx * 0.07}>
                <SpotlightCard
                  className="h-full"
                  innerClassName="bg-[#0D1322] p-7 sm:p-8"
                >
                  <span className="font-mono text-xs font-bold libream-gradient-text">
                    {pillar.number}
                  </span>
                  <h3 className="mt-3 font-heading text-xl font-extrabold text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400 sm:text-base">
                    {pillar.summary}
                  </p>
                </SpotlightCard>
              </Reveal3D>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#080C17] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {WHY_US_CONTENT.craftPhotos.map((photo, idx) => (
              <Reveal3D key={photo.id} delay={idx * 0.08}>
                <WorkplacePhotoFrame src={photo.src} alt={photo.alt} />
              </Reveal3D>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
