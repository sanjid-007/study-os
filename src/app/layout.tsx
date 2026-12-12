import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Instrument_Serif, Geist, JetBrains_Mono } from "next/font/google";
import { getNavigationTree } from "@/lib/content";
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
    default: "StudyOS",
    template: "%s \u00b7 StudyOS",
  },
  description:
    "Pure monochrome Swiss-editorial study archive for competitive technical and academic examination preparation.",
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
        <AppShell tracks={tracks}>{children}</AppShell>
      </body>
    </html>
  );
}
