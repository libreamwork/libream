"use client";

import React, { useEffect, useRef, useState } from "react";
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
  ArrowUpRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  FlaskConical,
  Sparkles,
} from "lucide-react";
import { HOME_CONTENT } from "@/data/libream";
import type { BlogPostMeta } from "@/lib/blogs";
import {
  LIBREAM_EASE,
  Reveal3D,
  SectionHeading,
} from "@/components/MotionPrimitives";

const CAROUSEL_ITEMS = [
  {
    id: "web-apps",
    tag: "01 • Software",
    title: "Web Apps & MVPs",
    caption: "Fast dashboards, user logins, and online payments.",
    href: "/services?selected=saas-products-mvps",
    image: "/images/team-dashboard.jpg",
  },
  {
    id: "paid-ads",
    tag: "02 • Growth",
    title: "Paid Ads & Leads",
    caption: "Targeted Meta, Google, and LinkedIn campaigns.",
    href: "/services?selected=performance-marketing-paid-ads",
    image: "/images/topic-digital-marketing.jpg",
  },
  {
    id: "local-seo",
    tag: "03 • Search",
    title: "Local SEO & Maps",
    caption: "Rank higher on Google Search and Google Maps.",
    href: "/services?selected=seo-local-search",
    image: "/images/topic-seo-maps.jpg",
  },
  {
    id: "landing-pages",
    tag: "04 • Conversion",
    title: "Landing Pages",
    caption: "Campaign pages built to turn clicks into calls.",
    href: "/services?selected=landing-page-optimization",
    image: "/images/topic-landing-design.jpg",
  },
  {
    id: "analytics",
    tag: "05 • Tracking",
    title: "Analytics & ROI",
    caption: "Meta Pixel, Google Analytics, and clear monthly reports.",
    href: "/services?selected=analytics-lead-tracking",
    image: "/images/topic-analytics-roi.jpg",
  },
  {
    id: "cloud-lab",
    tag: "06 • Our Lab",
    title: "In House Cloud Lab",
    caption: "Practical browser tools crafted inside Libream.",
    href: "/our-lab",
    image: "/images/topic-lab-workspace.jpg",
  },
];

const HOVER_SHOWCASE_ROWS = [
  {
    num: "01",
    title: "Software & Mobile Apps",
    meta: "Web Apps • Portals • iOS & Android • AI",
    href: "/services?group=software",
    image: "/images/team-collab.jpg",
  },
  {
    num: "02",
    title: "Paid Ads & Lead Generation",
    meta: "Meta • Google Search • LinkedIn",
    href: "/services?selected=performance-marketing-paid-ads",
    image: "/images/topic-digital-marketing.jpg",
  },
  {
    num: "03",
    title: "SEO & Google Business Maps",
    meta: "Local Ranking • Fast Mobile Pages",
    href: "/services?selected=seo-local-search",
    image: "/images/topic-seo-maps.jpg",
  },
  {
    num: "04",
    title: "Landing Pages & ROI Tracking",
    meta: "Meta Pixel • GA4 • Conversion Lift",
    href: "/services?selected=analytics-lead-tracking",
    image: "/images/topic-analytics-roi.jpg",
  },
];

const MARQUEE_WORDS = [
  "WEB APPS",
  "MOBILE APPS",
  "PAID ADS",
  "LOCAL SEO",
  "LANDING PAGES",
  "LEAD TRACKING",
  "CLOUD LAB",
];

