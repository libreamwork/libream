"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
} from "lucide-react";
import { NAV_LINKS, SITE_META } from "@/data/libream";
import { LIBREAM_EASE } from "./MotionPrimitives";

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pillScrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  function isLinkActive(href: string) {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  const activeIdx = Math.max(
    0,
    NAV_LINKS.findIndex((link) => isLinkActive(link.href))
  );

  function stepRoute(delta: number) {
    const nextIdx = (activeIdx + delta + NAV_LINKS.length) % NAV_LINKS.length;
    router.push(NAV_LINKS[nextIdx].href);
  }

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-[#060911]/88 backdrop-blur-2xl shadow-[0_14px_40px_-20px_rgba(0,0,0,0.85)]"
          : "border-b border-white/[0.06] bg-[#060911]/75 backdrop-blur-xl"
      }`}
    >
      <div className="mx-auto flex h-[80px] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Left: Dark-Mode Libream Logo */}
        <Link
          href="/"
          aria-label="Libream home"
          className="group flex shrink-0 items-center focus-visible:rounded-lg"
        >
          <img
            src={SITE_META.logoSrc}
            alt="Libream"
            style={{ height: 34, width: "auto" }}
            className="h-[34px] w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </Link>

        {/* Center: Floating Pill-Dock Capsule Navbar with < and > Circular Arrows */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center lg:flex"
        >
          <div className="flex items-center gap-1.5 rounded-full border border-white/12 bg-[#0D1322]/90 p-1.5 shadow-[0_16px_40px_-16px_rgba(0,0,0,0.75)] backdrop-blur-2xl">
            {/* Left Circular Step Button */}
            <motion.button
              type="button"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              onClick={() => stepRoute(-1)}
              aria-label="Previous section"
              className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-slate-300 transition-colors hover:border-cyan-400/50 hover:bg-white/10 hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </motion.button>

            {/* Pill Buttons Track */}
            <div
              ref={pillScrollRef}
              className="no-scrollbar flex max-w-[660px] items-center gap-1 overflow-x-auto px-0.5 xl:max-w-none"
            >
              {NAV_LINKS.map((link) => {
                const isActive = isLinkActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`relative shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors duration-200 xl:text-[13px] ${
                      isActive
                        ? "text-[#060911]"
                        : "text-slate-300 hover:bg-white/[0.06] hover:text-white"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="pillDockActiveTab"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-full bg-white shadow-[0_6px_20px_-6px_rgba(255,255,255,0.6)]"
                      />
                    )}
                    <span className="relative z-10">{link.label}</span>
                  </Link>
                );
              })}
            </div>

            {/* Right Circular Step Button */}
            <motion.button
              type="button"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              onClick={() => stepRoute(1)}
              aria-label="Next section"
              className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-slate-300 transition-colors hover:border-cyan-400/50 hover:bg-white/10 hover:text-white"
            >
              <ChevronRight className="h-4 w-4" />
            </motion.button>
          </div>
        </nav>

        {/* Right: Glowing Pill CTA + Mobile Hamburger */}
        <div className="flex items-center gap-2.5">
          <Link
            href="/contact"
            className="group hidden items-center gap-2 rounded-full libream-gradient px-4 py-2 text-xs font-semibold text-white shadow-[0_0_26px_-6px_rgba(6,182,212,0.7)] transition-all duration-200 hover:scale-[1.03] active:scale-[0.97] sm:inline-flex xl:px-5 xl:py-2.5 xl:text-sm"
          >
            <span>{SITE_META.primaryCtaLabel}</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/12 bg-[#0D1322] text-white transition-colors hover:border-cyan-400/50 lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: LIBREAM_EASE }}
            className="overflow-hidden border-t border-white/10 bg-[#080C17] lg:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="mx-auto flex max-w-7xl flex-col gap-1.5 px-4 py-4 sm:px-6"
            >
              {NAV_LINKS.map((link) => {
                const isActive = isLinkActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`flex items-center justify-between rounded-full px-4 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-white font-semibold text-[#060911]"
                        : "text-slate-300 hover:bg-white/[0.06] hover:text-white"
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="h-2 w-2 rounded-full libream-gradient" />
                    )}
                  </Link>
                );
              })}

              <Link
                href="/contact"
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-full libream-gradient px-4 py-3 text-sm font-semibold text-white"
              >
                <span>{SITE_META.primaryCtaLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
