"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { ScrollProgressBar } from "./MotionPrimitives";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { CookieConsent } from "./CookieConsent";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Redirect back to Home (/) on browser refresh from inner routes
  useEffect(() => {
    if (pathname === "/") return;
    try {
      const navEntries = performance.getEntriesByType(
        "navigation"
      ) as PerformanceNavigationTiming[];
      if (navEntries[0]?.type === "reload") {
        router.replace("/");
      }
    } catch {
      // Ignore if PerformanceNavigationTiming is unavailable
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const distanceFromBottom =
        document.documentElement.scrollHeight -
        (window.scrollY + window.innerHeight);
      setShowScrollTop(window.scrollY > 420 && distanceFromBottom > 120);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-[#060911] text-[#F8FAFC]">
        <ScrollProgressBar />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />

        {/* Awwwards-style floating scroll-to-top button (bottom-left) */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              type="button"
              aria-label="Scroll to top"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="fixed bottom-6 left-6 z-40 hidden h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-[#0D1322]/90 text-white shadow-xl backdrop-blur-xl transition-colors hover:border-cyan-400/60 sm:inline-flex"
            >
              <ArrowUp className="h-4 w-4" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Follow.art-inspired minimal floating quick action pill (bottom-right, hidden on /contact) */}
        <AnimatePresence>
          {showScrollTop && pathname !== "/contact" && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              className="fixed bottom-6 right-6 z-40 hidden sm:block"
            >
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#0D1322]/95 py-2 pl-4 pr-2 text-xs font-semibold text-white shadow-2xl backdrop-blur-xl transition-all hover:border-cyan-400/60"
              >
                <span>Start a Build</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full libream-gradient text-white transition-transform duration-200 group-hover:rotate-45">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            </motion.div>
          )}
        </AnimatePresence>

        <CookieConsent />
      </div>
    </MotionConfig>
  );
}
