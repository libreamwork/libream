"use client";

import React, { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { ScrollProgressBar } from "./MotionPrimitives";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { CookieConsent } from "./CookieConsent";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Preserve original reload behavior on inner routes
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
      <div className="flex min-h-screen flex-col bg-[#F9F6F0] text-[#1F1A17]">
        <ScrollProgressBar />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />

        {/* Scroll-to-top button (bottom-left) */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              type="button"
              aria-label="Scroll to top"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="fixed bottom-6 left-6 z-40 hidden h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#E8DFD5] bg-white/95 text-[#1F1A17] shadow-[0_10px_30px_-12px_rgba(31,26,23,0.2)] backdrop-blur-xl transition-colors hover:border-[#D95D39] hover:text-[#D95D39] sm:inline-flex"
            >
              <ArrowUp className="h-4 w-4" />
            </motion.button>
          )}
        </AnimatePresence>

        <CookieConsent />
      </div>
    </MotionConfig>
  );
}
