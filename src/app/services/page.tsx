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
  Layers,
  Target,
  Wrench,
} from "lucide-react";
import { SERVICES_CONTENT, type ServiceItem } from "@/data/libream";
import {
  LIBREAM_EASE,
  PageHero,
  Reveal3D,
  RollingNumber,
  SectionHeading,
} from "@/components/MotionPrimitives";

type GroupFilter = "All" | "Software & Apps" | "Growth & Marketing";

function ServicesExplorerInner() {
  const searchParams = useSearchParams();
  const [groupFilter, setGroupFilter] = useState<GroupFilter>("All");
  const [activeId, setActiveId] = useState<string>(
    SERVICES_CONTENT.items[0].id
  );
  const [detailTab, setDetailTab] = useState<"outcomes" | "how">("outcomes");
  const [selectedModuleIds, setSelectedModuleIds] = useState<string[]>([
    "web-app",
    "local-seo",
  ]);

  useEffect(() => {
    const groupParam = searchParams.get("group");
    const selectedParam = searchParams.get("selected");

    if (groupParam === "growth") {
      setGroupFilter("Growth & Marketing");
      const firstGrowth = SERVICES_CONTENT.items.find(
        (s) => s.group === "Growth & Marketing"
      );
      if (firstGrowth && !selectedParam) {
        setActiveId(firstGrowth.id);
      }
    } else if (groupParam === "software") {
      setGroupFilter("Software & Apps");
    }

    if (selectedParam) {
      const found = SERVICES_CONTENT.items.find((s) => s.id === selectedParam);
      if (found) {
        setGroupFilter("All");
        setActiveId(found.id);
      }
    }
  }, [searchParams]);

  const visibleServices = useMemo(() => {
    if (groupFilter === "All") return SERVICES_CONTENT.items;
    return SERVICES_CONTENT.items.filter((s) => s.group === groupFilter);
  }, [groupFilter]);

  const activeService: ServiceItem =
    visibleServices.find((s) => s.id === activeId) ?? visibleServices[0];

  function handleGroupChange(nextGroup: GroupFilter) {
    setGroupFilter(nextGroup);
    const list =
      nextGroup === "All"
        ? SERVICES_CONTENT.items
        : SERVICES_CONTENT.items.filter((s) => s.group === nextGroup);
    if (list.length > 0 && !list.some((s) => s.id === activeId)) {
      setActiveId(list[0].id);
    }
  }

  function toggleModule(id: string) {
    setSelectedModuleIds((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((item) => item !== id)
          : prev
        : [...prev, id]
    );
  }

  const estimate = useMemo(() => {
    const chosen = SERVICES_CONTENT.scopeEstimator.modules.filter((m) =>
      selectedModuleIds.includes(m.id)
    );
    const minWeeks = chosen.reduce((sum, m) => sum + m.weeksMin, 0);
    const maxWeeks = chosen.reduce((sum, m) => sum + m.weeksMax, 0);
    const totalPhases = chosen.reduce((sum, m) => sum + m.sprints, 0);

    const recommendedTimeline =
      maxWeeks <= 3
        ? "As Soon As Possible"
        : maxWeeks <= 8
        ? "1–2 Months"
        : "Ongoing Monthly";

    const primaryService = selectedModuleIds.includes("paid-ads")
      ? "Performance Marketing (Paid Ads)"
      : selectedModuleIds.includes("local-seo") &&
        !selectedModuleIds.includes("web-app")
      ? "SEO & Local Search (Google Business)"
      : selectedModuleIds.includes("mobile-app")
      ? "Mobile Apps (iOS & Android)"
      : "Web Apps & Startup MVPs";

    const contactHref = `/contact?service=${encodeURIComponent(
      primaryService
    )}&timeline=${encodeURIComponent(
      recommendedTimeline
    )}&features=${encodeURIComponent(chosen.map((c) => c.label).join(", "))}`;

    return {
      chosen,
      minWeeks,
      maxWeeks,
      totalPhases,
      recommendedTimeline,
      contactHref,
    };
  }, [selectedModuleIds]);

  return (
    <div>
      <PageHero
        eyebrow={SERVICES_CONTENT.eyebrow}
        heading={SERVICES_CONTENT.heading}
        subheading={SERVICES_CONTENT.subheading}
        rightSlot={
          <a
            href="#project-estimator"
            className="group inline-flex items-center gap-2 rounded-xl border border-[#0B1120] bg-white px-5 py-3 text-sm font-semibold text-[#0B1120] transition-colors hover:bg-[#0B1120] hover:text-white"
          >
            <span>Open Quick Estimator</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </a>
        }
      />

      {/* 1. Interactive 10-Service Explorer (Software + Growth & Marketing) */}
      <section className="border-b border-[#E2E8F0]/80 bg-[#F8FAFC]/65 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              number="01"
              label="10 Focused Services"
              heading="Everything to Build & Grow Your Business"
              subheading="Filter by Software & Apps or Growth & Marketing, then select any service to view clear deliverables."
            />

            {/* Group Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter services by category"
              className="inline-flex w-fit flex-wrap gap-1 rounded-2xl border border-[#E2E8F0] bg-white p-1.5 shadow-xs"
            >
              {(
                ["All", "Software & Apps", "Growth & Marketing"] as const
              ).map((group) => {
                const isSelected = groupFilter === group;
                return (
                  <button
                    key={group}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleGroupChange(group)}
                    className={`relative cursor-pointer rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                      isSelected
                        ? "text-white"
                        : "text-[#475569] hover:text-[#0B1120]"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="servicesGroupFilter"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                        className="absolute inset-0 rounded-xl libream-gradient shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{group}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Vertical Selector */}
            <div
              role="tablist"
              aria-label="Select a service"
              aria-orientation="vertical"
              className="flex flex-col gap-2.5 lg:col-span-5"
            >
              {visibleServices.map((service) => {
                const isSelected = service.id === activeService.id;
                return (
                  <motion.button
                    key={service.id}
                    role="tab"
                    aria-selected={isSelected}
                    type="button"
                    onClick={() => setActiveId(service.id)}
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.99 }}
                    className={`group relative flex w-full cursor-pointer items-start gap-3.5 overflow-hidden rounded-2xl border px-4 py-3.5 text-left transition-colors duration-200 ${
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
                      className={`mt-0.5 font-mono text-xs font-bold ${
                        isSelected
                          ? "libream-gradient-text"
                          : "text-slate-400 group-hover:text-[#0B1120]"
                      }`}
                    >
                      {service.number}
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-heading text-sm font-bold text-[#0B1120] sm:text-[15px]">
                          {service.title}
                        </h3>
                        <span
                          className={`shrink-0 rounded-md px-2 py-0.5 text-[10px] font-semibold ${
                            service.group === "Growth & Marketing"
                              ? "bg-blue-50 text-[#2563EB]"
                              : "bg-cyan-50 text-cyan-800"
                          }`}
                        >
                          {service.group === "Growth & Marketing"
                            ? "Growth"
                            : "Software"}
                        </span>
                      </div>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#475569]">
                        {service.shortDescription}
                      </p>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {/* Right Detail Panel */}
            <div
              className="lg:sticky lg:top-24 lg:col-span-7"
              style={{ perspective: 1200 }}
            >
              <div className="overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white shadow-[0_24px_60px_-30px_rgba(11,17,32,0.16)]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeService.id}
                    initial={{ opacity: 0, x: 16, rotateY: 2 }}
                    animate={{ opacity: 1, x: 0, rotateY: 0 }}
                    exit={{ opacity: 0, x: -12, rotateY: -2 }}
                    transition={{ duration: 0.3, ease: LIBREAM_EASE }}
                  >
                    {/* Pure text-free photo */}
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
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <span className="font-mono text-xs font-bold uppercase tracking-wider libream-gradient-text">
                            {activeService.number} • {activeService.group}
                          </span>
                          <h3 className="mt-1 font-heading text-2xl font-extrabold text-[#0B1120] sm:text-[1.7rem]">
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

                      {/* Toggle: What You Get vs How We Do It */}
                      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-y border-[#E2E8F0] py-4">
                        <span className="text-xs font-bold uppercase tracking-[0.08em] text-[#475569]">
                          View Details
                        </span>
                        <div className="inline-flex rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-1">
                          <button
                            type="button"
                            onClick={() => setDetailTab("outcomes")}
                            className={`relative inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                              detailTab === "outcomes"
                                ? "text-white"
                                : "text-[#475569] hover:text-[#0B1120]"
                            }`}
                          >
                            {detailTab === "outcomes" && (
                              <motion.span
                                layoutId="serviceDetailToggle"
                                transition={{
                                  type: "spring",
                                  stiffness: 380,
                                  damping: 30,
                                }}
                                className="absolute inset-0 rounded-lg libream-gradient"
                              />
                            )}
                            <Briefcase className="relative z-10 h-3.5 w-3.5" />
                            <span className="relative z-10">What You Get</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => setDetailTab("how")}
                            className={`relative inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                              detailTab === "how"
                                ? "text-white"
                                : "text-[#475569] hover:text-[#0B1120]"
                            }`}
                          >
                            {detailTab === "how" && (
                              <motion.span
                                layoutId="serviceDetailToggle"
                                transition={{
                                  type: "spring",
                                  stiffness: 380,
                                  damping: 30,
                                }}
                                className="absolute inset-0 rounded-lg libream-gradient"
                              />
                            )}
                            <Wrench className="relative z-10 h-3.5 w-3.5" />
                            <span className="relative z-10">How We Do It</span>
                          </button>
                        </div>
                      </div>

                      <div className="mt-5">
                        <AnimatePresence mode="wait">
                          {detailTab === "outcomes" ? (
                            <motion.ul
                              key="outcomes"
                              initial={{ opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -8 }}
                              transition={{ duration: 0.24, ease: LIBREAM_EASE }}
                              className="grid gap-3 sm:grid-cols-2"
                            >
                              {activeService.deliverables.map((item) => (
                                <li
                                  key={item}
                                  className="flex items-start gap-2.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 text-xs leading-relaxed text-[#0B1120] sm:text-[13px]"
                                >
                                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#06B6D4]" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </motion.ul>
                          ) : (
                            <motion.div
                              key="how"
                              initial={{ opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -8 }}
                              transition={{ duration: 0.24, ease: LIBREAM_EASE }}
                              className="space-y-2.5"
                            >
                              {activeService.howWeDoIt.map((layer) => (
                                <div
                                  key={layer.layer}
                                  className="rounded-xl border border-cyan-500/20 bg-gradient-to-r from-[#F8FAFC] to-cyan-50/35 p-4"
                                >
                                  <div className="flex flex-wrap items-center justify-between gap-2">
                                    <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                                      {layer.layer}
                                    </span>
                                    <span className="text-xs font-semibold text-[#0B1120]">
                                      {layer.tools}
                                    </span>
                                  </div>
                                  <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                                    {layer.detail}
                                  </p>
                                </div>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      <div className="mt-6 flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50/50 p-4">
                        <Target className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                        <p className="text-xs leading-relaxed text-[#475569] sm:text-[13px]">
                          <strong className="font-semibold text-[#0B1120]">
                            Best suited for:{" "}
                          </strong>
                          {activeService.idealFor}
                        </p>
                      </div>

                      <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E8F0] pt-6">
                        <p className="text-xs text-[#475569]">
                          Selects{" "}
                          <strong className="font-semibold text-[#0B1120]">
                            {activeService.title}
                          </strong>{" "}
                          automatically on our Contact page.
                        </p>
                        <Link
                          href={`/contact?service=${encodeURIComponent(
                            activeService.title
                          )}`}
                          className="group inline-flex items-center gap-2 rounded-xl libream-gradient px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_26px_-12px_rgba(37,99,235,0.6)]"
                        >
                          <span>Plan This Service</span>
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

      {/* 2. Simple Project & Growth Estimator */}
      <section
        id="project-estimator"
        className="scroll-mt-24 bg-white py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            number="02"
            label="Quick Estimator"
            heading={SERVICES_CONTENT.scopeEstimator.heading}
            subheading={SERVICES_CONTENT.scopeEstimator.subheading}
          />

          <Reveal3D className="mt-10">
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="grid gap-3.5 sm:grid-cols-2">
                  {SERVICES_CONTENT.scopeEstimator.modules.map((mod) => {
                    const isOn = selectedModuleIds.includes(mod.id);
                    return (
                      <motion.button
                        key={mod.id}
                        type="button"
                        onClick={() => toggleModule(mod.id)}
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
                            {mod.label}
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
                          {mod.description}
                        </p>
                        <div className="mt-3 flex items-center justify-between text-[11px] font-semibold">
                          <span className="text-[#475569]">{mod.group}</span>
                          <span className="font-mono text-[#2563EB]">
                            +{mod.weeksMin}
                            {mod.weeksMax > mod.weeksMin
                              ? `–${mod.weeksMax}`
                              : ""}{" "}
                            wk
                          </span>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 sm:p-8">
                  <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-5">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#475569]">
                        Estimated Timeline
                      </p>
                      <p className="mt-1 font-heading text-3xl font-extrabold text-[#0B1120]">
                        <RollingNumber value={estimate.minWeeks} />–
                        <RollingNumber value={estimate.maxWeeks} /> Weeks
                      </p>
                    </div>
                    <div className="rounded-2xl border border-[#E2E8F0] bg-white px-4 py-2.5 text-right">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#475569]">
                        Stages
                      </p>
                      <p className="font-heading text-2xl font-extrabold libream-gradient-text">
                        <RollingNumber value={estimate.totalPhases} />
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white px-3 py-1 text-xs font-semibold text-[#0B1120]">
                      <Layers className="h-3.5 w-3.5 text-[#06B6D4]" />
                      {estimate.chosen.length} item
                      {estimate.chosen.length === 1 ? "" : "s"} selected
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white px-3 py-1 text-xs font-semibold text-[#0B1120]">
                      <Calendar className="h-3.5 w-3.5 text-[#2563EB]" />
                      {estimate.recommendedTimeline}
                    </span>
                  </div>

                  <ul className="mt-5 space-y-2">
                    {estimate.chosen.map((item) => (
                      <li
                        key={item.id}
                        className="flex items-center gap-2.5 rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#0B1120]"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#06B6D4]" />
                        <span>{item.label}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7">
                    <Link
                      href={estimate.contactHref}
                      className="group flex w-full items-center justify-center gap-2 rounded-xl libream-gradient px-5 py-3.5 text-sm font-semibold text-white shadow-[0_14px_30px_-12px_rgba(37,99,235,0.62)] transition-transform hover:scale-[1.015] active:scale-[0.98]"
                    >
                      <span>Send This Plan to Libream</span>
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
          Loading services...
        </div>
      }
    >
      <ServicesExplorerInner />
    </Suspense>
  );
}
