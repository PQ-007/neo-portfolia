import Link from "next/link";
import PageHero from "@/components/PageHero";
import Footer from "@/components/Footer";

export default function ProjectsPage() {
  return (
    <div className="page active">
      <PageHero labelKey="projects_label" titleKey="projects_title" subKey="projects_sub" />
      <div className="section">
        <div className="project-grid">
          {/* Fl4shc4rd */}
          <div className="project-card">
            <div className="project-card-header">
              Fl4sh
              <span className="project-status status-wip">In Progress</span>
            </div>
            <div className="project-card-body">
              <div className="project-card-title">Fl4shc4rd</div>
              <div className="project-card-desc">
                KOSEN diploma project — a spaced repetition flashcard app using the
                SM-2 algorithm. Custom decks, offline-first, dark mode, and export
                to Anki format.
              </div>
              <div className="project-card-stack">
                <span className="stack-chip">React Native</span>
                <span className="stack-chip">SQLite</span>
                <span className="stack-chip">TypeScript</span>
                <span className="stack-chip">Expo</span>
              </div>
              <div className="project-card-links">
                <Link href="/blog" className="project-link">
                  Devlog →
                </Link>
                <span className="project-link">GitHub →</span>
              </div>
            </div>
          </div>

          {/* Room For Me */}
          <div className="project-card">
            <div
              className="project-card-header"
              style={{ fontSize: 28, letterSpacing: "-.02em" }}
            >
              Room<em style={{ color: "var(--accent)" }}>4</em>Me
              <span className="project-status status-active">Live</span>
            </div>
            <div className="project-card-body">
              <div className="project-card-title">Room For Me</div>
              <div className="project-card-desc">
                This site — my personal digital garden and knowledge base. Built on
                Quartz v4 + Obsidian. Notes, blog posts, book annotations, and
                learning logs.
              </div>
              <div className="project-card-stack">
                <span className="stack-chip">Quartz v4</span>
                <span className="stack-chip">Obsidian</span>
                <span className="stack-chip">Markdown</span>
                <span className="stack-chip">Vercel</span>
              </div>
              <div className="project-card-links">
                <span className="project-link">Visit site →</span>
                <span className="project-link">GitHub →</span>
              </div>
            </div>
          </div>

          {/* ML Experiments */}
          <div className="project-card">
            <div
              className="project-card-header"
              style={{ background: "var(--accent-soft)", color: "var(--accent)" }}
            >
              ML 🧪
              <span className="project-status status-active">Active</span>
            </div>
            <div className="project-card-body">
              <div className="project-card-title">ML Experiments</div>
              <div className="project-card-desc">
                A collection of notebooks from my ML learning journey. Kaggle
                competitions, CNN classifiers for Mongolian script recognition, NLP
                experiments with Mongolian text.
              </div>
              <div className="project-card-stack">
                <span className="stack-chip">Python</span>
                <span className="stack-chip">PyTorch</span>
                <span className="stack-chip">scikit-learn</span>
                <span className="stack-chip">Jupyter</span>
              </div>
              <div className="project-card-links">
                <span className="project-link">GitHub →</span>
                <Link href="/lessons" className="project-link">
                  Notes →
                </Link>
              </div>
            </div>
          </div>

          {/* MN-JP Dictionary Scraper */}
          <div className="project-card">
            <div
              className="project-card-header"
              style={{ background: "oklch(.93 .03 150)", color: "oklch(.35 .12 150)" }}
            >
              語 🇯🇵
              <span className="project-status status-wip">WIP</span>
            </div>
            <div className="project-card-body">
              <div className="project-card-title">MN-JP Dictionary Scraper</div>
              <div className="project-card-desc">
                A Mongolian–Japanese dictionary data pipeline. Scraped, cleaned, and
                formatted 40,000+ entries into a queryable format. Powers vocabulary
                lookups in Fl4shc4rd.
              </div>
              <div className="project-card-stack">
                <span className="stack-chip">Python</span>
                <span className="stack-chip">BeautifulSoup</span>
                <span className="stack-chip">SQLite</span>
              </div>
              <div className="project-card-links">
                <span className="project-link">GitHub →</span>
              </div>
            </div>
          </div>
        </div>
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
