"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  MapPin,
} from "lucide-react";
import { BUILD_WITH_US_CONTENT } from "@/data/libream";
import {
  PageHero,
  Reveal3D,
  SectionHeading,
  SpotlightCard,
  WorkplacePhotoFrame,
} from "@/components/MotionPrimitives";

export default function BuildWithUsPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [interestArea, setInterestArea] = useState("Open / General Application");
  const [portfolioUrl, setPortfolioUrl] = useState("");
  const [linkedinUrl, setLinkedinUrl] = useState("");
  const [aboutWork, setAboutWork] = useState("");
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [error, setError] = useState("");

  function scrollToApplication(areaTitle?: string) {
    if (areaTitle) {
      setInterestArea(areaTitle);
    }
    const formEl = document.getElementById("career-application");
    if (formEl) {
      formEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !aboutWork.trim()) {
      setError(
        "Please enter your full name, email address, and a brief note about your work."
      );
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setSubmittedRef(`LIB-TEAM-${Math.floor(1000 + Math.random() * 9000)}`);
  }

  const inputBase =
    "w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm text-[#0B1120] placeholder:text-slate-400 transition-colors focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/25";

  return (
    <div>
      <PageHero
        eyebrow={BUILD_WITH_US_CONTENT.eyebrow}
        heading={BUILD_WITH_US_CONTENT.heading}
        subheading={BUILD_WITH_US_CONTENT.subheading}
        rightSlot={
          <button
            type="button"
            onClick={() => scrollToApplication()}
            className="group inline-flex cursor-pointer items-center gap-2 rounded-xl libream-gradient px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_26px_-12px_rgba(37,99,235,0.6)]"
          >
            <span>Send Your Application</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </button>
        }
      />

      {/* 1. Studio Culture & Authentic Team Photography */}
      <section className="border-b border-[#E2E8F0]/80 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            {BUILD_WITH_US_CONTENT.photos.map((photo, idx) => (
              <Reveal3D key={photo.id} delay={idx * 0.08}>
                <WorkplacePhotoFrame
                  src={photo.src}
                  alt={photo.alt}
                  caption={photo.caption}
                />
              </Reveal3D>
            ))}
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {BUILD_WITH_US_CONTENT.values.map((val, idx) => (
              <Reveal3D key={val.title} delay={idx * 0.08}>
                <SpotlightCard
                  className="h-full"
                  innerClassName="bg-[#F8FAFC] p-6 sm:p-7"
                >
                  <h2 className="font-heading text-lg font-bold text-[#0B1120]">
                    {val.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                    {val.detail}
                  </p>
                </SpotlightCard>
              </Reveal3D>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Clean Open Opportunities Directory (Informational — No Mandatory Selection Needed) */}
      <section className="border-b border-[#E2E8F0]/80 bg-[#F8FAFC]/70 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            number="01"
            label="Areas We Welcome Talent"
            heading="Opportunities Across Libream"
            subheading="We hire thoughtful developers, designers, and digital marketers—and we always welcome open introductions even if your exact title is not listed."
          />

          <div className="mt-10 divide-y divide-[#E2E8F0] overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white shadow-xs">
            {BUILD_WITH_US_CONTENT.openAreas.map((area) => (
              <div
                key={area.id}
                className="flex flex-col justify-between gap-4 p-6 transition-colors hover:bg-[#F8FAFC]/80 sm:flex-row sm:items-center sm:p-7"
              >
                <div className="max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2.5 text-xs">
                    <span className="rounded-full border border-cyan-500/25 bg-cyan-50 px-2.5 py-0.5 font-semibold text-[#2563EB]">
                      {area.department}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#475569]">
                      <Briefcase className="h-3.5 w-3.5 text-slate-400" />
                      {area.type}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#475569]">
                      <MapPin className="h-3.5 w-3.5 text-slate-400" />
                      {area.location}
                    </span>
                  </div>

                  <h3 className="mt-2.5 font-heading text-xl font-bold text-[#0B1120]">
                    {area.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                    {area.summary}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => scrollToApplication(area.title)}
                  className="group inline-flex w-fit shrink-0 cursor-pointer items-center gap-2 rounded-xl border border-[#0B1120] bg-white px-4 py-2.5 text-sm font-semibold text-[#0B1120] transition-colors hover:bg-[#0B1120] hover:text-white"
                >
                  <span>Apply</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Professional General Application Form */}
      <section
        id="career-application"
        className="scroll-mt-24 bg-white py-20 sm:py-24"
      >
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-7 shadow-[0_24px_60px_-30px_rgba(11,17,32,0.12)] sm:p-10">
            <span className="inline-block rounded-full border border-[#E2E8F0] bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
              Introduce Yourself
            </span>
            <h2 className="mt-3 font-heading text-2xl font-extrabold text-[#0B1120] sm:text-3xl">
              Apply to Join Libream
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">
              Every message goes straight to our founders and team leads—no
              automated resume filters. Share your contact details, links to
              your work, and a short note.
            </p>

            {submittedRef ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-7 rounded-2xl border border-cyan-500/30 bg-white p-6 sm:p-7"
              >
                <div className="flex items-start gap-3.5">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#06B6D4]" />
                  <div>
                    <p className="font-mono text-xs font-bold text-[#2563EB]">
                      REFERENCE: {submittedRef}
                    </p>
                    <h3 className="mt-1 font-heading text-xl font-bold text-[#0B1120]">
                      Thank you for applying, {fullName}.
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                      We have received your application ({interestArea}) and
                      will review your links personally. If there is a good
                      match, we will email you at{" "}
                      <strong className="font-semibold text-[#0B1120]">
                        {email}
                      </strong>
                      .
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedRef(null);
                        setFullName("");
                        setEmail("");
                        setPhone("");
                        setPortfolioUrl("");
                        setLinkedinUrl("");
                        setAboutWork("");
                      }}
                      className="mt-4 cursor-pointer text-xs font-semibold text-[#2563EB] hover:underline"
                    >
                      Submit another application
                    </button>
                  </div>
                </div>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="mt-7 space-y-5"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="career-name"
                      className="mb-1.5 block text-xs font-semibold text-[#0B1120]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="career-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your full name"
                      className={inputBase}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="career-email"
                      className="mb-1.5 block text-xs font-semibold text-[#0B1120]"
                    >
                      Email Address *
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
                      className="mb-1.5 block text-xs font-semibold text-[#0B1120]"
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
                      className="mb-1.5 block text-xs font-semibold text-[#0B1120]"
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
                      className="mb-1.5 block text-xs font-semibold text-[#0B1120]"
                    >
                      Portfolio, GitHub, or Resume Link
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
                      className="mb-1.5 block text-xs font-semibold text-[#0B1120]"
                    >
                      LinkedIn Profile (Optional)
                    </label>
                    <input
                      id="career-linkedin"
                      type="url"
                      value={linkedinUrl}
                      onChange={(e) => setLinkedinUrl(e.target.value)}
                      placeholder="https://linkedin.com/in/yourname"
                      className={inputBase}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="career-about"
                    className="mb-1.5 block text-xs font-semibold text-[#0B1120]"
                  >
                    Tell us about yourself and the best work you&apos;ve done *
                  </label>
                  <textarea
                    id="career-about"
                    rows={5}
                    required
                    value={aboutWork}
                    onChange={(e) => setAboutWork(e.target.value)}
                    placeholder="Share a quick introduction, projects or campaigns you are proud of, and how you like to work."
                    className={inputBase}
                  />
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
                  <span>Submit Application</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </motion.button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
