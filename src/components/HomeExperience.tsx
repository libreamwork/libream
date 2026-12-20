"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  FlaskConical,
  Mail,
  MapPin,
  Phone,
  QrCode,
  RefreshCw,
} from "lucide-react";
import {
  HOME_CONTENT,
  SERVICES_CONTENT,
  SITE_META,
  SOLUTIONS_CONTENT,
  WHY_US_CONTENT,
} from "@/data/libream";
import type { BlogPostMeta } from "@/lib/blogs";
import { LIBREAM_EASE } from "@/components/MotionPrimitives";
import { MagneticWrapper } from "./MagneticButton";

const HeroThreeScene = dynamic(
  () => import("./HeroThreeScene").then((m) => m.HeroThreeScene),
  { ssr: false }
);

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

const HOME_FAQS = [
  {
    q: "How quickly can we kick off a new website, app, or campaign?",
    a: "Most projects start within 3–5 business days after we align on scope, timeline, and goals. You receive a live preview link every week.",
  },
  {
    q: "Do we own the code, designs, and ad accounts after launch?",
    a: "Yes — 100%. Every line of code, Figma file, domain, Google Analytics property, and Meta/Google ad account stays under your ownership.",
  },
  {
    q: "Can we hire Libream for just software or just growth marketing?",
    a: "Absolutely. Many teams start with one priority—like a fast MVP, landing page, or paid ads setup—and expand when they see results.",
  },
  {
    q: "How do you report progress and return on ad spend?",
    a: "In plain English. Weekly staging links for software builds and a concise 1-page monthly report tying clicks directly to calls, leads, and revenue.",
  },
];

/**
 * Reusable 3D tilt card with spring physics.
 */
