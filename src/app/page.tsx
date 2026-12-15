"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Cpu,
  Layers,
  Terminal,
  Users,
} from "lucide-react";
import {
  HOME_CONTENT,
  HOME_STUDIO_PHOTOS,
} from "@/data/libream";
import {
  LIBREAM_EASE,
  Reveal3D,
  SectionHeading,
  SpotlightCard,
  WorkplacePhotoFrame,
} from "@/components/MotionPrimitives";

function KineticEngineeringMarquee() {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 320,
  });
  const velocityFactor = useTransform(smoothVelocity, [-2000, 0, 2000], [-3.2, 0, 3.2], {
    clamp: true,
  });

  const directionRef = useRef(1);

  useAnimationFrame((_, delta) => {
    const vf = velocityFactor.get();
    if (vf < -0.1) directionRef.current = -1;
    else if (vf > 0.1) directionRef.current = 1;

    let moveBy = directionRef.current * 0.022 * delta;
    moveBy += vf * 0.03 * delta;

    let next = baseX.get() - moveBy;
    if (next <= -50) next += 50;
    if (next > 0) next -= 50;
    baseX.set(next);
  });

  const x = useTransform(baseX, (v) => `${v}%`);
  const items = [...HOME_CONTENT.marqueePractices, ...HOME_CONTENT.marqueePractices];

  return (
    <div className="relative overflow-hidden border-y border-[#E2E8F0] bg-[#F8FAFC] py-4">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#F8FAFC] to-transparent sm:w-28"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#F8FAFC] to-transparent sm:w-28"
      />

      <motion.div
        style={{ x }}
        className="flex w-max items-center gap-4 will-change-transform"
      >
        {items.map((practice, idx) => (
          <div
            key={`${practice}-${idx}`}
            className="inline-flex shrink-0 items-center gap-3 rounded-full border border-[#E2E8F0] bg-white px-5 py-2.5 text-xs font-semibold tracking-wide text-[#0B1120] shadow-[0_6px_18px_-14px_rgba(11,17,32,0.18)] sm:text-sm"
          >
            <span className="h-2 w-2 rounded-full libream-gradient" />
            <span>{practice}</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export default function HomePage() {
  const [expandedEngine, setExpandedEngine] = useState<
    "client-builds" | "in-house-lab"
  >("client-builds");
  const [activeScenarioId, setActiveScenarioId] = useState(
    HOME_CONTENT.scenarios[0].id
  );

  const activeScenario =
    HOME_CONTENT.scenarios.find((s) => s.id === activeScenarioId) ??
    HOME_CONTENT.scenarios[0];

  const headlineParts = HOME_CONTENT.hero.headline.split(". ");

  return (
    <div>
      {/* 1A. Clean Full-View Hero Statement Immediately Below Sticky Navbar (Zero Video Overlap) */}
      <section className="relative overflow-hidden bg-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 libream-grid-bg opacity-60 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_78%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-[10%] h-72 w-72 rounded-full bg-cyan-400/12 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-14 sm:px-6 sm:pb-16 sm:pt-20 lg:px-8 lg:pb-18 lg:pt-24">
          <div className="mx-auto max-w-4xl text-center">
            {/* Masked 3D Display Headline */}
            <h1 className="font-heading text-4xl font-extrabold tracking-[-0.03em] text-[#0B1120] sm:text-5xl lg:text-[4rem] lg:leading-[1.06]">
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: 40, opacity: 0, rotateX: 16 }}
                  animate={{ y: 0, opacity: 1, rotateX: 0 }}
                  style={{ transformPerspective: 900 }}
                  transition={{ duration: 0.65, delay: 0.05, ease: LIBREAM_EASE }}
                  className="block"
                >
                  {headlineParts[0]}.
                </motion.span>
              </span>
              {headlineParts[1] && (
                <span className="mt-1 block overflow-hidden">
                  <motion.span
                    initial={{ y: 40, opacity: 0, rotateX: 16 }}
                    animate={{ y: 0, opacity: 1, rotateX: 0 }}
                    style={{ transformPerspective: 900 }}
                    transition={{
                      duration: 0.65,
                      delay: 0.14,
                      ease: LIBREAM_EASE,
                    }}
                    className="block libream-gradient-text"
                  >
                    {headlineParts[1]}
                  </motion.span>
                </span>
              )}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease: LIBREAM_EASE }}
              className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg"
            >
              {HOME_CONTENT.hero.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32, ease: LIBREAM_EASE }}
              className="mt-8 flex flex-wrap items-center justify-center gap-3.5"
            >
              <Link
                href={HOME_CONTENT.hero.primaryCta.href}
                className="group inline-flex items-center gap-2.5 rounded-xl libream-gradient px-6 py-3.5 text-sm font-semibold text-white shadow-[0_14px_30px_-12px_rgba(37,99,235,0.62)] transition-all duration-200 hover:scale-[1.02] hover:shadow-[0_18px_36px_-10px_rgba(6,182,212,0.65)] active:scale-[0.98] sm:text-[15px]"
              >
                <span>{HOME_CONTENT.hero.primaryCta.label}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>

              <Link
                href={HOME_CONTENT.hero.secondaryCta.href}
                className="group inline-flex items-center gap-2 rounded-xl border border-[#0B1120] bg-white px-6 py-3.5 text-sm font-semibold text-[#0B1120] transition-all duration-200 hover:bg-[#0B1120] hover:text-white active:scale-[0.98] sm:text-[15px]"
              >
                <span>{HOME_CONTENT.hero.secondaryCta.label}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 1B. Full-Bleed Edge-to-Edge Video Stage (Zero Left/Right Gaps, Zero Overlaid Text) */}
      <section
        aria-label="Libream software showcase video"
        className="w-full border-y border-[#E2E8F0]/80 bg-[#EAECEF]"
      >
        <div className="relative h-[58vh] min-h-[380px] w-full overflow-hidden sm:h-[74vh] lg:h-[86vh]">
          {/* Clean crop/scale eliminates bottom-right corner sparkle without any text overlays */}
          <video
            src={HOME_CONTENT.hero.videoSrc}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-label="Libream web, mobile, and cloud systems motion showcase"
            className="h-full w-full origin-[34%_30%] scale-[1.2] object-cover"
          />
        </div>
      </section>

      {/* 2. "Two Engines, One Roof" Expandable Split Stage */}
      <section className="border-b border-[#E2E8F0]/80 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            number="01"
            label="Two Engines, One Roof"
            heading="Client Engineering & Internal Product R&D"
            subheading="Hover or select either engine below to expand its scope, technical deliverables, and dedicated track."
          />

          <div className="mt-12 flex flex-col gap-5 lg:flex-row">
            {HOME_CONTENT.engines.map((engine) => {
              const isExpanded = expandedEngine === engine.id;
              return (
                <motion.div
                  key={engine.id}
                  layout
                  animate={{ flexGrow: isExpanded ? 1.6 : 0.85 }}
                  transition={{ type: "spring", stiffness: 220, damping: 26 }}
                  onMouseEnter={() => setExpandedEngine(engine.id)}
                  onClick={() => setExpandedEngine(engine.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setExpandedEngine(engine.id);
                    }
                  }}
                  aria-expanded={isExpanded}
                  className={`group relative flex cursor-pointer flex-col overflow-hidden rounded-3xl border transition-shadow duration-300 lg:basis-0 ${
                    isExpanded
                      ? "border-[#06B6D4]/55 bg-white shadow-[0_26px_65px_-28px_rgba(37,99,235,0.26)]"
                      : "border-[#E2E8F0] bg-[#F8FAFC] hover:border-[#CBD5E1]"
                  }`}
                >
                  {/* Clean text-free image banner */}
                  <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#E2E8F0] bg-slate-100 lg:h-56 lg:aspect-auto">
                    <motion.img
                      src={engine.image}
                      alt={engine.imageAlt}
                      animate={{ scale: isExpanded ? 1.03 : 1 }}
                      transition={{ duration: 0.6, ease: LIBREAM_EASE }}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-6 sm:p-8">
                    <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                      {engine.eyebrow}
                    </p>
                    <h3 className="mt-2 font-heading text-2xl font-extrabold text-[#0B1120] sm:text-3xl">
                      {engine.title}
                    </h3>
                    <p className="mt-2 text-sm font-medium text-[#0B1120]/85">
                      {engine.tagline}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                      {engine.summary}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {engine.stackTags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#475569]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <ul className="mt-6 flex-1 space-y-2.5 border-t border-[#E2E8F0] pt-5">
                      {engine.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-xs font-medium leading-relaxed text-[#0B1120] sm:text-sm"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#06B6D4]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7">
                      <Link
                        href={engine.ctaHref}
                        onClick={(e) => e.stopPropagation()}
                        className={`group/cta inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all duration-200 ${
                          isExpanded
                            ? "libream-gradient text-white shadow-[0_12px_26px_-12px_rgba(37,99,235,0.6)]"
                            : "border border-[#0B1120] bg-white text-[#0B1120] hover:bg-[#0B1120] hover:text-white"
                        }`}
                      >
                        <span>{engine.ctaLabel}</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/cta:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Interactive "What Are You Building?" Scenario Bar */}
      <section className="border-b border-[#E2E8F0]/80 bg-[#F8FAFC]/65 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            number="02"
            label="What Are You Building?"
            heading="Pick Your Starting Point"
            subheading="Select the engineering bottleneck closest to your current roadmap to preview our architecture plan and sprint cadence."
          />

          {/* Shared layoutId Scenario Pills */}
          <div
            role="tablist"
            aria-label="Project scenarios"
            className="mt-10 inline-flex flex-wrap gap-2 rounded-2xl border border-[#E2E8F0] bg-white p-2 shadow-sm"
          >
            {HOME_CONTENT.scenarios.map((scenario) => {
              const isSelected = scenario.id === activeScenarioId;
              return (
                <button
                  key={scenario.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveScenarioId(scenario.id)}
                  className={`relative cursor-pointer rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors sm:text-sm ${
                    isSelected
                      ? "text-white"
                      : "text-[#475569] hover:text-[#0B1120]"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="homeScenarioPill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-xl libream-gradient shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{scenario.pillLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Animated Inline Solution Card */}
          <div className="mt-6" style={{ perspective: 1200 }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeScenario.id}
                initial={{ opacity: 0, y: 16, rotateX: 5 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                exit={{ opacity: 0, y: -10, rotateX: -3 }}
                transition={{ duration: 0.34, ease: LIBREAM_EASE }}
                className="rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-[0_24px_60px_-30px_rgba(11,17,32,0.14)] sm:p-8 lg:p-10"
              >
                <div className="grid items-start gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-7">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/25 bg-cyan-50 px-3 py-1 text-xs font-semibold text-[#2563EB]">
                        <Terminal className="h-3.5 w-3.5 text-[#06B6D4]" />
                        {activeScenario.recommendedService}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1 text-xs font-semibold text-[#475569]">
                        <Clock className="h-3.5 w-3.5 text-[#06B6D4]" />
                        {activeScenario.timeline}
                      </span>
                    </div>

                    <h3 className="mt-4 font-heading text-2xl font-extrabold text-[#0B1120] sm:text-3xl">
                      {activeScenario.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
                      {activeScenario.approach}
                    </p>

                    <div className="mt-7">
                      <Link
                        href={`/contact?scenario=${encodeURIComponent(
                          activeScenario.id
                        )}&service=${encodeURIComponent(
                          activeScenario.recommendedService
                        )}&timeline=${encodeURIComponent(
                          activeScenario.recommendedTimeline
                        )}`}
                        className="group inline-flex items-center gap-2 rounded-xl libream-gradient px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_26px_-12px_rgba(37,99,235,0.6)] transition-transform hover:scale-[1.02] active:scale-[0.98]"
                      >
                        <span>Scope This Architecture</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 sm:p-6 lg:col-span-5">
                    <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.08em] text-[#0B1120]">
                      <Cpu className="h-4 w-4 text-[#06B6D4]" />
                      <span>Technical Focus</span>
                    </p>
                    <ul className="mt-4 space-y-3">
                      {activeScenario.architectureFocus.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 rounded-xl border border-[#E2E8F0] bg-white p-3.5 text-xs font-medium leading-relaxed text-[#0B1120] sm:text-[13px]"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#06B6D4]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 4. Kinetic Engineering Strip (Scroll-Velocity Marquee) + 3 Distinct Studio Photos */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              number="03"
              label="Inside Libream"
              heading="Engineering Discipline You Can See Every Week"
              subheading="No account-manager layers or outsourced code dumps—just focused builders pairing on real architecture, mobile polish, and live telemetry."
            />
            <Link
              href="/why-us"
              className="group inline-flex w-fit items-center gap-2 rounded-xl border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm font-semibold text-[#0B1120] transition-colors hover:border-[#0B1120]"
            >
              <span>Inspect the Handoff Gap</span>
              <ArrowRight className="h-4 w-4 text-[#06B6D4] transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        <div className="mt-10">
          <KineticEngineeringMarquee />
        </div>

        <div className="mx-auto mt-12 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            {HOME_STUDIO_PHOTOS.map((photo, idx) => (
              <Reveal3D key={photo.id} delay={idx * 0.08}>
                <WorkplacePhotoFrame
                  src={photo.src}
                  alt={photo.alt}
                  caption={photo.caption}
                />
              </Reveal3D>
            ))}
          </div>

          {/* Bottom Dual Track Action Cards */}
          <div className="mt-16 grid gap-6 md:grid-cols-2">
            <Reveal3D>
              <SpotlightCard
                active
                innerClassName="bg-white p-8 sm:p-9 flex flex-col"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl libream-gradient text-white shadow-sm">
                  <Layers className="h-5 w-5" />
                </span>
                <p className="mt-5 text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                  Client Engineering
                </p>
                <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#0B1120] sm:text-3xl">
                  Scope a Build With Our Team
                </h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#475569] sm:text-base">
                  Configure your service track, timeline, and budget range—get a
                  written architecture plan and realistic milestone schedule
                  within 24 hours.
                </p>
                <div className="mt-7">
                  <Link
                    href="/contact"
                    className="group inline-flex items-center gap-2 rounded-xl libream-gradient px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_26px_-12px_rgba(37,99,235,0.6)]"
                  >
                    <span>Open Scoping Studio</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </SpotlightCard>
            </Reveal3D>

            <Reveal3D delay={0.08}>
              <SpotlightCard innerClassName="bg-white p-8 sm:p-9 flex flex-col">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-[#0B1120]">
                  <Users className="h-5 w-5" />
                </span>
                <p className="mt-5 text-xs font-bold uppercase tracking-wider text-[#475569]">
                  Engineering &amp; Design Careers
                </p>
                <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#0B1120] sm:text-3xl">
                  Build With Us
                </h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#475569] sm:text-base">
                  Engineers and designers who care about clean TypeScript, crisp
                  UI systems, and shipping real cloud products—match your stack
                  and introduce yourself.
                </p>
                <div className="mt-7">
                  <Link
                    href="/build-with-us"
                    className="group inline-flex items-center gap-2 rounded-xl border border-[#0B1120] bg-white px-5 py-3 text-sm font-semibold text-[#0B1120] transition-colors hover:bg-[#0B1120] hover:text-white"
                  >
                    <span>Match Your Stack</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </SpotlightCard>
            </Reveal3D>
          </div>
        </div>
      </section>
    </div>
  );
}
