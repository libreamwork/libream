"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Cookie, SlidersHorizontal, X } from "lucide-react";
import { LIBREAM_EASE } from "./MotionPrimitives";

interface CookiePreferences {
  essential: true;
  analytics: boolean;
  marketing: boolean;
  updatedAt: string;
}

const STORAGE_KEY = "libream_cookie_consent_v1";

export function openCookieSettings() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("libream:open-cookie-settings"));
  }
}

export function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [showCustomize, setShowCustomize] = useState(false);
  const [analytics, setAnalytics] = useState(true);
  const [marketing, setMarketing] = useState(true);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as CookiePreferences;
        setAnalytics(Boolean(parsed.analytics));
        setMarketing(Boolean(parsed.marketing));
      } else {
        const timer = window.setTimeout(() => setVisible(true), 900);
        return () => window.clearTimeout(timer);
      }
    } catch {
      const timer = window.setTimeout(() => setVisible(true), 900);
      return () => window.clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    const handleReopen = () => {
      setShowCustomize(true);
      setVisible(true);
    };
    window.addEventListener("libream:open-cookie-settings", handleReopen);
    return () =>
      window.removeEventListener("libream:open-cookie-settings", handleReopen);
  }, []);

  function saveConsent(nextAnalytics: boolean, nextMarketing: boolean) {
    const payload: CookiePreferences = {
      essential: true,
      analytics: nextAnalytics,
      marketing: nextMarketing,
      updatedAt: new Date().toISOString(),
    };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage failures
    }
    setAnalytics(nextAnalytics);
    setMarketing(nextMarketing);
    setVisible(false);
    setShowCustomize(false);
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-modal="false"
          aria-label="Cookie preferences bar"
          initial={{ opacity: 0, y: "100%" }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: "100%" }}
          transition={{ duration: 0.36, ease: LIBREAM_EASE }}
          className="fixed bottom-0 left-0 right-0 z-[75] w-full border-t border-[#CBD5E1] bg-white/96 shadow-[0_-16px_44px_-18px_rgba(11,17,32,0.2)] backdrop-blur-xl"
        >
          <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
            {/* Horizontal Main Bar */}
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-start gap-3.5 lg:items-center">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl libream-gradient text-white shadow-xs lg:mt-0">
                  <Cookie className="h-4 w-4" />
                </span>
                <div className="max-w-3xl">
                  <div className="flex items-center gap-2">
                    <h2 className="font-heading text-sm font-bold text-[#0B1120] sm:text-[15px]">
                      We respect your privacy
                    </h2>
                    <span className="hidden rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#475569] sm:inline-block">
                      Cookie Notice
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#475569] sm:text-[13px]">
                    Libream uses cookies to keep pages running smoothly,
                    understand which guides help visitors most, and measure ad
                    performance accurately.
                  </p>
                </div>
              </div>

              {/* Action Controls */}
              <div className="flex flex-wrap items-center gap-2 lg:shrink-0">
                <button
                  type="button"
                  onClick={() => setShowCustomize((v) => !v)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2 text-xs font-semibold text-[#0B1120] transition-colors hover:border-[#06B6D4]"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5 text-[#06B6D4]" />
                  <span>{showCustomize ? "Hide Settings" : "Customize"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => saveConsent(false, false)}
                  className="cursor-pointer rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-semibold text-[#475569] transition-colors hover:border-[#0B1120] hover:text-[#0B1120]"
                >
                  Essential Only
                </button>

                {showCustomize ? (
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={() => saveConsent(analytics, marketing)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl libream-gradient px-4 py-2 text-xs font-semibold text-white shadow-sm"
                  >
                    <Check className="h-3.5 w-3.5" />
                    <span>Save Choices</span>
                  </motion.button>
                ) : (
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={() => saveConsent(true, true)}
                    className="cursor-pointer rounded-xl libream-gradient px-4 py-2 text-xs font-semibold text-white shadow-sm"
                  >
                    Accept All
                  </motion.button>
                )}

                <button
                  type="button"
                  onClick={() => saveConsent(false, false)}
                  aria-label="Dismiss cookie bar with essential cookies only"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] transition-colors hover:text-[#0B1120]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Expandable Horizontal Preferences Row */}
            <AnimatePresence initial={false}>
              {showCustomize && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.26, ease: LIBREAM_EASE }}
                  className="overflow-hidden"
                >
                  <div className="mt-4 grid gap-3 border-t border-[#E2E8F0] pt-4 md:grid-cols-3">
                    {/* Essential */}
                    <div className="flex items-center justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3">
                      <div>
                        <p className="text-xs font-bold text-[#0B1120]">
                          Essential Cookies
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#475569]">
                          Required for core navigation and saving preferences.
                        </p>
                      </div>
                      <span className="shrink-0 rounded-full bg-slate-200 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#0B1120]">
                        Always On
                      </span>
                    </div>

                    {/* Analytics */}
                    <div className="flex items-center justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-white px-4 py-3">
                      <div>
                        <p className="text-xs font-bold text-[#0B1120]">
                          Analytics &amp; Insights
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#475569]">
                          Measures which pages and guides help visitors most.
                        </p>
                      </div>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={analytics}
                        aria-label="Toggle analytics cookies"
                        onClick={() => setAnalytics((v) => !v)}
                        className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full p-0.5 transition-colors ${
                          analytics ? "libream-gradient" : "bg-slate-200"
                        }`}
                      >
                        <motion.span
                          layout
                          transition={{
                            type: "spring",
                            stiffness: 500,
                            damping: 32,
                          }}
                          className={`h-5 w-5 rounded-full bg-white shadow-sm ${
                            analytics ? "ml-auto" : "mr-auto"
                          }`}
                        />
                      </button>
                    </div>

                    {/* Marketing */}
                    <div className="flex items-center justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-white px-4 py-3">
                      <div>
                        <p className="text-xs font-bold text-[#0B1120]">
                          Marketing &amp; Lead Attribution
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#475569]">
                          Helps connect ad clicks to genuine enquiries.
                        </p>
                      </div>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={marketing}
                        aria-label="Toggle marketing cookies"
                        onClick={() => setMarketing((v) => !v)}
                        className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full p-0.5 transition-colors ${
                          marketing ? "libream-gradient" : "bg-slate-200"
                        }`}
                      >
                        <motion.span
                          layout
                          transition={{
                            type: "spring",
                            stiffness: 500,
                            damping: 32,
                          }}
                          className={`h-5 w-5 rounded-full bg-white shadow-sm ${
                            marketing ? "ml-auto" : "mr-auto"
                          }`}
                        />
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
