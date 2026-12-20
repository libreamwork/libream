"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, CheckCircle2, Clock } from "lucide-react";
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
      if (firstGrowth && !selectedParam) setActiveId(firstGrowth.id);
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

    return { chosen, minWeeks, maxWeeks, recommendedTimeline, contactHref };
  }, [selectedModuleIds]);

  return (
    <div className="bg-white text-slate-900">
      <PageHero
        eyebrow={SERVICES_CONTENT.eyebrow}
        heading={SERVICES_CONTENT.heading}
        subheading={SERVICES_CONTENT.subheading}
      />

      {/* 1. Interactive 10-Service Explorer */}
      <section className="border-b border-slate-200 bg-slate-50 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Filter services by category"
              className="inline-flex flex-wrap gap-1 rounded-full border border-slate-200 bg-white p-1.5 shadow-sm"
            >
              {(["All", "Software & Apps", "Growth & Marketing"] as const).map(
                (group) => {
                  const isSelected = groupFilter === group;
                  return (
                    <button
                      key={group}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => handleGroupChange(group)}
                      className={`relative cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                        isSelected
                          ? "text-white"
                          : "text-slate-600 hover:text-slate-900"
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
                          className="absolute inset-0 rounded-full bg-slate-900"
                        />
                      )}
                      <span className="relative z-10">{group}</span>
                    </button>
                  );
                }
              )}
            </div>

            <a
              href="#project-estimator"
              className="text-sm font-semibold text-cyan-600 hover:text-cyan-700"
            >
              Jump to Estimator ↓
            </a>
          </div>

          <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
            {/* Compact Selector Rows */}
            <div
              role="tablist"
              aria-label="Select a service"
              aria-orientation="vertical"
              className="flex flex-col gap-2 lg:col-span-5"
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
                    className={`group relative flex w-full cursor-pointer items-center justify-between gap-3 overflow-hidden rounded-2xl border px-4 py-3.5 text-left transition-colors ${
                      isSelected
                        ? "border-cyan-500/60 bg-white shadow-[0_14px_34px_-18px_rgba(6,182,212,0.35)]"
                        : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"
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
                        className="absolute bottom-2 left-0 top-2 w-1 rounded-r-full libream-gradient"
                      />
                    )}
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className={`font-mono text-xs font-bold ${
                          isSelected ? "libream-gradient-text" : "text-slate-500"
                        }`}
                      >
                        {service.number}
                      </span>
                      <span className="truncate font-heading text-sm font-bold text-slate-900">
                        {service.title}
                      </span>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                        service.group === "Growth & Marketing"
                          ? "bg-blue-500/10 text-blue-700"
                          : "bg-cyan-500/10 text-cyan-700"
                      }`}
                    >
                      {service.group === "Growth & Marketing"
                        ? "Growth"
                        : "Software"}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            {/* Dark Detail Panel */}
            <div className="lg:sticky lg:top-28 lg:col-span-7">
              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_10px_30px_-12px_rgba(15,23,42,0.18)]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeService.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.28, ease: LIBREAM_EASE }}
                  >
                    <div className="aspect-[16/8] w-full overflow-hidden border-b border-slate-200 bg-slate-100">
                      <motion.img
                        src={activeService.image}
                        alt={activeService.imageAlt}
                        whileHover={{ scale: 1.04 }}
                        transition={{ duration: 0.6, ease: LIBREAM_EASE }}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="p-6 sm:p-8">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <h2 className="font-heading text-2xl font-extrabold text-slate-900">
                          {activeService.title}
                        </h2>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600">
                          <Clock className="h-3.5 w-3.5 text-cyan-600" />
                          {activeService.typicalTimeline}
                        </span>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-slate-500 sm:text-base">
                        {activeService.summary}
                      </p>

                      <div className="mt-6 inline-flex rounded-full border border-slate-200 bg-slate-100 p-1">
                        {(["outcomes", "how"] as const).map((tab) => {
                          const isTab = detailTab === tab;
                          return (
                            <button
                              key={tab}
                              type="button"
                              onClick={() => setDetailTab(tab)}
                              className={`relative cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                                isTab
                                  ? "text-white"
                                  : "text-slate-500 hover:text-slate-900"
                              }`}
                            >
                              {isTab && (
                                <motion.span
                                  layoutId="serviceDetailToggle"
                                  transition={{
                                    type: "spring",
                                    stiffness: 380,
                                    damping: 30,
                                  }}
                                  className="absolute inset-0 rounded-full bg-slate-900"
                                />
                              )}
                              <span className="relative z-10">
                                {tab === "outcomes"
                                  ? "What You Get"
                                  : "Tools & Approach"}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      <div className="mt-5">
                        {detailTab === "outcomes" ? (
                          <ul className="grid gap-2.5 sm:grid-cols-2">
                            {activeService.deliverables.map((item) => (
                              <li
                                key={item}
                                className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-xs font-medium text-slate-700 sm:text-[13px]"
                              >
                                <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan-600" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <div className="space-y-2">
                            {activeService.howWeDoIt.map((layer) => (
                              <div
                                key={layer.layer}
                                className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs"
                              >
                                <span className="font-bold text-cyan-600">
                                  {layer.layer}
                                </span>
                                <span className="font-medium text-slate-900">
                                  {layer.tools}
                                </span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="mt-7 border-t border-slate-200 pt-6">
                        <Link
                          href={`/contact?service=${encodeURIComponent(
                            activeService.title
                          )}`}
                          className="group inline-flex items-center gap-2 rounded-full libream-gradient px-6 py-3 text-sm font-semibold text-white shadow-[0_0_30px_-8px_rgba(6,182,212,0.75)] transition-transform hover:scale-[1.03]"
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

      {/* 2. Quick Estimator */}
      <section
        id="project-estimator"
        className="scroll-mt-24 bg-white py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            number="02"
            label="Estimator"
            heading={SERVICES_CONTENT.scopeEstimator.heading}
            subheading={SERVICES_CONTENT.scopeEstimator.subheading}
          />

          <Reveal3D className="mt-10">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
                {SERVICES_CONTENT.scopeEstimator.modules.map((mod) => {
                  const isOn = selectedModuleIds.includes(mod.id);
                  return (
                    <motion.button
                      key={mod.id}
                      type="button"
                      whileHover={{ y: -3 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => toggleModule(mod.id)}
                      aria-pressed={isOn}
                      className={`flex cursor-pointer items-center justify-between gap-3 rounded-2xl border px-4 py-4 text-left transition-all ${
                        isOn
                          ? "border-cyan-500/60 bg-cyan-50"
                          : "border-slate-200 bg-white shadow-sm hover:border-slate-300"
                      }`}
                    >
                      <div>
                        <p className="font-heading text-sm font-bold text-slate-900">
                          {mod.label}
                        </p>
                        <p className="mt-0.5 text-[11px] font-medium text-slate-500">
                          {mod.group} • +{mod.weeksMin}
                          {mod.weeksMax > mod.weeksMin ? `–${mod.weeksMax}` : ""}{" "}
                          wk
                        </p>
                      </div>
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                          isOn
                            ? "border-transparent libream-gradient text-white"
                            : "border-slate-300 bg-transparent text-transparent"
                        }`}
                      >
                        <Check className="h-3 w-3" />
                      </span>
                    </motion.button>
                  );
                })}
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white shadow-[0_10px_30px_-12px_rgba(15,23,42,0.18)] p-7 lg:col-span-5">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Estimated Timeline
                </p>
                <p className="mt-1 font-heading text-3xl font-extrabold text-slate-900">
                  <RollingNumber value={estimate.minWeeks} />–
                  <RollingNumber value={estimate.maxWeeks} /> Weeks
                </p>
                <p className="mt-2 text-xs text-slate-500">
                  {estimate.chosen.length} item
                  {estimate.chosen.length === 1 ? "" : "s"} selected •{" "}
                  {estimate.recommendedTimeline}
                </p>

                <Link
                  href={estimate.contactHref}
                  className="group mt-6 flex w-full items-center justify-center gap-2 rounded-full libream-gradient px-5 py-3.5 text-sm font-semibold text-white shadow-[0_0_30px_-8px_rgba(6,182,212,0.7)]"
                >
                  <span>Send This Plan</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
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
        <div className="mx-auto max-w-7xl px-4 py-24 text-sm text-slate-500">
          Loading services...
        </div>
      }
    >
      <ServicesExplorerInner />
    </Suspense>
  );
}