function TiltCard3D({
  children,
  className = "",
  intensity = 8,
}: {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const smoothRx = useSpring(rx, { stiffness: 260, damping: 24 });
  const smoothRy = useSpring(ry, { stiffness: 260, damping: 24 });

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rx.set(-py * intensity);
    ry.set(px * intensity);
  }

  function onLeave() {
    rx.set(0);
    ry.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{
        rotateX: smoothRx,
        rotateY: smoothRy,
        transformPerspective: 1100,
        transformStyle: "preserve-3d",
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Unified FOLLOW.ART-inspired interactive Studio Card (Approach chip removed).
 */
function LibreamPracticeCard() {
  const [flipped, setFlipped] = useState(false);
  const [copied, setCopied] = useState(false);

  async function copyEmail(e: React.MouseEvent) {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(SITE_META.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard errors
    }
  }

  return (
    <TiltCard3D intensity={10} className="mx-auto w-full max-w-[920px]">
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="perspective-1200"
      >
        <motion.div
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ type: "spring", stiffness: 165, damping: 21 }}
          onClick={() => setFlipped((v) => !v)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setFlipped((v) => !v);
            }
          }}
          aria-label="Libream interactive studio card — click to flip"
          className="relative min-h-[340px] w-full cursor-pointer select-none preserve-3d sm:min-h-[320px]"
        >
          {/* FRONT FACE */}
          <div className="backface-hidden absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[32px] border border-[#E8DFD5] bg-white p-6 shadow-[0_32px_80px_-34px_rgba(31,26,23,0.18)] sm:p-9">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#D95D39]/12 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-16 h-60 w-60 rounded-full bg-[#E8DFD5]/60 blur-3xl"
            />

            <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#E8DFD5] pb-5">
              <div className="flex items-center gap-3.5">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#E8DFD5] bg-[#F9F6F0] p-2 shadow-sm">
                  <img
                    src={SITE_META.iconSrc}
                    alt="Libream mark"
                    className="h-full w-full object-contain"
                  />
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-heading text-lg font-extrabold text-[#1F1A17]">
                      {SITE_META.name}
                    </p>
                    <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono-label text-[10px] font-semibold uppercase tracking-wider text-emerald-800">
                      Available
                    </span>
                  </div>
                  <p className="font-mono-label text-[11px] text-[#1F1A17]/60">
                    {SITE_META.location}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#E8DFD5] bg-[#F9F6F0] px-3.5 py-1.5 font-mono-label text-[11px] font-medium text-[#1F1A17] transition-colors hover:border-[#D95D39]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-700" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#D95D39]" />
                      <span>{SITE_META.email}</span>
                    </>
                  )}
                </button>
                <span className="hidden h-9 w-9 items-center justify-center rounded-full border border-[#E8DFD5] bg-white text-[#1F1A17]/60 sm:inline-flex">
                  <QrCode className="h-4 w-4" />
                </span>
              </div>
            </div>

            <div className="relative z-10 my-auto grid items-center gap-6 py-5 md:grid-cols-12">
              <div className="md:col-span-7">
                <p className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D95D39]">
                  Studio Card // Everything in One Place
                </p>
                <p className="mt-2 text-base font-medium leading-relaxed text-[#1F1A17] sm:text-lg">
                  {SITE_META.tagline}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2 rounded-2xl border border-[#E8DFD5] bg-[#F9F6F0] p-3.5 text-center md:col-span-5">
                <div>
                  <p className="font-heading text-xl font-extrabold text-[#1F1A17]">
                    {SERVICES_CONTENT.items.length}
                  </p>
                  <p className="font-mono-label text-[10px] uppercase text-[#1F1A17]/60">
                    Services
                  </p>
                </div>
                <div className="border-x border-[#E8DFD5] px-1">
                  <p className="font-heading text-xl font-extrabold text-[#D95D39]">
                    24h
                  </p>
                  <p className="font-mono-label text-[10px] uppercase text-[#1F1A17]/60">
                    Reply
                  </p>
                </div>
                <div>
                  <p className="font-heading text-xl font-extrabold text-[#1F1A17]">
                    1
                  </p>
                  <p className="font-mono-label text-[10px] uppercase text-[#1F1A17]/60">
                    Studio
                  </p>
                </div>
              </div>
            </div>

            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-t border-[#E8DFD5] pt-4">
              <div className="flex flex-wrap items-center gap-2">
                {[
                  { label: "Services", href: "/services" },
                  { label: "Our Lab", href: "/our-lab" },
                  { label: "Use Cases", href: "/solutions" },
                  { label: "Build Notes", href: "/blog" },
                  { label: "Contact", href: "/contact" },
                ].map((chip) => (
                  <Link
                    key={chip.href}
                    href={chip.href}
                    prefetch={true}
                    onClick={(e) => e.stopPropagation()}
                    className="rounded-full border border-[#E8DFD5] bg-[#F9F6F0] px-3 py-1 text-xs font-semibold text-[#1F1A17] transition-colors hover:border-[#D95D39] hover:bg-[#D95D39] hover:text-white"
                  >
                    {chip.label}
                  </Link>
                ))}
              </div>
              <span className="inline-flex items-center gap-1.5 font-mono-label text-[11px] text-[#1F1A17]/60">
                <RefreshCw className="h-3.5 w-3.5 text-[#D95D39]" />
                Flip card
              </span>
            </div>
          </div>

          {/* BACK FACE — Espresso Ink Direct Pass */}
          <div
            style={{ transform: "rotateY(180deg)" }}
            className="backface-hidden absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[32px] border border-[#1F1A17] bg-[#1F1A17] p-6 text-[#F9F6F0] shadow-[0_32px_80px_-30px_rgba(31,26,23,0.45)] sm:p-9"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#D95D39]/28 blur-3xl"
            />
            <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-4">
              <span className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D95D39]">
                Libream // Direct Contact Pass
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 font-mono-label text-[10px] text-[#F9F6F0]">
                <RefreshCw className="h-3 w-3" />
                Flip back
              </span>
            </div>

            <div className="relative z-10 my-auto grid gap-4 py-4 sm:grid-cols-3">
              <a
                href={`mailto:${SITE_META.email}`}
                onClick={(e) => e.stopPropagation()}
                className="flex flex-col justify-between rounded-2xl border border-white/12 bg-white/[0.06] p-4 transition-colors hover:border-[#D95D39]"
              >
                <Mail className="h-5 w-5 text-[#D95D39]" />
                <div className="mt-4">
                  <p className="font-mono-label text-[10px] uppercase text-[#E8DFD5]/60">
                    Email
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-white">
                    {SITE_META.email}
                  </p>
                </div>
              </a>

              {SITE_META.phones.map((phone) => (
                <a
                  key={phone.href}
                  href={`tel:${phone.href}`}
                  onClick={(e) => e.stopPropagation()}
                  className="flex flex-col justify-between rounded-2xl border border-white/12 bg-white/[0.06] p-4 transition-colors hover:border-[#D95D39]"
                >
                  <Phone className="h-5 w-5 text-[#D95D39]" />
                  <div className="mt-4">
                    <p className="font-mono-label text-[10px] uppercase text-[#E8DFD5]/60">
                      Phone
                    </p>
                    <p className="mt-0.5 font-mono-label text-sm font-semibold text-white">
                      {phone.display}
                    </p>
                  </div>
                </a>
              ))}
            </div>

            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-xs text-[#E8DFD5]/80">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#D95D39]" />
                {SITE_META.location}
              </span>
              <Link
                href="/contact"
                prefetch={true}
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#D95D39] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#B84727]"
              >
                <span>{HOME_CONTENT.hero.primaryCta.label}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </TiltCard3D>
  );
}

export function HomeExperience({ recentBlogs }: { recentBlogs: BlogPostMeta[] }) {
  const [serviceFilter, setServiceFilter] = useState<
    "All" | "Software & Apps" | "Growth & Marketing"
  >("All");
  const [deckIdx, setDeckIdx] = useState(0);
  const [deckPaused, setDeckPaused] = useState(false);

  const [studioTab, setStudioTab] = useState(0);

  const [blogIdx, setBlogIdx] = useState(0);
  const [blogPaused, setBlogPaused] = useState(false);
  const [blogStepPx, setBlogStepPx] = useState(394);
  const blogTrackRef = useRef<HTMLDivElement | null>(null);

  const [hoveredRowIdx, setHoveredRowIdx] = useState<number | null>(null);
  const hoverListRef = useRef<HTMLDivElement | null>(null);
  const rawHoverX = useMotionValue(560);
  const rawHoverY = useMotionValue(80);
  const hoverX = useSpring(rawHoverX, { stiffness: 260, damping: 26 });
  const hoverY = useSpring(rawHoverY, { stiffness: 260, damping: 26 });

  function updateHoverCoords(
    clientX: number,
    clientY: number,
    immediate = false
  ) {
    if (!hoverListRef.current) return;
    const rect = hoverListRef.current.getBoundingClientRect();
    const cardWidth = 280;
    const cardHeight = 180;
    const minLeft = Math.min(
      Math.max(360, rect.width * 0.46),
      Math.max(0, rect.width - cardWidth - 16)
    );
    const maxLeft = Math.max(minLeft, rect.width - cardWidth - 24);
    const clampedLeft = Math.min(
      Math.max(clientX - rect.left - cardWidth / 2, minLeft),
      maxLeft
    );
    const clampedTop = Math.min(
      Math.max(clientY - rect.top - cardHeight / 2, 12),
      Math.max(12, rect.height - cardHeight - 12)
    );
    rawHoverX.set(clampedLeft);
    rawHoverY.set(clampedTop);
    if (immediate) {
      hoverX.jump(clampedLeft);
      hoverY.jump(clampedTop);
    }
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
    updateHoverCoords(
      e.clientX > 0 ? e.clientX : listRect.left + listRect.width * 0.65,
      rowRect.top + rowRect.height / 2,
      wasNull
    );
  }

  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const filteredServices =
    serviceFilter === "All"
      ? SERVICES_CONTENT.items
      : SERVICES_CONTENT.items.filter((s) => s.group === serviceFilter);

  const safeDeckIdx = deckIdx % filteredServices.length;
  const activeService = filteredServices[safeDeckIdx];
  const prevService =
    filteredServices[
      (safeDeckIdx - 1 + filteredServices.length) % filteredServices.length
    ];
  const nextService =
    filteredServices[(safeDeckIdx + 1) % filteredServices.length];

  // 2-second continuous auto-looping Services Arc Carousel
  useEffect(() => {
    const timer = window.setInterval(() => {
      setDeckIdx((prev) => (prev + 1) % filteredServices.length);
    }, 2000);
    return () => window.clearInterval(timer);
  }, [filteredServices.length]);

  // 2-second continuous auto-looping Build Notes carousel
  const maxBlogIdx = Math.max(0, recentBlogs.length - 1);
  useEffect(() => {
    if (recentBlogs.length <= 1) return;
    const timer = window.setInterval(() => {
      const firstCard = blogTrackRef.current?.firstElementChild as HTMLElement | null;
      if (firstCard) setBlogStepPx(firstCard.offsetWidth + 24);
      setBlogIdx((prev) => (prev >= maxBlogIdx ? 0 : prev + 1));
    }, 2000);
    return () => window.clearInterval(timer);
  }, [recentBlogs.length, maxBlogIdx]);

  function stepDeck(delta: number) {
    setDeckIdx(
      (prev) =>
        (prev + delta + filteredServices.length) % filteredServices.length
    );
  }

  function handleFilterChange(
    next: "All" | "Software & Apps" | "Growth & Marketing"
  ) {
    setServiceFilter(next);
    setDeckIdx(0);
  }

  function scrollBlogRail(dir: number) {
    const firstCard = blogTrackRef.current?.firstElementChild as HTMLElement | null;
    if (firstCard) setBlogStepPx(firstCard.offsetWidth + 24);
    setBlogIdx((prev) => {
      const next = prev + dir;
      if (next < 0) return maxBlogIdx;
      if (next > maxBlogIdx) return 0;
      return next;
    });
  }

  return (
    <div className="bg-[#F9F6F0] text-[#1F1A17]">
      {/* ============================================================
          1. TERRACOTTA & CREAM HERO + VIDEO SHOWREEL + 3D PRISMS + CARD
          ============================================================ */}
      <section
        aria-label="Libream hero showcase"
        className="relative flex min-h-[calc(100vh-76px)] items-center overflow-hidden border-b border-[#E8DFD5] bg-[#F9F6F0] py-20 sm:py-24"
      >
        {/* Winning Terracotta & Cream Architectural Curtain-Reveal Video — higher contrast & rich tone */}
        <video
          src={HOME_CONTENT.hero.videoSrc}
          autoPlay
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full scale-[1.22] origin-[30%_30%] object-cover opacity-100 brightness-[0.88] contrast-[1.18] saturate-[1.24]"
        />

        <div className="relative z-20 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 1.75, ease: LIBREAM_EASE }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E8DFD5] bg-white/90 px-4 py-1.5 shadow-sm backdrop-blur-md"
            >
              <span className="h-2 w-2 rounded-full bg-[#C85332]" />
              <span className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1F1A17]">
                {SERVICES_CONTENT.eyebrow} • One Studio Card
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24, rotateX: 16 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              style={{ transformPerspective: 1000 }}
              transition={{ duration: 0.6, delay: 1.85, ease: LIBREAM_EASE }}
              className="font-heading text-5xl font-extrabold leading-[1.02] tracking-[-0.035em] text-[#1F1A17] drop-shadow-[0_2px_14px_rgba(249,246,240,0.85)] sm:text-6xl lg:text-[4.75rem]"
            >
              {HOME_CONTENT.hero.line1}
              <br />
              <span className="libream-gradient-text">
                {HOME_CONTENT.hero.line2}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 2.0, ease: LIBREAM_EASE }}
              className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#1F1A17]/80 sm:text-lg"
            >
              {HOME_CONTENT.hero.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 2.12, ease: LIBREAM_EASE }}
              className="mt-8 flex flex-wrap items-center justify-center gap-3.5"
            >
              <MagneticWrapper strength={0.22}>
                <Link
                  href={HOME_CONTENT.hero.primaryCta.href}
                  prefetch={true}
                  className="group inline-flex items-center gap-2 rounded-full bg-[#C85332] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#9E3B1E] active:scale-[0.98]"
                >
                  <span>{HOME_CONTENT.hero.primaryCta.label}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </MagneticWrapper>

              <MagneticWrapper strength={0.18}>
                <Link
                  href={HOME_CONTENT.hero.secondaryCta.href}
                  prefetch={true}
                  className="inline-flex items-center gap-2 rounded-full border border-[#E8DFD5] bg-white px-7 py-3.5 text-sm font-semibold text-[#1F1A17] shadow-sm transition-colors hover:border-[#1F1A17] hover:bg-[#1F1A17] hover:text-[#F9F6F0]"
                >
                  <span>{HOME_CONTENT.hero.secondaryCta.label}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </MagneticWrapper>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============================================================
          2. 3D PERSPECTIVE SERVICES DECK (AUTO-MOVES EVERY 2 SECONDS)
          ============================================================ */}
      <section
        onMouseEnter={() => setDeckPaused(true)}
        onMouseLeave={() => setDeckPaused(false)}
        className="overflow-hidden border-b border-[#E8DFD5] bg-white py-24 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.16em] text-[#D95D39]">
                01 — {SERVICES_CONTENT.eyebrow}
              </p>
              <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-[#1F1A17] sm:text-5xl">
                {SERVICES_CONTENT.heading}
              </h2>
              <p className="mt-2 text-sm text-[#1F1A17]/70 sm:text-base">
                {SERVICES_CONTENT.subheading}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div
                role="tablist"
                aria-label="Filter services"
                className="inline-flex rounded-full border border-[#E8DFD5] bg-[#F9F6F0] p-1"
              >
                {(["All", "Software & Apps", "Growth & Marketing"] as const).map(
                  (tab) => {
                    const active = serviceFilter === tab;
                    return (
                      <button
                        key={tab}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => handleFilterChange(tab)}
                        className={`relative cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                          active
                            ? "text-white"
                            : "text-[#1F1A17]/70 hover:text-[#1F1A17]"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="serviceDeckFilter"
                            transition={{
                              type: "spring",
                              stiffness: 700,
                              damping: 42,
                            }}
                            className="absolute inset-0 rounded-full bg-[#1F1A17]"
                          />
                        )}
                        <span className="relative z-10">
                          {tab === "Software & Apps"
                            ? "Software"
                            : tab === "Growth & Marketing"
                            ? "Growth"
                            : "All (10)"}
                        </span>
                      </button>
                    );
                  }
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepDeck(-1)}
                  aria-label="Previous service"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E8DFD5] bg-[#F9F6F0] text-[#1F1A17] transition-colors hover:border-[#D95D39]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => stepDeck(1)}
                  aria-label="Next service"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E8DFD5] bg-[#F9F6F0] text-[#1F1A17] transition-colors hover:border-[#D95D39]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Concave 3D Curved Cylindrical Arc Carousel (glides smoothly right-to-left every 2s) */}
          <div
            style={{ perspective: 1300 }}
            className="relative mt-14 flex h-[340px] w-full items-center justify-center overflow-hidden sm:h-[390px]"
          >
            {filteredServices.map((svc, idx) => {
              const total = filteredServices.length;
              // Compute shortest signed circular distance from active center (-floor(N/2) .. +floor(N/2))
              let offset = idx - safeDeckIdx;
              if (offset > total / 2) offset -= total;
              if (offset < -total / 2) offset += total;

              const abs = Math.abs(offset);
              const isVisible = abs <= 3;

              // Concave arc curve: outer cards sweep taller & tilt inward toward center
              const scale =
                abs === 0 ? 0.9 : abs === 1 ? 0.97 : abs === 2 ? 1.07 : 1.16;
              const rotateY =
                offset === 0 ? 0 : offset < 0 ? 10 + abs * 7 : -(10 + abs * 7);
              const xSpacing =
                offset === 0
                  ? 0
                  : offset * (abs === 1 ? 182 : abs === 2 ? 190 : 196);
              const zDepth = abs * 36;
              const yOffset = abs === 0 ? 8 : abs === 1 ? 4 : -2;

              return (
                <motion.button
                  key={svc.id}
                  type="button"
                  onClick={() => setDeckIdx(idx)}
                  animate={{
                    x: xSpacing,
                    y: yOffset,
                    scale: isVisible ? scale : 0.7,
                    rotateY,
                    z: isVisible ? zDepth : -120,
                    opacity: !isVisible ? 0 : abs === 3 ? 0.86 : 1,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 170,
                    damping: 26,
                    mass: 0.9,
                  }}
                  style={{
                    transformStyle: "preserve-3d",
                    zIndex: isVisible ? 10 + abs : 0,
                    pointerEvents: isVisible ? "auto" : "none",
                  }}
                  aria-label={svc.title}
                  className={`group absolute h-[240px] w-[160px] shrink-0 cursor-pointer overflow-hidden rounded-[22px] border border-[#E8DFD5] bg-white shadow-[0_18px_40px_-20px_rgba(31,26,23,0.28)] sm:h-[280px] sm:w-[178px] ${
                    abs === 0
                      ? "ring-2 ring-[#C85332]/75"
                      : "hover:border-[#C85332]"
                  }`}
                >
                  <img
                    src={svc.image}
                    alt={svc.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1F1A17]/82 via-[#1F1A17]/30 to-transparent p-3.5 text-left">
                    <span className="block font-mono-label text-[9px] font-bold uppercase tracking-wider text-[#F9F6F0]/85">
                      {svc.number}
                    </span>
                    <p className="mt-0.5 line-clamp-2 font-heading text-xs font-bold leading-tight text-white">
                      {svc.title}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Active Service Caption + Dashed-Ring Tactile Terracotta Pill */}
          <div className="mt-8 flex flex-col items-center text-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="max-w-lg"
              >
                <p className="font-mono-label text-[11px] font-bold uppercase tracking-[0.14em] text-[#C85332]">
                  {activeService.number} • {activeService.group} •{" "}
                  {activeService.typicalTimeline}
                </p>
                <h3 className="mt-1 font-heading text-2xl font-extrabold text-[#1F1A17] sm:text-3xl">
                  {activeService.title}
                </h3>
                <p className="mt-1.5 text-sm text-[#5C2E1E]/80">
                  {activeService.summary}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-6 rounded-full border border-dashed border-[#C85332]/50 p-1.5">
              <Link
                href={`/services?selected=${activeService.id}`}
                prefetch={true}
                className="inline-flex items-center gap-2 rounded-full bg-[#C85332] px-7 py-2.5 text-sm font-semibold text-white transition-transform duration-150 hover:scale-[1.03] hover:bg-[#9E3B1E]"
              >
                <span>Explore Service</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Slim 2s Progress Bar */}
          <div className="mt-7 h-[3px] w-full overflow-hidden rounded-full bg-[#E8DFD5]">
            <motion.div
              className="h-full rounded-full bg-[#C85332]"
              animate={{
                width: `${((safeDeckIdx + 1) / filteredServices.length) * 100}%`,
              }}
              transition={{ duration: 0.35, ease: LIBREAM_EASE }}
            />
          </div>

          <div className="mt-8 flex items-center justify-center gap-2">
            {filteredServices.map((svc, idx) => (
              <button
                key={svc.id}
                type="button"
                aria-label={`Select ${svc.title}`}
                onClick={() => setDeckIdx(idx)}
                className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                  idx === safeDeckIdx
                    ? "w-8 bg-[#D95D39]"
                    : "w-2 bg-[#E8DFD5] hover:bg-[#1F1A17]/30"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          2B. HOVER-TO-PREVIEW SERVICES DIRECTORY (FLOATING IMAGE POPUP)
          ============================================================ */}
      <section className="border-b border-[#E8DFD5] bg-[#F9F6F0] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.16em] text-[#C85332]">
                Hover to Preview
              </p>
              <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-[#1F1A17] sm:text-4xl">
                Built for Speed &amp; Real Growth
              </h2>
            </div>
            <Link
              href="/services"
              prefetch={true}
              className="group inline-flex w-fit items-center gap-2 rounded-full border border-[#E8DFD5] bg-white px-5 py-2.5 text-xs font-semibold text-[#1F1A17] transition-colors hover:border-[#C85332] hover:text-[#C85332]"
            >
              <span>All 10 Services</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#C85332] transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div
            ref={hoverListRef}
            onMouseMove={(e) => updateHoverCoords(e.clientX, e.clientY, false)}
            onMouseLeave={() => setHoveredRowIdx(null)}
            className="relative mt-10 divide-y divide-[#E8DFD5] border-y border-[#E8DFD5]"
          >
            {/* Floating Pointer-Tracked Preview Image (Desktop) */}
            <AnimatePresence>
              {hoveredRowIdx !== null && (
                <motion.div
                  key={HOVER_SHOWCASE_ROWS[hoveredRowIdx].num}
                  initial={{ opacity: 0, scale: 0.86, rotate: -4 }}
                  animate={{ opacity: 1, scale: 1, rotate: 2 }}
                  exit={{ opacity: 0, scale: 0.86 }}
                  transition={{ duration: 0.18, ease: LIBREAM_EASE }}
                  style={{ x: hoverX, y: hoverY }}
                  className="pointer-events-none absolute left-0 top-0 z-20 hidden w-[280px] overflow-hidden rounded-2xl border border-[#C85332]/40 bg-white p-1.5 shadow-[0_24px_60px_-18px_rgba(31,26,23,0.3)] lg:block"
                >
                  <img
                    src={HOVER_SHOWCASE_ROWS[hoveredRowIdx].image}
                    alt={HOVER_SHOWCASE_ROWS[hoveredRowIdx].title}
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
                  prefetch={true}
                  onMouseEnter={(e) => handleRowEnter(idx, e)}
                  className="group relative flex flex-col justify-between gap-3 py-7 transition-colors sm:flex-row sm:items-center sm:py-8"
                >
                  <div className="flex items-baseline gap-5">
                    <span className="font-mono-label text-xs font-bold text-[#C85332]">
                      {row.num}
                    </span>
                    <motion.h3
                      animate={{ x: isRowHovered ? 12 : 0 }}
                      transition={{ type: "spring", stiffness: 360, damping: 26 }}
                      className={`font-heading text-2xl font-extrabold tracking-tight transition-colors sm:text-4xl ${
                        isRowHovered ? "text-[#C85332]" : "text-[#1F1A17]"
                      }`}
                    >
                      {row.title}
                    </motion.h3>
                  </div>

                  <div className="flex items-center justify-between gap-6 sm:justify-end">
                    <span className="text-xs font-medium text-[#5C2E1E]/75 sm:text-sm">
                      {row.meta}
                    </span>
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E8DFD5] bg-white text-[#1F1A17] transition-all duration-200 group-hover:rotate-45 group-hover:border-transparent group-hover:bg-[#C85332] group-hover:text-white">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================
          3. 4-STEP GROWTH LOOP (3D TILT CARDS)
          ============================================================ */}
      <section className="border-b border-[#E8DFD5] bg-[#F9F6F0] py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.16em] text-[#D95D39]">
              02 — How It Connects
            </p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-[#1F1A17] sm:text-5xl">
              Build. Attract. Convert. Measure.
            </h2>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {HOME_CONTENT.growthLoop.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 28, rotateX: 12 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true, amount: "some" }}
                style={{ transformPerspective: 1000 }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: LIBREAM_EASE }}
              >
                <TiltCard3D intensity={10} className="h-full">
                  <div className="group flex h-full flex-col justify-between rounded-[28px] border border-[#E8DFD5] bg-white p-6 shadow-sm transition-shadow duration-200 hover:border-[#D95D39] hover:shadow-[0_24px_50px_-24px_rgba(217,93,57,0.3)]">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-mono-label text-xs font-bold text-[#D95D39]">
                          {item.step}
                        </span>
                        <span className="rounded-full border border-[#E8DFD5] bg-[#F9F6F0] px-2.5 py-0.5 text-[11px] font-medium text-[#1F1A17]/75">
                          {item.short}
                        </span>
                      </div>
                      <h3 className="mt-5 font-heading text-2xl font-extrabold text-[#1F1A17]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#1F1A17]/75">
                        {item.summary}
                      </p>
                      <ul className="mt-5 space-y-2 text-xs text-[#1F1A17]/75">
                        {item.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-2">
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D95D39]" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link
                      href={item.href}
                      prefetch={true}
                      className="mt-6 inline-flex items-center gap-1.5 border-t border-[#E8DFD5] pt-4 text-xs font-semibold text-[#1F1A17] transition-colors group-hover:text-[#D95D39]"
                    >
                      <span>{item.cta}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </TiltCard3D>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          4. WHY TEAMS BUILD WITH LIBREAM (ADDED RICH CONTENT + 3D MOTION)
          ============================================================ */}
      <section className="border-b border-[#E8DFD5] bg-white py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:sticky lg:top-24 lg:col-span-5">
              <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.16em] text-[#D95D39]">
                03 — Why Libream
              </p>
              <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-[#1F1A17] sm:text-5xl">
                {WHY_US_CONTENT.heading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#1F1A17]/75">
                {WHY_US_CONTENT.subheading}
              </p>
              <div className="mt-8 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-[#E8DFD5] bg-[#F9F6F0] p-4">
                  <p className="font-heading text-3xl font-extrabold text-[#D95D39]">
                    Weekly
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#1F1A17]/70">
                    Live preview links
                  </p>
                </div>
                <div className="rounded-2xl border border-[#E8DFD5] bg-[#F9F6F0] p-4">
                  <p className="font-heading text-3xl font-extrabold text-[#1F1A17]">
                    100%
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#1F1A17]/70">
                    Your code &amp; data
                  </p>
                </div>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              {WHY_US_CONTENT.pillars.map((pillar, idx) => (
                <motion.div
                  key={pillar.id}
                  initial={{ opacity: 0, y: 24, rotateY: idx % 2 === 0 ? -8 : 8 }}
                  whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  style={{ transformPerspective: 1100 }}
                  transition={{ duration: 0.5, delay: idx * 0.08, ease: LIBREAM_EASE }}
                >
                  <TiltCard3D intensity={9} className="h-full">
                    <div className="h-full rounded-[28px] border border-[#E8DFD5] bg-[#F9F6F0] p-7 transition-colors hover:border-[#D95D39] hover:bg-white">
                      <span className="font-mono-label text-xs font-bold text-[#D95D39]">
                        {pillar.number}
                      </span>
                      <h3 className="mt-4 font-heading text-xl font-extrabold text-[#1F1A17]">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#1F1A17]/75">
                        {pillar.summary}
                      </p>
                    </div>
                  </TiltCard3D>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          5. TABBED STUDIO DECK (UNIFIED CARD)
          ============================================================ */}
      <section className="border-b border-[#E8DFD5] bg-[#F9F6F0] py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.16em] text-[#D95D39]">
                04 — Inside Libream
              </p>
              <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-[#1F1A17] sm:text-5xl">
                Built &amp; Grown Under One Roof
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Studio deck tabs"
              className="inline-flex rounded-full border border-[#E8DFD5] bg-white p-1"
            >
              {HOME_CONTENT.studioDeck.map((slide, idx) => {
                const active = studioTab === idx;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setStudioTab(idx)}
                    className={`relative cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                      active
                        ? "text-white"
                        : "text-[#1F1A17]/70 hover:text-[#1F1A17]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="studioDeckActivePill"
                        transition={{
                          type: "spring",
                          stiffness: 700,
                          damping: 42,
                        }}
                        className="absolute inset-0 rounded-full bg-[#D95D39]"
                      />
                    )}
                    <span className="relative z-10">{slide.tab}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={HOME_CONTENT.studioDeck[studioTab].id}
              initial={{ opacity: 0, y: 14, rotateX: 6 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              exit={{ opacity: 0, y: -10, rotateX: -4 }}
              style={{ transformPerspective: 1200 }}
              transition={{ duration: 0.28, ease: LIBREAM_EASE }}
              className="mt-10 grid overflow-hidden rounded-[32px] border border-[#E8DFD5] bg-white shadow-[0_24px_60px_-28px_rgba(31,26,23,0.16)] lg:grid-cols-12"
            >
              <div className="aspect-[16/10] overflow-hidden lg:col-span-6 lg:aspect-auto">
                <img
                  src={HOME_CONTENT.studioDeck[studioTab].image}
                  alt={HOME_CONTENT.studioDeck[studioTab].imageAlt}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-col justify-center p-8 sm:p-12 lg:col-span-6">
                <span className="font-mono-label text-xs font-bold uppercase tracking-[0.14em] text-[#D95D39]">
                  {HOME_CONTENT.studioDeck[studioTab].tab}
                </span>
                <h3 className="mt-2 font-heading text-3xl font-extrabold text-[#1F1A17]">
                  {HOME_CONTENT.studioDeck[studioTab].title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#1F1A17]/75">
                  {HOME_CONTENT.studioDeck[studioTab].description}
                </p>
                <ul className="mt-6 space-y-3">
                  {HOME_CONTENT.studioDeck[studioTab].points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-center gap-3 rounded-2xl border border-[#E8DFD5] bg-[#F9F6F0] px-4 py-3 text-sm font-medium text-[#1F1A17]"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#D95D39] text-white">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ============================================================
          6. DUAL PORTAL CARDS (OPACITY REMOVED — CRISP FULL PHOTOS!)
          ============================================================ */}
      <section className="border-b border-[#E8DFD5] bg-white py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 24, rotateY: -6 }}
              whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
              viewport={{ once: true, amount: "some" }}
              style={{ transformPerspective: 1100 }}
              transition={{ duration: 0.55, ease: LIBREAM_EASE }}
            >
              <Link
                href="/our-lab"
                prefetch={true}
                className="group relative flex min-h-[380px] flex-col justify-between overflow-hidden rounded-[32px] border border-[#E8DFD5] p-8 shadow-[0_22px_55px_-28px_rgba(31,26,23,0.22)] sm:p-10"
              >
                <img
                  src="/images/topic-lab-workspace.jpg"
                  alt="Libream in house cloud lab"
                  className="absolute inset-0 h-full w-full object-cover opacity-100 transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#1F1A17]/80 via-[#1F1A17]/30 to-transparent" />

                <div className="relative z-10 inline-flex w-fit items-center gap-2 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-[#1F1A17] shadow-sm">
                  <FlaskConical className="h-3.5 w-3.5 text-[#D95D39]" />
                  <span>Our Lab • Active Build</span>
                </div>

                <div className="relative z-10 mt-auto">
                  <h3 className="font-heading text-3xl font-extrabold text-white drop-shadow-sm">
                    Cloud Tools Crafted Inside Libream
                  </h3>
                  <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#D95D39] px-5 py-2.5 text-xs font-semibold text-white transition-transform group-hover:scale-105 group-hover:bg-[#B84727]">
                    <span>Step Inside Our Lab</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24, rotateY: 6 }}
              whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
              viewport={{ once: true, amount: "some" }}
              style={{ transformPerspective: 1100 }}
              transition={{ duration: 0.55, delay: 0.08, ease: LIBREAM_EASE }}
            >
              <Link
                href="/solutions"
                prefetch={true}
                className="group relative flex min-h-[380px] flex-col justify-between overflow-hidden rounded-[32px] border border-[#E8DFD5] p-8 shadow-[0_22px_55px_-28px_rgba(31,26,23,0.22)] sm:p-10"
              >
                <img
                  src="/images/team-mobile.jpg"
                  alt="Team testing client solutions"
                  className="absolute inset-0 h-full w-full object-cover opacity-100 transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#1F1A17]/80 via-[#1F1A17]/30 to-transparent" />

                <div className="relative z-10 inline-flex w-fit items-center gap-2 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-[#1F1A17] shadow-sm">
                  <span>Use Cases • Playbooks</span>
                </div>

                <div className="relative z-10 mt-auto">
                  <h3 className="font-heading text-3xl font-extrabold text-white drop-shadow-sm">
                    Software &amp; Marketing Working as One
                  </h3>
                  <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#D95D39] px-5 py-2.5 text-xs font-semibold text-white transition-transform group-hover:scale-105 group-hover:bg-[#B84727]">
                    <span>Explore Use Cases</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============================================================
          7. REAL BUSINESS PLAYBOOKS (ADDED CONTENT)
          ============================================================ */}
      <section className="border-b border-[#E8DFD5] bg-[#F9F6F0] py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.16em] text-[#D95D39]">
                05 — {SOLUTIONS_CONTENT.eyebrow}
              </p>
              <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-[#1F1A17] sm:text-5xl">
                {SOLUTIONS_CONTENT.heading}
              </h2>
            </div>
            <Link
              href="/solutions"
              prefetch={true}
              className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#E8DFD5] bg-white px-5 py-2.5 text-xs font-semibold text-[#1F1A17] hover:border-[#D95D39]"
            >
              <span>All Playbooks</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#D95D39]" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {SOLUTIONS_CONTENT.playbooks.map((pb, idx) => (
              <motion.div
                key={pb.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: LIBREAM_EASE }}
              >
                <TiltCard3D intensity={8} className="h-full">
                  <div className="flex h-full flex-col overflow-hidden rounded-[28px] border border-[#E8DFD5] bg-white shadow-sm">
                    <div className="aspect-[16/10] overflow-hidden">
                      <img
                        src={pb.image}
                        alt={pb.imageAlt}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <span className="font-mono-label text-[11px] font-bold uppercase tracking-wider text-[#D95D39]">
                        {pb.tag}
                      </span>
                      <h3 className="mt-2 font-heading text-xl font-extrabold text-[#1F1A17]">
                        {pb.title}
                      </h3>
                      <div className="mt-4 space-y-2 text-xs text-[#1F1A17]/75">
                        {[...pb.whatWeBuild, ...pb.howWeGrowIt].map((line) => (
                          <p key={line} className="flex items-start gap-2">
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D95D39]" />
                            <span>{line}</span>
                          </p>
                        ))}
                      </div>
                      <Link
                        href="/contact"
                        prefetch={true}
                        className="mt-auto inline-flex items-center gap-1.5 border-t border-[#E8DFD5] pt-4 text-xs font-semibold text-[#1F1A17] hover:text-[#D95D39]"
                      >
                        <span>Start with {pb.recommendedService}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </TiltCard3D>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          8. BUILD NOTES CAROUSEL (AUTO-MOVES EVERY 2 SECONDS)
          ============================================================ */}
      {recentBlogs.length > 0 && (
        <section
          onMouseEnter={() => setBlogPaused(true)}
          onMouseLeave={() => setBlogPaused(false)}
          className="border-b border-[#E8DFD5] bg-white py-24 sm:py-28"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.16em] text-[#D95D39]">
                  06 — Build Notes
                </p>
                <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-[#1F1A17] sm:text-5xl">
                  Latest Practical Guides
                </h2>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => scrollBlogRail(-1)}
                  aria-label="Scroll guides left"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E8DFD5] bg-[#F9F6F0] text-[#1F1A17] transition-colors hover:border-[#D95D39]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollBlogRail(1)}
                  aria-label="Scroll guides right"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E8DFD5] bg-[#F9F6F0] text-[#1F1A17] transition-colors hover:border-[#D95D39]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
                <Link
                  href="/blog"
                  prefetch={true}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#E8DFD5] bg-[#F9F6F0] px-4 py-2 text-xs font-semibold text-[#1F1A17] hover:border-[#D95D39]"
                >
                  <span>All Notes</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#D95D39]" />
                </Link>
              </div>
            </div>

            <div className="mt-10 overflow-hidden pb-4">
              <motion.div
                ref={blogTrackRef}
                animate={{ x: -(blogIdx * blogStepPx) }}
                transition={{ type: "spring", stiffness: 220, damping: 28 }}
                className="flex gap-6"
              >
                {recentBlogs.map((post) => (
                  <motion.article
                    key={post.slug}
                    whileHover={{ y: -6, rotateZ: -0.4 }}
                    transition={{ type: "spring", stiffness: 300, damping: 24 }}
                    className="w-[320px] shrink-0 overflow-hidden rounded-[28px] border border-[#E8DFD5] bg-[#F9F6F0] shadow-sm transition-colors hover:border-[#D95D39] sm:w-[370px]"
                  >
                    <Link
                      href={`/blog/${post.slug}`}
                      prefetch={true}
                      className="block aspect-[16/10] overflow-hidden border-b border-[#E8DFD5]"
                    >
                      <img
                        src={post.coverImage}
                        alt={post.title}
                        className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                      />
                    </Link>
                    <div className="p-6">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-mono-label font-semibold text-[#D95D39]">
                          {post.category}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[#1F1A17]/60">
                          <Clock className="h-3.5 w-3.5" />
                          {post.readTime}
                        </span>
                      </div>
                      <h3 className="mt-3 font-heading text-lg font-bold leading-snug text-[#1F1A17]">
                        <Link
                          href={`/blog/${post.slug}`}
                          prefetch={true}
                          className="hover:text-[#D95D39]"
                        >
                          {post.title}
                        </Link>
                      </h3>
                      <Link
                        href={`/blog/${post.slug}`}
                        prefetch={true}
                        className="group/r mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1F1A17]/75 hover:text-[#1F1A17]"
                      >
                        <span>Read Note</span>
                        <ArrowRight className="h-3.5 w-3.5 text-[#D95D39] transition-transform group-hover/r:translate-x-1" />
                      </Link>
                    </div>
                  </motion.article>
                ))}
              </motion.div>
            </div>
          </div>
        </section>
      )}

      {/* ============================================================
          9. PRACTICAL FAQ ACCORDION (ADDED CONTENT)
          ============================================================ */}
      <section className="bg-[#F9F6F0] py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.16em] text-[#D95D39]">
              07 — Quick Answers
            </p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-[#1F1A17] sm:text-4xl">
              Questions before you start
            </h2>
          </div>

          <div className="mt-10 divide-y divide-[#E8DFD5] overflow-hidden rounded-[28px] border border-[#E8DFD5] bg-white shadow-sm">
            {HOME_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[#F9F6F0]/60 sm:px-8"
                  >
                    <span className="font-heading text-base font-bold text-[#1F1A17] sm:text-lg">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#D95D39] transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-6 text-sm leading-relaxed text-[#1F1A17]/75 sm:px-8">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
