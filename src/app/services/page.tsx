"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Cpu,
  Layers,
  Target,
} from "lucide-react";
import { SERVICES_CONTENT, type ServiceItem } from "@/data/libream";
import {
  LIBREAM_EASE,
  PageHero,
  Reveal3D,
  RollingNumber,
  SectionHeading,
} from "@/components/MotionPrimitives";

function ServicesExplorerInner() {
  const searchParams = useSearchParams();
  const [activeIndex, setActiveIndex] = useState(0);
  const [xrayTab, setXrayTab] = useState<"outcomes" | "architecture">(
    "outcomes"
  );
  const [selectedFeatureIds, setSelectedFeatureIds] = useState<string[]>([
    "web-app",
    "payments",
  ]);

  useEffect(() => {
    const selectedParam = searchParams.get("selected");
    if (!selectedParam) return;
    const matchIdx = SERVICES_CONTENT.items.findIndex(
      (s) => s.id === selectedParam
    );
    if (matchIdx >= 0) {
      setActiveIndex(matchIdx);
    }
  }, [searchParams]);

  const activeService: ServiceItem = SERVICES_CONTENT.items[activeIndex];

  function handleKeyDown(e: React.KeyboardEvent, idx: number) {
    const count = SERVICES_CONTENT.items.length;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((idx + 1) % count);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((idx - 1 + count) % count);
    }
  }

  function toggleFeature(id: string) {
    setSelectedFeatureIds((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((item) => item !== id)
          : prev
        : [...prev, id]
    );
  }

  const estimate = useMemo(() => {
    const chosen = SERVICES_CONTENT.scopeEstimator.features.filter((f) =>
      selectedFeatureIds.includes(f.id)
    );
    const minWeeks = chosen.reduce((sum, f) => sum + f.weeksMin, 0);
    const maxWeeks = chosen.reduce((sum, f) => sum + f.weeksMax, 0);
    const totalSprints = chosen.reduce((sum, f) => sum + f.sprints, 0) + 1;

    const recommendedTimeline =
      maxWeeks <= 4 ? "2–4 Weeks" : maxWeeks <= 9 ? "1–2 Months" : "Ongoing";

    const sprintBreakdown = [
      {
        sprint: "Sprint 1",
        focus: "Technical RFC, PostgreSQL schema, design tokens & RBAC auth",
      },
      ...chosen.map((f, i) => ({
        sprint: `Sprint ${i + 2}`,
        focus: `${f.label}: ${f.description}`,
      })),
      {
        sprint: `Sprint ${chosen.length + 2}`,
        focus: "Cross-device QA, Core Web Vitals profiling & zero-downtime launch",
      },
    ];

    const primaryService =
      selectedFeatureIds.includes("mobile-app") &&
      !selectedFeatureIds.includes("web-app")
        ? "Cross-Platform Mobile Apps"
        : selectedFeatureIds.includes("ai-api") &&
          selectedFeatureIds.length === 1
        ? "AI Workflows & API Automation"
        : selectedFeatureIds.includes("admin-panel") &&
          !selectedFeatureIds.includes("payments")
        ? "Internal Ops & Custom Portals"
        : "SaaS Products & MVPs";

    const contactHref = `/contact?service=${encodeURIComponent(
      primaryService
    )}&timeline=${encodeURIComponent(
      recommendedTimeline
    )}&features=${encodeURIComponent(chosen.map((c) => c.label).join(", "))}`;

    return {
      chosen,
      minWeeks,
      maxWeeks,
      totalSprints,
      recommendedTimeline,
      sprintBreakdown,
      contactHref,
    };
  }, [selectedFeatureIds]);

  return (
    <div>
      <PageHero
        eyebrow={SERVICES_CONTENT.eyebrow}
        heading={SERVICES_CONTENT.heading}
        subheading={SERVICES_CONTENT.subheading}
        rightSlot={
          <a
            href="#scope-estimator"
            className="group inline-flex items-center gap-2 rounded-xl border border-[#0B1120] bg-white px-5 py-3 text-sm font-semibold text-[#0B1120] transition-colors hover:bg-[#0B1120] hover:text-white"
          >
            <span>Open Sprint Estimator</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </a>
        }
      />

      {/* 1. Interactive 01–06 Service Explorer + Stack & Deliverables X-Ray */}
      <section className="border-b border-[#E2E8F0]/80 bg-[#F8FAFC]/65 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            number="01"
            label="Capabilities 01–06"
            heading="Interactive Service Blueprints"
            subheading="Select a service on the left and switch between Business Outcomes and Technical Architecture X-Ray on the right."
          />

          <div className="mt-12 grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Column: 01–06 Numbered Selector */}
            <div
              role="tablist"
              aria-label="Libream services"
              aria-orientation="vertical"
              className="flex flex-col gap-2.5 lg:col-span-5"
            >
              {SERVICES_CONTENT.items.map((service, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <motion.button
                    key={service.id}
                    role="tab"
                    id={`svc-tab-${service.id}`}
                    aria-selected={isSelected}
                    aria-controls={`svc-panel-${service.id}`}
                    tabIndex={isSelected ? 0 : -1}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    onKeyDown={(e) => handleKeyDown(e, idx)}
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.99 }}
                    className={`group relative flex w-full cursor-pointer items-start gap-4 overflow-hidden rounded-2xl border px-5 py-4 text-left transition-colors duration-200 ${
                      isSelected
                        ? "border-[#CBD5E1] bg-white shadow-[0_14px_34px_-22px_rgba(11,17,32,0.2)]"
                        : "border-[#E2E8F0]/90 bg-white/65 hover:border-[#CBD5E1] hover:bg-white"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="servicesActiveIndicator"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                        className="absolute bottom-3 left-0 top-3 w-1 rounded-r-full libream-gradient"
                      />
                    )}

                    <span
                      className={`mt-0.5 font-mono text-sm font-bold ${
                        isSelected
                          ? "libream-gradient-text"
                          : "text-slate-400 group-hover:text-[#0B1120]"
                      }`}
                    >
                      {service.number}
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-heading text-base font-bold text-[#0B1120]">
                          {service.title}
                        </h3>
                        <ArrowRight
                          className={`h-4 w-4 shrink-0 transition-all duration-200 ${
                            isSelected
                              ? "translate-x-0 text-[#2563EB] opacity-100"
                              : "-translate-x-1 text-slate-400 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                          }`}
                        />
                      </div>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#475569]">
                        {service.shortDescription}
                      </p>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {/* Right Column: Detail Panel with X-Ray Toggle */}
            <div className="lg:col-span-7 lg:sticky lg:top-24" style={{ perspective: 1200 }}>
              <div className="overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white shadow-[0_24px_60px_-30px_rgba(11,17,32,0.16)]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeService.id}
                    id={`svc-panel-${activeService.id}`}
                    role="tabpanel"
                    aria-labelledby={`svc-tab-${activeService.id}`}
                    initial={{ opacity: 0, x: 16, rotateY: 3 }}
                    animate={{ opacity: 1, x: 0, rotateY: 0 }}
                    exit={{ opacity: 0, x: -12, rotateY: -2 }}
                    transition={{ duration: 0.32, ease: LIBREAM_EASE }}
                  >
                    {/* Pure, text-free header photograph */}
                    <div className="aspect-[16/8] w-full overflow-hidden border-b border-[#E2E8F0] bg-slate-100">
                      <motion.img
                        src={activeService.image}
                        alt={activeService.imageAlt}
                        whileHover={{ scale: 1.03 }}
                        transition={{ duration: 0.55, ease: LIBREAM_EASE }}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="p-6 sm:p-8">
                      {/* Title + Timeline Row (cleanly outside image) */}
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <span className="font-mono text-xs font-bold uppercase tracking-wider libream-gradient-text">
                            Blueprint {activeService.number}
                          </span>
                          <h3 className="mt-1 font-heading text-2xl font-extrabold text-[#0B1120] sm:text-[1.75rem]">
                            {activeService.title}
                          </h3>
                        </div>

                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-[#0B1120]">
                          <Clock className="h-3.5 w-3.5 text-[#06B6D4]" />
                          {activeService.typicalTimeline}
                        </span>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
                        {activeService.summary}
                      </p>

                      {/* Stack & Deliverables X-Ray Toggle */}
                      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-y border-[#E2E8F0] py-4">
                        <span className="text-xs font-bold uppercase tracking-[0.08em] text-[#475569]">
                          Inspect Layer
                        </span>
                        <div
                          role="tablist"
                          aria-label="Inspect business outcomes or technical architecture"
                          className="inline-flex rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-1"
                        >
                          <button
                            type="button"
                            role="tab"
                            aria-selected={xrayTab === "outcomes"}
                            onClick={() => setXrayTab("outcomes")}
                            className={`relative inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                              xrayTab === "outcomes"
                                ? "text-white"
                                : "text-[#475569] hover:text-[#0B1120]"
                            }`}
                          >
                            {xrayTab === "outcomes" && (
                              <motion.span
                                layoutId="servicesXrayTab"
                                transition={{
                                  type: "spring",
                                  stiffness: 380,
                                  damping: 30,
                                }}
                                className="absolute inset-0 rounded-lg libream-gradient"
                              />
                            )}
                            <Briefcase className="relative z-10 h-3.5 w-3.5" />
                            <span className="relative z-10">
                              Business Outcomes
                            </span>
                          </button>

                          <button
                            type="button"
                            role="tab"
                            aria-selected={xrayTab === "architecture"}
                            onClick={() => setXrayTab("architecture")}
                            className={`relative inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                              xrayTab === "architecture"
                                ? "text-white"
                                : "text-[#475569] hover:text-[#0B1120]"
                            }`}
                          >
                            {xrayTab === "architecture" && (
                              <motion.span
                                layoutId="servicesXrayTab"
                                transition={{
                                  type: "spring",
                                  stiffness: 380,
                                  damping: 30,
                                }}
                                className="absolute inset-0 rounded-lg libream-gradient"
                              />
                            )}
                            <Cpu className="relative z-10 h-3.5 w-3.5" />
                            <span className="relative z-10">
                              Technical Architecture
                            </span>
                          </button>
                        </div>
                      </div>

                      {/* X-Ray Content */}
                      <div className="mt-5">
                        <AnimatePresence mode="wait">
                          {xrayTab === "outcomes" ? (
                            <motion.ul
                              key="outcomes"
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -8 }}
                              transition={{ duration: 0.25, ease: LIBREAM_EASE }}
                              className="grid gap-3 sm:grid-cols-2"
                            >
                              {activeService.deliverables.map((item, i) => (
                                <motion.li
                                  key={item}
                                  initial={{ opacity: 0, y: 10 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  transition={{
                                    duration: 0.28,
                                    delay: i * 0.05,
                                    ease: LIBREAM_EASE,
                                  }}
                                  className="flex items-start gap-2.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 text-xs leading-relaxed text-[#0B1120] sm:text-[13px]"
                                >
                                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#06B6D4]" />
                                  <span>{item}</span>
                                </motion.li>
                              ))}
                            </motion.ul>
                          ) : (
                            <motion.div
                              key="architecture"
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -8 }}
                              transition={{ duration: 0.25, ease: LIBREAM_EASE }}
                              className="space-y-2.5"
                            >
                              {activeService.techArchitecture.map((layer, i) => (
                                <motion.div
                                  key={layer.layer}
                                  initial={{ opacity: 0, y: 12, rotateX: 8 }}
                                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                                  style={{ transformPerspective: 800 }}
                                  transition={{
                                    duration: 0.3,
                                    delay: i * 0.06,
                                    ease: LIBREAM_EASE,
                                  }}
                                  className="rounded-xl border border-cyan-500/20 bg-gradient-to-r from-[#F8FAFC] to-cyan-50/35 p-4"
                                >
                                  <div className="flex flex-wrap items-center justify-between gap-2">
                                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#2563EB]">
                                      {layer.layer}
                                    </span>
                                    <span className="font-mono text-[11px] font-semibold text-[#0B1120]">
                                      {layer.stack}
                                    </span>
                                  </div>
                                  <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                                    {layer.detail}
                                  </p>
                                </motion.div>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      <div className="mt-6 flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50/50 p-4">
                        <Target className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                        <p className="text-xs leading-relaxed text-[#475569] sm:text-[13px]">
                          <strong className="font-semibold text-[#0B1120]">
                            Ideal fit:{" "}
                          </strong>
                          {activeService.idealFor}
                        </p>
                      </div>

                      <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E8F0] pt-6">
                        <p className="text-xs text-[#475569]">
                          Pre-loads{" "}
                          <strong className="font-semibold text-[#0B1120]">
                            {activeService.title}
                          </strong>{" "}
                          in Project Discovery &amp; Scoping.
                        </p>
                        <Link
                          href={`/contact?service=${encodeURIComponent(
                            activeService.title
                          )}`}
                          className="group inline-flex items-center gap-2 rounded-xl libream-gradient px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_26px_-12px_rgba(37,99,235,0.6)] transition-transform hover:scale-[1.02] active:scale-[0.98]"
                        >
                          <span>Scope This Track</span>
                          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive Sprint Estimator with Rolling Numbers */}
      <section
        id="scope-estimator"
        className="scroll-mt-24 bg-white py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            number="02"
            label="Sprint Estimator"
            heading={SERVICES_CONTENT.scopeEstimator.heading}
            subheading={SERVICES_CONTENT.scopeEstimator.subheading}
          />

          <Reveal3D className="mt-10">
            <div className="grid gap-8 lg:grid-cols-12">
              {/* Module Checkboxes */}
              <div className="lg:col-span-7">
                <p className="mb-4 text-xs font-bold uppercase tracking-[0.08em] text-[#475569]">
                  Select Required Modules
                </p>

                <div className="grid gap-3.5 sm:grid-cols-2">
                  {SERVICES_CONTENT.scopeEstimator.features.map((feature) => {
                    const isOn = selectedFeatureIds.includes(feature.id);
                    return (
                      <motion.button
                        key={feature.id}
                        type="button"
                        onClick={() => toggleFeature(feature.id)}
                        aria-pressed={isOn}
                        whileHover={{ y: -4, scale: 1.01 }}
                        whileTap={{ scale: 0.98 }}
                        className={`flex cursor-pointer flex-col rounded-2xl border p-5 text-left transition-all duration-200 ${
                          isOn
                            ? "border-[#06B6D4] bg-gradient-to-br from-cyan-50/60 to-blue-50/40 shadow-[0_14px_32px_-20px_rgba(37,99,235,0.45)]"
                            : "border-[#E2E8F0] bg-[#F8FAFC] hover:border-[#CBD5E1] hover:bg-white"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <span className="font-heading text-base font-bold text-[#0B1120]">
                            {feature.label}
                          </span>
                          <span
                            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors ${
                              isOn
                                ? "border-transparent libream-gradient text-white"
                                : "border-[#CBD5E1] bg-white text-transparent"
                            }`}
                          >
                            <Check className="h-3.5 w-3.5" />
                          </span>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-[#475569]">
                          {feature.description}
                        </p>
                        <span className="mt-3 font-mono text-[11px] font-semibold text-[#2563EB]">
                          +{feature.weeksMin}
                          {feature.weeksMax > feature.weeksMin
                            ? `–${feature.weeksMax}`
                            : ""}{" "}
                          wk
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* Rolling Number Estimate Card */}
              <div className="lg:col-span-5">
                <div className="rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 sm:p-8">
                  <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-5">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#475569]">
                        Estimated Duration
                      </p>
                      <p className="mt-1 font-heading text-3xl font-extrabold text-[#0B1120]">
                        <RollingNumber value={estimate.minWeeks} />–
                        <RollingNumber value={estimate.maxWeeks} /> Weeks
                      </p>
                    </div>
                    <div className="rounded-2xl border border-[#E2E8F0] bg-white px-4 py-2.5 text-right">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#475569]">
                        Sprints
                      </p>
                      <p className="font-heading text-2xl font-extrabold libream-gradient-text">
                        <RollingNumber value={estimate.totalSprints} />
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white px-3 py-1 text-xs font-semibold text-[#0B1120]">
                      <Layers className="h-3.5 w-3.5 text-[#06B6D4]" />
                      {estimate.chosen.length} module
                      {estimate.chosen.length === 1 ? "" : "s"}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white px-3 py-1 text-xs font-semibold text-[#0B1120]">
                      <Calendar className="h-3.5 w-3.5 text-[#2563EB]" />
                      Target: {estimate.recommendedTimeline}
                    </span>
                  </div>

                  <div className="mt-6">
                    <h4 className="text-xs font-bold uppercase tracking-[0.08em] text-[#0B1120]">
                      Sprint Roadmap
                    </h4>
                    <ol className="mt-3 space-y-2.5">
                      {estimate.sprintBreakdown.map((item) => (
                        <li
                          key={item.sprint}
                          className="flex items-start gap-3 rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-xs leading-relaxed"
                        >
                          <span className="shrink-0 font-mono font-bold text-[#2563EB]">
                            {item.sprint}
                          </span>
                          <span className="text-[#475569]">{item.focus}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="mt-7">
                    <Link
                      href={estimate.contactHref}
                      className="group flex w-full items-center justify-center gap-2 rounded-xl libream-gradient px-5 py-3.5 text-sm font-semibold text-white shadow-[0_14px_30px_-12px_rgba(37,99,235,0.62)] transition-transform hover:scale-[1.015] active:scale-[0.98]"
                    >
                      <span>Send This Scope</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </Reveal3D>
        </div>
      </section>
    </div>
  );
}

export default function ServicesPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-24 text-sm text-[#475569]">
          Loading engineering blueprints...
        </div>
      }
    >
      <ServicesExplorerInner />
    </Suspense>
  );
}
