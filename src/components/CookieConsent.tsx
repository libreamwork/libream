"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Cookie } from "lucide-react";

interface CookiePreferences {
  essential: true;
  analytics: boolean;
  marketing: boolean;
  updatedAt: string;
}

const STORAGE_KEY = "libream_cookie_consent_v3";

export function openCookieSettings() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("libream:open-cookie-settings"));
  }
}

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let hasSaved = false;
    try {
      hasSaved = Boolean(window.localStorage.getItem(STORAGE_KEY));
    } catch {
      hasSaved = false;
    }
    if (hasSaved) return;
    const timer = window.setTimeout(() => setVisible(true), 200);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleReopen = () => setVisible(true);
    window.addEventListener("libream:open-cookie-settings", handleReopen);
    return () =>
      window.removeEventListener("libream:open-cookie-settings", handleReopen);
  }, []);

  function saveConsent(accepted: boolean) {
    const payload: CookiePreferences = {
      essential: true,
      analytics: accepted,
      marketing: accepted,
      updatedAt: new Date().toISOString(),
    };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage errors
    }
    setVisible(false);
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.section
          role="region"
          aria-label="Cookie consent"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-0 bottom-0 z-[95] border-t border-[#E8DFD5] bg-[#F9F6F0]/98 shadow-[0_-16px_45px_-16px_rgba(31,26,23,0.22)] backdrop-blur-xl"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 md:flex-row md:items-center md:justify-between md:gap-8 lg:px-8">
            <div className="flex items-start gap-3 md:items-center">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FDF1EC] text-[#D95D39] ring-1 ring-[#D95D39]/25">
                <Cookie className="h-4 w-4" />
              </span>
              <p className="text-sm leading-relaxed text-[#1F1A17]/80">
                <span className="font-semibold text-[#1F1A17]">
                  We value your privacy.
                </span>{" "}
                We use cookies to keep the site working, understand how it&apos;s
                used, and measure our campaigns. Choose &ldquo;Accept All&rdquo;
                to allow all cookies or &ldquo;Reject All&rdquo; to keep only
                the essentials.
              </p>
            </div>

            <div className="grid shrink-0 grid-cols-2 gap-2.5 sm:flex sm:items-center">
              <button
                type="button"
                onClick={() => saveConsent(false)}
                className="cursor-pointer rounded-full border border-[#E8DFD5] bg-white px-6 py-2.5 text-sm font-semibold text-[#1F1A17] transition-colors duration-150 hover:border-[#1F1A17]"
              >
                Reject All
              </button>
              <button
                type="button"
                onClick={() => saveConsent(true)}
                className="cursor-pointer rounded-full bg-[#D95D39] px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#B84727]"
              >
                Accept All
              </button>
            </div>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
