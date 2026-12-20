import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, Clock, User } from "lucide-react";
import { getAllBlogSlugs, getAllBlogs, getBlogBySlug } from "@/lib/blogs";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";

interface BlogArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: BlogArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) {
    return { title: "Article Not Found" };
  }
  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.date,
      authors: [post.author],
      images: [post.coverImage],
    },
  };
}

function formatDate(dateStr: string): string {
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function BlogArticlePage({ params }: BlogArticlePageProps) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = getAllBlogs()
    .filter((p) => p.slug !== post.slug)
    .slice(0, 3);

  return (
    <article className="bg-white">
      {/* Top Article Header */}
      <header className="relative overflow-hidden border-b border-slate-200 bg-slate-50 py-14 sm:py-20">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[38rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-cyan-500/15 via-blue-600/15 to-transparent blur-3xl"
        />
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/blog"
            className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 transition-colors hover:text-slate-900"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-1" />
            <span>Back to Build Notes</span>
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-700">
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
              <Clock className="h-3.5 w-3.5 text-slate-500" />
              {post.readTime}
            </span>
          </div>

          <h1 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl lg:leading-[1.12]">
            {post.title}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            {post.description}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-5 border-t border-slate-200 pt-5 text-xs font-medium text-slate-500 sm:text-sm">
            <span className="inline-flex items-center gap-1.5 text-slate-900">
              <User className="h-4 w-4 text-cyan-600" />
              {post.author}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-4 w-4 text-blue-600" />
              {formatDate(post.date)}
            </span>
          </div>
        </div>
      </header>

      {/* Cover Image + Markdown Body */}
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-1.5 shadow-[0_10px_30px_-12px_rgba(15,23,42,0.18)]">
          <img
            src={post.coverImage}
            alt={post.title}
            className="aspect-[16/9] w-full rounded-2xl object-cover"
          />
        </div>

        <div className="mt-10 sm:mt-12">
          <MarkdownRenderer content={post.content} />
        </div>

        {/* Bottom CTA Card */}
        <div className="mt-14 rounded-3xl border border-cyan-500/25 bg-gradient-to-br from-cyan-500/10 via-white to-blue-600/15 p-7 sm:p-9">
          <h2 className="font-heading text-2xl font-extrabold text-slate-900">
            Want help building or growing your business?
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            From custom web and mobile apps to local SEO, paid ads, and clear
            ROI tracking, our team shares a straightforward plan.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full libream-gradient px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_30px_-10px_rgba(6,182,212,0.55)]"
            >
              <span>Talk to Our Team</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition-colors hover:border-slate-400 hover:bg-slate-100"
            >
              <span>Explore Services</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Related Articles */}
      {relatedPosts.length > 0 && (
        <section className="border-t border-slate-200 bg-slate-50 py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-heading text-2xl font-extrabold text-slate-900">
                More Build Notes from Libream
              </h2>
              <Link
                href="/blog"
                className="text-sm font-semibold text-cyan-700 hover:text-slate-900"
              >
                View all →
              </Link>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {relatedPosts.map((item) => (
                <Link
                  key={item.slug}
                  href={`/blog/${item.slug}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/60 hover:shadow-[0_20px_50px_-20px_rgba(6,182,212,0.22)]"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden border-b border-slate-200 bg-slate-100">
                    <img
                      src={item.coverImage}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-cyan-700">
                      {item.category} • {item.readTime}
                    </span>
                    <h3 className="mt-2 font-heading text-base font-bold text-slate-900 transition-colors group-hover:text-cyan-700">
                      {item.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
