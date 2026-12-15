"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from "framer-motion";
import { ArrowRight, BookOpen, Clock, Sparkles, X } from "lucide-react";
import { BUILD_NOTES_CONTENT, SITE_META, type BuildNote } from "@/data/libream";
import {
  LIBREAM_EASE,
  PageHero,
  SpotlightCard,
} from "@/components/MotionPrimitives";

type CategoryFilter = (typeof BUILD_NOTES_CONTENT.categories)[number];

const CATEGORY_STYLES: Record<BuildNote["category"], string> = {
  Product: "border-cyan-500/25 bg-cyan-50 text-cyan-800",
  Design: "border-blue-500/25 bg-blue-50 text-blue-800",
  Engineering: "border-slate-300 bg-slate-100 text-[#0B1120]",
};

function NoteReaderDrawer({
  note,
  onClose,
}: {
  note: BuildNote;
  onClose: () => void;
}) {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ container: scrollContainerRef });
  const readingScaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[80] flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="note-drawer-title"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        onClick={onClose}
        className="fixed inset-0 bg-[#0B1120]/45 backdrop-blur-sm"
      />

      <motion.aside
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ duration: 0.38, ease: LIBREAM_EASE }}
        className="relative z-10 flex h-full w-full max-w-2xl flex-col bg-white shadow-2xl"
      >
        {/* Sticky Drawer Header + Live Drawer Reading Progress Bar */}
        <div className="relative border-b border-[#E2E8F0] bg-white/95 px-6 py-4 backdrop-blur-md">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <BookOpen className="h-4 w-4 text-[#06B6D4]" />
              <span className="text-xs font-bold uppercase tracking-[0.08em] text-[#475569]">
                Libream Build Note
              </span>
            </div>

            <motion.button
              type="button"
              whileTap={{ scale: 0.94 }}
              onClick={onClose}
              aria-label="Close note reader"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-[#0B1120] transition-colors hover:bg-slate-100"
            >
              <X className="h-4 w-4" />
            </motion.button>
          </div>

          <motion.div
            aria-hidden="true"
            style={{ scaleX: readingScaleX }}
            className="absolute bottom-0 left-0 right-0 h-[2.5px] origin-left libream-gradient"
          />
        </div>

        {/* Scrollable Content with Staggered Paragraph Reveals */}
        <div
          ref={scrollContainerRef}
          className="flex-1 overflow-y-auto px-6 py-8 sm:px-9"
        >
          <div className="flex flex-wrap items-center gap-3">
            <span
              className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${CATEGORY_STYLES[note.category]}`}
            >
              {note.category}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#475569]">
              <Clock className="h-3.5 w-3.5 text-slate-400" />
              {note.readTime}
            </span>
          </div>

          <h2
            id="note-drawer-title"
            className="mt-4 font-heading text-2xl font-extrabold leading-tight text-[#0B1120] sm:text-3xl"
          >
            {note.title}
          </h2>

          {/* 1-Minute TL;DR Summary Box */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.08, ease: LIBREAM_EASE }}
            className="mt-6 rounded-2xl border border-cyan-500/25 bg-gradient-to-br from-cyan-50/65 to-blue-50/45 p-5"
          >
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.08em] text-[#2563EB]">
              <Sparkles className="h-3.5 w-3.5 text-[#06B6D4]" />
              <span>1-Minute TL;DR</span>
            </p>
            <ul className="mt-3 space-y-2">
              {note.tldr.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-2.5 text-xs font-medium leading-relaxed text-[#0B1120] sm:text-[13px]"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full libream-gradient" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Clean Text-Free Header Image */}
          <div className="mt-6 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC]">
            <img
              src={note.image}
              alt={note.imageAlt}
              className="aspect-[16/9] w-full object-cover"
            />
          </div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.14, ease: LIBREAM_EASE }}
            className="mt-6 text-base font-medium leading-relaxed text-[#0B1120]"
          >
            {note.intro}
          </motion.p>

          <div className="mt-8 space-y-7">
            {note.sections.map((sec, sIdx) => (
              <motion.div
                key={sec.heading}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  delay: 0.18 + sIdx * 0.08,
                  ease: LIBREAM_EASE,
                }}
              >
                <h3 className="font-heading text-lg font-bold text-[#0B1120]">
                  {sec.heading}
                </h3>
                <div className="mt-2.5 space-y-3">
                  {sec.paragraphs.map((p) => (
                    <p
                      key={p}
                      className="text-sm leading-relaxed text-[#475569] sm:text-[15px] sm:leading-7"
                    >
                      {p}
                    </p>
                  ))}
                </div>
                {sec.bullets && (
                  <ul className="mt-4 space-y-2.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 sm:p-5">
                    {sec.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#0B1120]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full libream-gradient" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 sm:p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
              Key Takeaway
            </p>
            <p className="mt-2 text-sm font-medium leading-relaxed text-[#0B1120] sm:text-[15px]">
              {note.takeaway}
            </p>
          </div>
        </div>

        {/* Drawer Footer CTA */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E8F0] bg-[#F8FAFC] px-6 py-4">
          <p className="text-xs text-[#475569]">
            Planning a production build? Let&apos;s map your technical scope.
          </p>
          <Link
            href="/contact"
            onClick={onClose}
            className="group inline-flex items-center gap-2 rounded-xl libream-gradient px-4 py-2.5 text-xs font-semibold text-white shadow-sm sm:text-sm"
          >
            <span>{SITE_META.primaryCtaLabel}</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </motion.aside>
    </div>
  );
}

export default function BuildNotesPage() {
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>("All");
  const [activeNote, setActiveNote] = useState<BuildNote | null>(null);

  const filteredNotes =
    selectedCategory === "All"
      ? BUILD_NOTES_CONTENT.notes
      : BUILD_NOTES_CONTENT.notes.filter(
          (note) => note.category === selectedCategory
        );

  return (
    <div>
      <PageHero
        eyebrow={BUILD_NOTES_CONTENT.eyebrow}
        heading={BUILD_NOTES_CONTENT.heading}
        subheading={BUILD_NOTES_CONTENT.subheading}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Animated Category Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter build notes by category"
            className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-1.5"
          >
            {BUILD_NOTES_CONTENT.categories.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative cursor-pointer rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    isSelected
                      ? "text-white"
                      : "text-[#475569] hover:text-[#0B1120]"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="buildNotesFilterPill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-xl libream-gradient shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>

          {/* Filtered Notes Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: LIBREAM_EASE }}
              className="mt-10 grid gap-6 md:grid-cols-3"
            >
              {filteredNotes.map((note, index) => (
                <motion.article
                  key={note.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.35,
                    delay: index * 0.06,
                    ease: LIBREAM_EASE,
                  }}
                  className="flex"
                >
                  <SpotlightCard
                    className="w-full"
                    innerClassName="bg-[#F8FAFC] flex flex-col"
                  >
                    <button
                      type="button"
                      onClick={() => setActiveNote(note)}
                      aria-label={`Read note: ${note.title}`}
                      className="group/img relative aspect-[16/10] w-full cursor-pointer overflow-hidden border-b border-[#E2E8F0] bg-slate-100 text-left"
                    >
                      <img
                        src={note.image}
                        alt={note.imageAlt}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover/img:scale-[1.03]"
                      />
                    </button>

                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${CATEGORY_STYLES[note.category]}`}
                        >
                          {note.category}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-[#475569]">
                          <Clock className="h-3.5 w-3.5 text-slate-400" />
                          {note.readTime}
                        </span>
                      </div>

                      <h2 className="mt-4 font-heading text-lg font-bold leading-snug text-[#0B1120] sm:text-[1.2rem]">
                        {note.title}
                      </h2>

                      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#475569]">
                        {note.excerpt}
                      </p>

                      <div className="mt-6 border-t border-[#E2E8F0] pt-4">
                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.97 }}
                          onClick={() => setActiveNote(note)}
                          className="group/btn inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-[#0B1120] transition-colors hover:text-[#2563EB]"
                        >
                          <span>Read Note</span>
                          <ArrowRight className="h-4 w-4 text-[#06B6D4] transition-transform duration-200 group-hover/btn:translate-x-1" />
                        </motion.button>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.article>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <AnimatePresence>
        {activeNote && (
          <NoteReaderDrawer
            note={activeNote}
            onClose={() => setActiveNote(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
