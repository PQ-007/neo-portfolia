import Link from "next/link";
import PageHero from "@/components/PageHero";
import Footer from "@/components/Footer";
import AnimatedFill from "@/components/AnimatedFill";
import T from "@/components/T";

const FACTS = [
  "📍 Ulaanbaatar, Mongolia",
  "🎓 KOSEN · Info Engineering",
  "🤖 ML enthusiast",
  "🇯🇵 Japanese N2",
  "☕ Green tea drinker",
  "📚 ~20 books/year",
];

const TIMELINE = [
  {
    year: "2026",
    title: "Building Fl4shc4rd + ML deep dive",
    desc: "Working on my KOSEN diploma project — a spaced repetition flashcard app. Simultaneously going deep into machine learning fundamentals.",
  },
  {
    year: "2025",
    title: "Started this site + Japanese N2 prep",
    desc: "Launched Room For Me as a place to share notes and ideas. Started serious Japanese study with a goal of N2 by end of year.",
  },
  {
    year: "2024",
    title: "First steps in ML + Python",
    desc: "Took my first ML course. Fell in love with the idea of teaching machines to learn. Built small classifiers and prediction models as experiments.",
  },
  {
    year: "2023",
    title: "Enrolled at KOSEN",
    desc: "Started information engineering at KOSEN. First contact with real programming, algorithms, and hardware. The beginning of everything.",
  },
];

const SKILLS: { title: string; items: { name: string; w: number }[] }[] = [
  {
    title: "Languages",
    items: [
      { name: "Python", w: 85 },
      { name: "TypeScript", w: 70 },
      { name: "JavaScript", w: 75 },
      { name: "C / C++", w: 55 },
    ],
  },
  {
    title: "ML / Data",
    items: [
      { name: "PyTorch", w: 60 },
      { name: "scikit-learn", w: 72 },
      { name: "NumPy / Pandas", w: 80 },
      { name: "Jupyter", w: 88 },
    ],
  },
  {
    title: "Tools",
    items: [
      { name: "Git / GitHub", w: 82 },
      { name: "React Native", w: 65 },
      { name: "Obsidian", w: 90 },
      { name: "Linux / CLI", w: 68 },
    ],
  },
  {
    title: "Languages (Human)",
    items: [
      { name: "Mongolian", w: 100 },
      { name: "English", w: 82 },
      { name: "Japanese", w: 58 },
    ],
  },
];

export default function AboutPage() {
  return (
    <div className="page active">
      <PageHero labelKey="about_label" titleKey="about_title" subKey="about_sub" />

      {/* BIO + PHOTO */}
      <div className="section">
        <div className="about-grid">
          <div className="about-photo-col">
            <div className="about-photo-frame">
              <div className="about-photo-placeholder">B</div>
            </div>
            <div className="about-photo-badge">🇲🇳 Mongolia</div>
            <div className="about-social-links">
              <a
                href="https://github.com/bilguunpq"
                target="_blank"
                rel="noreferrer"
                className="social-link"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
                GitHub
              </a>
              <a href="#" className="social-link">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
                LinkedIn
              </a>
              <a href="mailto:bilguunpq@gmail.com" className="social-link">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                </svg>
                Email
              </a>
            </div>
          </div>
          <div className="about-bio-col">
            <T as="p" className="about-bio-lead" k="about_bio_lead" />
            <T as="p" className="about-bio-body" k="about_bio1" />
            <T as="p" className="about-bio-body" k="about_bio2" />
            <T as="p" className="about-bio-body" k="about_bio3" />
            <div className="about-facts">
              {FACTS.map((f) => (
                <div className="fact-chip" key={f}>
                  {f}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <hr className="divider" />

      {/* TIMELINE */}
      <div className="section">
        <p className="section-label">Timeline</p>
        <T as="h2" className="section-title" k="timeline_title" />
        <div className="timeline">
          {TIMELINE.map((tl) => (
            <div className="tl-item" key={tl.year}>
              <div className="tl-year">{tl.year}</div>
              <div className="tl-dot" />
              <div className="tl-content">
                <div className="tl-title">{tl.title}</div>
                <div className="tl-desc">{tl.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <hr className="divider" />

      {/* SKILLS */}
      <div className="section">
        <p className="section-label">Skills & Stack</p>
        <h2 className="section-title">What I Work With</h2>
        <div className="skills-grid">
          {SKILLS.map((group) => (
            <div className="skill-group" key={group.title}>
              <div className="skill-group-title">{group.title}</div>
              <div className="skill-list">
                {group.items.map((s) => (
                  <div className="skill-bar-item" key={s.name}>
                    <span>
                      {s.name}
                      <span>{s.w}%</span>
                    </span>
                    <div className="skill-track">
                      <AnimatedFill value={s.w} className="skill-fill" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer>
        <Link href="/">Home</Link>
        <Link href="/now">Now</Link>
        <Link href="/contact">Contact</Link>
      </Footer>
    </div>
  );
}
