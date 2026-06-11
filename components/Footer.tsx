import Link from "next/link";
import type { ReactNode } from "react";

export default function Footer({
  left = "© 2026 Bilguuntushig",
  center,
  children,
}: {
  left?: string;
  center?: string;
  children?: ReactNode;
}) {
  return (
    <footer>
      <div className="footer-left">{left}</div>
      <div className="footer-center">{center}</div>
      <div className="footer-links">
        {children ?? <Link href="/">Home</Link>}
      </div>
    </footer>
  );
}
