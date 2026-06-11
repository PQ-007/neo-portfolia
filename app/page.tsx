import Link from "next/link";
import Hero from "@/components/home/Hero";
import Heatmap from "@/components/Heatmap";
import AnimatedFill from "@/components/AnimatedFill";
import Footer from "@/components/Footer";
import T from "@/components/T";

const STATS = [
  { num: "142", key: "stat1" },
  { num: "24", key: "stat2" },
  { num: "20", key: "stat3" },
  { num: "3", key: "stat4" },
];

const WORK = [
  { badge: "ML", href: "/lessons", titleKey: "work1_title", descKey: "work1_desc", w: 55 },
  { badge: "JP", href: "/lessons", titleKey: "work2_title", descKey: "work2_desc", w: 48 },
  { badge: "APP", href: "/projects", titleKey: "work3_title", descKey: "work3_desc", w: 70 },
];

export default function Home() {
  return (
    <div className="page active">
      <Hero />

      {/* STATS BAR */}
      <div className="stats-bar">
        {STATS.map((s) => (
          <div className="stat-cell" key={s.key}>
            <div className="stat-num">{s.num}</div>
            <T as="div" className="stat-label" k={s.key} />
          </div>
        ))}
      </div>

      <hr className="divider" style={{ marginTop: 0 }} />

      {/* INTRO STRIP */}
      <div className="intro-strip">
        <div className="intro-col">
          <div className="intro-col-label">About me</div>
          <T as="div" className="intro-col-title" k="intro1_title" />
          <T as="div" className="intro-col-body" k="intro1_body" />
          <Link href="/about" className="intro-col-link">
            Read more <span>→</span>
          </Link>
        </div>
        <div className="intro-strip-divider" />
        <div className="intro-col">
          <div className="intro-col-label">Right now</div>
          <T as="div" className="intro-col-title" k="intro2_title" />
          <T as="div" className="intro-col-body" k="intro2_body" />
          <Link href="/now" className="intro-col-link">
            See Now page <span>→</span>
          </Link>
        </div>
      </div>

      <hr className="divider" />

      {/* CURRENTLY WORKING ON */}
      <section className="section">
        <T as="p" className="section-label" k="working_label" />
        <T as="h2" className="section-title" k="working_title" />
        <div className="work-grid">
          {WORK.map((w) => (
            <Link href={w.href} className="work-card" key={w.titleKey}>
              <div className="work-card-badge">{w.badge}</div>
              <T as="div" className="work-card-title" k={w.titleKey} />
              <T as="div" className="work-card-desc" k={w.descKey} />
              <div className="work-card-progress">
                <div className="work-card-progress-label">
                  <span>Progress</span>
                  <span>{w.w}%</span>
                </div>
                <div className="work-card-bar">
                  <AnimatedFill value={w.w} className="work-card-fill" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <hr className="divider" />

      {/* FEATURED POST */}
      <section className="section">
        <p className="section-label">Latest Writing</p>
        <h2 className="section-title" style={{ marginBottom: 24 }}>
          From the Blog
        </h2>
        <Link href="/blog/starting-my-ml-journey" className="featured-post">
          <div className="featured-post-left">
            <div>
              <div className="featured-post-kicker">Featured post · May 2026</div>
              <T as="div" className="featured-post-title" k="feat_title" />
            </div>
            <div
              style={{
                fontFamily: "var(--mono)",
                fontSize: 11,
                opacity: 0.75,
                marginTop: 24,
              }}
            >
              5 min read
            </div>
          </div>
          <div className="featured-post-divider" />
          <div className="featured-post-right">
            <T as="div" className="featured-post-excerpt" k="feat_exc" />
            <div className="featured-post-meta">
              <span className="featured-post-date">May 03, 2026</span>
              <span className="featured-post-read">Read post →</span>
            </div>
          </div>
        </Link>
        <div style={{ marginTop: 20, textAlign: "right" }}>
          <Link
            href="/blog"
            className="intro-col-link"
            style={{ display: "inline-flex" }}
          >
            All posts →
          </Link>
        </div>
      </section>

      <hr className="divider" />

      {/* ACTIVITY HEATMAP */}
      <section className="section">
        <T as="p" className="section-label" k="activity_label" />
        <T as="h2" className="section-title" k="activity_title" />
        <div className="heatmap-meta">
          <div className="heatmap-stat">
            142 <T as="span" k="contributions" />
          </div>
          <div className="heatmap-legend">
            <span>less</span>
            <div className="heatmap-legend-cells">
              <div className="heatmap-cell" style={{ width: 10, height: 10 }} />
              <div className="heatmap-cell" data-level="1" style={{ width: 10, height: 10 }} />
              <div className="heatmap-cell" data-level="2" style={{ width: 10, height: 10 }} />
              <div className="heatmap-cell" data-level="3" style={{ width: 10, height: 10 }} />
              <div className="heatmap-cell" data-level="4" style={{ width: 10, height: 10 }} />
            </div>
            <span>more</span>
          </div>
        </div>
        <Heatmap />
      </section>

      <Footer center="room-for-me.vercel.app">
        <a href="https://github.com/bilguunpq" target="_blank" rel="noreferrer">
          GitHub
        </a>
        <Link href="/now">Now</Link>
        <Link href="/contact">Contact</Link>
      </Footer>
    </div>
  );
}
