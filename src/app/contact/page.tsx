"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Clock, Mail, MapPin, Phone } from "lucide-react";
import {
  CONTACT_CONTENT,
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
  const [details, setDetails] = useState("");
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const svc = searchParams.get("service");
    const tl = searchParams.get("timeline");
    const feats = searchParams.get("features");

    if (svc && SERVICES_CONTENT.items.some((item) => item.title === svc)) {
      setSelectedService(svc);
    }
    if (tl && (CONTACT_CONTENT.timelines as readonly string[]).includes(tl)) {
      setSelectedTimeline(tl);
    }
    if (feats) {
      setDetails((prev) =>
        prev.trim() ? prev : `Interested in: ${feats}\n\nAdditional details: `
      );
    }
  }, [searchParams]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !details.trim()) {
      setError("Please fill in your name, email, and project details.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setSubmittedRef(`LIB-REQ-${Math.floor(1000 + Math.random() * 9000)}`);
  }

  const inputBase =
    "w-full rounded-xl border border-white/15 bg-[#060911] px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-cyan-400/70 focus:outline-none focus:ring-2 focus:ring-cyan-500/20";

  return (
    <div className="bg-[#060911]">
      <PageHero
        eyebrow={CONTACT_CONTENT.eyebrow}
        heading={CONTACT_CONTENT.heading}
        subheading={CONTACT_CONTENT.subheading}
      />

      <section className="bg-[#060911] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            {/* Left: Clean Dark Project Form */}
            <div className="rounded-3xl border border-white/10 bg-[#0D1322] p-6 sm:p-8 lg:col-span-8 lg:p-10">
              {submittedRef ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-start gap-4 rounded-2xl border border-cyan-500/35 bg-cyan-500/10 p-7"
                >
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-cyan-400" />
                  <div>
                    <p className="font-mono text-xs font-bold text-cyan-300">
                      {submittedRef}
                    </p>
                    <h2 className="mt-1 font-heading text-2xl font-bold text-white">
                      Enquiry received. Thank you, {name}.
                    </h2>
                    <p className="mt-2 text-sm text-slate-300">
                      We logged your request for{" "}
                      <strong className="text-white">{selectedService}</strong>{" "}
                      and will reply to {email} within 24 hours.
                    </p>
                  </div>
                </motion.div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-6"
                >
                  <div>
                    <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-slate-400">
                      Service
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
                            className={`cursor-pointer rounded-full border px-3.5 py-2 text-xs font-semibold transition-all ${
                              isSelected
                                ? "border-transparent bg-white text-[#060911] shadow-sm"
                                : "border-white/15 bg-[#060911] text-slate-300 hover:border-white/30 hover:text-white"
                            }`}
                          >
                            {svc.title}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-slate-400">
                        Timeline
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
                              className={`cursor-pointer rounded-full border px-3.5 py-2 text-xs font-semibold transition-all ${
                                isSelected
                                  ? "border-transparent libream-gradient text-white"
                                  : "border-white/15 bg-[#060911] text-slate-300 hover:border-white/30 hover:text-white"
                              }`}
                            >
                              {tl}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-slate-400">
                        Budget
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
                              className={`cursor-pointer rounded-full border px-3.5 py-2 text-xs font-semibold transition-all ${
                                isSelected
                                  ? "border-transparent libream-gradient text-white"
                                  : "border-white/15 bg-[#060911] text-slate-300 hover:border-white/30 hover:text-white"
                              }`}
                            >
                              {budget}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-4 border-t border-white/10 pt-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-xs font-semibold text-slate-200"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className={inputBase}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block text-xs font-semibold text-slate-200"
                      >
                        Email *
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

                  <div>
                    <label
                      htmlFor="contact-details"
                      className="mb-1.5 block text-xs font-semibold text-slate-200"
                    >
                      Project Details *
                    </label>
                    <textarea
                      id="contact-details"
                      rows={4}
                      required
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="Briefly describe what you want to build or grow."
                      className={inputBase}
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-xs font-medium text-rose-400">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="group inline-flex cursor-pointer items-center gap-2 rounded-full libream-gradient px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_30px_-10px_rgba(6,182,212,0.55)]"
                  >
                    <span>Send Enquiry</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </button>
                </form>
              )}
            </div>

            {/* Right: Clean Direct Contact & Studio Photo */}
            <div className="space-y-6 lg:sticky lg:top-24 lg:col-span-4">
              <div className="rounded-3xl border border-white/10 bg-[#0D1322] p-6">
                <h2 className="font-heading text-base font-bold text-white">
                  Reach Us Directly
                </h2>
                <div className="mt-4 space-y-2.5">
                  <a
                    href={`mailto:${SITE_META.email}`}
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#060911] px-4 py-3 text-sm font-medium text-white transition-colors hover:border-cyan-400/50"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-cyan-400" />
                    <span>{SITE_META.email}</span>
                  </a>
                  {SITE_META.phones.map((phone) => (
                    <a
                      key={phone.href}
                      href={`tel:${phone.href}`}
                      className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#060911] px-4 py-3 text-sm font-medium text-white transition-colors hover:border-cyan-400/50"
                    >
                      <Phone className="h-4 w-4 shrink-0 text-blue-400" />
                      <span>{phone.display}</span>
                    </a>
                  ))}
                  <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#060911] px-4 py-3 text-sm text-slate-400">
                    <MapPin className="h-4 w-4 shrink-0 text-blue-400" />
                    <span>{SITE_META.location}</span>
                  </div>
                  <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#060911] px-4 py-3 text-sm text-slate-400">
                    <Clock className="h-4 w-4 shrink-0 text-cyan-400" />
                    <span>Replies {SITE_META.responseTime.toLowerCase()}</span>
                  </div>
                </div>
              </div>

              <WorkplacePhotoFrame
                src={CONTACT_CONTENT.studioImage}
                alt={CONTACT_CONTENT.studioImageAlt}
              />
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
        <div className="mx-auto max-w-7xl px-4 py-24 text-sm text-slate-400">
          Loading contact page...
        </div>
      }
    >
      <ContactBriefInner />
    </Suspense>
  );
}
