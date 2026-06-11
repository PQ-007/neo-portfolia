import Link from "next/link";
import PageHero from "@/components/PageHero";
import Footer from "@/components/Footer";
import AnimatedFill from "@/components/AnimatedFill";
import { getAllBooks, type BookMeta } from "@/lib/content";

function BookCard({ book }: { book: BookMeta }) {
  const done = book.progress >= 100;
  return (
    <Link href={`/books/${book.slug}`} className="note-card">
      <div className="note-card-icon">{book.icon}</div>
      <div className="note-card-title">{book.title}</div>
      <div className="note-card-meta">{book.author}</div>
      <div className="progress-bar">
        <AnimatedFill value={book.progress} className="progress-fill" />
      </div>
      <div className="progress-pct">{done ? "Done ✓" : `${book.progress}%`}</div>
    </Link>
  );
}

export default function BooksPage() {
  const books = getAllBooks();
  const reading = books.filter((b) => b.status === "reading");
  const finished = books.filter((b) => b.status === "finished");

  return (
    <div className="page active">
      <PageHero labelKey="books_label" titleKey="books_title" subKey="books_sub" />
      <div className="section">
        <p className="section-label">Currently Reading</p>
        <div className="notes-grid" style={{ marginBottom: 56 }}>
          {reading.map((b) => (
            <BookCard key={b.slug} book={b} />
          ))}
        </div>
        <p className="section-label">Finished</p>
        <div className="notes-grid">
          {finished.map((b) => (
            <BookCard key={b.slug} book={b} />
          ))}
        </div>
      </div>
      <Footer>
        <Link href="/">Home</Link>
      </Footer>
    </div>
  );
}
