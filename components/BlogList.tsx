"use client";

import { useState } from "react";
import Link from "next/link";

export type BlogItem = {
  slug: string;
  title: string;
  excerpt: string;
  readingTime: string;
  tags: string[];
  filter: string; // lowercased, comma-joined tags
  md: string;
  year: string;
};

const FILTERS: { label: string; value: string }[] = [
  { label: "All", value: "all" },
  { label: "ML", value: "ml" },
  { label: "Devlog", value: "devlog" },
  { label: "Japanese", value: "japanese" },
  { label: "Books", value: "books" },
  { label: "Reflection", value: "reflection" },
];

export default function BlogList({ items }: { items: BlogItem[] }) {
  const [active, setActive] = useState("all");

  const shown = items.filter(
    (p) => active === "all" || p.filter.includes(active),
  );

  return (
    <>
      <div className="blog-filters">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            className={`filter-btn${active === f.value ? " active" : ""}`}
            onClick={() => setActive(f.value)}
          >
            {f.label}
          </button>
        ))}
      </div>
      <div className="post-list">
        {shown.map((p) => (
          <Link key={p.slug} href={`/blog/${p.slug}`} className="post-item">
            <div className="post-date">
              {p.md}
              <br />
              {p.year}
            </div>
            <div>
              <div className="post-title">{p.title}</div>
              <div className="post-excerpt">{p.excerpt}</div>
              <div className="post-reading-time">{p.readingTime}</div>
              <div className="post-tags">
                {p.tags.map((t) => (
                  <span className="post-tag" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
