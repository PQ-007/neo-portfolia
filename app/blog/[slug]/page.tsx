import Link from "next/link";
import { notFound } from "next/navigation";
import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import Footer from "@/components/Footer";
import { getAllPosts, getPost, formatDateParts } from "@/lib/content";

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  return { title: post ? `${post.meta.title} — Bilguuntushig` : "Not found" };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const { content } = await compileMDX({
    source: post.body,
    options: { mdxOptions: { remarkPlugins: [remarkGfm] } },
  });
  const { md, year } = formatDateParts(post.meta.date);

  return (
    <div className="page active">
      <div className="page-hero">
        <p className="page-hero-label">
          {md}, {year} · {post.meta.readingTime}
        </p>
        <h1 className="page-hero-title">{post.meta.title}</h1>
        <div className="post-tags" style={{ marginTop: 18 }}>
          {post.meta.tags.map((t) => (
            <span className="post-tag" key={t}>
              {t}
            </span>
          ))}
        </div>
      </div>
      <div className="section" style={{ maxWidth: 760 }}>
        <article className="mdx-body">{content}</article>
        <div style={{ marginTop: 44 }}>
          <Link href="/blog" className="intro-col-link" style={{ display: "inline-flex" }}>
            ← All posts
          </Link>
        </div>
      </div>
      <Footer>
        <Link href="/blog">Blog</Link>
        <Link href="/">Home</Link>
      </Footer>
    </div>
  );
}
