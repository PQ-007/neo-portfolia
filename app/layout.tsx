import type { Metadata } from "next";
import {
  Playfair_Display,
  DM_Sans,
  DM_Mono,
  Noto_Sans_Mongolian,
} from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import Nav from "@/components/Nav";
import TweaksPanel from "@/components/TweaksPanel";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});
const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-dmsans",
  display: "swap",
});
const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dmmono",
  display: "swap",
});
const notoMongolian = Noto_Sans_Mongolian({
  subsets: ["mongolian"],
  weight: ["400"],
  variable: "--font-mongolian",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Room For Me — Bilguuntushig",
  description:
    "Personal site of Bilguuntushig — a KOSEN student from Mongolia. ML learner, builder, and writer.",
};

// Runs before paint to avoid a theme / script-mode flash on first load.
const noFlash = `(function(){try{
  var t=localStorage.getItem('rfm-theme');
  document.documentElement.setAttribute('data-theme', t==='dark'?'dark':'light');
  if(localStorage.getItem('rfm-lang')==='mng') document.documentElement.classList.add('mng-script');
}catch(e){document.documentElement.setAttribute('data-theme','light');}})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${playfair.variable} ${dmSans.variable} ${dmMono.variable} ${notoMongolian.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: noFlash }} />
      </head>
      <body>
        <Providers>
          <Nav />
          {children}
          <TweaksPanel />
        </Providers>
      </body>
    </html>
  );
}
