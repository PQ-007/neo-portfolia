"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type Lang = "en" | "mn" | "mng" | "jp";

/* ── TRANSLATIONS (ported verbatim from the prototype) ─────────────── */
export const translations: Record<Lang, Record<string, string>> = {
  en: {
    nav_home: "About", nav_blog: "Blog", nav_books: "Books", nav_lessons: "Lessons",
    nav_projects: "Projects", nav_now: "Now", nav_uses: "Uses",
    hero_eyebrow: "KOSEN Student · Mongolia",
    hero_tagline: "ML learner, builder, and writer. I share what I learn — code, books, ideas.",
    hero_cta1: "Learn About Me", hero_cta2: "View Projects",
    tag1: "Machine Learning", tag2: "Japanese N2", tag3: "Fl4shc4rd App", tag4: "Building in public",
    scroll_hint: "scroll",
    stat1: "Learning days", stat2: "Blog posts", stat3: "Books read", stat4: "Projects live",
    intro1_title: "KOSEN student from Ulaanbaatar, deep in ML and Japanese.",
    intro1_body: "I study information engineering and spend most of my time building things, reading, and learning in public. This is my corner of the internet.",
    intro2_title: "Building Fl4shc4rd, grinding ML, studying N2.",
    intro2_body: "Working on my diploma project, running ML experiments, and doing 1.5 hours of Japanese every day. See what I am up to this month.",
    working_label: "Currently Working On", working_title: "In Progress",
    work1_title: "Machine Learning A-Z", work1_desc: "Supervised, unsupervised, reinforcement learning. Deep learning from scratch.",
    work2_title: "Japanese N2 Grammar", work2_desc: "文法勉強中 — Grammar patterns and reading comprehension for the N2 exam.",
    work3_title: "Fl4shc4rd", work3_desc: "KOSEN diploma flashcard app. SM-2 algorithm, custom decks, offline support.",
    feat_title: "Starting my ML journey from scratch",
    feat_exc: "Why I decided to stop dabbling and learn machine learning properly — the mindset shift, the resources I chose, and the system I built to actually stick with it.",
    activity_label: "Activity", activity_title: "Learning Streak", contributions: "contributions this year",
    blog_label: "Thoughts & Logs", blog_title: "Blog", blog_sub: "Internship logs, ML notes, book reflections, and tech essays.",
    books_label: "What I am Reading", books_title: "Book Notes", books_sub: "Annotated reading notes — technical books, science, history, and ideas.",
    lessons_label: "Study Notes", lessons_title: "Lesson Notes", lessons_sub: "My notes from ML courses, Japanese study, and everything in between.",
    projects_label: "What I Build", projects_title: "Projects", projects_sub: "Apps, experiments, and side projects — mostly built in public.",
    about_label: "Who I Am", about_title: "About Me", about_sub: "Student, builder, perpetual learner from Ulaanbaatar, Mongolia.",
    about_bio_lead: "Hi — I am Bilguuntushig, a KOSEN student from Ulaanbaatar, Mongolia.",
    about_bio1: "Right now I am deep into machine learning — working through courses, reading papers, and running small experiments.",
    about_bio2: "I am also studying Japanese seriously, aiming for N2. Languages fascinate me.",
    about_bio3: "This site is my digital garden — a place to think out loud, share notes, and document the journey.",
    timeline_title: "My Story So Far",
  },
  mn: {
    nav_home: "Миний тухай", nav_blog: "Блог", nav_books: "Ном", nav_lessons: "Хичээл",
    nav_projects: "Төсөл", nav_now: "Одоо", nav_uses: "Хэрэгсэл",
    hero_eyebrow: "KOSEN Оюутан · Монгол",
    hero_tagline: "ML суралцагч, бүтээгч, бичигч. Сурсан зүйлээ хуваалцдаг.",
    hero_cta1: "Миний тухай", hero_cta2: "Төслүүд",
    tag1: "Машин сургалт", tag2: "Япон N2", tag3: "Fl4shc4rd", tag4: "Нийтэд ил байдлаар",
    scroll_hint: "доош",
    stat1: "Суралцсан өдөр", stat2: "Блог нийтлэл", stat3: "Уншсан ном", stat4: "Төсөл",
    intro1_title: "Улаанбаатарын KOSEN оюутан, ML болон Японд зориулагдсан.",
    intro1_body: "Мэдээллийн инженерчлэл судалдаг. Бүтээж, уншиж, нийтэд суралцаж явдаг.",
    intro2_title: "Fl4shc4rd барьж, ML судалж, N2 бэлдэж байна.",
    intro2_body: "Дипломын төсөл, ML туршилт, өдөр бүр 1.5 цаг Япон хэл.",
    working_label: "Одоо хийж буй", working_title: "Явагдаж буй",
    work1_title: "ML A-Z", work1_desc: "Хянаж, хянагдалгүй, бэхжүүлэх суралцахыг хамарсан.",
    work2_title: "Япон N2 дүрэм", work2_desc: "文法勉強中 — N2 дүрмийн загвар, уншлага.",
    work3_title: "Fl4shc4rd", work3_desc: "KOSEN дипломын флэшкард апп.",
    feat_title: "ML аяллыг эхнээс эхлэх нь",
    feat_exc: "ML-ийг зөв сурахаар шийдсэн шалтгаан, сонгосон эх сурвалж, тогтвортой суралцах систем.",
    activity_label: "Үйл ажиллагаа", activity_title: "Суралцах дараалал", contributions: "оролцоо энэ жил",
    blog_label: "Бодол & Тэмдэглэл", blog_title: "Блог", blog_sub: "Дадлага, ML тэмдэглэл, ном эргэцүүлэл.",
    books_label: "Уншиж буй", books_title: "Номын тэмдэглэл", books_sub: "Тайлбарласан уншлагын тэмдэглэл.",
    lessons_label: "Судалгааны тэмдэглэл", lessons_title: "Хичээлийн тэмдэглэл", lessons_sub: "ML хичээл, Япон судалгааны тэмдэглэл.",
    projects_label: "Би юу бүтээдэг", projects_title: "Төслүүд", projects_sub: "Апп, туршилт, нийтэд ил төслүүд.",
    about_label: "Хэн бэ", about_title: "Миний тухай", about_sub: "Улаанбаатарын оюутан, бүтээгч.",
    about_bio_lead: "Сайн уу — Би Билгүүнтушиг, Улаанбаатараас KOSEN оюутан.",
    about_bio1: "Одоо машин сургалтыг гүнзгий судалж байна.",
    about_bio2: "Япон хэлийг N2 зорилтоор 真剣に суралцаж байна.",
    about_bio3: "Энэ сайт бол миний дижитал цэцэрлэгт хүрээлэн.",
    timeline_title: "Миний түүх",
  },
  mng: {
    nav_home: "About", nav_blog: "ᠪᠢᠴᠢᠭ", nav_books: "ᠨᠣᠮ", nav_lessons: "ᠬᠢᠴᠢᠶᠡᠯ",
    nav_projects: "ᠲᠥᠰᠦᠯ", nav_now: "ᠣᠳᠣ", nav_uses: "ᠬᠡᠷᠡᠭᠰᠡᠯ",
    hero_eyebrow: "KOSEN ᠣᠶᠤᠲᠠᠨ · ᠮᠣᠩᠭᠣᠯ",
    hero_tagline: "ᠮᠠᠰᠢᠨ ᠰᠤᠷᠤᠯᠴᠠᠯ ᠤᠨ ᠰᠤᠷᠤᠭᠴᠢ᠂ ᠪᠦᠲᠦᠭᠡᠭᠴᠢ᠂ ᠪᠢᠴᠢᠭᠴᠢ᠃",
    hero_cta1: "ᠮᠢᠨᠦ ᠲᠤᠬᠠᠢ", hero_cta2: "ᠲᠥᠰᠦᠯ ᠦᠵᠡᠬᠦ",
    tag1: "ᠮᠠᠰᠢᠨ ᠰᠤᠷᠤᠯᠴᠠᠯ", tag2: "ᠶᠠᠫᠣᠨ N2", tag3: "Fl4shc4rd", tag4: "ᠨᠡᠶᠢᠲᠡᠳ ᠪᠦᠲᠦᠭᠡᠬᠦ",
    scroll_hint: "ᠳᠣᠷᠤᠭᠰᠢ",
    stat1: "ᠰᠤᠷᠤᠯᠴᠠᠭᠰᠠᠨ ᠡᠳᠦᠷ", stat2: "ᠪᠢᠴᠢᠭ ᠨᠢᠶᠲᠯᠡᠯ", stat3: "ᠤᠩᠰᠢᠭᠰᠠᠨ ᠨᠣᠮ", stat4: "ᠲᠥᠰᠦᠯ",
    intro1_title: "ᠤᠯᠠᠭᠠᠨᠪᠠᠭᠠᠲᠤᠷ ᠤᠨ KOSEN ᠣᠶᠤᠲᠠᠨ᠃",
    intro1_body: "ᠮᠡᠳᠡᠭᠡᠯᠡᠯ ᠤᠨ ᠢᠨᠵᠧᠨᠧᠷᠢᠩ ᠰᠤᠳᠤᠯᠵᠤ᠂ ᠪᠦᠲᠦᠭᠡᠵᠦ᠂ ᠤᠩᠰᠢᠵᠤ᠂ ᠰᠤᠷᠤᠯᠴᠠᠨ᠎ᠠ᠃",
    intro2_title: "Fl4shc4rd ᠪᠠᠷᠢᠵᠤ᠂ ML ᠰᠤᠳᠤᠯᠵᠤ᠂ N2 ᠪᠡᠯᠡᠳᠬᠡᠵᠦ ᠪᠤᠢ᠃",
    intro2_body: "ᠳᠢᠫᠯᠣᠮ ᠤᠨ ᠲᠥᠰᠦᠯ᠂ ML ᠲᠤᠷᠰᠢᠯᠲᠠ᠂ ᠡᠳᠦᠷ ᠪᠦᠷᠢ 1.5 ᠴᠠᠭ ᠶᠠᠫᠣᠨ ᠬᠡᠯᠡ᠃",
    working_label: "ᠣᠳᠣ ᠬᠢᠵᠦ ᠪᠤᠢ", working_title: "ᠶᠠᠪᠤᠭᠳᠠᠵᠤ ᠪᠤᠢ",
    work1_title: "ML A-Z", work1_desc: "ᠮᠠᠰᠢᠨ ᠰᠤᠷᠤᠯᠴᠠᠯ ᠢ ᠡᠬᠢᠨ ᠡᠴᠡ᠃",
    work2_title: "ᠶᠠᠫᠣᠨ N2 ᠳᠦᠷᠢᠮ", work2_desc: "N2 ᠰᠢᠯᠭᠠᠯᠲᠠ ᠳᠦ ᠵᠣᠷᠢᠭᠤᠯᠤᠭᠰᠠᠨ᠃",
    work3_title: "Fl4shc4rd", work3_desc: "KOSEN ᠳ᠋ᠢᠫᠯᠣᠮ ᠤᠨ ᠹᠯᠡᠱᠺᠠᠷᠳ ᠠᠫᠫ᠃",
    feat_title: "ML ᠠᠶᠠᠯᠠᠯ ᠢ ᠡᠬᠢᠨ ᠡᠴᠡ ᠡᠬᠢᠯᠡᠬᠦ ᠨᠢ",
    feat_exc: "ML ᠶᠢ ᠵᠦᠪ ᠰᠤᠷᠬᠤ ᠪᠠᠷ ᠰᠢᠢᠳᠦᠭᠰᠡᠨ ᠱᠠᠯᠲᠠᠭᠠᠨ᠃",
    activity_label: "ᠦᠢᠯᠡ ᠠᠵᠢᠯᠯᠠᠭ᠎ᠠ", activity_title: "ᠰᠤᠷᠤᠯᠴᠠᠯ ᠤᠨ ᠳᠠᠷᠠᠭᠠᠯᠠᠯ", contributions: "ᠣᠷᠣᠯᠴᠠᠭ᠎ᠠ ᠡᠨᠡ ᠵᠢᠯ",
    blog_label: "ᠪᠣᠳᠣᠯ & ᠲᠡᠮᠳᠡᠭᠯᠡᠯ", blog_title: "ᠪᠢᠴᠢᠭ", blog_sub: "ᠳᠠᠳᠠᠯᠭ᠎ᠠ᠂ ML ᠲᠡᠮᠳᠡᠭᠯᠡᠯ᠃",
    books_label: "ᠤᠩᠰᠢᠵᠤ ᠪᠤᠢ", books_title: "ᠨᠣᠮ ᠤᠨ ᠲᠡᠮᠳᠡᠭᠯᠡᠯ", books_sub: "ᠲᠠᠶᠢᠯᠪᠤᠷᠢᠯᠠᠭᠰᠠᠨ ᠤᠩᠰᠢᠯᠭ᠎ᠠ᠃",
    lessons_label: "ᠰᠤᠳᠤᠯᠭᠠᠨ ᠤ ᠲᠡᠮᠳᠡᠭᠯᠡᠯ", lessons_title: "ᠬᠢᠴᠢᠶᠡᠯ ᠦᠨ ᠲᠡᠮᠳᠡᠭᠯᠡᠯ", lessons_sub: "ML᠂ ᠶᠠᠫᠣᠨ ᠬᠢᠴᠢᠶᠡᠯ ᠤᠨ ᠲᠡᠮᠳᠡᠭᠯᠡᠯ᠃",
    projects_label: "ᠪᠢ ᠶᠤᠤ ᠪᠦᠲᠦᠭᠡᠳᠡᠭ", projects_title: "ᠲᠥᠰᠦᠯ", projects_sub: "ᠠᠫᠫ᠂ ᠲᠤᠷᠰᠢᠯᠲᠠ᠃",
    about_label: "ᠬᠡᠨ ᠪᠤᠢ", about_title: "ᠮᠢᠨᠦ ᠲᠤᠬᠠᠢ", about_sub: "ᠤᠯᠠᠭᠠᠨᠪᠠᠭᠠᠲᠤᠷ ᠤᠨ ᠣᠶᠤᠲᠠᠨ᠃",
    about_bio_lead: "ᠰᠠᠶᠢᠨ ᠪᠠᠶᠢᠨ᠎ᠠ — ᠪᠢ ᠪᠢᠯᠢᠭᠦᠨᠲᠦᠰᠢᠭ᠂ ᠤᠯᠠᠭᠠᠨᠪᠠᠭᠠᠲᠤᠷ ᠡᠴᠡ KOSEN ᠣᠶᠤᠲᠠᠨ᠃",
    about_bio1: "ᠣᠳᠣ ᠮᠠᠰᠢᠨ ᠰᠤᠷᠤᠯᠴᠠᠯ ᠢ ᠭᠦᠨᠵᠡᠭᠡᠢ ᠰᠤᠳᠤᠯᠵᠤ ᠪᠠᠶᠢᠨ᠎ᠠ᠃",
    about_bio2: "ᠶᠠᠫᠣᠨ ᠬᠡᠯᠡ N2 ᠵᠣᠷᠢᠯᠭ᠎ᠠ ᠪᠠᠷ ᠰᠤᠷᠤᠯᠴᠠᠵᠤ ᠪᠠᠶᠢᠨ᠎ᠠ᠃",
    about_bio3: "ᠡᠨᠡ ᠰᠠᠶᠢᠲ ᠪᠣᠯ ᠮᠢᠨᠦ ᠳᠢᠵᠢᠲ᠋ᠠᠯ ᠴᠡᠴᠡᠷᠯᠢᠭᠲᠦ ᠬᠦᠷᠢᠶᠡᠯᠡᠩ᠃",
    timeline_title: "ᠮᠢᠨᠦ ᠲᠡᠦᠬᠡ",
  },
  jp: {
    nav_home: "About", nav_blog: "ブログ", nav_books: "読書", nav_lessons: "学習",
    nav_projects: "制作物", nav_now: "今", nav_uses: "環境",
    hero_eyebrow: "KOSENの学生 · モンゴル",
    hero_tagline: "ML学習者・ビルダー・ライター。コード、本、アイデアを共有します。",
    hero_cta1: "自己紹介", hero_cta2: "制作物を見る",
    tag1: "機械学習", tag2: "日本語N2", tag3: "Fl4shc4rdアプリ", tag4: "公開製作中",
    scroll_hint: "スクロール",
    stat1: "学習日数", stat2: "ブログ記事", stat3: "読んだ本", stat4: "プロジェクト",
    intro1_title: "ウランバートル出身のKOSEN学生。MLと日本語に没頭中。",
    intro1_body: "情報工学を学び、ものを作り、読書し、公開しながら学んでいます。",
    intro2_title: "Fl4shc4rd製作中、ML学習中、N2勉強中。",
    intro2_body: "卒業制作、ML実験、毎日1.5時間の日本語学習。今月の活動はNowページへ。",
    working_label: "現在取り組んでいること", working_title: "進行中",
    work1_title: "ML A-Z 機械学習", work1_desc: "教師あり・なし・強化学習を網羅。",
    work2_title: "日本語N2文法", work2_desc: "文法勉強中 — N2試験に向けて。",
    work3_title: "Fl4shc4rd", work3_desc: "KOSENの卒業制作フラッシュカードアプリ。",
    feat_title: "ML学習をゼロから始める",
    feat_exc: "機械学習をきちんと学ぼうと決めた理由と、続けるために作ったシステムについて。",
    activity_label: "活動", activity_title: "学習ストリーク", contributions: "コントリビューション（今年）",
    blog_label: "考えとログ", blog_title: "ブログ", blog_sub: "研修ログ、振り返り、技術エッセイ。",
    books_label: "読んでいる本", books_title: "読書ノート", books_sub: "技術書、科学、歴史の注釈付きノート。",
    lessons_label: "学習ノート", lessons_title: "レッスンノート", lessons_sub: "MLコース、日本語学習のノート。",
    projects_label: "作っているもの", projects_title: "制作物", projects_sub: "アプリ、実験、公開中のプロジェクト。",
    about_label: "自己紹介", about_title: "About Me", about_sub: "ウランバートル出身の学生・ビルダー。",
    about_bio_lead: "こんにちは — Bilguuntushigです。モンゴル、ウランバートル出身のKOSEN学生です。",
    about_bio1: "今は機械学習に深く取り組んでいます。",
    about_bio2: "日本語もN2を目指して真剣に勉強しています。",
    about_bio3: "このサイトはデジタルガーデンです。",
    timeline_title: "これまでの歩み",
  },
};

/** Mongolian Unicode block — used to decide which strings flip vertical. */
export const MNG_RE = /[᠀-᢯]/;

type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: string) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  // Always start at "en" to match the server render, then sync from storage.
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const stored = localStorage.getItem("rfm-lang") as Lang | null;
    if (stored && stored !== lang) setLangState(stored);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("mng-script", lang === "mng");
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem("rfm-lang", next);
    } catch {
      /* ignore */
    }
  }, []);

  const t = useCallback(
    (key: string) => {
      const dict = translations[lang] ?? translations.en;
      return dict[key] ?? translations.en[key] ?? key;
    },
    [lang],
  );

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
