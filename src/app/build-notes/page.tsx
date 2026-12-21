import React from "react";
import type { Metadata } from "next";
import { getAllBlogs } from "@/lib/blogs";
import { BlogExplorer } from "@/components/BlogExplorer";

export const metadata: Metadata = {
  title: "Build Notes — Guides on Software, Design & Digital Growth",
  description:
    "Clear, practical guides from the Libream team on building custom websites and apps, ranking on Google Search & Maps, running paid ads, and tracking real leads.",
};

export default function BuildNotesPage() {
  const posts = getAllBlogs();
  return <BlogExplorer posts={posts} />;
}
