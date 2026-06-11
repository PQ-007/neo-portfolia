import T from "@/components/T";

/**
 * Inner-page hero. Pass i18n keys (labelKey/titleKey/subKey) for translated
 * pages, or plain label/title/sub strings for English-only pages.
 */
export default function PageHero({
  labelKey,
  titleKey,
  subKey,
  label,
  title,
  sub,
}: {
  labelKey?: string;
  titleKey?: string;
  subKey?: string;
  label?: string;
  title?: string;
  sub?: string;
}) {
  return (
    <div className="page-hero">
      {labelKey ? (
        <T as="p" className="page-hero-label" k={labelKey} />
      ) : (
        <p className="page-hero-label">{label}</p>
      )}
      {titleKey ? (
        <T as="h1" className="page-hero-title" k={titleKey} />
      ) : (
        <h1 className="page-hero-title">{title}</h1>
      )}
      {(subKey || sub) &&
        (subKey ? (
          <T as="p" className="page-hero-sub" k={subKey} />
        ) : (
          <p className="page-hero-sub">{sub}</p>
        ))}
    </div>
  );
}
