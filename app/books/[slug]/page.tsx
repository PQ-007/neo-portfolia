import Link from "next/link";
import { notFound } from "next/navigation";
import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import Footer from "@/components/Footer";
import AnimatedFill from "@/components/AnimatedFill";
import { getAllBooks, getBook } from "@/lib/content";

export function generateStaticParams() {
  return getAllBooks().map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const book = getBook(slug);
  return { title: book ? `${book.meta.title} — Book Notes` : "Not found" };
}

export default async function BookPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const book = getBook(slug);
  if (!book) notFound();

  const { content } = await compileMDX({
    source: book.body,
    options: { mdxOptions: { remarkPlugins: [remarkGfm] } },
  });
  const done = book.meta.progress >= 100;

  return (
    <div className="page active">
      <div className="page-hero">
        <p className="page-hero-label">{book.meta.icon} Book Notes</p>
        <h1 className="page-hero-title">{book.meta.title}</h1>
        <p className="page-hero-sub">{book.meta.author}</p>
      </div>
      <div className="section" style={{ maxWidth: 760 }}>
        <div className="progress-bar">
          <AnimatedFill value={book.meta.progress} className="progress-fill" />
        </div>
        <div className="progress-pct" style={{ marginBottom: 28 }}>
          {done ? "Done ✓" : `${book.meta.progress}%`}
        </div>
        <article className="mdx-body">{content}</article>
        <div style={{ marginTop: 44 }}>
          <Link href="/books" className="intro-col-link" style={{ display: "inline-flex" }}>
            ← All books
          </Link>
        </div>
      </div>
      <Footer>
        <Link href="/books">Books</Link>
        <Link href="/">Home</Link>
      </Footer>
    </div>
  );
}
