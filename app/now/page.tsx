import Link from "next/link";
import PageHero from "@/components/PageHero";
import Footer from "@/components/Footer";

const BLOCKS = [
  {
    icon: "🤖",
    title: "Machine Learning — going deep",
    body: [
      "I am in the middle of a serious ML push. Working through Hands-On Machine Learning by Géron chapter by chapter, running every code example, tweaking hyperparameters, and trying to break things. Currently on neural networks and backpropagation from scratch.",
      "Parallel to that I am doing Kaggle competitions — just for practice, not rankings. The feedback loop of a real dataset is way more useful than toy problems.",
    ],
  },
  {
    icon: "📱",
    title: "Building Fl4shc4rd",
    body: [
      "My KOSEN diploma project is a spaced repetition flashcard app built in React Native. I am currently implementing the SM-2 algorithm for review scheduling and designing the deck management UI. Release target: end of semester.",
      "Writing weekly devlogs here to keep myself accountable — and to have a record of decisions made.",
    ],
  },
  {
    icon: "🇯🇵",
    title: "Japanese — N2 grind",
    body: [
      "Studying 1.5 hours a day minimum. Morning: Anki vocab + grammar. Evening: reading comprehension practice texts. Listening with podcasts during commute. The goal is N2 this December — I am on track but kanji is humbling.",
    ],
  },
];

export default function NowPage() {
  return (
    <div className="page active">
      <PageHero
        label="A snapshot of my life"
        title="Now"
        sub="What I am focused on right now — updated May 2026."
      />
      <div className="section" style={{ maxWidth: 720 }}>
        <div className="now-meta">
          <span className="now-date-badge">📅 May 3, 2026 · Ulaanbaatar</span>
        </div>

        {BLOCKS.map((b) => (
          <div className="now-block" key={b.title}>
            <div className="now-block-icon">{b.icon}</div>
            <div>
              <div className="now-block-title">{b.title}</div>
              {b.body.map((p, i) => (
                <p className="now-block-body" key={i}>
                  {p}
                </p>
              ))}
            </div>
          </div>
        ))}

        {/* Reading block keeps its inline emphasis */}
        <div className="now-block">
          <div className="now-block-icon">📖</div>
          <div>
            <div className="now-block-title">Reading</div>
            <p className="now-block-body">
              Currently reading <em>The Gene</em> by Siddhartha Mukherjee — dense,
              beautiful writing about the history of genetics. Also slowly working
              through <em>Deep Learning</em> by Goodfellow as a reference alongside my
              courses.
            </p>
          </div>
        </div>

        <div className="now-block">
          <div className="now-block-icon">🌱</div>
          <div>
            <div className="now-block-title">Thinking about</div>
            <p className="now-block-body">
              How to make this site a genuine reflection of my thinking — not just a
              portfolio but a real digital garden where ideas can grow. Also thinking
              about where ML + education intersect and whether there is something
              worth building there.
            </p>
          </div>
        </div>

        <div className="now-footer-note">
          This page is inspired by Derek Sivers&apos;{" "}
          <a
            href="https://nownownow.com/about"
            target="_blank"
            rel="noreferrer"
            style={{ color: "var(--accent)" }}
          >
            nownownow.com
          </a>{" "}
          movement — a simple page that says what you are doing right now.
        </div>
      </div>
      <Footer left="© 2026 Bilguuntushig · Last updated May 2026">
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
      </Footer>
    </div>
  );
}
