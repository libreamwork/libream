"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Code2,
  MapPin,
  Plus,
  X,
} from "lucide-react";
import { BUILD_WITH_US_CONTENT } from "@/data/libream";
import {
  LIBREAM_EASE,
  PageHero,
  Reveal3D,
  SectionHeading,
  SpotlightCard,
  WorkplacePhotoFrame,
} from "@/components/MotionPrimitives";

export default function BuildWithUsPage() {
  const [selectedSkillIds, setSelectedSkillIds] = useState<string[]>([
    "nextjs",
    "typescript",
  ]);
  const [selectedRoleId, setSelectedRoleId] = useState<string>(
    BUILD_WITH_US_CONTENT.roles[0].id
  );

  // Structured Professional Application State
  const [fullName, setFullName] = useState("");
  const [workEmail, setWorkEmail] = useState("");
  const [experience, setExperience] = useState<string>(
    BUILD_WITH_US_CONTENT.experienceLevels[1]
  );
  const [availability, setAvailability] = useState<string>(
    BUILD_WITH_US_CONTENT.availabilityOptions[0]
  );
  const [portfolioUrl, setPortfolioUrl] = useState("");
  const [linkedinUrl, setLinkedinUrl] = useState("");
  const [recentBuild, setRecentBuild] = useState("");
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [error, setError] = useState("");

  function toggleSkill(skillId: string) {
    setSelectedSkillIds((prev) => {
      const next = prev.includes(skillId)
        ? prev.filter((id) => id !== skillId)
        : [...prev, skillId];

      // Auto-select top matching role when skills change
      if (next.length > 0) {
        const scores = BUILD_WITH_US_CONTENT.roles.map((role) => {
          const hits = BUILD_WITH_US_CONTENT.stackSkills.filter(
            (s) => next.includes(s.id) && s.matchesRoleIds.includes(role.id)
          ).length;
          return { id: role.id, hits };
        });
        scores.sort((a, b) => b.hits - a.hits);
        if (scores[0] && scores[0].hits > 0) {
          setSelectedRoleId(scores[0].id);
        }
      }
      return next;
    });
  }

  const matchedRoleIds = useMemo(() => {
    const ids = new Set<string>();
    BUILD_WITH_US_CONTENT.stackSkills.forEach((skill) => {
      if (selectedSkillIds.includes(skill.id)) {
        skill.matchesRoleIds.forEach((r) => ids.add(r));
      }
    });
    return ids;
  }, [selectedSkillIds]);

  const activeRole =
    BUILD_WITH_US_CONTENT.roles.find((r) => r.id === selectedRoleId) ??
    BUILD_WITH_US_CONTENT.roles[0];

  const activeSkillObjects = BUILD_WITH_US_CONTENT.stackSkills.filter((s) =>
    selectedSkillIds.includes(s.id)
  );
  const availableSkillObjects = BUILD_WITH_US_CONTENT.stackSkills.filter(
    (s) => !selectedSkillIds.includes(s.id)
  );

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!fullName.trim() || !workEmail.trim() || !recentBuild.trim()) {
      setError(
        "Please complete your full name, email address, and recent shipped work."
      );
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(workEmail.trim())) {
      setError("Please provide a valid email address.");
      return;
    }
    setError("");
    const code = `LIB-ENG-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(code);
  }

  const inputBase =
    "w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm text-[#0B1120] placeholder:text-slate-400 transition-colors focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/25";

  return (
    <div>
      <PageHero
        eyebrow={BUILD_WITH_US_CONTENT.eyebrow}
        heading={BUILD_WITH_US_CONTENT.heading}
        subheading={BUILD_WITH_US_CONTENT.subheading}
      />

      {/* Team Collaboration Photography & Builder Culture */}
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
            {BUILD_WITH_US_CONTENT.culturePoints.map((point, idx) => (
              <Reveal3D key={point.title} delay={idx * 0.08}>
                <SpotlightCard
                  className="h-full"
                  innerClassName="bg-[#F8FAFC] p-6"
                >
                  <h2 className="font-heading text-lg font-bold text-[#0B1120]">
                    {point.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                    {point.detail}
                  </p>
                </SpotlightCard>
              </Reveal3D>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive "Your Stack" Matcher + Professional Candidate Intake */}
      <section className="bg-[#F8FAFC]/70 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            number="01"
            label="Your Stack Matcher"
            heading="Snap Your Core Stack to Match Open Tracks"
            subheading="Click technologies below to dock your active stack. Matching tracks illuminate automatically and attach straight to your candidate submission."
          />

          {/* Interactive Stack Dock & Available Tech Pool */}
          <div className="mt-10 rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8">
            <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
              {/* Active Stack Dock */}
              <div className="lg:col-span-6">
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.08em] text-[#2563EB]">
                  <Code2 className="h-4 w-4 text-[#06B6D4]" />
                  <span>Your Active Stack Dock</span>
                </p>
                <div className="mt-3 flex min-h-[60px] flex-wrap items-center gap-2 rounded-2xl border border-dashed border-[#06B6D4]/55 bg-cyan-50/35 p-3">
                  {activeSkillObjects.length === 0 ? (
                    <span className="px-2 text-xs text-[#475569]">
                      Select one or more skills from the right to match open
                      tracks...
                    </span>
                  ) : (
                    activeSkillObjects.map((skill) => (
                      <motion.button
                        key={skill.id}
                        layoutId={`stack-chip-${skill.id}`}
                        type="button"
                        onClick={() => toggleSkill(skill.id)}
                        whileTap={{ scale: 0.96 }}
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 28,
                        }}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl libream-gradient px-3.5 py-2 text-xs font-semibold text-white shadow-sm"
                      >
                        <span>{skill.label}</span>
                        <X className="h-3.5 w-3.5 opacity-85" />
                      </motion.button>
                    ))
                  )}
                </div>
              </div>

              {/* Available Tech Pool */}
              <div className="lg:col-span-6">
                <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#475569]">
                  Available Technologies (Click to Snap In)
                </p>
                <div className="mt-3 flex min-h-[60px] flex-wrap items-center gap-2 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-3">
                  {availableSkillObjects.length === 0 ? (
                    <span className="px-2 text-xs font-medium text-[#0B1120]">
                      Full polyglot stack docked — click any active tag to
                      remove.
                    </span>
                  ) : (
                    availableSkillObjects.map((skill) => (
                      <motion.button
                        key={skill.id}
                        layoutId={`stack-chip-${skill.id}`}
                        type="button"
                        onClick={() => toggleSkill(skill.id)}
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.96 }}
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 28,
                        }}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2 text-xs font-semibold text-[#0B1120] transition-colors hover:border-[#06B6D4]"
                      >
                        <Plus className="h-3.5 w-3.5 text-[#06B6D4]" />
                        <span>{skill.label}</span>
                      </motion.button>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Open Tracks + Professional Candidate Application Layout */}
          <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
            {/* Left Column: Open Engineering & Design Tracks */}
            <div className="space-y-4 lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#475569]">
                Open Engineering &amp; Design Tracks
              </p>

              <div className="space-y-3">
                {BUILD_WITH_US_CONTENT.roles.map((role) => {
                  const isSelected = role.id === selectedRoleId;
                  const isMatched = matchedRoleIds.has(role.id);
                  return (
                    <button
                      key={role.id}
                      type="button"
                      onClick={() => setSelectedRoleId(role.id)}
                      aria-pressed={isSelected}
                      className={`w-full cursor-pointer rounded-2xl border p-5 text-left transition-all duration-200 ${
                        isSelected
                          ? "border-[#06B6D4] bg-white shadow-[0_16px_36px_-22px_rgba(37,99,235,0.35)]"
                          : isMatched
                          ? "border-cyan-200 bg-white/95 hover:border-[#06B6D4]/70"
                          : "border-[#E2E8F0] bg-white/60 hover:border-[#CBD5E1] hover:bg-white"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#475569]">
                            {role.department}
                          </p>
                          <h3 className="mt-1 font-heading text-lg font-bold text-[#0B1120]">
                            {role.title}
                          </h3>
                        </div>
                        {isMatched && (
                          <span className="shrink-0 rounded-full border border-cyan-500/25 bg-cyan-50 px-2.5 py-0.5 text-[11px] font-semibold text-[#2563EB]">
                            Stack Match
                          </span>
                        )}
                      </div>

                      <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-[#475569]">
                        <span className="inline-flex items-center gap-1">
                          <Briefcase className="h-3.5 w-3.5 text-[#06B6D4]" />
                          {role.engagement}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5 text-[#2563EB]" />
                          {role.location}
                        </span>
                      </div>

                      <AnimatePresence initial={false}>
                        {isSelected && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.28, ease: LIBREAM_EASE }}
                            className="overflow-hidden"
                          >
                            <p className="mt-4 border-t border-[#E2E8F0] pt-4 text-xs leading-relaxed text-[#475569] sm:text-[13px]">
                              {role.summary}
                            </p>
                            <ul className="mt-3.5 space-y-2">
                              {role.ownership.map((item) => (
                                <li
                                  key={item}
                                  className="flex items-start gap-2 text-xs font-medium text-[#0B1120]"
                                >
                                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#06B6D4]" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Structured Professional Candidate Application */}
            <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-[0_24px_60px_-30px_rgba(11,17,32,0.14)] sm:p-8 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] pb-5">
                <div>
                  <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#2563EB]">
                    Candidate Submission
                  </p>
                  <h3 className="mt-1 font-heading text-2xl font-extrabold text-[#0B1120]">
                    Apply for {activeRole.title}
                  </h3>
                </div>
                <span className="rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1 text-xs font-semibold text-[#475569]">
                  Direct Engineer Review
                </span>
              </div>

              {submittedRef ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-7 rounded-2xl border border-cyan-500/30 bg-cyan-50/40 p-6 sm:p-7"
                >
                  <div className="flex items-start gap-3.5">
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#06B6D4]" />
                    <div>
                      <p className="font-mono text-xs font-bold text-[#2563EB]">
                        REFERENCE: {submittedRef}
                      </p>
                      <h4 className="mt-1 font-heading text-xl font-bold text-[#0B1120]">
                        Application received — thank you, {fullName}.
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                        Your profile for{" "}
                        <strong className="font-semibold text-[#0B1120]">
                          {activeRole.title}
                        </strong>{" "}
                        ({experience} • {availability}) has been logged for
                        direct engineering review. We will follow up at{" "}
                        <strong className="font-semibold text-[#0B1120]">
                          {workEmail}
                        </strong>
                        .
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmittedRef(null);
                          setFullName("");
                          setWorkEmail("");
                          setPortfolioUrl("");
                          setLinkedinUrl("");
                          setRecentBuild("");
                        }}
                        className="mt-5 cursor-pointer text-xs font-semibold text-[#2563EB] hover:underline"
                      >
                        Submit another candidate profile
                      </button>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="mt-6 space-y-6"
                >
                  {/* Section 1: Candidate Identity */}
                  <div>
                    <p className="mb-3 font-mono text-[11px] font-bold uppercase tracking-wider text-[#475569]">
                      01 / Candidate Details
                    </p>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="cand-name"
                          className="mb-1.5 block text-xs font-semibold text-[#0B1120]"
                        >
                          Full Name *
                        </label>
                        <input
                          id="cand-name"
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="e.g. Aarav Mehta"
                          className={inputBase}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="cand-email"
                          className="mb-1.5 block text-xs font-semibold text-[#0B1120]"
                        >
                          Email Address *
                        </label>
                        <input
                          id="cand-email"
                          type="email"
                          required
                          value={workEmail}
                          onChange={(e) => setWorkEmail(e.target.value)}
                          placeholder="name@domain.com"
                          className={inputBase}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Section 2: Role, Experience & Availability */}
                  <div className="border-t border-[#E2E8F0] pt-6">
                    <p className="mb-3 font-mono text-[11px] font-bold uppercase tracking-wider text-[#475569]">
                      02 / Role &amp; Experience
                    </p>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="cand-role"
                          className="mb-1.5 block text-xs font-semibold text-[#0B1120]"
                        >
                          Primary Track
                        </label>
                        <select
                          id="cand-role"
                          value={selectedRoleId}
                          onChange={(e) => setSelectedRoleId(e.target.value)}
                          className={inputBase}
                        >
                          {BUILD_WITH_US_CONTENT.roles.map((r) => (
                            <option key={r.id} value={r.id}>
                              {r.title} ({r.department})
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="cand-availability"
                          className="mb-1.5 block text-xs font-semibold text-[#0B1120]"
                        >
                          Availability
                        </label>
                        <select
                          id="cand-availability"
                          value={availability}
                          onChange={(e) => setAvailability(e.target.value)}
                          className={inputBase}
                        >
                          {BUILD_WITH_US_CONTENT.availabilityOptions.map(
                            (opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            )
                          )}
                        </select>
                      </div>
                    </div>

                    {/* Experience Segmented Selector */}
                    <div className="mt-4">
                      <span className="mb-2 block text-xs font-semibold text-[#0B1120]">
                        Production Experience
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {BUILD_WITH_US_CONTENT.experienceLevels.map((lvl) => {
                          const isSelected = experience === lvl;
                          return (
                            <button
                              key={lvl}
                              type="button"
                              aria-pressed={isSelected}
                              onClick={() => setExperience(lvl)}
                              className={`cursor-pointer rounded-xl border px-4 py-2 text-xs font-semibold transition-colors ${
                                isSelected
                                  ? "border-transparent libream-gradient text-white shadow-sm"
                                  : "border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:border-[#CBD5E1] hover:text-[#0B1120]"
                              }`}
                            >
                              {lvl}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Auto-attached Stack Summary */}
                    {activeSkillObjects.length > 0 && (
                      <div className="mt-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#475569]">
                          Attached Stack:{" "}
                        </span>
                        <span className="font-mono text-xs font-semibold text-[#0B1120]">
                          {activeSkillObjects.map((s) => s.label).join(" • ")}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Section 3: Technical Links & Shipped Proof */}
                  <div className="border-t border-[#E2E8F0] pt-6">
                    <p className="mb-3 font-mono text-[11px] font-bold uppercase tracking-wider text-[#475569]">
                      03 / Portfolio &amp; Shipped Work
                    </p>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="cand-portfolio"
                          className="mb-1.5 block text-xs font-semibold text-[#0B1120]"
                        >
                          GitHub / Portfolio URL
                        </label>
                        <input
                          id="cand-portfolio"
                          type="url"
                          value={portfolioUrl}
                          onChange={(e) => setPortfolioUrl(e.target.value)}
                          placeholder="https://github.com/username"
                          className={inputBase}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="cand-linkedin"
                          className="mb-1.5 block text-xs font-semibold text-[#0B1120]"
                        >
                          LinkedIn / X Profile (Optional)
                        </label>
                        <input
                          id="cand-linkedin"
                          type="url"
                          value={linkedinUrl}
                          onChange={(e) => setLinkedinUrl(e.target.value)}
                          placeholder="https://linkedin.com/in/username"
                          className={inputBase}
                        />
                      </div>
                    </div>

                    <div className="mt-4">
                      <label
                        htmlFor="cand-recent"
                        className="mb-1.5 block text-xs font-semibold text-[#0B1120]"
                      >
                        What have you built recently? *
                      </label>
                      <textarea
                        id="cand-recent"
                        rows={4}
                        required
                        value={recentBuild}
                        onChange={(e) => setRecentBuild(e.target.value)}
                        placeholder="Share a live app, architecture challenge, or design system you shipped recently and the exact part you owned."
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
                    <span>Submit Candidate Profile</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </motion.button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
