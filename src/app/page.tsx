import React from "react";
import { getAllBlogs } from "@/lib/blogs";
import { HomeExperience } from "@/components/HomeExperience";

export default function HomePage() {
  const recentBlogs = getAllBlogs().slice(0, 3);
  return <HomeExperience recentBlogs={recentBlogs} />;
}
