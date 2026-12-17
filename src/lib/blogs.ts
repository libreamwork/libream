import fs from "fs";
import path from "path";

export interface BlogPostMeta {
  slug: string;
  title: string;
  description: string;
  author: string;
  date: string;
  category: string;
  coverImage: string;
  readTime: string;
}

export interface BlogPost extends BlogPostMeta {
  content: string;
}

const BLOGS_DIR = path.join(process.cwd(), "src", "content", "blogs");

function toSlug(filename: string): string {
  return filename
    .replace(/\.md$/i, "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function estimateReadTime(text: string): string {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const mins = Math.max(1, Math.ceil(words / 210));
  return `${mins} min read`;
}

function parseFrontmatter(raw: string): {
  data: Record<string, string>;
  content: string;
} {
  const normalized = raw.replace(/\r\n/g, "\n");
  const match = normalized.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) {
    return { data: {}, content: normalized.trim() };
  }

  const frontmatterBlock = match[1];
  const body = match[2].trim();
  const data: Record<string, string> = {};

  for (const line of frontmatterBlock.split("\n")) {
    const colonIdx = line.indexOf(":");
    if (colonIdx === -1) continue;
    const key = line.slice(0, colonIdx).trim();
    let value = line.slice(colonIdx + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    data[key] = value;
  }

  return { data, content: body };
}

export function getAllBlogs(): BlogPostMeta[] {
  if (!fs.existsSync(BLOGS_DIR)) {
    return [];
  }

  const files = fs
    .readdirSync(BLOGS_DIR)
    .filter((file) => file.toLowerCase().endsWith(".md"));

  const posts: BlogPostMeta[] = files.map((file) => {
    const fullPath = path.join(BLOGS_DIR, file);
    const raw = fs.readFileSync(fullPath, "utf-8");
    const { data, content } = parseFrontmatter(raw);
    const slug = toSlug(file);

    return {
      slug,
      title: data.title || slug.replace(/-/g, " "),
      description: data.description || "",
      author: data.author || "Libream Team",
      date: data.date || "2026-12-01",
      category: data.category || "Insights",
      coverImage: data.coverImage || "/images/topic-digital-marketing.jpg",
      readTime: estimateReadTime(content),
    };
  });

  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getBlogBySlug(slug: string): BlogPost | null {
  if (!fs.existsSync(BLOGS_DIR)) {
    return null;
  }

  const files = fs
    .readdirSync(BLOGS_DIR)
    .filter((file) => file.toLowerCase().endsWith(".md"));

  const matchedFile = files.find((file) => toSlug(file) === slug);
  if (!matchedFile) return null;

  const fullPath = path.join(BLOGS_DIR, matchedFile);
  const raw = fs.readFileSync(fullPath, "utf-8");
  const { data, content } = parseFrontmatter(raw);

  return {
    slug: toSlug(matchedFile),
    title: data.title || slug.replace(/-/g, " "),
    description: data.description || "",
    author: data.author || "Libream Team",
    date: data.date || "2026-12-01",
    category: data.category || "Insights",
    coverImage: data.coverImage || "/images/note-mvp.jpg",
    readTime: estimateReadTime(content),
    content,
  };
}

export function getAllBlogSlugs(): string[] {
  return getAllBlogs().map((post) => post.slug);
}
