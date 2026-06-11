import PageHero from "@/components/PageHero";
import Footer from "@/components/Footer";
import AnimatedFill from "@/components/AnimatedFill";

type Note = { icon: string; title: string; meta: string; w: number };

const ML: Note[] = [
  { icon: "🤖", title: "ML A-Z — Supervised Learning", meta: "COURSE · 24 lessons", w: 55 },
  { icon: "🔮", title: "Deep Learning from Scratch", meta: "COURSE · 18 lessons", w: 30 },
  { icon: "⚡", title: "Python for ML", meta: "COURSE · 12 modules", w: 90 },
  { icon: "📊", title: "Statistics Fundamentals", meta: "COURSE · 10 modules", w: 70 },
];

const JP: Note[] = [
  { icon: "🇯🇵", title: "Japanese N2 文法", meta: "GRAMMAR · 172 patterns", w: 48 },
  { icon: "📝", title: "N2 Reading Comprehension", meta: "PRACTICE · 40 texts", w: 20 },
  { icon: "🔊", title: "N2 Listening Practice", meta: "AUDIO · 30 sessions", w: 15 },
];

function NoteCard({ note }: { note: Note }) {
  return (
    <div className="note-card">
      <div className="note-card-icon">{note.icon}</div>
      <div className="note-card-title">{note.title}</div>
      <div className="note-card-meta">{note.meta}</div>
      <div className="progress-bar">
        <AnimatedFill value={note.w} className="progress-fill" />
      </div>
      <div className="progress-pct">{note.w}%</div>
    </div>
  );
}

export default function LessonsPage() {
  return (
    <div className="page active">
      <PageHero labelKey="lessons_label" titleKey="lessons_title" subKey="lessons_sub" />
      <div className="section">
        <p className="section-label">Machine Learning</p>
        <div className="notes-grid" style={{ marginBottom: 48 }}>
          {ML.map((n) => (
            <NoteCard key={n.title} note={n} />
          ))}
        </div>
        <p className="section-label">Japanese</p>
        <div className="notes-grid">
          {JP.map((n) => (
            <NoteCard key={n.title} note={n} />
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}
