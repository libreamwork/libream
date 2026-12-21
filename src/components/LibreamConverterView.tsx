"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Archive,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FileCode2,
  FileText,
  Image as ImageIcon,
  Loader2,
  Mail,
  MessageSquare,
  Monitor,
  QrCode,
  ShieldCheck,
} from "lucide-react";
import { LIBREAM_CONVERTER_CONTENT, SITE_META } from "@/data/libream";
import { LIBREAM_EASE, Reveal3D } from "@/components/MotionPrimitives";
import { submitWebsiteForm } from "@/lib/submitForm";

const PLANNED_ICONS = [ImageIcon, FileText, FileCode2, QrCode, Archive] as const;

export function LibreamConverterView() {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  async function handleWaitlistSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setSubmitting(true);
    const result = await submitWebsiteForm({
      type: "waitlist",
      product: LIBREAM_CONVERTER_CONTENT.name,
      email: trimmed,
      source: "/our-lab/libream-converter",
    });
    setSubmitting(false);
    if (!result.ok) {
      setError(result.error || "Could not submit right now. Please try again.");
      return;
    }
    setSubmitted(true);
  }

  return (
    <div className="bg-[#F9F6F0] text-[#1F1A17]">
      {/* Top Breadcrumb + LinkedIn-Style Product Profile Header */}
      <section className="border-b border-[#E8DFD5] bg-[#F9F6F0] pb-16 pt-8 sm:pb-20 sm:pt-12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/our-lab"
            className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#7A3B26] transition-colors hover:text-[#C85332]"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-1" />
            <span>Back to Our Lab</span>
          </Link>

          {/* LinkedIn-Style Profile Card: Full Cover Banner + Overlapping App Icon */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: LIBREAM_EASE }}
            className="mt-6 overflow-hidden rounded-3xl border border-[#E8DFD5] bg-white shadow-[0_24px_65px_-28px_rgba(31,26,23,0.22)]"
          >
            {/* Cover Image (1600x520 Banner) */}
            <div className="relative aspect-[1600/520] w-full overflow-hidden border-b border-[#E8DFD5] bg-[#1F1A17]">
              <img
                src={LIBREAM_CONVERTER_CONTENT.coverImage}
                alt={LIBREAM_CONVERTER_CONTENT.coverImageAlt}
                className="h-full w-full object-cover"
              />
            </div>

            {/* Overlapping App Icon ("Profile Picture") + Product Summary + Dedicated Waitlist */}
            <div className="relative px-6 pb-8 pt-0 sm:px-10 sm:pb-10">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                {/* Overlapping Square Rounded App Icon */}
                <div className="relative -mt-12 h-24 w-24 shrink-0 overflow-hidden rounded-2xl border-4 border-white bg-[#1F1A17] shadow-[0_14px_34px_-10px_rgba(31,26,23,0.45)] sm:-mt-16 sm:h-32 sm:w-32 sm:rounded-3xl">
                  <img
                    src={LIBREAM_CONVERTER_CONTENT.iconImage}
                    alt={LIBREAM_CONVERTER_CONTENT.iconImageAlt}
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* Status Badges */}
                <div className="flex flex-wrap items-center gap-2 sm:pb-1">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E8DFD5] bg-[#F9F6F0] px-3.5 py-1.5 text-xs font-semibold text-[#5C2E1E]">
                    <Monitor className="h-3.5 w-3.5 text-[#C85332]" />
                    <span>{LIBREAM_CONVERTER_CONTENT.platform}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C85332]/30 bg-[#C85332]/10 px-3.5 py-1.5 text-xs font-semibold text-[#9E3B1E]">
                    <span className="h-2 w-2 rounded-full libream-gradient" />
                    <span>{LIBREAM_CONVERTER_CONTENT.status}</span>
                  </span>
                </div>
              </div>

              {/* Headline & Description */}
              <div className="mt-6 max-w-3xl">
                <h1 className="font-heading text-3xl font-extrabold tracking-tight text-[#1F1A17] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08]">
                  {LIBREAM_CONVERTER_CONTENT.name}
                </h1>
                <p className="mt-2 text-lg font-semibold text-[#C85332] sm:text-xl">
                  {LIBREAM_CONVERTER_CONTENT.oneLiner}
                </p>
                <p className="mt-4 text-base leading-relaxed text-[#5C2E1E]/85">
                  {LIBREAM_CONVERTER_CONTENT.description}
                </p>
              </div>

              {/* Dedicated Waiting List Box */}
              <div className="mt-8 rounded-2xl border border-[#E8DFD5] bg-[#F9F6F0] p-5 sm:p-6">
                <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#C85332]">
                  <Mail className="h-3.5 w-3.5" />
                  <span>Early Access Waiting List</span>
                </p>

                <div className="mt-3">
                  <AnimatePresence mode="wait">
                    {submitted ? (
                      <motion.div
                        key="confirmed"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center gap-3 rounded-xl border border-[#C85332]/35 bg-white px-5 py-3.5 text-sm font-semibold text-[#1F1A17]"
                      >
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-[#C85332]" />
                        <span>
                          You are on the list. We will email{" "}
                          <strong>{email}</strong> when Libream Converter launches.
                        </span>
                      </motion.div>
                    ) : (
                      <form
                        onSubmit={handleWaitlistSubmit}
                        noValidate
                        className="space-y-2.5"
                      >
                        <div className="flex flex-col gap-3 sm:flex-row">
                          <label htmlFor="converter-waitlist-email" className="sr-only">
                            Email address for Libream Converter waiting list
                          </label>
                          <input
                            id="converter-waitlist-email"
                            type="email"
                            disabled={submitting}
                            value={email}
                            onChange={(e) => {
                              setEmail(e.target.value);
                              if (error) setError("");
                            }}
                            placeholder={LIBREAM_CONVERTER_CONTENT.waitlist.placeholder}
                            className="h-12 w-full rounded-full border border-[#E8DFD5] bg-white px-5 text-sm text-[#1F1A17] placeholder:text-[#7A3B26]/50 focus:border-[#C85332] focus:outline-none disabled:opacity-60 sm:flex-1"
                          />
                          <button
                            type="submit"
                            disabled={submitting}
                            className="group inline-flex h-12 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full libream-gradient px-6 text-sm font-semibold text-white shadow-[0_12px_28px_-12px_rgba(200,83,50,0.65)] transition-transform active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
                          >
                            {submitting ? (
                              <>
                                <Loader2 className="h-4 w-4 animate-spin" />
                                <span>Joining...</span>
                              </>
                            ) : (
                              <>
                                <span>{LIBREAM_CONVERTER_CONTENT.waitlist.buttonLabel}</span>
                                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                              </>
                            )}
                          </button>
                        </div>
                        <p className="text-xs text-[#7A3B26]/80">
                          {LIBREAM_CONVERTER_CONTENT.waitlist.consentLine}
                        </p>
                        {error && (
                          <p role="alert" className="text-xs font-medium text-rose-600">
                            {error}
                          </p>
                        )}
                      </form>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section 01: What Is Planned (5 Short General Cards) */}
      <section className="border-b border-[#E8DFD5] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E8DFD5] bg-[#F9F6F0] px-3.5 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[#C85332]">
              <span>01</span>
              <span className="h-3 w-[1px] bg-[#E8DFD5]" aria-hidden="true" />
              <span>What Is Planned</span>
            </span>
            <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#1F1A17] sm:text-4xl">
              Everyday File Tools in One App
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#5C2E1E]/80">
              Planned utility categories for our upcoming Windows release. Exact
              supported formats will be shared once built and verified.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {LIBREAM_CONVERTER_CONTENT.plannedTools.map((tool, idx) => {
              const Icon = PLANNED_ICONS[idx % PLANNED_ICONS.length];
              return (
                <Reveal3D key={tool.number} delay={idx * 0.06}>
                  <div className="flex h-full flex-col rounded-2xl border border-[#E8DFD5] bg-[#F9F6F0] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#C85332]/45 hover:bg-white hover:shadow-[0_18px_40px_-24px_rgba(31,26,23,0.18)]">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E8DFD5] bg-white text-[#C85332] shadow-xs">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="text-xs font-bold tracking-wider text-[#7A3B26]/65">
                        {tool.number}
                      </span>
                    </div>
                    <h3 className="mt-5 font-heading text-xl font-extrabold text-[#1F1A17]">
                      {tool.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5C2E1E]/80">
                      {tool.description}
                    </p>
                  </div>
                </Reveal3D>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 02: Why Libream (Short Verifiable Trust Section) */}
      <section className="border-b border-[#E8DFD5] bg-[#F9F6F0] py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E8DFD5] bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[#C85332]">
              <span>02</span>
              <span className="h-3 w-[1px] bg-[#E8DFD5]" aria-hidden="true" />
              <span>Why Libream</span>
            </span>
            <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#1F1A17] sm:text-4xl">
              Clear Promises, Built Step by Step
            </h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {LIBREAM_CONVERTER_CONTENT.whyLibream.map((point, idx) => (
              <Reveal3D key={point.title} delay={idx * 0.08}>
                <div className="h-full rounded-2xl border border-[#E8DFD5] bg-white p-6 shadow-[0_12px_32px_-20px_rgba(31,26,23,0.14)]">
                  <ShieldCheck className="h-5 w-5 text-[#C85332]" />
                  <h3 className="mt-4 font-heading text-lg font-extrabold text-[#1F1A17]">
                    {point.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5C2E1E]/80">
                    {point.description}
                  </p>
                </div>
              </Reveal3D>
            ))}
          </div>
        </div>
      </section>

      {/* Section 03: About Libream + Feedback & Contact */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-[#E8DFD5] bg-[#F9F6F0] p-7 sm:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#C85332]">
                  {LIBREAM_CONVERTER_CONTENT.about.eyebrow}
                </p>
                <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#1F1A17] sm:text-3xl">
                  {LIBREAM_CONVERTER_CONTENT.about.heading}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#5C2E1E]/85 sm:text-base">
                  {LIBREAM_CONVERTER_CONTENT.about.body}
                </p>
                <p className="mt-4 text-sm text-[#5C2E1E]">
                  Questions or feature suggestions? Email us directly at{" "}
                  <a
                    href={`mailto:${SITE_META.email}?subject=Libream%20Converter%20Feedback`}
                    className="font-semibold text-[#C85332] underline decoration-[#C85332]/40 underline-offset-4 hover:text-[#9E3B1E]"
                  >
                    {SITE_META.email}
                  </a>
                  .
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:flex-col">
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-2 rounded-full libream-gradient px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_-12px_rgba(200,83,50,0.65)]"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>{LIBREAM_CONVERTER_CONTENT.about.feedbackCta}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/our-services"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#1F1A17] bg-white px-6 py-3.5 text-sm font-semibold text-[#1F1A17] transition-colors hover:bg-[#1F1A17] hover:text-white"
                >
                  <span>{LIBREAM_CONVERTER_CONTENT.about.servicesCta}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
