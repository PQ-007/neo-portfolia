import Link from "next/link";
import PageHero from "@/components/PageHero";
import Footer from "@/components/Footer";
import BlogList, { type BlogItem } from "@/components/BlogList";
import { getAllPosts, formatDateParts } from "@/lib/content";

export default function BlogPage() {
  const items: BlogItem[] = getAllPosts().map((p) => {
    const { md, year } = formatDateParts(p.date);
    return {
      slug: p.slug,
      title: p.title,
      excerpt: p.excerpt,
      readingTime: p.readingTime,
      tags: p.tags,
      filter: p.tags.map((t) => t.toLowerCase()).join(","),
      md,
      year,
    };
  });

  return (
    <div className="page active">
      <PageHero labelKey="blog_label" titleKey="blog_title" subKey="blog_sub" />
      <div className="section">
        <BlogList items={items} />
      </div>
      <Footer>
        <Link href="/">Home</Link>
        <a href="https://github.com/bilguunpq" target="_blank" rel="noreferrer">
          GitHub
        </a>
      </Footer>
    </div>
  );
}
