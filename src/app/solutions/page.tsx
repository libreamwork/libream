"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SOLUTIONS_CONTENT } from "@/data/libream";
import {
  PageHero,
  Reveal3D,
  WorkplacePhotoFrame,
} from "@/components/MotionPrimitives";

export default function SolutionsPage() {
  return (
    <div className="bg-white text-slate-900">
      <PageHero
        eyebrow={SOLUTIONS_CONTENT.eyebrow}
        heading={SOLUTIONS_CONTENT.heading}
        subheading={SOLUTIONS_CONTENT.subheading}
      />

      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          {SOLUTIONS_CONTENT.playbooks.map((playbook, index) => (
            <Reveal3D key={playbook.id} delay={index * 0.06}>
              <div className="rounded-3xl border border-slate-200 bg-white shadow-[0_10px_30px_-12px_rgba(15,23,42,0.18)] p-6 sm:p-8 lg:p-10">
                <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
                  <div
                    className={`lg:col-span-7 ${
                      index % 2 === 1 ? "lg:order-2" : ""
                    }`}
                  >
                    <span className="text-xs font-bold uppercase tracking-wider text-cyan-600">
                      {playbook.tag}
                    </span>

                    <h2 className="mt-2 font-heading text-2xl font-extrabold text-slate-900 sm:text-3xl">
                      {playbook.title}
                    </h2>

                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                        <p className="text-xs font-bold uppercase tracking-wider text-slate-900">
                          Build
                        </p>
                        <ul className="mt-3 space-y-2">
                          {playbook.whatWeBuild.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-xs leading-relaxed text-slate-600 sm:text-[13px]"
                            >
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-600" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                        <p className="text-xs font-bold uppercase tracking-wider text-slate-900">
                          Grow
                        </p>
                        <ul className="mt-3 space-y-2">
                          {playbook.howWeGrowIt.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-xs leading-relaxed text-slate-600 sm:text-[13px]"
                            >
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-600" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-6">
                      <Link
                        href={`/contact?service=${encodeURIComponent(
                          playbook.recommendedService
                        )}`}
                        className="group inline-flex items-center gap-2 rounded-full libream-gradient px-5 py-3 text-sm font-semibold text-white shadow-sm"
                      >
                        <span>Start This Plan</span>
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
