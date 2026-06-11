"use client";

import Link from "next/link";
import T from "@/components/T";
import { useLanguage } from "@/lib/i18n";

export default function Hero() {
  const { lang, t } = useLanguage();
  const isMng = lang === "mng";

  return (
    <section id="hero">
      <div className="hero-glow" />
      <div className="hero-glow2" />
      <div className="hero-content">
        <T as="p" className="hero-eyebrow" k="hero_eyebrow" />

        {isMng ? (
          <div className="hero-name-mng" style={{ display: "block" }}>
            ᠪᠢᠯᠢᠭᠦᠨ<em>ᠲᠦᠰᠢᠭ</em>
          </div>
        ) : (
          <h1 className="hero-name">
            {lang === "mn" ? (
              <>
                Билгүүн<em>тушиг</em>
              </>
            ) : (
              <>
                Bilguun<em>tushig</em>
              </>
            )}
          </h1>
        )}

        <T as="p" className="hero-tagline" k="hero_tagline" />

        <div className="hero-tags">
          <T as="span" className="tag accent" k="tag1" />
          <T as="span" className="tag" k="tag2" />
          <T as="span" className="tag" k="tag3" />
          <T as="span" className="tag" k="tag4" />
        </div>

        <div className="hero-cta">
          <Link href="/about" className="btn btn-primary">
            {t("hero_cta1")}
          </Link>
          <Link href="/projects" className="btn btn-secondary">
            {t("hero_cta2")}
          </Link>
        </div>
      </div>

      {isMng && (
        <div className="mng-hero-panel visible">
          <div className="mng-vertical-text">
            ᠮᠠᠰᠢᠨ ᠰᠤᠷᠤᠯᠴᠠᠯ · ᠪᠦᠲᠦᠭᠡᠭᠴᠢ · ᠪᠢᠴᠢᠭᠴᠢ
          </div>
          <div className="mng-vertical-name">ᠪᠢᠯᠢᠭᠦᠨᠲᠦᠰᠢᠭ</div>
        </div>
      )}

      <div className="hero-scroll">
        <div className="hero-scroll-line" />
        <T as="span" k="scroll_hint" />
      </div>
    </section>
  );
}
