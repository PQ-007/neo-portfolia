import Link from "next/link";
import PageHero from "@/components/PageHero";
import Footer from "@/components/Footer";

const SECTIONS: { title: string; items: { name: string; desc: string }[] }[] = [
  {
    title: "💻 Hardware",
    items: [
      {
        name: "MacBook Air M2",
        desc: "My main machine. Fast, silent, long battery. Perfect for code, writing, and light ML training. Heavier models go to cloud.",
      },
      {
        name: 'External monitor — 27" 1440p',
        desc: "Single external display keeps the desk clean. IPS panel, easy on the eyes for long sessions.",
      },
      {
        name: "Mechanical keyboard — Keychron K3",
        desc: "Brown switches. Tactile without being too loud. Compact 75% layout.",
      },
      {
        name: "Logitech MX Master 3",
        desc: "The scroll wheel is in a class of its own. Horizontal scroll is genuinely useful in VS Code.",
      },
    ],
  },
  {
    title: "⚙️ Dev Tools",
    items: [
      {
        name: "VS Code",
        desc: "With the GitHub Dark Default theme. Extensions: Pylance, ESLint, GitLens, Prettier, Error Lens.",
      },
      {
        name: "Warp Terminal",
        desc: "AI-powered terminal. The block-based output is genuinely better for reading command results.",
      },
      {
        name: "Jupyter Lab",
        desc: "For all ML experiments. Notebooks for exploration, .py scripts for anything production-ish.",
      },
      {
        name: "GitHub",
        desc: "Version control for everything — even my Obsidian vault. Private repos for work in progress.",
      },
      {
        name: "Vercel",
        desc: "Hosting this site and other static projects. Zero config deploys from GitHub.",
      },
    ],
  },
  {
    title: "🧠 Thinking & Writing",
    items: [
      {
        name: "Obsidian",
        desc: "My second brain. All notes, ideas, and reading annotations live here. Linked notes, daily journal, project tracking. The graph view is satisfying but not actually that useful.",
      },
      {
        name: "Anki",
        desc: "Spaced repetition for Japanese vocabulary and kanji. 20–30 new cards/day, 100+ reviews. The most boring habit with the most compound returns.",
      },
      {
        name: "Readwise Reader",
        desc: "RSS, articles, and PDFs in one place. Highlights sync to Obsidian automatically.",
      },
      {
        name: "Things 3",
        desc: "Task management. Simple, opinionated, fast. Area → Project → Task hierarchy works well for my brain.",
      },
    ],
  },
  {
    title: "🎵 Audio & Focus",
    items: [
      {
        name: "Sony WH-1000XM5",
        desc: "Best noise-canceling I have tried. A library in a crowded room.",
      },
      {
        name: "Brain.fm / Lo-fi streams",
        desc: "Brain.fm for deep focus sessions. Lo-fi YouTube mixes for lighter work.",
      },
    ],
  },
];

export default function UsesPage() {
  return (
    <div className="page active">
      <PageHero
        label="My Setup"
        title="Uses"
        sub="The tools, apps, and gear I use every day."
      />
      <div className="section" style={{ maxWidth: 760 }}>
        {SECTIONS.map((sec) => (
          <div className="uses-section" key={sec.title}>
            <h3 className="uses-section-title">{sec.title}</h3>
            <div className="uses-list">
              {sec.items.map((item) => (
                <div className="uses-item" key={item.name}>
                  <div className="uses-item-name">{item.name}</div>
                  <div className="uses-item-desc">{item.desc}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <Footer>
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
      </Footer>
    </div>
  );
}
