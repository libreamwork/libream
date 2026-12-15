"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Cpu,
  Layout,
  Rocket,
  Sparkles,
  Users,
} from "lucide-react";
import { PROCESS_CONTENT, SITE_META, type ProcessStep } from "@/data/libream";
import { LIBREAM_EASE, PageHero } from "@/components/MotionPrimitives";

const STAGE_ICONS: Record<ProcessStep["stageKind"], React.ComponentType<{ className?: string }>> = {
  wireframe: Layout,
  prototype: Sparkles,
  architecture: Cpu,
  launch: Rocket,
};

export default function ProcessPage() {
  const roadmapRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: roadmapRef,
    offset: ["start 75%", "end 65%"],
  });
  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  const activeStep = PROCESS_CONTENT.steps[activeIndex];
  const StageIcon = STAGE_ICONS[activeStep.stageKind];

  return (
    <div>
      <PageHero
        eyebrow={PROCESS_CONTENT.eyebrow}
        heading={PROCESS_CONTENT.heading}
        subheading={PROCESS_CONTENT.subheading}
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

      {/* Two-Column Scroll-Driven Sticky Milestone Deck */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            {/* Left Column: 4 Scrolling Phases with Self-Drawing Gradient Connector Line */}
            <div
              ref={roadmapRef}
              className="relative pl-10 sm:pl-14 lg:col-span-6"
            >
              <div
                aria-hidden="true"
                className="absolute bottom-8 left-[17px] top-4 w-[2px] rounded-full bg-[#E2E8F0] sm:left-[21px]"
              />
              <motion.div
                aria-hidden="true"
                style={{ scaleY: lineScaleY }}
                className="absolute bottom-8 left-[17px] top-4 w-[2px] origin-top rounded-full libream-gradient shadow-[0_0_12px_rgba(6,182,212,0.5)] sm:left-[21px]"
              />

              <div className="space-y-8 sm:space-y-12">
                {PROCESS_CONTENT.steps.map((step, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <motion.div
                      key={step.number}
                      onViewportEnter={() => setActiveIndex(idx)}
                      viewport={{ amount: 0.55 }}
                      onClick={() => setActiveIndex(idx)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActiveIndex(idx);
                        }
                      }}
                      className="relative cursor-pointer text-left"
                    >
                      {/* Phase Node */}
                      <div
                        className={`absolute -left-10 top-5 flex h-9 w-9 items-center justify-center rounded-full font-mono text-xs font-bold transition-all duration-300 ring-4 ring-white sm:-left-14 sm:h-11 sm:w-11 sm:text-sm ${
                          isActive
                            ? "libream-gradient text-white shadow-[0_8px_22px_-6px_rgba(37,99,235,0.68)] scale-105"
                            : "border-2 border-[#CBD5E1] bg-white text-[#475569]"
                        }`}
                      >
                        {step.number}
                      </div>

                      <div
                        className={`rounded-3xl border p-6 transition-all duration-300 sm:p-7 ${
                          isActive
                            ? "border-[#06B6D4]/55 bg-white shadow-[0_22px_54px_-28px_rgba(37,99,235,0.28)]"
                            : "border-[#E2E8F0] bg-[#F8FAFC] hover:border-[#CBD5E1]"
                        }`}
                      >
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white px-3 py-1 text-xs font-semibold text-[#0B1120]">
                            <Clock className="h-3.5 w-3.5 text-[#06B6D4]" />
                            {step.duration}
                          </span>
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white px-3 py-1 text-xs font-medium text-[#475569]">
                            <Users className="h-3.5 w-3.5 text-[#2563EB]" />
                            {step.clientInvolvement}
                          </span>
                        </div>

                        <h2 className="mt-4 font-heading text-2xl font-extrabold text-[#0B1120]">
                          {step.number}. {step.title}
                        </h2>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                          {step.summary}
                        </p>

                        <ul className="mt-5 space-y-2.5 border-t border-[#E2E8F0] pt-5">
                          {step.deliverables.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-xs font-medium leading-relaxed text-[#0B1120] sm:text-[13px]"
                            >
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#06B6D4]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>

                        {/* Mobile inline photo fallback */}
                        <div className="mt-5 overflow-hidden rounded-2xl border border-[#E2E8F0] lg:hidden">
                          <img
                            src={step.image}
                            alt={step.imageAlt}
                            className="aspect-[16/10] w-full object-cover"
                          />
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Sticky Cross-Fading Visual & Artifact Deck */}
            <div
              className="hidden lg:sticky lg:top-24 lg:col-span-6 lg:block"
              style={{ perspective: 1200 }}
            >
              <div className="overflow-hidden rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 shadow-[0_28px_70px_-32px_rgba(11,17,32,0.2)]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStep.number}
                    initial={{ opacity: 0, y: 16, rotateX: 5 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0 }}
                    exit={{ opacity: 0, y: -12, rotateX: -4 }}
                    transition={{ duration: 0.38, ease: LIBREAM_EASE }}
                    className="overflow-hidden rounded-2xl bg-white"
                  >
                    {/* Pure, text-free studio photograph */}
                    <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#E2E8F0] bg-slate-100">
                      <motion.img
                        src={activeStep.image}
                        alt={activeStep.imageAlt}
                        whileHover={{ scale: 1.03 }}
                        transition={{ duration: 0.55, ease: LIBREAM_EASE }}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    {/* Phase Artifact Blueprint Deck */}
                    <div className="p-6 sm:p-7">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <span className="flex h-9 w-9 items-center justify-center rounded-xl libream-gradient text-white">
                            <StageIcon className="h-4 w-4" />
                          </span>
                          <div>
                            <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#2563EB]">
                              Phase {activeStep.number} Output
                            </p>
                            <h3 className="font-heading text-lg font-extrabold text-[#0B1120]">
                              {activeStep.title} Artifacts
                            </h3>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5">
                          {PROCESS_CONTENT.steps.map((s, idx) => (
                            <button
                              key={s.number}
                              type="button"
                              aria-label={`Inspect Phase ${s.number} ${s.title}`}
                              onClick={() => setActiveIndex(idx)}
                              className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                                idx === activeIndex
                                  ? "w-7 libream-gradient"
                                  : "w-2 bg-slate-200 hover:bg-slate-300"
                              }`}
                            />
                          ))}
                        </div>
                      </div>

                      <div className="mt-5 grid gap-2.5">
                        {activeStep.stageArtifacts.map((artifact, i) => (
                          <motion.div
                            key={artifact}
                            initial={{ opacity: 0, x: 10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                              duration: 0.28,
                              delay: i * 0.07,
                              ease: LIBREAM_EASE,
                            }}
                            className="flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 text-xs font-semibold text-[#0B1120]"
                          >
                            <span>{artifact}</span>
                            <span className="font-mono text-[10px] font-bold text-[#06B6D4]">
                              READY
                            </span>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
