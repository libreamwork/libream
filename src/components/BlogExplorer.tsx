"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Calendar, Clock, Search, User } from "lucide-react";
import type { BlogPostMeta } from "@/lib/blogs";
import {
  LIBREAM_EASE,
  PageHero,
  SpotlightCard,
} from "@/components/MotionPrimitives";

function formatDate(dateStr: string): string {
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function BlogExplorer({ posts }: { posts: BlogPostMeta[] }) {
  const categories = useMemo(() => {
    const unique = Array.from(new Set(posts.map((p) => p.category)));
    return ["All", ...unique];
  }, [posts]);

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [query, setQuery] = useState("");

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const catMatch =
        selectedCategory === "All" || post.category === selectedCategory;
      const searchMatch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.description.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      return catMatch && searchMatch;
    });
  }, [posts, selectedCategory, query]);

  return (
    <div>
      <PageHero
        eyebrow="Build Notes"
        heading="Practical Guides on Software, Design & Growth"
        subheading="Clear, helpful notes on building websites and apps, getting found on Google, running better ads, and tracking real leads."
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Category Filter Pills + Search */}
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div
              role="tablist"
              aria-label="Filter blog articles by category"
              className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-1.5"
            >
              {categories.map((category) => {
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
                        layoutId="blogCategoryPill"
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

            <div className="relative w-full sm:max-w-xs">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles..."
                aria-label="Search blog articles"
                className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] py-2.5 pl-10 pr-4 text-sm text-[#0B1120] placeholder:text-slate-400 transition-colors focus:border-[#06B6D4] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/25"
              />
            </div>
          </div>

          {/* Blog Posts Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${selectedCategory}-${query}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: LIBREAM_EASE }}
              className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
            >
              {filteredPosts.length === 0 ? (
                <div className="col-span-full rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-12 text-center">
                  <p className="font-heading text-lg font-bold text-[#0B1120]">
                    No matching articles found
                  </p>
                  <p className="mt-2 text-sm text-[#475569]">
                    Try another keyword or switch back to All categories.
                  </p>
                </div>
              ) : (
                filteredPosts.map((post, index) => (
                  <motion.article
                    key={post.slug}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.38,
                      delay: index * 0.06,
                      ease: LIBREAM_EASE,
                    }}
                    className="flex"
                  >
                    <SpotlightCard
                      className="w-full"
                      innerClassName="bg-[#F8FAFC] flex flex-col"
                    >
                      <Link
                        href={`/blog/${post.slug}`}
                        className="group/img block aspect-[16/10] w-full overflow-hidden border-b border-[#E2E8F0] bg-slate-100"
                      >
                        <img
                          src={post.coverImage}
                          alt={post.title}
                          className="h-full w-full object-cover transition-transform duration-700 group-hover/img:scale-[1.03]"
                        />
                      </Link>

                      <div className="flex flex-1 flex-col p-6">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="inline-flex items-center rounded-full border border-cyan-500/25 bg-cyan-50 px-2.5 py-0.5 text-[11px] font-semibold text-[#2563EB]">
                            {post.category}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-[#475569]">
                            <Clock className="h-3.5 w-3.5 text-slate-400" />
                            {post.readTime}
                          </span>
                        </div>

                        <h2 className="mt-4 font-heading text-lg font-bold leading-snug text-[#0B1120] sm:text-[1.2rem]">
                          <Link
                            href={`/blog/${post.slug}`}
                            className="transition-colors hover:text-[#2563EB]"
                          >
                            {post.title}
                          </Link>
                        </h2>

                        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#475569]">
                          {post.description}
                        </p>

                        <div className="mt-5 flex items-center justify-between border-t border-[#E2E8F0] pt-4">
                          <div className="flex items-center gap-3 text-xs text-[#475569]">
                            <span className="inline-flex items-center gap-1">
                              <User className="h-3.5 w-3.5 text-slate-400" />
                              {post.author}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Calendar className="h-3.5 w-3.5 text-slate-400" />
                              {formatDate(post.date)}
                            </span>
                          </div>

                          <Link
                            href={`/blog/${post.slug}`}
                            className="group/btn inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1120] transition-colors hover:text-[#2563EB]"
                          >
                            <span>Read</span>
                            <ArrowRight className="h-3.5 w-3.5 text-[#06B6D4] transition-transform duration-200 group-hover/btn:translate-x-1" />
                          </Link>
                        </div>
                      </div>
                    </SpotlightCard>
                  </motion.article>
                ))
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
