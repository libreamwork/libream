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
    <footer className="border-t border-white/10 bg-[#05080F]">
      {/* Top Action Strip */}
      <div className="border-b border-white/10 bg-[#090E1B]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-12 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="max-w-xl">
            <h2 className="font-heading text-2xl font-extrabold text-white sm:text-3xl">
              Ready to build or grow?
            </h2>
            <p className="mt-1.5 text-sm text-slate-400">
              Share your goal and get a clear plan within 24 hours.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full libream-gradient px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_32px_-8px_rgba(6,182,212,0.7)] transition-transform hover:scale-[1.03]"
            >
              <span>Plan Your Project</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
            <Link
              href="/our-lab"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white/40"
            >
              <span>Our Lab</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Expanded Organized Multi-Column Directory */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand & Official Contacts */}
          <div className="lg:col-span-4">
            <Link href="/" aria-label="Libream home" className="inline-block">
              <img
                src={SITE_META.logoSrc}
                alt="Libream"
                style={{ height: 36, width: "auto" }}
                className="h-9 w-auto object-contain"
              />
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              {SITE_META.tagline}
            </p>

            <div className="mt-6 space-y-2.5 text-sm text-slate-400">
              <a
                href={`mailto:${SITE_META.email}`}
                className="flex items-center gap-2.5 font-medium text-slate-200 transition-colors hover:text-cyan-400"
              >
                <Mail className="h-4 w-4 shrink-0 text-cyan-400" />
                <span>{SITE_META.email}</span>
              </a>

              {SITE_META.phones.map((phone) => (
                <a
                  key={phone.href}
                  href={`tel:${phone.href}`}
                  className="flex items-center gap-2.5 font-medium text-slate-200 transition-colors hover:text-cyan-400"
                >
                  <Phone className="h-4 w-4 shrink-0 text-blue-400" />
                  <span>{phone.display}</span>
                </a>
              ))}

              <p className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-blue-400" />
                <span>{SITE_META.location}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-cyan-400" />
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
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-slate-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/60 hover:text-white"
                >
                  <SocialIcon kind={social.icon} />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Company */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.12em] text-white">
              Company
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {[
                { label: "Home", href: "/" },
                { label: "Our Lab", href: "/our-lab" },
                { label: "Use Cases", href: "/solutions" },
                { label: "Approach", href: "/why-us" },
                { label: "Build With Us", href: "/build-with-us" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Software & Apps */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.12em] text-white">
              Software &amp; Apps
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {softwareServices.map((svc) => (
                <li key={svc.id}>
                  <Link
                    href={`/services?selected=${svc.id}`}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {svc.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Growth & Resources */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.12em] text-white">
              Growth &amp; Resources
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {growthServices.map((svc) => (
                <li key={svc.id}>
                  <Link
                    href={`/services?selected=${svc.id}`}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {svc.title}
                  </Link>
                </li>
              ))}
              <li className="border-t border-white/10 pt-3">
                <Link
                  href="/blog"
                  className="font-medium text-white transition-colors hover:text-cyan-400"
                >
                  Build Notes
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="font-medium text-white transition-colors hover:text-cyan-400"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 bg-[#04060B]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8">
          <p>{SITE_META.copyright}</p>
          <div className="flex flex-wrap items-center gap-5">
            <a href="/sitemap.xml" className="transition-colors hover:text-white">
              Sitemap
            </a>
            <a href="/robots.txt" className="transition-colors hover:text-white">
              Robots
            </a>
            <button
              type="button"
              onClick={openCookieSettings}
              className="inline-flex cursor-pointer items-center gap-1.5 font-medium text-slate-300 transition-colors hover:text-cyan-400"
            >
              <Cookie className="h-3.5 w-3.5 text-cyan-400" />
              <span>Cookie Preferences</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
