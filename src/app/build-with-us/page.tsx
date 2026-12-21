"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { BUILD_WITH_US_CONTENT, SITE_META } from "@/data/libream";
import {
  PageHero,
  Reveal3D,
  SectionHeading,
  SpotlightCard,
  WorkplacePhotoFrame,
} from "@/components/MotionPrimitives";
import { submitWebsiteForm } from "@/lib/submitForm";

export default function BuildWithUsPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [interestArea, setInterestArea] = useState("Open / General Application");
  const [portfolioUrl, setPortfolioUrl] = useState("");
  const [linkedinUrl, setLinkedinUrl] = useState("");
  const [aboutWork, setAboutWork] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [error, setError] = useState("");

  function scrollToApplication(areaTitle?: string) {
    if (areaTitle) setInterestArea(areaTitle);
    document
      .getElementById("career-application")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !aboutWork.trim()) {
      setError("Please enter your name, email, and a short note about your work.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setSubmitting(true);
    const result = await submitWebsiteForm({
      type: "application",
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim() || undefined,
      interestArea,
      portfolioUrl: portfolioUrl.trim() || undefined,
      linkedinUrl: linkedinUrl.trim() || undefined,
      aboutWork: aboutWork.trim(),
    });
    setSubmitting(false);

    if (!result.ok) {
      setError(result.error || "Could not submit application right now. Please try again.");
      return;
    }
    setSubmittedRef(result.referenceId || `LIB-TEAM-${Math.floor(1000 + Math.random() * 9000)}`);
  }

  const inputBase =
    "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-cyan-500/70 focus:outline-none focus:ring-2 focus:ring-cyan-500/20";

  return (
    <div className="bg-white">
      <PageHero
        eyebrow={BUILD_WITH_US_CONTENT.eyebrow}
        heading={BUILD_WITH_US_CONTENT.heading}
        subheading={BUILD_WITH_US_CONTENT.subheading}
        rightSlot={
          <button
            type="button"
            onClick={() => scrollToApplication()}
            className="group inline-flex cursor-pointer items-center gap-2 rounded-full libream-gradient px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_30px_-10px_rgba(6,182,212,0.55)]"
          >
            <span>Apply Now</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </button>
        }
      />

      {/* 1. Studio Photos & 3 Short Values */}
      <section className="border-b border-slate-200 bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            {BUILD_WITH_US_CONTENT.photos.map((photo, idx) => (
              <Reveal3D key={photo.id} delay={idx * 0.08}>
                <WorkplacePhotoFrame src={photo.src} alt={photo.alt} />
              </Reveal3D>
            ))}
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {BUILD_WITH_US_CONTENT.values.map((val, idx) => (
              <Reveal3D key={val.title} delay={idx * 0.08}>
                <SpotlightCard
                  className="h-full"
                  innerClassName="bg-white p-6"
                >
                  <h2 className="font-heading text-lg font-bold text-slate-900">
                    {val.title}
                  </h2>
                  <p className="mt-1.5 text-sm text-slate-500">{val.detail}</p>
                </SpotlightCard>
              </Reveal3D>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Compact Single-Line Open Areas Directory */}
      <section className="border-b border-slate-200 bg-slate-50 py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            number="01"
            label="Open Areas"
            heading="Opportunities at Libream"
          />

          <div className="mt-10 divide-y divide-slate-200 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            {BUILD_WITH_US_CONTENT.openAreas.map((area) => (
              <div
                key={area.id}
                className="flex flex-col justify-between gap-4 px-6 py-5 transition-colors hover:bg-slate-50 sm:flex-row sm:items-center sm:px-8"
              >
                <div>
                  <h3 className="font-heading text-lg font-bold text-slate-900">
                    {area.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {area.department} • {area.type} • {area.location}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => scrollToApplication(area.title)}
                  className="group inline-flex w-fit shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-900 transition-colors hover:border-cyan-500/60 hover:bg-slate-100"
                >
                  <span>Apply</span>
                  <ArrowRight className="h-3.5 w-3.5 text-cyan-600 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Clean General Application Form */}
      <section
        id="career-application"
        className="scroll-mt-24 bg-white py-20 sm:py-24"
      >
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-[0_10px_30px_-12px_rgba(15,23,42,0.18)] sm:p-10">
            <h2 className="font-heading text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Apply to Join Libream
            </h2>
            <p className="mt-1.5 text-sm text-slate-500">
              Share your details and links to your work. Every application is reviewed directly by our team.
            </p>

            {submittedRef ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-7 flex items-start gap-3.5 rounded-2xl border border-cyan-500/35 bg-cyan-500/10 p-6"
              >
                <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-cyan-600" />
                <div>
                  <p className="font-mono text-xs font-bold text-cyan-700">
                    {submittedRef}
                  </p>
                  <h3 className="mt-1 font-heading text-lg font-bold text-slate-900">
                    Application received. Thank you, {fullName}.
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    Your application has been sent to{" "}
                    <strong className="text-slate-900">{SITE_META.email}</strong>.
                    We will review your links and reply to {email}.
                  </p>
                </div>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="mt-7 space-y-4"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="career-name"
                      className="mb-1.5 block text-xs font-semibold text-slate-700"
                    >
                      Full Name *
                    </label>
                    <input
                      id="career-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your name"
                      className={inputBase}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="career-email"
                      className="mb-1.5 block text-xs font-semibold text-slate-700"
                    >
                      Email *
                    </label>
                    <input
                      id="career-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@domain.com"
                      className={inputBase}
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="career-phone"
                      className="mb-1.5 block text-xs font-semibold text-slate-700"
                    >
                      Phone / WhatsApp (Optional)
                    </label>
                    <input
                      id="career-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className={inputBase}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="career-area"
                      className="mb-1.5 block text-xs font-semibold text-slate-700"
                    >
                      Area of Interest (Optional)
                    </label>
                    <select
                      id="career-area"
                      value={interestArea}
                      onChange={(e) => setInterestArea(e.target.value)}
                      className={inputBase}
                    >
                      <option value="Open / General Application">
                        Open / General Application
                      </option>
                      {BUILD_WITH_US_CONTENT.openAreas
                        .filter((a) => a.id !== "general-application")
                        .map((a) => (
                          <option key={a.id} value={a.title}>
                            {a.title}
                          </option>
                        ))}
                    </select>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="career-portfolio"
                      className="mb-1.5 block text-xs font-semibold text-slate-700"
                    >
                      Portfolio, GitHub, or Resume URL
                    </label>
                    <input
                      id="career-portfolio"
                      type="url"
                      value={portfolioUrl}
                      onChange={(e) => setPortfolioUrl(e.target.value)}
                      placeholder="https://yourportfolio.com"
                      className={inputBase}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="career-linkedin"
                      className="mb-1.5 block text-xs font-semibold text-slate-700"
                    >
                      LinkedIn (Optional)
                    </label>
                    <input
                      id="career-linkedin"
                      type="url"
                      value={linkedinUrl}
                      onChange={(e) => setLinkedinUrl(e.target.value)}
                      placeholder="https://linkedin.com/in/you"
                      className={inputBase}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="career-about"
                    className="mb-1.5 block text-xs font-semibold text-slate-700"
                  >
                    Tell us about your work *
                  </label>
                  <textarea
                    id="career-about"
                    rows={4}
                    required
                    value={aboutWork}
                    onChange={(e) => setAboutWork(e.target.value)}
                    placeholder="Share a brief intro and projects you are proud of."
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
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <span>Submit Application</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