function KineticDarkMarquee() {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(velocity, { damping: 50, stiffness: 320 });
  const factor = useTransform(smoothVelocity, [-2000, 0, 2000], [-3.2, 0, 3.2], {
    clamp: true,
  });
  const dirRef = useRef(1);

  useAnimationFrame((_, delta) => {
    const vf = factor.get();
    if (vf < -0.1) dirRef.current = -1;
    else if (vf > 0.1) dirRef.current = 1;

    let next = baseX.get() - (dirRef.current * 0.018 + vf * 0.025) * delta;
    if (next <= -50) next += 50;
    if (next > 0) next -= 50;
    baseX.set(next);
  });

  const x = useTransform(baseX, (v) => `${v}%`);
  const repeated = [...MARQUEE_WORDS, ...MARQUEE_WORDS];

  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-[#090E1B] py-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#090E1B] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#090E1B] to-transparent"
      />
      <motion.div style={{ x }} className="flex w-max items-center gap-10">
        {repeated.map((word, i) => (
          <div key={`${word}-${i}`} className="flex items-center gap-10">
            <span
              className={`font-heading text-3xl font-extrabold tracking-tight sm:text-5xl ${
                i % 2 === 0
                  ? "text-white"
                  : "text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.28)]"
              }`}
            >
              {word}
            </span>
            <Sparkles className="h-5 w-5 text-cyan-400/70" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export function HomeExperience({ recentBlogs }: { recentBlogs: BlogPostMeta[] }) {
  const [heroVisible, setHeroVisible] = useState(false);
  const [carouselIdx, setCarouselIdx] = useState(0);
  const [hoveredRowIdx, setHoveredRowIdx] = useState<number | null>(null);
  const [blogIdx, setBlogIdx] = useState(0);
  const [blogStepPx, setBlogStepPx] = useState(394);

  // Floating pointer-tracked preview coordinates for Awwwards Hover List
  const hoverListRef = useRef<HTMLDivElement | null>(null);
  const rawHoverX = useMotionValue(560);
  const rawHoverY = useMotionValue(80);
  const hoverX = useSpring(rawHoverX, { stiffness: 240, damping: 26 });
  const hoverY = useSpring(rawHoverY, { stiffness: 240, damping: 26 });

  // Horizontal Build Notes Carousel Ref
  const blogTrackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setHeroVisible(true), 1500);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const updateStep = () => {
      const firstCard = blogTrackRef.current?.firstElementChild as HTMLElement | null;
      if (firstCard) {
        setBlogStepPx(firstCard.offsetWidth + 24);
      }
    };
    updateStep();
    window.addEventListener("resize", updateStep, { passive: true });
    return () => window.removeEventListener("resize", updateStep);
  }, [recentBlogs.length]);

  const maxBlogIdx = Math.max(1, recentBlogs.length - 2);

  function stepCarousel(delta: number) {
    setCarouselIdx(
      (prev) => (prev + delta + CAROUSEL_ITEMS.length) % CAROUSEL_ITEMS.length
    );
  }

  function updateHoverCoords(
    clientX: number,
    clientY: number,
    immediate = false
  ) {
    if (!hoverListRef.current) return;
    const rect = hoverListRef.current.getBoundingClientRect();
    const cardWidth = 288;
    const cardHeight = 186;
    // Keep floating preview strictly inside right-center zone of the list so it never clips or covers row titles
    const minLeft = Math.min(Math.max(360, rect.width * 0.46), Math.max(0, rect.width - cardWidth - 16));
    const maxLeft = Math.max(minLeft, rect.width - cardWidth - 24);
    const desiredLeft = clientX - rect.left - cardWidth / 2;
    const clampedLeft = Math.min(Math.max(desiredLeft, minLeft), maxLeft);

    const minTop = 12;
    const maxTop = Math.max(minTop, rect.height - cardHeight - 12);
    const desiredTop = clientY - rect.top - cardHeight / 2;
    const clampedTop = Math.min(Math.max(desiredTop, minTop), maxTop);

    rawHoverX.set(clampedLeft);
    rawHoverY.set(clampedTop);
    if (immediate) {
      hoverX.jump(clampedLeft);
      hoverY.jump(clampedTop);
    }
  }

  function handleHoverListMove(e: React.MouseEvent<HTMLDivElement>) {
    updateHoverCoords(e.clientX, e.clientY, false);
  }

  function handleRowEnter(
    idx: number,
    e: React.MouseEvent<HTMLAnchorElement>
  ) {
    const wasNull = hoveredRowIdx === null;
    setHoveredRowIdx(idx);
    if (!hoverListRef.current) return;
    const listRect = hoverListRef.current.getBoundingClientRect();
    const rowRect = e.currentTarget.getBoundingClientRect();
    const targetX =
      e.clientX > 0 ? e.clientX : listRect.left + listRect.width * 0.65;
    const targetY = rowRect.top + rowRect.height / 2;
    updateHoverCoords(targetX, targetY, wasNull);
  }

  function scrollBlogRail(dir: number) {
    setBlogIdx((prev) => Math.max(0, Math.min(maxBlogIdx, prev + dir)));
  }

  const prevIdx =
    (carouselIdx - 1 + CAROUSEL_ITEMS.length) % CAROUSEL_ITEMS.length;
  const nextIdx = (carouselIdx + 1) % CAROUSEL_ITEMS.length;

  return (
    <div className="bg-[#060911] text-white">
      {/* 1. Dark Kinetic Full-Screen Video Hero (1.5s reveal, ZERO hyphens) */}
      <section
        aria-label="Libream hero showcase"
        className="relative flex min-h-[calc(100vh-80px)] w-full items-center justify-center overflow-hidden border-b border-white/10 bg-[#060911]"
      >
        {/* Full-bleed video treated for deep atmospheric dark contrast */}
        <video
          src={HOME_CONTENT.hero.videoSrc}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-label="Libream digital products and growth visual"
          className="absolute inset-0 h-full w-full object-cover opacity-35 brightness-75 contrast-125 saturate-150"
        />

        {/* Ambient dark vignette & moving cyan/blue aurora orbs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(6,9,17,0.35)_0%,rgba(6,9,17,0.88)_72%,#060911_100%)]"
        />
        <motion.div
          aria-hidden="true"
          animate={{
            x: [-25, 25, -25],
            y: [-15, 20, -15],
            opacity: [0.22, 0.38, 0.22],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute left-1/4 top-1/4 h-80 w-80 rounded-full bg-cyan-500/25 blur-[120px]"
        />
        <motion.div
          aria-hidden="true"
          animate={{
            x: [25, -25, 25],
            y: [15, -20, 15],
            opacity: [0.2, 0.34, 0.2],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute bottom-1/4 right-1/4 h-80 w-80 rounded-full bg-blue-600/25 blur-[120px]"
        />

        {/* Timed Centered Kinetic Display Content (Appears cleanly at 1.5s) */}
        <div className="relative z-10 mx-auto max-w-5xl px-4 py-16 text-center sm:px-6">
          <AnimatePresence>
            {heroVisible && (
              <motion.div
                initial={{ opacity: 0, y: 28, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.75, ease: LIBREAM_EASE }}
              >
                <h1 className="font-heading text-5xl font-extrabold tracking-[-0.035em] text-white sm:text-7xl lg:text-[5.25rem] lg:leading-[1.02]">
                  <span className="block overflow-hidden">
                    <motion.span
                      initial={{ y: 50, opacity: 0, rotateX: 18 }}
                      animate={{ y: 0, opacity: 1, rotateX: 0 }}
                      style={{ transformPerspective: 900 }}
                      transition={{ duration: 0.65, ease: LIBREAM_EASE }}
                      className="block"
                    >
                      {HOME_CONTENT.hero.line1}
                    </motion.span>
                  </span>
                  <span className="mt-1 block overflow-hidden">
                    <motion.span
                      initial={{ y: 50, opacity: 0, rotateX: 18 }}
                      animate={{ y: 0, opacity: 1, rotateX: 0 }}
                      style={{ transformPerspective: 900 }}
                      transition={{
                        duration: 0.65,
                        delay: 0.12,
                        ease: LIBREAM_EASE,
                      }}
                      className="block libream-gradient-text"
                    >
                      {HOME_CONTENT.hero.line2}
                    </motion.span>
                  </span>
                </h1>

                <motion.p
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.24, ease: LIBREAM_EASE }}
                  className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-xl"
                >
                  {HOME_CONTENT.hero.subtitle}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.34, ease: LIBREAM_EASE }}
                  className="mt-9 flex flex-wrap items-center justify-center gap-4"
                >
                  <Link
                    href={HOME_CONTENT.hero.primaryCta.href}
                    className="group inline-flex items-center gap-2.5 rounded-full libream-gradient px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_38px_-8px_rgba(6,182,212,0.85)] transition-all duration-200 hover:scale-[1.04] active:scale-[0.97] sm:text-base"
                  >
                    <span>{HOME_CONTENT.hero.primaryCta.label}</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>

                  <Link
                    href={HOME_CONTENT.hero.secondaryCta.href}
                    className="group inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-xl transition-all duration-200 hover:border-white/50 hover:bg-white hover:text-[#060911] sm:text-base"
                  >
                    <span>{HOME_CONTENT.hero.secondaryCta.label}</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <motion.a
          href="#showcase-carousel"
          aria-label="Scroll to showcase carousel"
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-7 left-1/2 z-10 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-4 py-1.5 text-[11px] font-semibold text-slate-300 backdrop-blur-md transition-colors hover:border-cyan-400/50 hover:text-white"
        >
          <span>Explore</span>
          <ChevronDown className="h-3.5 w-3.5 text-cyan-400" />
        </motion.a>
      </section>

      {/* 2. Follow.art-Inspired 3D Curved Perspective Showcase Carousel */}
      <section
        id="showcase-carousel"
        className="scroll-mt-20 overflow-hidden border-b border-white/10 bg-[#060911] py-24 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              number="01"
              label="Featured Craft"
              heading="Interactive 3D Capability Deck"
            />

            {/* Circular Carousel Controls */}
            <div className="flex items-center gap-2.5">
              <motion.button
                type="button"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                onClick={() => stepCarousel(-1)}
                aria-label="Previous showcase slide"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#0D1322] text-white transition-colors hover:border-cyan-400/70"
              >
                <ChevronLeft className="h-5 w-5" />
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                onClick={() => stepCarousel(1)}
                aria-label="Next showcase slide"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#0D1322] text-white transition-colors hover:border-cyan-400/70"
              >
                <ChevronRight className="h-5 w-5" />
              </motion.button>
            </div>
          </div>

          {/* 3D Perspective Stage */}
          <div
            style={{ perspective: 1400 }}
            className="mt-14 grid items-center gap-6 lg:grid-cols-12"
          >
            {/* Left Angled Preview Card */}
            <motion.button
              type="button"
              onClick={() => stepCarousel(-1)}
              aria-label={`View ${CAROUSEL_ITEMS[prevIdx].title}`}
              animate={{ rotateY: 16, scale: 0.9, opacity: 0.52 }}
              whileHover={{ opacity: 0.85, scale: 0.93 }}
              transition={{ type: "spring", stiffness: 260, damping: 26 }}
              className="hidden cursor-pointer overflow-hidden rounded-3xl border border-white/10 bg-[#0D1322] text-left lg:col-span-3 lg:block"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={CAROUSEL_ITEMS[prevIdx].image}
                  alt={CAROUSEL_ITEMS[prevIdx].title}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-5">
                <span className="font-mono text-[11px] font-bold text-cyan-400">
                  {CAROUSEL_ITEMS[prevIdx].tag}
                </span>
                <p className="mt-1 font-heading text-base font-bold text-white">
                  {CAROUSEL_ITEMS[prevIdx].title}
                </p>
              </div>
            </motion.button>

            {/* Center Active 3D Spotlight Slide */}
            <div className="lg:col-span-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={CAROUSEL_ITEMS[carouselIdx].id}
                  initial={{ opacity: 0, scale: 0.94, rotateY: -8 }}
                  animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                  exit={{ opacity: 0, scale: 0.94, rotateY: 8 }}
                  transition={{ duration: 0.42, ease: LIBREAM_EASE }}
                  className="group relative overflow-hidden rounded-3xl border border-cyan-400/35 bg-[#0D1322] shadow-[0_30px_90px_-30px_rgba(6,182,212,0.4)]"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <motion.img
                      src={CAROUSEL_ITEMS[carouselIdx].image}
                      alt={CAROUSEL_ITEMS[carouselIdx].title}
                      whileHover={{ scale: 1.04 }}
                      transition={{ duration: 0.6, ease: LIBREAM_EASE }}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-wrap items-end justify-between gap-4 p-6 sm:p-8">
                    <div>
                      <span className="font-mono text-xs font-bold libream-gradient-text">
                        {CAROUSEL_ITEMS[carouselIdx].tag}
                      </span>
                      <h3 className="mt-1.5 font-heading text-2xl font-extrabold text-white sm:text-3xl">
                        {CAROUSEL_ITEMS[carouselIdx].title}
                      </h3>
                      <p className="mt-1.5 text-sm text-slate-400">
                        {CAROUSEL_ITEMS[carouselIdx].caption}
                      </p>
                    </div>
                    <Link
                      href={CAROUSEL_ITEMS[carouselIdx].href}
                      className="group/btn inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-xs font-bold text-[#060911] transition-transform hover:scale-105"
                    >
                      <span>Open</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right Angled Preview Card */}
            <motion.button
              type="button"
              onClick={() => stepCarousel(1)}
              aria-label={`View ${CAROUSEL_ITEMS[nextIdx].title}`}
              animate={{ rotateY: -16, scale: 0.9, opacity: 0.52 }}
              whileHover={{ opacity: 0.85, scale: 0.93 }}
              transition={{ type: "spring", stiffness: 260, damping: 26 }}
              className="hidden cursor-pointer overflow-hidden rounded-3xl border border-white/10 bg-[#0D1322] text-left lg:col-span-3 lg:block"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={CAROUSEL_ITEMS[nextIdx].image}
                  alt={CAROUSEL_ITEMS[nextIdx].title}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-5">
                <span className="font-mono text-[11px] font-bold text-cyan-400">
                  {CAROUSEL_ITEMS[nextIdx].tag}
                </span>
                <p className="mt-1 font-heading text-base font-bold text-white">
                  {CAROUSEL_ITEMS[nextIdx].title}
                </p>
              </div>
            </motion.button>
          </div>

          {/* Interactive Pill Dots */}
          <div className="mt-8 flex items-center justify-center gap-2">
            {CAROUSEL_ITEMS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                aria-label={`Slide ${idx + 1}: ${item.title}`}
                onClick={() => setCarouselIdx(idx)}
                className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                  idx === carouselIdx
                    ? "w-8 libream-gradient"
                    : "w-2 bg-white/20 hover:bg-white/40"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Scroll-Velocity Kinetic Marquee */}
      <KineticDarkMarquee />

      {/* 4. Awwwards Interactive Hover-Reveal Editorial Directory */}
      <section className="border-b border-white/10 bg-[#060911] py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              number="02"
              label="Hover to Preview"
              heading="Built for Speed & Real Growth"
            />
            <Link
              href="/services"
              className="group inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:border-cyan-400/60"
            >
              <span>All 10 Services</span>
              <ArrowRight className="h-3.5 w-3.5 text-cyan-400 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div
            ref={hoverListRef}
            onMouseMove={handleHoverListMove}
            onMouseLeave={() => setHoveredRowIdx(null)}
            className="relative mt-14 divide-y divide-white/10 border-y border-white/10"
          >
            {/* Floating Pointer-Tracked 3D Image Preview (Desktop) */}
            <AnimatePresence>
              {hoveredRowIdx !== null && (
                <motion.div
                  key={HOVER_SHOWCASE_ROWS[hoveredRowIdx].num}
                  initial={{ opacity: 0, scale: 0.86, rotate: -4 }}
                  animate={{ opacity: 1, scale: 1, rotate: 2 }}
                  exit={{ opacity: 0, scale: 0.86 }}
                  transition={{ duration: 0.25, ease: LIBREAM_EASE }}
                  style={{
                    x: hoverX,
                    y: hoverY,
                  }}
                  className="pointer-events-none absolute left-0 top-0 z-20 hidden w-72 overflow-hidden rounded-2xl border border-cyan-400/40 bg-[#0D1322] p-1 shadow-[0_28px_70px_-15px_rgba(0,0,0,0.9)] lg:block"
                >
                  <img
                    src={HOVER_SHOWCASE_ROWS[hoveredRowIdx].image}
                    alt=""
                    className="aspect-[16/10] w-full rounded-xl object-cover"
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {HOVER_SHOWCASE_ROWS.map((row, idx) => {
              const isRowHovered = hoveredRowIdx === idx;
              return (
                <Link
                  key={row.num}
                  href={row.href}
                  onMouseEnter={(e) => handleRowEnter(idx, e)}
                  className="group relative flex flex-col justify-between gap-3 py-8 transition-colors sm:flex-row sm:items-center sm:py-10"
                >
                  <div className="flex items-baseline gap-5">
                    <span className="font-mono text-xs font-bold text-cyan-400">
                      {row.num}
                    </span>
                    <motion.h3
                      animate={{ x: isRowHovered ? 12 : 0 }}
                      transition={{ type: "spring", stiffness: 320, damping: 24 }}
                      className={`font-heading text-2xl font-extrabold tracking-tight transition-colors sm:text-4xl ${
                        isRowHovered ? "libream-gradient-text" : "text-white"
                      }`}
                    >
                      {row.title}
                    </motion.h3>
                  </div>

                  <div className="flex items-center justify-between gap-6 sm:justify-end">
                    <span className="text-xs font-medium text-slate-400 sm:text-sm">
                      {row.meta}
                    </span>
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition-all duration-300 group-hover:border-transparent group-hover:libream-gradient group-hover:rotate-45">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Awwwards-Style Dark Photographic Dual Showcase */}
      <section className="border-b border-white/10 bg-[#080C17] py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {/* Dark Photographic Card 1: Our Lab */}
            <Reveal3D>
              <Link
                href="/our-lab"
                className="group relative flex min-h-[380px] flex-col justify-between overflow-hidden rounded-3xl border border-white/12 p-8 sm:p-10"
              >
                <img
                  src="/images/topic-lab-workspace.jpg"
                  alt="Libream in house cloud lab"
                  className="absolute inset-0 h-full w-full object-cover opacity-50 transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060911] via-[#060911]/65 to-[#060911]/25" />

                <div className="relative z-10 inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-black/40 px-3.5 py-1 text-xs font-semibold text-cyan-300 backdrop-blur-md">
                  <FlaskConical className="h-3.5 w-3.5" />
                  <span>Our Lab • Active Build</span>
                </div>

                <div className="relative z-10 mt-auto">
                  <h3 className="font-heading text-3xl font-extrabold text-white">
                    Cloud Tools Crafted Inside Libream
                  </h3>
                  <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-2.5 text-xs font-semibold text-white backdrop-blur-md transition-colors group-hover:bg-white group-hover:text-[#060911]">
                    <span>Step Inside Our Lab</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            </Reveal3D>

            {/* Dark Photographic Card 2: Use Cases */}
            <Reveal3D delay={0.08}>
              <Link
                href="/solutions"
                className="group relative flex min-h-[380px] flex-col justify-between overflow-hidden rounded-3xl border border-white/12 p-8 sm:p-10"
              >
                <img
                  src="/images/team-mobile.jpg"
                  alt="Team testing client solutions"
                  className="absolute inset-0 h-full w-full object-cover opacity-50 transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060911] via-[#060911]/65 to-[#060911]/25" />

                <div className="relative z-10 inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-black/40 px-3.5 py-1 text-xs font-semibold text-blue-300 backdrop-blur-md">
                  <span>Use Cases • Playbooks</span>
                </div>

                <div className="relative z-10 mt-auto">
                  <h3 className="font-heading text-3xl font-extrabold text-white">
                    Software &amp; Marketing Working as One
                  </h3>
                  <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-2.5 text-xs font-semibold text-white backdrop-blur-md transition-colors group-hover:bg-white group-hover:text-[#060911]">
                    <span>Explore Use Cases</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            </Reveal3D>
          </div>
        </div>
      </section>

      {/* 6. Interactive Horizontal Build Notes Carousel */}
      {recentBlogs.length > 0 && (
        <section className="bg-[#060911] py-24 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <SectionHeading
                number="03"
                label="Build Notes"
                heading="Latest Practical Guides"
              />

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => scrollBlogRail(-1)}
                  disabled={blogIdx === 0}
                  aria-label="Scroll guides left"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#0D1322] text-white transition-colors hover:border-cyan-400/60 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollBlogRail(1)}
                  disabled={blogIdx >= maxBlogIdx}
                  aria-label="Scroll guides right"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#0D1322] text-white transition-colors hover:border-cyan-400/60 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-white hover:border-cyan-400/60"
                >
                  <span>All Notes</span>
                  <ArrowRight className="h-3.5 w-3.5 text-cyan-400" />
                </Link>
              </div>
            </div>

            <div className="mt-10 overflow-hidden pb-4">
              <motion.div
                ref={blogTrackRef}
                animate={{ x: -(blogIdx * blogStepPx) }}
                transition={{ type: "spring", stiffness: 260, damping: 28 }}
                className="flex gap-6"
              >
                {recentBlogs.map((post) => (
                  <motion.article
                    key={post.slug}
                    whileHover={{ y: -6 }}
                    transition={{ type: "spring", stiffness: 300, damping: 24 }}
                    className="w-[320px] shrink-0 overflow-hidden rounded-3xl border border-white/10 bg-[#0D1322] transition-colors hover:border-cyan-400/45 sm:w-[370px]"
                  >
                    <Link
                      href={`/blog/${post.slug}`}
                      className="block aspect-[16/10] overflow-hidden border-b border-white/10"
                    >
                      <img
                        src={post.coverImage}
                        alt={post.title}
                        className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                      />
                    </Link>
                    <div className="p-6">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-cyan-400">
                          {post.category}
                        </span>
                        <span className="inline-flex items-center gap-1 text-slate-400">
                          <Clock className="h-3.5 w-3.5" />
                          {post.readTime}
                        </span>
                      </div>
                      <h3 className="mt-3 font-heading text-lg font-bold leading-snug text-white">
                        <Link
                          href={`/blog/${post.slug}`}
                          className="hover:text-cyan-300"
                        >
                          {post.title}
                        </Link>
                      </h3>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="group/r mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-white"
                      >
                        <span>Read Note</span>
                        <ArrowRight className="h-3.5 w-3.5 text-cyan-400 transition-transform group-hover/r:translate-x-1" />
                      </Link>
                    </div>
                  </motion.article>
                ))}
              </motion.div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
