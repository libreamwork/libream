"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Clock, Cookie, Mail, MapPin, Phone } from "lucide-react";
import {
  SERVICES_CONTENT,
  SITE_META,
  SOCIAL_LINKS,
} from "@/data/libream";
import { openCookieSettings } from "./CookieConsent";

function SocialIcon({ kind }: { kind: "github" | "linkedin" | "x" }) {
  if (kind === "github") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
      </svg>
    );
  }
  if (kind === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function Footer() {
  const softwareServices = SERVICES_CONTENT.items.filter(
    (s) => s.group === "Software & Apps"
  );
  const growthServices = SERVICES_CONTENT.items.filter(
    (s) => s.group === "Growth & Marketing"
  );

  return (
    <footer className="relative overflow-hidden border-t border-[#E8DFD5] bg-[#1F1A17] text-[#E8DFD5]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-32 h-72 w-72 rounded-full bg-[#D95D39]/14 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-[#B84727]/14 blur-[120px]"
      />

      <div className="relative z-10 bg-white text-[#1F1A17]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-12 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="max-w-xl">
            <h2 className="font-heading text-2xl font-extrabold text-[#1F1A17] sm:text-3xl">
              Ready to build or grow?
            </h2>
            <p className="mt-1.5 text-sm text-[#5C2E1E]/80">
              Share your goal and get a clear plan within 24 hours.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-[#C85332] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#9E3B1E]"
            >
              <span>Plan Your Project</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
            <Link
              href="/our-lab"
              className="inline-flex items-center gap-2 rounded-full border border-[#E8DFD5] bg-white px-5 py-3.5 text-sm font-semibold text-[#1F1A17] transition-colors hover:border-[#C85332] hover:text-[#C85332]"
            >
              <span>Our Lab</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link
              href="/"
              aria-label="Libream home"
              className="inline-flex items-center"
            >
              <img
                src="/images/newlogo-footer.png"
                alt="Libream"
                style={{ height: 42, width: "auto" }}
                className="h-[42px] w-auto object-contain"
              />
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#E8DFD5]/75">
              {SITE_META.tagline}
            </p>

            <div className="mt-6 space-y-2.5 text-sm text-[#E8DFD5]">
              <a
                href={`mailto:${SITE_META.email}`}
                className="flex items-center gap-2.5 font-medium text-[#F9F6F0] transition-colors hover:text-[#D95D39]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#D95D39]" />
                <span>{SITE_META.email}</span>
              </a>

              {SITE_META.phones.map((phone) => (
                <a
                  key={phone.href}
                  href={`tel:${phone.href}`}
                  className="flex items-center gap-2.5 font-mono-label font-medium text-[#F9F6F0] transition-colors hover:text-[#D95D39]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#D95D39]" />
                  <span>{phone.display}</span>
                </a>
              ))}

              <p className="flex items-center gap-2.5 text-[#E8DFD5]/70">
                <MapPin className="h-4 w-4 shrink-0 text-[#D95D39]" />
                <span>{SITE_META.location}</span>
              </p>
              <p className="flex items-center gap-2.5 text-[#E8DFD5]/70">
                <Clock className="h-4 w-4 shrink-0 text-[#D95D39]" />
                <span>Replies {SITE_META.responseTime.toLowerCase()}</span>
              </p>
            </div>

            <div className="mt-6 flex items-center gap-2.5">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-[#E8DFD5] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D95D39] hover:text-white"
                >
                  <SocialIcon kind={social.icon} />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.12em] text-[#F9F6F0]">
              Company
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {[
                { label: "Home", href: "/" },
                { label: "Our Lab", href: "/our-lab" },
                { label: "Our Services", href: "/our-services" },
                { label: "Use Cases", href: "/use-cases" },
                { label: "Build With Us", href: "/build-with-us" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[#E8DFD5]/70 transition-colors hover:text-[#F9F6F0]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.12em] text-[#F9F6F0]">
              Software &amp; Apps
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {softwareServices.map((svc) => (
                <li key={svc.id}>
                  <Link
                    href={`/our-services?selected=${svc.id}`}
                    className="text-[#E8DFD5]/70 transition-colors hover:text-[#F9F6F0]"
                  >
                    {svc.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.12em] text-[#F9F6F0]">
              Growth &amp; Resources
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {growthServices.map((svc) => (
                <li key={svc.id}>
                  <Link
                    href={`/our-services?selected=${svc.id}`}
                    className="text-[#E8DFD5]/70 transition-colors hover:text-[#F9F6F0]"
                  >
                    {svc.title}
                  </Link>
                </li>
              ))}
              <li className="border-t border-white/10 pt-3">
                <Link
                  href="/build-notes"
                  className="font-medium text-[#F9F6F0] transition-colors hover:text-[#D95D39]"
                >
                  Build Notes
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="font-medium text-[#F9F6F0] transition-colors hover:text-[#D95D39]"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="relative z-10 border-t border-white/10 bg-[#161210]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 text-xs text-[#E8DFD5]/70 sm:flex-row sm:px-6 lg:px-8">
          <p>{SITE_META.copyright}</p>
          <button
            type="button"
            onClick={openCookieSettings}
            className="inline-flex cursor-pointer items-center gap-1.5 font-medium text-[#F9F6F0] transition-colors hover:text-[#D95D39]"
          >
            <Cookie className="h-3.5 w-3.5 text-[#D95D39]" />
            <span>Cookie Preferences</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
