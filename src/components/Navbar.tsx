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
    NAV_LINKS.forEach((link) => router.prefetch(link.href));
    router.prefetch("/contact");
  }, [router]);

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
      className={`sticky top-0 z-50 w-full transition-[background-color,box-shadow,border-color] duration-150 ${
        scrolled
          ? "border-b border-[#E8DFD5] bg-[#F9F6F0]/95 backdrop-blur-md shadow-[0_8px_24px_-18px_rgba(92,46,30,0.22)]"
          : "border-b border-[#E8DFD5] bg-[#F9F6F0]"
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Left: newlogo.png crisp and properly sized */}
        <Link
          href="/"
          prefetch={true}
          aria-label="Libream home"
          className="group flex shrink-0 items-center focus-visible:rounded-lg"
        >
          <img
            src={SITE_META.logoSrc}
            alt="Libream"
            style={{ height: 40, width: "auto" }}
            className="h-10 w-auto object-contain transition-transform duration-150 group-hover:scale-[1.02]"
          />
        </Link>

        {/* Center: Warm Brown Editorial Pill Navigation (not black) */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center lg:flex"
        >
          <div className="flex items-center gap-1 rounded-full border border-[#E8DFD5] bg-white p-1 shadow-sm">
            <button
              type="button"
              onClick={() => stepRoute(-1)}
              aria-label="Previous section"
              className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#E8DFD5] bg-[#F9F6F0] text-[#5C2E1E] transition-colors duration-100 hover:border-[#C85332] hover:bg-[#C85332] hover:text-white active:scale-95"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div
              ref={pillScrollRef}
              className="no-scrollbar flex max-w-[660px] items-center gap-0.5 overflow-x-auto px-0.5 xl:max-w-none"
            >
              {NAV_LINKS.map((link) => {
                const isActive = isLinkActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    prefetch={true}
                    aria-current={isActive ? "page" : undefined}
                    className={`relative shrink-0 rounded-full px-3.5 py-1.5 text-sm font-semibold transition-colors duration-100 ${
                      isActive
                        ? "text-[#F9F6F0]"
                        : "text-[#5C2E1E] hover:bg-[#F9F6F0] hover:text-[#C85332]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="navBrownActiveTab"
                        transition={{ duration: 0.09, ease: "easeOut" }}
                        className="absolute inset-0 rounded-full bg-[#C85332]"
                      />
                    )}
                    <span className="relative z-10">{link.label}</span>
                  </Link>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => stepRoute(1)}
              aria-label="Next section"
              className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#E8DFD5] bg-[#F9F6F0] text-[#5C2E1E] transition-colors duration-100 hover:border-[#C85332] hover:bg-[#C85332] hover:text-white active:scale-95"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </nav>

        {/* Right: Matte Terracotta Let's Talk CTA + Mobile Toggle (no theme toggle) */}
        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            prefetch={true}
            className="group hidden items-center gap-2 rounded-full bg-[#C85332] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#9E3B1E] active:scale-[0.98] sm:inline-flex"
          >
            <span>{SITE_META.primaryCtaLabel}</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-1" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E8DFD5] bg-white text-[#5C2E1E] transition-colors hover:border-[#7A3B26] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.14 }}
            className="overflow-hidden border-t border-[#E8DFD5] bg-[#F9F6F0] lg:hidden"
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
                    prefetch={true}
                    className={`flex items-center justify-between rounded-full px-4 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-[#C85332] font-semibold text-white"
                        : "text-[#5C2E1E] hover:bg-white hover:text-[#C85332]"
                    }`}
                  >
                    <span>{link.label}</span>
                  </Link>
                );
              })}

              <Link
                href="/contact"
                prefetch={true}
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-[#C85332] px-4 py-3 text-sm font-semibold text-white hover:bg-[#9E3B1E]"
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
