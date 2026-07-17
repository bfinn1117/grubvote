import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "GrubVote — Pick a restaurant with friends",
  description:
    "Create a meal, share the link, everyone votes on cuisines. We find the best match.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-bg text-text font-sans">
        {/* ── Header ── */}
        <header className="sticky top-0 z-50 bg-surface/80 backdrop-blur border-b border-border">
          <div className="mx-auto max-w-3xl flex items-center justify-between px-4 py-3">
            <Link href="/" className="flex items-center gap-2 group">
              <span className="text-2xl" aria-hidden>
                🍽️
              </span>
              <span className="text-xl font-bold tracking-tight text-primary group-hover:text-primary-dark transition-colors">
                GrubVote
              </span>
            </Link>
            <span className="text-xs text-text-muted hidden sm:inline">
              Stop arguing. Start eating.
            </span>
          </div>
        </header>

        {/* ── Main ── */}
        <main className="flex-1">{children}</main>

        {/* ── Footer ── */}
        <footer className="border-t border-border py-6 text-center text-sm text-text-muted">
          <p>A free tool to help friends pick a restaurant</p>
          <p className="mt-1 text-xs opacity-60">
            Made with 🧡 &amp; too many group-chat arguments
          </p>
        </footer>
      </body>
    </html>
  );
}
