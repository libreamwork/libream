"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight, Check, CheckCircle2, Clock, Copy, Loader2, Mail, MapPin, Phone } from "lucide-react";
import {
  CONTACT_CONTENT,
  SERVICES_CONTENT,
  SITE_META,
} from "@/data/libream";
import {
  PageHero,
  WorkplacePhotoFrame,
} from "@/components/MotionPrimitives";
import { submitWebsiteForm } from "@/lib/submitForm";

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
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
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

  async function handleSubmit(e: React.FormEvent) {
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
    setSubmitting(true);
    const result = await submitWebsiteForm({
      type: "enquiry",
      name: name.trim(),
      email: email.trim(),
      service: selectedService,
      timeline: selectedTimeline,
      budget: selectedBudget,
      details: details.trim(),
    });
    setSubmitting(false);

    if (!result.ok) {
      setError(result.error || "Could not send enquiry right now. Please try again.");
      return;
    }
    setSubmittedRef(result.referenceId || `LIB-REQ-${Math.floor(1000 + Math.random() * 9000)}`);
  }

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(SITE_META.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      // Ignore clipboard errors
    }
  }

  const inputBase =
    "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-cyan-500/70 focus:outline-none focus:ring-2 focus:ring-cyan-500/20";

  return (
    <div className="bg-white">
      <PageHero
        eyebrow={CONTACT_CONTENT.eyebrow}
        heading={CONTACT_CONTENT.heading}
        subheading={CONTACT_CONTENT.subheading}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            {/* Left: Clean Dark Project Form */}
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_10px_30px_-12px_rgba(15,23,42,0.18)] sm:p-8 lg:col-span-8 lg:p-10">
              {submittedRef ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-start gap-4 rounded-2xl border border-cyan-500/35 bg-cyan-500/10 p-7"
                >
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-cyan-600" />
                  <div className="space-y-3">
                    <div>
                      <p className="font-mono text-xs font-bold text-cyan-700">
                        {submittedRef}
                      </p>
                      <h2 className="mt-1 font-heading text-2xl font-bold text-slate-900">
                        Enquiry sent. Thank you, {name}.
                      </h2>
                      <p className="mt-2 text-sm text-slate-600">
                        Your enquiry for{" "}
                        <strong className="text-slate-900">{selectedService}</strong>{" "}
                        has been forwarded to{" "}
                        <strong className="text-slate-900">{SITE_META.email}</strong>.
                        We will reply to {email} within 24 hours.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-cyan-500/35 bg-white px-4 py-2 text-xs font-semibold text-slate-900 shadow-sm transition-colors hover:bg-slate-900 hover:text-white"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-500" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy {SITE_META.email}</span>
                        </>
                      )}
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-6"
                >
                  <div>
                    <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-slate-500">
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
                                ? "border-transparent bg-slate-900 text-white shadow-sm"
                                : "border-slate-300 bg-white text-slate-600 hover:border-slate-400 hover:text-slate-900"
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
                      <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-slate-500">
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
                                  : "border-slate-300 bg-white text-slate-600 hover:border-slate-400 hover:text-slate-900"
                              }`}
                            >
                              {tl}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-slate-500">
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
                                  : "border-slate-300 bg-white text-slate-600 hover:border-slate-400 hover:text-slate-900"
                              }`}
                            >
                              {budget}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-4 border-t border-slate-200 pt-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-xs font-semibold text-slate-700"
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
                        className="mb-1.5 block text-xs font-semibold text-slate-700"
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
                      className="mb-1.5 block text-xs font-semibold text-slate-700"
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
                    <p role="alert" className="text-xs font-medium text-rose-600">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="group inline-flex cursor-pointer items-center gap-2 rounded-full libream-gradient px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_30px_-10px_rgba(200,83,50,0.55)] disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Sending Enquiry...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Enquiry</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Right: Clean Direct Contact & Studio Photo */}
            <div className="space-y-6 lg:sticky lg:top-24 lg:col-span-4">
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="font-heading text-base font-bold text-slate-900">
                  Reach Us Directly
                </h2>
                <div className="mt-4 space-y-2.5">
                  <a
                    href={`mailto:${SITE_META.email}`}
                    className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-900 transition-colors hover:border-cyan-500/60"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-cyan-600" />
                    <span>{SITE_META.email}</span>
                  </a>
                  {SITE_META.phones.map((phone) => (
                    <a
                      key={phone.href}
                      href={`tel:${phone.href}`}
                      className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-900 transition-colors hover:border-cyan-500/60"
                    >
                      <Phone className="h-4 w-4 shrink-0 text-blue-600" />
                      <span>{phone.display}</span>
                    </a>
                  ))}
                  <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-500">
                    <MapPin className="h-4 w-4 shrink-0 text-blue-600" />
                    <span>{SITE_META.location}</span>
                  </div>
                  <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-500">
                    <Clock className="h-4 w-4 shrink-0 text-cyan-600" />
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
        <div className="mx-auto max-w-7xl px-4 py-24 text-sm text-slate-500">
          Loading contact page...
        </div>
      }
    >
      <ContactBriefInner />
    </Suspense>
  );
}
