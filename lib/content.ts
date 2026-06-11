import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const CONTENT_ROOT = path.join(process.cwd(), "content");

/* ── BLOG ──────────────────────────────────────────────────────────── */
export type PostMeta = {
  slug: string;
  title: string;
  date: string; // ISO yyyy-mm-dd
  tags: string[]; // display form
  excerpt: string;
  readingTime: string;
};

function readDir(sub: string): string[] {
  const dir = path.join(CONTENT_ROOT, sub);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => f.endsWith(".mdx"));
}

export function getAllPosts(): PostMeta[] {
  return readDir("blog")
    .map((file) => {
      const slug = file.replace(/\.mdx$/, "");
      const raw = fs.readFileSync(path.join(CONTENT_ROOT, "blog", file), "utf8");
      const { data } = matter(raw);
      return {
        slug,
        title: data.title ?? slug,
        date: data.date ?? "1970-01-01",
        tags: data.tags ?? [],
        excerpt: data.excerpt ?? "",
        readingTime: data.readingTime ?? "",
      } as PostMeta;
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPost(slug: string): { meta: PostMeta; body: string } | null {
  const file = path.join(CONTENT_ROOT, "blog", `${slug}.mdx`);
  if (!fs.existsSync(file)) return null;
  const raw = fs.readFileSync(file, "utf8");
  const { data, content } = matter(raw);
  return {
    meta: {
      slug,
      title: data.title ?? slug,
      date: data.date ?? "1970-01-01",
      tags: data.tags ?? [],
      excerpt: data.excerpt ?? "",
      readingTime: data.readingTime ?? "",
    },
    body: content,
  };
}

/* ── BOOKS ─────────────────────────────────────────────────────────── */
export type BookMeta = {
  slug: string;
  title: string;
  author: string;
  icon: string;
  status: "reading" | "finished";
  progress: number; // 0–100
  order: number;
};

export function getAllBooks(): BookMeta[] {
  return readDir("books")
    .map((file) => {
      const slug = file.replace(/\.mdx$/, "");
      const raw = fs.readFileSync(path.join(CONTENT_ROOT, "books", file), "utf8");
      const { data } = matter(raw);
      return {
        slug,
        title: data.title ?? slug,
        author: data.author ?? "",
        icon: data.icon ?? "📖",
        status: (data.status ?? "reading") as BookMeta["status"],
        progress: Number(data.progress ?? 0),
        order: Number(data.order ?? 0),
      } as BookMeta;
    })
    .sort((a, b) => a.order - b.order);
}

export function getBook(slug: string): { meta: BookMeta; body: string } | null {
  const file = path.join(CONTENT_ROOT, "books", `${slug}.mdx`);
  if (!fs.existsSync(file)) return null;
  const raw = fs.readFileSync(file, "utf8");
  const { data, content } = matter(raw);
  return {
    meta: {
      slug,
      title: data.title ?? slug,
      author: data.author ?? "",
      icon: data.icon ?? "📖",
      status: (data.status ?? "reading") as BookMeta["status"],
      progress: Number(data.progress ?? 0),
      order: Number(data.order ?? 0),
    },
    body: content,
  };
}

/* ── shared helpers ────────────────────────────────────────────────── */
export function formatDateParts(iso: string): { md: string; year: string } {
  const d = new Date(iso + "T00:00:00");
  const md = d.toLocaleDateString("en-US", { month: "short", day: "2-digit" });
  return { md, year: String(d.getFullYear()) };
}
