"use client";

import { createElement, type ElementType, type ReactNode } from "react";
import { useLanguage, MNG_RE } from "@/lib/i18n";

type TProps = {
  /** translation key */
  k: string;
  /** element to render (default span) */
  as?: ElementType;
  className?: string;
  /** allow vertical Mongolian flip (false for buttons / controls) */
  vertical?: boolean;
  children?: ReactNode;
};

/**
 * Localized text. In Mongolian-script mode, genuinely Mongolian text gets the
 * `mng-vert` class (vertical writing); Latin / numbers stay horizontal — mirrors
 * the prototype's runtime tagging.
 */
export default function T({
  k,
  as = "span",
  className = "",
  vertical = true,
  ...rest
}: TProps & Record<string, unknown>) {
  const { lang, t } = useLanguage();
  const text = t(k);
  const goVert = vertical && lang === "mng" && MNG_RE.test(text);
  const cls = [className, goVert ? "mng-vert" : ""].filter(Boolean).join(" ");
  return createElement(as, { className: cls || undefined, ...rest }, text);
}
