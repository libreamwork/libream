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
      // Ignore storage errors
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
          className="fixed bottom-0 left-0 right-0 z-[75] w-full border-t border-white/12 bg-[#0B101D]/95 shadow-[0_-20px_50px_-18px_rgba(0,0,0,0.85)] backdrop-blur-2xl"
        >
          <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-start gap-3.5 lg:items-center">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full libream-gradient text-white lg:mt-0">
                  <Cookie className="h-4 w-4" />
                </span>
                <div className="max-w-3xl">
                  <h2 className="font-heading text-sm font-bold text-white">
                    Cookie Preferences
                  </h2>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-400">
                    We use cookies for smooth browsing, page insights, and
                    campaign measurement. Pick your preference anytime.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 lg:shrink-0">
                <button
                  type="button"
                  onClick={() => setShowCustomize((v) => !v)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-cyan-400/60"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5 text-cyan-400" />
                  <span>{showCustomize ? "Hide Settings" : "Customize"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => saveConsent(false, false)}
                  className="cursor-pointer rounded-full border border-white/12 bg-transparent px-3.5 py-2 text-xs font-semibold text-slate-300 transition-colors hover:border-white/40 hover:text-white"
                >
                  Essential Only
                </button>

                {showCustomize ? (
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={() => saveConsent(analytics, marketing)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full libream-gradient px-4 py-2 text-xs font-semibold text-white"
                  >
                    <Check className="h-3.5 w-3.5" />
                    <span>Save Choices</span>
                  </motion.button>
                ) : (
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={() => saveConsent(true, true)}
                    className="cursor-pointer rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#060911] transition-opacity hover:opacity-90"
                  >
                    Accept All
                  </motion.button>
                )}

                <button
                  type="button"
                  onClick={() => saveConsent(false, false)}
                  aria-label="Dismiss cookie bar with essential cookies only"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-slate-400 transition-colors hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <AnimatePresence initial={false}>
              {showCustomize && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.26, ease: LIBREAM_EASE }}
                  className="overflow-hidden"
                >
                  <div className="mt-4 grid gap-3 border-t border-white/10 pt-4 md:grid-cols-3">
                    <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
                      <div>
                        <p className="text-xs font-bold text-white">
                          Essential Cookies
                        </p>
                        <p className="mt-0.5 text-[11px] text-slate-400">
                          Required for core navigation and saved preferences.
                        </p>
                      </div>
                      <span className="shrink-0 rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-bold uppercase text-cyan-300">
                        Always On
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
                      <div>
                        <p className="text-xs font-bold text-white">
                          Analytics &amp; Insights
                        </p>
                        <p className="mt-0.5 text-[11px] text-slate-400">
                          Helps us see which guides and pages help most.
                        </p>
                      </div>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={analytics}
                        aria-label="Toggle analytics cookies"
                        onClick={() => setAnalytics((v) => !v)}
                        className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full p-0.5 transition-colors ${
                          analytics ? "libream-gradient" : "bg-white/15"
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

                    <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
                      <div>
                        <p className="text-xs font-bold text-white">
                          Marketing &amp; Attribution
                        </p>
                        <p className="mt-0.5 text-[11px] text-slate-400">
                          Connects ad clicks to genuine enquiries.
                        </p>
                      </div>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={marketing}
                        aria-label="Toggle marketing cookies"
                        onClick={() => setMarketing((v) => !v)}
                        className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full p-0.5 transition-colors ${
                          marketing ? "libream-gradient" : "bg-white/15"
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
