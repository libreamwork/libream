import React from "react";
import { getAllBlogs } from "@/lib/blogs";
import { HomeExperience } from "@/components/HomeExperience";

export default function HomePage() {
  const recentBlogs = getAllBlogs();
  return <HomeExperience recentBlogs={recentBlogs} />;
}
