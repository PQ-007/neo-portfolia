"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useLanguage, MNG_RE, type Lang } from "@/lib/i18n";
import { useTheme } from "@/lib/theme";

const LINKS: { href: string; key: string }[] = [
  { href: "/", key: "nav_home" },
  { href: "/blog", key: "nav_blog" },
  { href: "/books", key: "nav_books" },
  { href: "/lessons", key: "nav_lessons" },
  { href: "/projects", key: "nav_projects" },
  { href: "/now", key: "nav_now" },
  { href: "/uses", key: "nav_uses" },
];

const LANG_BTNS: { code: Lang; label: string }[] = [
  { code: "en", label: "EN" },
  { code: "mn", label: "МН" },
  { code: "mng", label: "ᠮᠤᠩ" },
  { code: "jp", label: "JP" },
];

export default function Nav() {
  const pathname = usePathname();
  const { lang, setLang, t } = useLanguage();
  const { isDark, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <nav id="nav" className={scrolled ? "scrolled" : undefined}>
      <Link href="/" className="nav-logo">
        B.
      </Link>
      <ul className="nav-links">
        {LINKS.map(({ href, key }) => {
          const label = t(key);
          const vert = lang === "mng" && MNG_RE.test(label);
          const cls = [isActive(href) ? "active" : "", vert ? "mng-vert" : ""]
            .filter(Boolean)
            .join(" ");
          return (
            <li key={href}>
              <Link href={href} className={cls || undefined}>
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
      <div className="nav-right">
        <div className="lang-toggle">
          {LANG_BTNS.map(({ code, label }) => (
            <button
              key={code}
              className={`lang-btn${lang === code ? " active" : ""}`}
              onClick={() => setLang(code)}
            >
              {label}
            </button>
          ))}
        </div>
        <button
          className="theme-btn"
          onClick={toggleTheme}
          title="Toggle theme"
          aria-label="Toggle theme"
        >
          {isDark ? "🌙" : "☀️"}
        </button>
      </div>
    </nav>
  );
}
