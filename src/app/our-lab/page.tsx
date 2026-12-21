"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  FlaskConical,
  Loader2,
  Mail,
  Monitor,
} from "lucide-react";
import { LAB_CONTENT, type LabTool } from "@/data/libream";
import { LIBREAM_EASE, PageHero } from "@/components/MotionPrimitives";
import { submitWebsiteForm } from "@/lib/submitForm";

function LabToolCard({ tool, index }: { tool: LabTool; index: number }) {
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
      product: tool.label,
      email: trimmed,
      source: "/our-lab",
    });
    setSubmitting(false);
    if (!result.ok) {
      setError(result.error || "Could not submit right now. Please try again.");
      return;
    }
    setSubmitted(true);
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.55,
        delay: 0.06 + index * 0.1,
        ease: LIBREAM_EASE,
      }}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#E8DFD5] bg-white shadow-[0_18px_50px_-24px_rgba(31,26,23,0.18)] transition-all duration-300 hover:-translate-y-1 hover:border-[#C85332]/45 hover:shadow-[0_26px_64px_-24px_rgba(200,83,50,0.22)]"
    >
      {/* LinkedIn-Style Cover Banner */}
      <div className="relative aspect-[1600/580] w-full overflow-hidden border-b border-[#E8DFD5] bg-[#1F1A17]">
        {tool.href ? (
          <Link href={tool.href} className="block h-full w-full">
            <img
              src={tool.coverImage}
              alt={tool.coverImageAlt}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
          </Link>
        ) : (
          <img
            src={tool.coverImage}
            alt={tool.coverImageAlt}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        )}
      </div>

      {/* Card Body with Overlapping LinkedIn-Style Profile App Icon */}
      <div className="relative flex flex-1 flex-col px-6 pb-7 pt-0 sm:px-8">
        <div className="flex items-end justify-between gap-4">
          {/* Overlapping App Icon ("Profile Image") */}
          {tool.href ? (
            <Link
              href={tool.href}
              aria-label={`Open ${tool.label} page`}
              className={`relative -mt-10 inline-flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-4 border-white shadow-[0_12px_28px_-10px_rgba(31,26,23,0.4)] ring-1 ring-[#E8DFD5] transition-transform duration-300 hover:scale-105 sm:-mt-12 sm:h-24 sm:w-24 ${
                tool.iconBgClass || "bg-[#1F1A17]"
              }`}
            >
              {tool.iconImage ? (
                <img
                  src={tool.iconImage}
                  alt={tool.iconImageAlt || `${tool.label} icon`}
                  className={`h-full w-full ${
                    tool.iconBgClass === "bg-white" ? "object-contain p-1.5" : "object-cover"
                  }`}
                />
              ) : (
                <FlaskConical className="h-9 w-9 text-[#C85332]" />
              )}
            </Link>
          ) : (
            <div
              className={`relative -mt-10 inline-flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-4 border-white shadow-[0_12px_28px_-10px_rgba(31,26,23,0.4)] ring-1 ring-[#E8DFD5] sm:-mt-12 sm:h-24 sm:w-24 ${
                tool.iconBgClass || "bg-[#1F1A17]"
              }`}
            >
              {tool.iconImage ? (
                <img
                  src={tool.iconImage}
                  alt={tool.iconImageAlt || `${tool.label} icon`}
                  className={`h-full w-full ${
                    tool.iconBgClass === "bg-white" ? "object-contain p-1.5" : "object-cover"
                  }`}
                />
              ) : (
                <FlaskConical className="h-9 w-9 text-[#C85332]" />
              )}
            </div>
          )}

          {/* Status & Platform Badges */}
          <div className="flex flex-wrap items-center justify-end gap-2 pt-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E8DFD5] bg-[#F9F6F0] px-3 py-1 text-[11px] font-semibold text-[#5C2E1E]">
              <Monitor className="h-3 w-3 text-[#C85332]" />
              <span>{tool.platform}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C85332]/30 bg-[#C85332]/10 px-3 py-1 text-[11px] font-semibold text-[#9E3B1E]">
              <span className="h-1.5 w-1.5 rounded-full libream-gradient" />
              <span>{tool.badge}</span>
            </span>
          </div>
        </div>

        {/* Title, One-Liner & Description */}
        <div className="mt-5">
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#C85332]">
            {tool.focusArea}
          </p>

          <h2 className="mt-1.5 font-heading text-2xl font-extrabold tracking-tight text-[#1F1A17] sm:text-[1.7rem]">
            {tool.href ? (
              <Link
                href={tool.href}
                className="transition-colors hover:text-[#C85332]"
              >
                {tool.label}
              </Link>
            ) : (
              tool.label
            )}
          </h2>

          <p className="mt-1 text-sm font-semibold text-[#5C2E1E]">
            {tool.tagline}
          </p>

          <p className="mt-3 text-sm leading-relaxed text-[#5C2E1E]/80">
            {tool.summary}
          </p>
        </div>

        {/* Planned Areas Pills */}
        <div className="mt-5 flex flex-wrap gap-2">
          {tool.plannedAreas.map((area) => (
            <span
              key={area}
              className="rounded-full border border-[#E8DFD5] bg-[#F9F6F0] px-3 py-1 text-xs font-medium text-[#1F1A17]"
            >
              {area}
            </span>
          ))}
        </div>

        {/* Milestones */}
        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#E8DFD5] pt-5">
          {tool.milestones.map((m, i) => (
            <React.Fragment key={m.label}>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                  m.state === "done"
                    ? "border border-[#E8DFD5] bg-[#F9F6F0] text-[#1F1A17]"
                    : "libream-gradient text-white"
                }`}
              >
                {m.state === "done" && (
                  <Check className="h-3.5 w-3.5 text-[#C85332]" />
                )}
                <span>{m.label}</span>
              </span>
              {i < tool.milestones.length - 1 && (
                <span className="text-xs text-[#7A3B26]/60" aria-hidden="true">
                  →
                </span>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Dedicated Per-Product Early Access Waitlist */}
        <div className="mt-6 rounded-2xl border border-[#E8DFD5] bg-[#F9F6F0] p-4 sm:p-5">
          <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#C85332]">
            <Mail className="h-3.5 w-3.5" />
            <span>Early Access — {tool.label}</span>
          </p>

          <div className="mt-3">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="confirmed"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2.5 rounded-xl border border-[#C85332]/35 bg-white px-4 py-3 text-xs font-semibold text-[#1F1A17] sm:text-sm"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#C85332]" />
                  <span>
                    Added <strong>{email}</strong> to {tool.label} early access.
                  </span>
                </motion.div>
              ) : (
                <form
                  onSubmit={handleWaitlistSubmit}
                  noValidate
                  className="space-y-2"
                >
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <label htmlFor={`waitlist-${tool.id}`} className="sr-only">
                      Email address for {tool.label} early access
                    </label>
                    <input
                      id={`waitlist-${tool.id}`}
                      type="email"
                      disabled={submitting}
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError("");
                      }}
                      placeholder={tool.waitlistPlaceholder}
                      className="h-11 w-full rounded-full border border-[#E8DFD5] bg-white px-4 text-sm text-[#1F1A17] placeholder:text-[#7A3B26]/50 focus:border-[#C85332] focus:outline-none disabled:opacity-60 sm:h-10 sm:flex-1"
                    />
                    <button
                      type="submit"
                      disabled={submitting}
                      className="group/btn inline-flex h-11 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full libream-gradient px-5 text-xs font-semibold text-white shadow-sm transition-transform active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70 sm:h-10 sm:text-sm"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <span>{tool.waitlistButtonLabel}</span>
                          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5" />
                        </>
                      )}
                    </button>
                  </div>
                  <p className="text-[11px] text-[#7A3B26]/80">
                    {tool.waitlistConsent}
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

        {/* Dedicated Product Page Link (when available) */}
        {tool.href && (
          <div className="mt-5 flex items-center justify-between pt-1">
            <Link
              href={tool.href}
              className="group/link inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#1F1A17] bg-[#1F1A17] px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-[#C85332] hover:bg-[#C85332]"
            >
              <span>{tool.ctaLabel || `Explore ${tool.label}`}</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
            </Link>
          </div>
        )}
      </div>
    </motion.article>
  );
}

export default function OurLabPage() {
  return (
    <div className="bg-[#F9F6F0] text-[#1F1A17]">
      <PageHero
        eyebrow={LAB_CONTENT.eyebrow}
        heading={LAB_CONTENT.heading}
        subheading={LAB_CONTENT.subheading}
      />

      <section className="bg-[#F9F6F0] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            {LAB_CONTENT.tools.map((tool, index) => (
              <LabToolCard key={tool.id} tool={tool} index={index} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
