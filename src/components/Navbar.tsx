"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import { NAV_LINKS, SITE_META } from "@/data/libream";
import { LIBREAM_EASE } from "./MotionPrimitives";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-[#E2E8F0]/90 bg-white/92 backdrop-blur-xl shadow-[0_8px_30px_-22px_rgba(11,17,32,0.18)]"
          : "border-b border-[#E2E8F0]/60 bg-white/88 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Libream Logo */}
        <Link
          href="/"
          aria-label="Libream home"
          className="group flex shrink-0 items-center focus-visible:rounded-lg"
        >
          <img
            src={SITE_META.logoSrc}
            alt="Libream"
            style={{ height: 36, width: "auto" }}
            className="h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </Link>

        {/* Center: Multi-Page Nav Links with morphing layoutId indicator */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? "font-semibold text-[#0B1120]"
                    : "text-[#475569] hover:text-[#0B1120]"
                }`}
              >
                <span className="relative z-10">{link.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="activeRouteIndicator"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute bottom-0.5 left-3.5 right-3.5 h-[2px] rounded-full libream-gradient"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right: Primary CTA ("Scope a Build") + Mobile Hamburger */}
        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="group hidden items-center gap-2 rounded-xl libream-gradient px-4 py-2.5 text-sm font-semibold text-white shadow-[0_10px_25px_-10px_rgba(37,99,235,0.6)] transition-all duration-200 hover:scale-[1.02] hover:shadow-[0_14px_30px_-10px_rgba(6,182,212,0.65)] active:scale-[0.98] sm:inline-flex"
          >
            <span>{SITE_META.primaryCtaLabel}</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-[#0B1120] transition-colors hover:bg-slate-100 lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: LIBREAM_EASE }}
            className="overflow-hidden border-t border-[#E2E8F0] bg-white lg:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6"
            >
              <Link
                href="/"
                className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                  pathname === "/"
                    ? "bg-[#F8FAFC] font-semibold text-[#0B1120]"
                    : "text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0B1120]"
                }`}
              >
                <span>Home</span>
                {pathname === "/" && (
                  <span className="h-1.5 w-1.5 rounded-full libream-gradient" />
                )}
              </Link>

              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-[#F8FAFC] font-semibold text-[#0B1120]"
                        : "text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0B1120]"
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full libream-gradient" />
                    )}
                  </Link>
                );
              })}

              <Link
                href="/contact"
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl libream-gradient px-4 py-3 text-sm font-semibold text-white shadow-sm"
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
