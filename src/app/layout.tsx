import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Instrument_Serif, Geist, JetBrains_Mono } from "next/font/google";
import {
  getExamPapers,
  getFlaggedItems,
  getNavigationTree,
  getSearchIndex,
} from "@/lib/content";
import { AppShell } from "@/components/AppShell";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Chorui \u2014 Complete Govt Job Study Archive",
    template: "%s | Chorui",
  },
  description:
    "Subject-first government job preparation archive with previous-year papers, topic drills, and plain-English solutions.",
};

const themeInitScript = `
(function() {
  try {
    var stored = window.localStorage.getItem('study-os-theme');
    if (stored === 'light') {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: { children: ReactNode }) {
  const tracks = getNavigationTree();
  const papers = getExamPapers();
  const searchIndex = getSearchIndex();
  const flaggedCount = getFlaggedItems().length;

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`dark ${instrumentSerif.variable} ${geist.variable} ${jetBrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen antialiased">
        <AppShell
          tracks={tracks}
          papers={papers}
          searchIndex={searchIndex}
          flaggedCount={flaggedCount}
        >
          {children}
        </AppShell>
      </body>
    </html>
  );
}
