"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ChevronDown,
  Clock,
  FlaskConical,
  Globe,
  Layers,
  MapPin,
  MousePointerClick,
  Smartphone,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { HOME_CONTENT } from "@/data/libream";
import type { BlogPostMeta } from "@/lib/blogs";
import {
  LIBREAM_EASE,
  Reveal3D,
  SectionHeading,
  SpotlightCard,
  WorkplacePhotoFrame,
} from "@/components/MotionPrimitives";

export function HomeExperience({ recentBlogs }: { recentBlogs: BlogPostMeta[] }) {
  // Timed hero text reveal after 2.5 seconds of full-screen video playback
  const [heroVisible, setHeroVisible] = useState(false);
  const [activeLoopIdx, setActiveLoopIdx] = useState(0);
  const [activeDeckId, setActiveDeckId] = useState(HOME_CONTENT.studioDeck[0].id);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setHeroVisible(true);
    }, 1500);
    return () => window.clearTimeout(timer);
  }, []);

  const activeLoop = HOME_CONTENT.growthLoop[activeLoopIdx];
  const activeDeck =
    HOME_CONTENT.studioDeck.find((item) => item.id === activeDeckId) ??
    HOME_CONTENT.studioDeck[0];

  return (
    <div>
      {/* 1. Full-Size Hero Video with Timed Centered Text Reveal (2.5s after open) */}
      <section
        aria-label="Libream hero showcase"
        className="relative flex min-h-[calc(100vh-74px)] w-full items-center justify-center overflow-hidden border-b border-[#E2E8F0] bg-white"
      >
        {/* Full-bleed edge-to-edge video (zero left/right gaps) */}
        <video
          src={HOME_CONTENT.hero.videoSrc}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-label="Libream software, AI, local SEO, and marketing growth visual"
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Soft center luminance radial halo appears smoothly with text so text stays crisp in the middle */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: heroVisible ? 1 : 0 }}
          transition={{ duration: 0.9, ease: LIBREAM_EASE }}
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 68% 62% at 50% 50%, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.72) 52%, rgba(255,255,255,0.12) 100%)",
          }}
        />

        {/* Centered Hero Content appearing smoothly after 2.5s */}
        <div className="relative z-10 mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 lg:px-8">
          <AnimatePresence>
            {heroVisible && (
              <motion.div
                initial={{ opacity: 0, y: 28, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.8, ease: LIBREAM_EASE }}
              >
                <motion.h1
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.08, ease: LIBREAM_EASE }}
                  className="font-heading text-3xl font-extrabold tracking-[-0.03em] text-[#0B1120] sm:text-5xl lg:text-[3.65rem] lg:leading-[1.08]"
                >
                  We Build Software That Works—
                  <span className="mt-1 block libream-gradient-text">
                    and Bring Customers Straight to It.
                  </span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.22, ease: LIBREAM_EASE }}
                  className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#334155] sm:text-lg"
                >
                  {HOME_CONTENT.hero.subtitle}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.34, ease: LIBREAM_EASE }}
                  className="mt-8 flex flex-wrap items-center justify-center gap-3.5"
                >
                  <Link
                    href={HOME_CONTENT.hero.primaryCta.href}
                    className="group inline-flex items-center gap-2.5 rounded-xl libream-gradient px-6 py-3.5 text-sm font-semibold text-white shadow-[0_14px_30px_-10px_rgba(37,99,235,0.62)] transition-all duration-200 hover:scale-[1.03] hover:shadow-[0_18px_36px_-10px_rgba(6,182,212,0.68)] active:scale-[0.98] sm:text-[15px]"
                  >
                    <span>{HOME_CONTENT.hero.primaryCta.label}</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>

                  <Link
                    href={HOME_CONTENT.hero.secondaryCta.href}
                    className="group inline-flex items-center gap-2 rounded-xl border border-[#0B1120] bg-white/95 px-6 py-3.5 text-sm font-semibold text-[#0B1120] shadow-xs transition-all duration-200 hover:bg-[#0B1120] hover:text-white active:scale-[0.98] sm:text-[15px]"
                  >
                    <span>{HOME_CONTENT.hero.secondaryCta.label}</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Gentle Scroll Cue at Bottom */}
        <motion.a
          href="#bento-overview"
          aria-label="Scroll down to explore Libream"
          initial={{ opacity: 0 }}
          animate={{ opacity: heroVisible ? 0.85 : 0.45, y: [0, 6, 0] }}
          transition={{
            opacity: { duration: 0.6 },
            y: { duration: 2.2, repeat: Infinity, ease: "easeInOut" },
          }}
          className="absolute bottom-6 left-1/2 z-10 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white/85 px-3.5 py-1.5 text-[11px] font-semibold text-[#475569] shadow-xs backdrop-blur-md transition-colors hover:text-[#0B1120]"
        >
          <span>Scroll to explore</span>
          <ChevronDown className="h-3.5 w-3.5 text-[#06B6D4]" />
        </motion.a>
      </section>

      {/* 2. Advanced Asymmetric Bento Showcase Grid */}
      <section
        id="bento-overview"
        className="scroll-mt-20 border-b border-[#E2E8F0]/80 bg-white py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            number="01"
            label="What Libream Does"
            heading="One Studio for Building Software & Winning Customers"
            subheading="Instead of splitting your website, mobile app, ads, and analytics across disconnected people, Libream builds and grows everything together."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-12">
            {/* Bento Card 1 (7 cols): Custom Software & Apps with Animated Mini UI */}
            <Reveal3D className="lg:col-span-7">
              <SpotlightCard
                active
                className="h-full"
                innerClassName="bg-white p-7 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl libream-gradient text-white shadow-sm">
                      <Layers className="h-5 w-5" />
                    </span>
                    <span className="rounded-full border border-cyan-500/25 bg-cyan-50 px-3 py-1 text-xs font-semibold text-[#2563EB]">
                      6 Software Services
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-2xl font-extrabold text-[#0B1120] sm:text-3xl">
                    Websites, Web Apps &amp; Mobile Apps
                  </h3>
                  <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#475569] sm:text-base">
                    From first-version startup products and business portals to
                    iOS/Android apps and helpful AI automations—built cleanly so
                    they stay fast and easy to use.
                  </p>
                </div>

                {/* Animated Interactive Mini Product Layers Visual */}
                <div className="mt-7 grid gap-3 sm:grid-cols-3">
                  {[
                    {
                      icon: Globe,
                      title: "Web & Portals",
                      desc: "Dashboards, logins & payments",
                    },
                    {
                      icon: Smartphone,
                      title: "iOS & Android",
                      desc: "Smooth synced phone apps",
                    },
                    {
                      icon: Sparkles,
                      title: "AI & Automations",
                      desc: "Connect CRMs & save hours",
                    },
                  ].map((item, i) => {
                    const Icon = item.icon;
                    return (
                      <motion.div
                        key={item.title}
                        whileHover={{ y: -4 }}
                        transition={{
                          type: "spring",
                          stiffness: 320,
                          damping: 22,
                        }}
                        className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4"
                      >
                        <Icon
                          className={`h-4 w-4 ${
                            i % 2 === 0 ? "text-[#06B6D4]" : "text-[#2563EB]"
                          }`}
                        />
                        <p className="mt-2.5 text-xs font-bold text-[#0B1120]">
                          {item.title}
                        </p>
                        <p className="mt-1 text-[11px] leading-relaxed text-[#475569]">
                          {item.desc}
                        </p>
                      </motion.div>
                    );
                  })}
                </div>

                <div className="mt-7 border-t border-[#E2E8F0] pt-5">
                  <Link
                    href="/services"
                    className="group inline-flex items-center gap-2 text-sm font-semibold text-[#0B1120] transition-colors hover:text-[#2563EB]"
                  >
                    <span>Explore Software &amp; App Services</span>
                    <ArrowRight className="h-4 w-4 text-[#06B6D4] transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </SpotlightCard>
            </Reveal3D>

            {/* Bento Card 2 (5 cols): Growth, Ads, Local SEO & ROI Tracking */}
            <Reveal3D delay={0.08} className="lg:col-span-5">
              <SpotlightCard
                className="h-full"
                innerClassName="bg-[#F8FAFC] p-7 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white text-[#2563EB] shadow-xs">
                      <TrendingUp className="h-5 w-5" />
                    </span>
                    <span className="rounded-full border border-[#E2E8F0] bg-white px-3 py-1 text-xs font-semibold text-[#0B1120]">
                      4 Growth Services
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-2xl font-extrabold text-[#0B1120]">
                    Paid Ads, Local SEO &amp; Lead Tracking
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                    Meta, Google, and LinkedIn campaigns, Google Business Maps
                    ranking, focused landing pages, and clear monthly ROI
                    reports.
                  </p>
                </div>

                {/* Live Animated Growth Signal Widget */}
                <div className="mt-6 space-y-2.5 rounded-2xl border border-[#E2E8F0] bg-white p-4">
                  <div className="flex items-center justify-between text-xs font-semibold text-[#0B1120]">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#06B6D4]" />
                      Google Search &amp; Maps
                    </span>
                    <span className="text-[11px] font-bold text-[#2563EB]">
                      Local Visibility
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs font-semibold text-[#0B1120]">
                    <span className="inline-flex items-center gap-1.5">
                      <MousePointerClick className="h-3.5 w-3.5 text-[#2563EB]" />
                      Meta, Google &amp; LinkedIn Ads
                    </span>
                    <span className="text-[11px] font-bold text-[#06B6D4]">
                      Lead Campaigns
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs font-semibold text-[#0B1120]">
                    <span className="inline-flex items-center gap-1.5">
                      <BarChart3 className="h-3.5 w-3.5 text-[#06B6D4]" />
                      Meta Pixel &amp; GA4 Reports
                    </span>
                    <span className="text-[11px] font-bold text-[#2563EB]">
                      Clear ROI
                    </span>
                  </div>

                  {/* Animated Progress Bars */}
                  <div className="mt-3 flex h-12 items-end gap-2 pt-2">
                    {[38, 52, 46, 68, 76, 92].map((height, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ scaleY: 0 }}
                        whileInView={{ scaleY: 1 }}
                        viewport={{ once: true, amount: "some" }}
                        transition={{
                          duration: 0.65,
                          delay: 0.1 + idx * 0.08,
                          ease: LIBREAM_EASE,
                        }}
                        style={{ height: `${height}%` }}
                        className={`flex-1 origin-bottom rounded-t-md ${
                          idx >= 4 ? "libream-gradient" : "bg-cyan-500/25"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div className="mt-7 border-t border-[#E2E8F0] pt-5">
                  <Link
                    href="/services?group=growth"
                    className="group inline-flex items-center gap-2 text-sm font-semibold text-[#0B1120] transition-colors hover:text-[#2563EB]"
                  >
                    <span>Explore Growth &amp; Marketing</span>
                    <ArrowRight className="h-4 w-4 text-[#06B6D4] transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </SpotlightCard>
            </Reveal3D>

            {/* Bento Card 3 (5 cols): Our In-House Software Lab */}
            <Reveal3D delay={0.1} className="lg:col-span-5">
              <SpotlightCard
                className="h-full"
                innerClassName="bg-[#F8FAFC] p-7 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white text-[#06B6D4]">
                      <FlaskConical className="h-5 w-5" />
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/25 bg-white px-3 py-1 text-xs font-semibold text-[#0B1120]">
                      <span className="h-2 w-2 rounded-full libream-gradient" />
                      In Progress
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-2xl font-extrabold text-[#0B1120]">
                    Our In-House Software Lab
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                    Alongside client work, we are crafting our own lightweight
                    cloud tools for everyday business clarity—opening soon for
                    early testers.
                  </p>
                </div>

                <div className="mt-6 overflow-hidden rounded-2xl border border-[#E2E8F0]">
                  <img
                    src="/images/topic-lab-workspace.jpg"
                    alt="Builder working on Libream cloud workspace software in bright studio"
                    className="aspect-[16/9] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="mt-6 border-t border-[#E2E8F0] pt-5">
                  <Link
                    href="/our-lab"
                    className="group inline-flex items-center gap-2 text-sm font-semibold text-[#0B1120] transition-colors hover:text-[#2563EB]"
                  >
                    <span>See What We&apos;re Building in Our Lab</span>
                    <ArrowRight className="h-4 w-4 text-[#06B6D4] transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </SpotlightCard>
            </Reveal3D>

            {/* Bento Card 4 (7 cols): Combined Business Solutions */}
            <Reveal3D delay={0.14} className="lg:col-span-7">
              <SpotlightCard
                className="h-full"
                innerClassName="bg-white p-7 sm:p-8 flex flex-col justify-between"
              >
                <div className="grid items-center gap-6 sm:grid-cols-12">
                  <div className="sm:col-span-7">
                    <span className="inline-block rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1 text-xs font-semibold text-[#2563EB]">
                      Ready-to-Use Playbooks
                    </span>
                    <h3 className="mt-4 font-heading text-2xl font-extrabold text-[#0B1120]">
                      Built Around Real Business Goals
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                      See how clinics, startups, and service teams combine a
                      fast website, local Google visibility, paid ads, and clear
                      tracking into one simple growth system.
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {[
                        "Local Clinics & Services",
                        "Startup Launches",
                        "Lead & Ops Portals",
                      ].map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-[#0B1120]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] sm:col-span-5">
                    <img
                      src="/images/studio-ai-pipeline.jpg"
                      alt="Quiet Libream desk setup for planning client software and growth systems"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                </div>

                <div className="mt-7 border-t border-[#E2E8F0] pt-5">
                  <Link
                    href="/solutions"
                    className="group inline-flex items-center gap-2 text-sm font-semibold text-[#0B1120] transition-colors hover:text-[#2563EB]"
                  >
                    <span>Explore Real Use Cases</span>
                    <ArrowRight className="h-4 w-4 text-[#06B6D4] transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </SpotlightCard>
            </Reveal3D>
          </div>
        </div>
      </section>

      {/* 3. Interactive 4-Step Connected Growth Loop */}
      <section className="border-b border-[#E2E8F0]/80 bg-[#F8FAFC]/70 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            number="02"
            label="How Everything Connects"
            heading="From First Click to Paying Customer"
            subheading="Click any step below to see how Libream links your website or app directly to ads, local SEO, and simple monthly ROI reports."
          />

          {/* Interactive 4-Node Selector */}
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {HOME_CONTENT.growthLoop.map((item, idx) => {
              const isSelected = idx === activeLoopIdx;
              return (
                <motion.button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveLoopIdx(idx)}
                  onMouseEnter={() => setActiveLoopIdx(idx)}
                  whileTap={{ scale: 0.98 }}
                  className={`relative cursor-pointer rounded-2xl border p-5 text-left transition-all duration-200 ${
                    isSelected
                      ? "border-[#06B6D4] bg-white shadow-[0_18px_40px_-24px_rgba(37,99,235,0.38)]"
                      : "border-[#E2E8F0] bg-white/75 hover:border-[#CBD5E1] hover:bg-white"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="homeGrowthStepLine"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute left-4 right-4 top-0 h-[3px] rounded-b-full libream-gradient"
                    />
                  )}
                  <span className="font-mono text-xs font-bold libream-gradient-text">
                    STEP {item.step}
                  </span>
                  <h3 className="mt-2 font-heading text-base font-bold text-[#0B1120]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#475569]">{item.short}</p>
                </motion.button>
              );
            })}
          </div>

          {/* Animated Detail Stage */}
          <div className="mt-6" style={{ perspective: 1100 }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeLoop.step}
                initial={{ opacity: 0, y: 14, rotateX: 4 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                exit={{ opacity: 0, y: -10, rotateX: -3 }}
                transition={{ duration: 0.32, ease: LIBREAM_EASE }}
                className="rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-[0_24px_60px_-30px_rgba(11,17,32,0.14)] sm:p-8 lg:p-10"
              >
                <div className="grid items-center gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-6">
                    <span className="inline-block rounded-full border border-cyan-500/25 bg-cyan-50 px-3 py-1 font-mono text-xs font-bold text-[#2563EB]">
                      STEP {activeLoop.step} OF 04
                    </span>
                    <h3 className="mt-4 font-heading text-2xl font-extrabold text-[#0B1120] sm:text-3xl">
                      {activeLoop.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
                      {activeLoop.summary}
                    </p>
                    <div className="mt-7">
                      <Link
                        href={activeLoop.href}
                        className="group inline-flex items-center gap-2 rounded-xl libream-gradient px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_26px_-12px_rgba(37,99,235,0.6)]"
                      >
                        <span>{activeLoop.cta}</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>

                  <div className="space-y-3 lg:col-span-6">
                    {activeLoop.bullets.map((b, i) => (
                      <motion.div
                        key={b}
                        initial={{ opacity: 0, x: 12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: 0.28,
                          delay: i * 0.06,
                          ease: LIBREAM_EASE,
                        }}
                        className="flex items-start gap-3 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-sm font-medium text-[#0B1120]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#06B6D4]" />
                        <span>{b}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 4. Interactive Studio Craft Deck (Workplace Photography + Plain-English Promise) */}
      <section className="border-b border-[#E2E8F0]/80 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              number="03"
              label="Inside Our Studio"
              heading="Real People Who Care About the Final Result"
              subheading="Switch through how our developers, designers, and marketing specialists collaborate on your project every week."
            />

            <div
              role="tablist"
              aria-label="Studio focus tabs"
              className="inline-flex w-fit flex-wrap gap-1 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-1.5"
            >
              {HOME_CONTENT.studioDeck.map((item) => {
                const isActive = item.id === activeDeckId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveDeckId(item.id)}
                    className={`relative cursor-pointer rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                      isActive
                        ? "text-white"
                        : "text-[#475569] hover:text-[#0B1120]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="studioDeckTab"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                        className="absolute inset-0 rounded-xl libream-gradient shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{item.tab}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeDeck.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.34, ease: LIBREAM_EASE }}
                className="grid items-center gap-8 rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 sm:p-8 lg:grid-cols-12 lg:p-10"
              >
                <div className="lg:col-span-6">
                  <WorkplacePhotoFrame
                    src={activeDeck.image}
                    alt={activeDeck.imageAlt}
                  />
                </div>

                <div className="lg:col-span-6">
                  <h3 className="font-heading text-2xl font-extrabold text-[#0B1120] sm:text-3xl">
                    {activeDeck.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
                    {activeDeck.description}
                  </p>
                  <ul className="mt-6 space-y-3">
                    {activeDeck.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2.5 text-sm font-medium text-[#0B1120]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#06B6D4]" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <Link
                      href="/why-us"
                      className="group inline-flex items-center gap-2 rounded-xl libream-gradient px-5 py-3 text-sm font-semibold text-white shadow-sm"
                    >
                      <span>See The Libream Way</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 5. Latest Practical Guides From Our Markdown Blog */}
      {recentBlogs.length > 0 && (
        <section className="bg-[#F8FAFC]/65 py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <SectionHeading
                number="04"
                label="Build Notes"
                heading="Guides for Business Owners"
                subheading="Helpful notes on planning apps, ranking on Google Maps, improving landing pages, and tracking real leads."
              />

              <Link
                href="/blog"
                className="group inline-flex w-fit items-center gap-2 rounded-xl border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm font-semibold text-[#0B1120] transition-colors hover:border-[#0B1120]"
              >
                <span>View All Build Notes</span>
                <ArrowRight className="h-4 w-4 text-[#06B6D4] transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {recentBlogs.map((post, idx) => (
                <Reveal3D key={post.slug} delay={idx * 0.08}>
                  <SpotlightCard
                    className="h-full"
                    innerClassName="bg-white flex flex-col"
                  >
                    <Link
                      href={`/blog/${post.slug}`}
                      className="block aspect-[16/10] w-full overflow-hidden border-b border-[#E2E8F0] bg-slate-100"
                    >
                      <img
                        src={post.coverImage}
                        alt={post.title}
                        className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                      />
                    </Link>
                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="rounded-full border border-cyan-500/25 bg-cyan-50 px-2.5 py-0.5 font-semibold text-[#2563EB]">
                          {post.category}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[#475569]">
                          <Clock className="h-3.5 w-3.5 text-slate-400" />
                          {post.readTime}
                        </span>
                      </div>

                      <h3 className="mt-4 font-heading text-lg font-bold leading-snug text-[#0B1120]">
                        <Link
                          href={`/blog/${post.slug}`}
                          className="transition-colors hover:text-[#2563EB]"
                        >
                          {post.title}
                        </Link>
                      </h3>

                      <p className="mt-2 flex-1 text-sm leading-relaxed text-[#475569]">
                        {post.description}
                      </p>

                      <div className="mt-5 border-t border-[#E2E8F0] pt-4">
                        <Link
                          href={`/blog/${post.slug}`}
                          className="group/link inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1120] hover:text-[#2563EB]"
                        >
                          <span>Read Article</span>
                          <ArrowRight className="h-4 w-4 text-[#06B6D4] transition-transform duration-200 group-hover/link:translate-x-1" />
                        </Link>
                      </div>
                    </div>
                  </SpotlightCard>
                </Reveal3D>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
