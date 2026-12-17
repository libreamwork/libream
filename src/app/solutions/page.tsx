"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Layers, TrendingUp } from "lucide-react";
import { SOLUTIONS_CONTENT } from "@/data/libream";
import {
  PageHero,
  Reveal3D,
  WorkplacePhotoFrame,
} from "@/components/MotionPrimitives";

export default function SolutionsPage() {
  return (
    <div>
      <PageHero
        eyebrow={SOLUTIONS_CONTENT.eyebrow}
        heading={SOLUTIONS_CONTENT.heading}
        subheading={SOLUTIONS_CONTENT.subheading}
        rightSlot={
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 rounded-xl libream-gradient px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_26px_-12px_rgba(37,99,235,0.6)]"
          >
            <span>Discuss Your Business</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        }
      />

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          {SOLUTIONS_CONTENT.playbooks.map((playbook, index) => (
            <Reveal3D key={playbook.id} delay={index * 0.06}>
              <div className="overflow-hidden rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 sm:p-8 lg:p-10">
                <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
                  <div
                    className={`lg:col-span-7 ${
                      index % 2 === 1 ? "lg:order-2" : ""
                    }`}
                  >
                    <span className="inline-block rounded-full border border-cyan-500/25 bg-white px-3 py-1 text-xs font-semibold text-[#2563EB]">
                      {playbook.eyebrow}
                    </span>

                    <h2 className="mt-4 font-heading text-2xl font-extrabold text-[#0B1120] sm:text-3xl">
                      {playbook.title}
                    </h2>

                    <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
                      {playbook.challenge}
                    </p>

                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
                        <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0B1120]">
                          <Layers className="h-4 w-4 text-[#06B6D4]" />
                          <span>What We Build</span>
                        </p>
                        <ul className="mt-3 space-y-2.5">
                          {playbook.whatWeBuild.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-xs leading-relaxed text-[#475569] sm:text-[13px]"
                            >
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#06B6D4]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
                        <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0B1120]">
                          <TrendingUp className="h-4 w-4 text-[#2563EB]" />
                          <span>How We Grow It</span>
                        </p>
                        <ul className="mt-3 space-y-2.5">
                          {playbook.howWeGrowIt.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-xs leading-relaxed text-[#475569] sm:text-[13px]"
                            >
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2563EB]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-5 rounded-2xl border border-cyan-500/20 bg-gradient-to-r from-cyan-50/60 to-blue-50/40 p-4 text-xs leading-relaxed text-[#0B1120] sm:text-sm">
                      <strong className="font-bold text-[#2563EB]">
                        Result:{" "}
                      </strong>
                      {playbook.outcome}
                    </div>

                    <div className="mt-6">
                      <Link
                        href={`/contact?service=${encodeURIComponent(
                          playbook.recommendedService
                        )}`}
                        className="group inline-flex items-center gap-2 rounded-xl libream-gradient px-5 py-3 text-sm font-semibold text-white shadow-sm"
                      >
                        <span>Build a Plan Like This</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-5 ${
                      index % 2 === 1 ? "lg:order-1" : ""
                    }`}
                  >
                    <WorkplacePhotoFrame
                      src={playbook.image}
                      alt={playbook.imageAlt}
                    />
                  </div>
                </div>
              </div>
            </Reveal3D>
          ))}
        </div>
      </section>
    </div>
  );
}
