"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Layers,
  Mail,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import {
  CONTACT_CONTENT,
  HOME_CONTENT,
  SERVICES_CONTENT,
  SITE_META,
} from "@/data/libream";
import {
  PageHero,
  WorkplacePhotoFrame,
} from "@/components/MotionPrimitives";

function ContactBriefInner() {
  const searchParams = useSearchParams();

  const [selectedService, setSelectedService] = useState<string>(
    SERVICES_CONTENT.items[0].title
  );
  const [selectedTimeline, setSelectedTimeline] = useState<string>(
    CONTACT_CONTENT.timelines[1]
  );
  const [selectedBudget, setSelectedBudget] = useState<string>(
    CONTACT_CONTENT.budgets[1]
  );
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [details, setDetails] = useState("");
  const [prefilledBadge, setPrefilledBadge] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const svc = searchParams.get("service");
    const tl = searchParams.get("timeline");
    const feats = searchParams.get("features");
    const scenarioId = searchParams.get("scenario");

    if (svc && SERVICES_CONTENT.items.some((item) => item.title === svc)) {
      setSelectedService(svc);
    }

    if (tl && (CONTACT_CONTENT.timelines as readonly string[]).includes(tl)) {
      setSelectedTimeline(tl);
    }

    if (scenarioId) {
      const matched = HOME_CONTENT.scenarios.find((s) => s.id === scenarioId);
      if (matched) {
        setSelectedService(matched.recommendedService);
        setSelectedTimeline(matched.recommendedTimeline);
        setPrefilledBadge(`Scenario: ${matched.pillLabel}`);
        setDetails((prev) =>
          prev.trim()
            ? prev
            : `Goal: ${matched.title}\nPreferred Track: ${matched.recommendedService}\n\nKey requirements & context: `
        );
        return;
      }
    }

    if (feats) {
      setPrefilledBadge(`Estimator Modules: ${feats}`);
      setDetails((prev) =>
        prev.trim()
          ? prev
          : `Scope Estimator Selection:\nModules: ${feats}\nTarget Timeline: ${
              tl || "1–2 Months"
            }\n\nAdditional product context: `
      );
    }
  }, [searchParams]);

  const liveSummary = useMemo(() => {
    const engagementModel =
      selectedTimeline === "Ongoing"
        ? "Dedicated Monthly Product Squad"
        : selectedTimeline === "2–4 Weeks"
        ? "Focused Rapid Delivery Sprint"
        : "Milestone-Based Production Build";

    const sprintCadence =
      selectedTimeline === "2–4 Weeks"
        ? "Weekly live staging releases"
        : selectedTimeline === "Ongoing"
        ? "Continuous weekly release train"
        : "Bi-weekly demos + staging CI/CD";

    return { engagementModel, sprintCadence };
  }, [selectedTimeline]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !details.trim()) {
      setError("Please fill in your name, work email, and project details.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    const code = `LIB-SCP-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(code);
  }

  const inputBase =
    "w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm text-[#0B1120] placeholder:text-slate-400 transition-colors focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/25";

  return (
    <div>
      <PageHero
        eyebrow={CONTACT_CONTENT.eyebrow}
        heading={CONTACT_CONTENT.heading}
        subheading={CONTACT_CONTENT.subheading}
      />

      <section className="bg-[#F8FAFC]/65 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            {/* Left: Interactive One-Tap Scoping Builder */}
            <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-[0_24px_60px_-30px_rgba(11,17,32,0.14)] sm:p-8 lg:col-span-8 lg:p-10">
              {prefilledBadge && !submittedRef && (
                <div className="mb-6 flex items-center gap-2.5 rounded-xl border border-cyan-500/25 bg-cyan-50/50 px-4 py-3 text-xs font-medium text-[#0B1120]">
                  <span className="h-2 w-2 shrink-0 rounded-full libream-gradient" />
                  <span>
                    Pre-configured automatically —{" "}
                    <strong>{prefilledBadge}</strong>
                  </span>
                </div>
              )}

              {submittedRef ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="rounded-2xl border border-cyan-500/30 bg-cyan-50/40 p-7"
                >
                  <div className="flex items-start gap-4">
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#06B6D4]" />
                    <div>
                      <p className="font-mono text-xs font-bold text-[#2563EB]">
                        BRIEF REFERENCE: {submittedRef}
                      </p>
                      <h2 className="mt-1 font-heading text-2xl font-bold text-[#0B1120]">
                        Technical scoping brief logged
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                        Thank you,{" "}
                        <strong className="font-semibold text-[#0B1120]">
                          {name}
                        </strong>
                        {company ? ` (${company})` : ""}. We received your brief
                        for{" "}
                        <strong className="font-semibold text-[#0B1120]">
                          {selectedService}
                        </strong>{" "}
                        ({selectedTimeline} • {selectedBudget}) and will reply
                        to{" "}
                        <strong className="font-semibold text-[#0B1120]">
                          {email}
                        </strong>{" "}
                        within 24 hours with next steps.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmittedRef(null);
                          setName("");
                          setEmail("");
                          setCompany("");
                          setDetails("");
                        }}
                        className="mt-5 cursor-pointer text-xs font-semibold text-[#2563EB] hover:underline"
                      >
                        Configure another build brief
                      </button>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-7"
                >
                  {/* Step 01: Service Track */}
                  <div>
                    <p className="mb-3 font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#475569]">
                      01 / Select Engineering Track
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {SERVICES_CONTENT.items.map((svc) => {
                        const isSelected = selectedService === svc.title;
                        return (
                          <button
                            key={svc.id}
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() => setSelectedService(svc.title)}
                            className={`cursor-pointer rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all duration-200 sm:text-[13px] ${
                              isSelected
                                ? "border-transparent libream-gradient text-white shadow-sm"
                                : "border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:border-[#CBD5E1] hover:text-[#0B1120]"
                            }`}
                          >
                            {svc.number} · {svc.title}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step 02: Delivery Timeline */}
                  <div>
                    <p className="mb-3 font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#475569]">
                      02 / Target Delivery Window
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {CONTACT_CONTENT.timelines.map((tl) => {
                        const isSelected = selectedTimeline === tl;
                        return (
                          <button
                            key={tl}
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() => setSelectedTimeline(tl)}
                            className={`cursor-pointer rounded-xl border px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-[13px] ${
                              isSelected
                                ? "border-transparent libream-gradient text-white shadow-sm"
                                : "border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:border-[#CBD5E1] hover:text-[#0B1120]"
                            }`}
                          >
                            {tl}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step 03: Budget Allocation */}
                  <div>
                    <p className="mb-3 font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#475569]">
                      03 / Estimated Budget Range
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {CONTACT_CONTENT.budgets.map((budget) => {
                        const isSelected = selectedBudget === budget;
                        return (
                          <button
                            key={budget}
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() => setSelectedBudget(budget)}
                            className={`cursor-pointer rounded-xl border px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-[13px] ${
                              isSelected
                                ? "border-transparent libream-gradient text-white shadow-sm"
                                : "border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:border-[#CBD5E1] hover:text-[#0B1120]"
                            }`}
                          >
                            {budget}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step 04: Stakeholder Details */}
                  <div className="border-t border-[#E2E8F0] pt-6">
                    <p className="mb-4 font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#475569]">
                      04 / Stakeholder &amp; Technical Context
                    </p>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="mb-1.5 block text-xs font-semibold text-[#0B1120]"
                        >
                          Full Name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your full name"
                          className={inputBase}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="mb-1.5 block text-xs font-semibold text-[#0B1120]"
                        >
                          Work Email *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@company.com"
                          className={inputBase}
                        />
                      </div>
                    </div>

                    <div className="mt-4">
                      <label
                        htmlFor="contact-company"
                        className="mb-1.5 block text-xs font-semibold text-[#0B1120]"
                      >
                        Company / Organization (Optional)
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Company or venture name"
                        className={inputBase}
                      />
                    </div>

                    <div className="mt-4">
                      <label
                        htmlFor="contact-details"
                        className="mb-1.5 block text-xs font-semibold text-[#0B1120]"
                      >
                        Architecture Goals &amp; Project Details *
                      </label>
                      <textarea
                        id="contact-details"
                        rows={5}
                        required
                        value={details}
                        onChange={(e) => setDetails(e.target.value)}
                        placeholder="Outline your core users, key integrations (payments, CRMs, AI), and target launch milestones."
                        className={inputBase}
                      />
                    </div>
                  </div>

                  {error && (
                    <p role="alert" className="text-xs font-medium text-rose-600">
                      {error}
                    </p>
                  )}

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.015 }}
                    whileTap={{ scale: 0.97 }}
                    className="group inline-flex cursor-pointer items-center gap-2 rounded-xl libream-gradient px-6 py-3.5 text-sm font-semibold text-white shadow-[0_14px_30px_-12px_rgba(37,99,235,0.62)]"
                  >
                    <span>Request Technical Proposal</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </motion.button>
                </form>
              )}
            </div>

            {/* Right: Live Dynamic Scoping Summary + Direct Studio Info */}
            <div className="space-y-6 lg:sticky lg:top-24 lg:col-span-4">
              {/* Live Scoping Blueprint Preview */}
              <div className="rounded-3xl border border-cyan-500/30 bg-white p-6 shadow-[0_20px_50px_-28px_rgba(37,99,235,0.22)]">
                <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-[#2563EB]">
                    <Layers className="h-3.5 w-3.5 text-[#06B6D4]" />
                    Live Scope Preview
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-cyan-50 px-2.5 py-0.5 text-[10px] font-bold text-[#0B1120]">
                    <ShieldCheck className="h-3 w-3 text-[#06B6D4]" />
                    24h SLA
                  </span>
                </div>

                <dl className="mt-4 space-y-3 text-xs">
                  <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5">
                    <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#475569]">
                      Selected Track
                    </dt>
                    <dd className="mt-0.5 font-heading text-sm font-bold text-[#0B1120]">
                      {selectedService}
                    </dd>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5">
                      <dt className="text-[10px] font-semibold uppercase tracking-wider text-[#475569]">
                        Window
                      </dt>
                      <dd className="mt-0.5 font-semibold text-[#0B1120]">
                        {selectedTimeline}
                      </dd>
                    </div>
                    <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5">
                      <dt className="text-[10px] font-semibold uppercase tracking-wider text-[#475569]">
                        Budget
                      </dt>
                      <dd className="mt-0.5 font-semibold text-[#0B1120]">
                        {selectedBudget}
                      </dd>
                    </div>
                  </div>

                  <div className="rounded-xl border border-blue-100 bg-blue-50/45 px-3.5 py-3">
                    <dt className="text-[10px] font-bold uppercase tracking-wider text-[#2563EB]">
                      Recommended Model
                    </dt>
                    <dd className="mt-0.5 font-semibold text-[#0B1120]">
                      {liveSummary.engagementModel}
                    </dd>
                    <p className="mt-1 text-[11px] text-[#475569]">
                      {liveSummary.sprintCadence}
                    </p>
                  </div>
                </dl>
              </div>

              {/* Clean Text-Free Studio Photo */}
              <WorkplacePhotoFrame
                src={CONTACT_CONTENT.studioImage}
                alt={CONTACT_CONTENT.studioImageAlt}
              />

              {/* Direct Contact Card */}
              <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6">
                <h2 className="font-heading text-base font-bold text-[#0B1120]">
                  Direct Engineering Desk
                </h2>
                <div className="mt-4 space-y-3">
                  <a
                    href={`mailto:${SITE_META.email}`}
                    className="flex items-center gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 text-sm font-medium text-[#0B1120] transition-colors hover:border-[#06B6D4]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#06B6D4]" />
                    <span>{SITE_META.email}</span>
                  </a>
                  <div className="flex items-center gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 text-sm text-[#475569]">
                    <MapPin className="h-4 w-4 shrink-0 text-[#2563EB]" />
                    <span>{SITE_META.location}</span>
                  </div>
                  <div className="flex items-center gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 text-sm text-[#475569]">
                    <Clock className="h-4 w-4 shrink-0 text-[#06B6D4]" />
                    <span>
                      Technical reply:{" "}
                      <strong className="font-semibold text-[#0B1120]">
                        {SITE_META.responseTime}
                      </strong>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function ContactPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-24 text-sm text-[#475569]">
          Loading scoping studio...
        </div>
      }
    >
      <ContactBriefInner />
    </Suspense>
  );
}
