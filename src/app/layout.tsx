import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://panvane.com"),
  other: {
    "google-site-verification": "FZVOR9fomcEgnGG_ySnReCg9WlkxeDA_lrx-u3q6yq0",
  },
  title: {
    default: "GLP-1 Protein Calculator: Daily Reference by Weight",
    template: "%s — GLP-1 Protein Calculator",
  },
  description:
    "See a daily protein reference based on your weight, plus protein in small portions like half a container of Greek yogurt. Free, no sign-up.",
  openGraph: {
    type: "website",
    siteName: "GLP-1 Protein Calculator",
    images: [{ url: "/og-glp1.png", width: 1200, height: 630, alt: "GLP-1 Protein Calculator — daily reference and small-portion food examples" }],
  },
  twitter: {
    card: "summary_large_image",
    images: [{ url: "/og-glp1.png", alt: "GLP-1 Protein Calculator — daily reference and small-portion food examples" }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FAF8F3",
};

const SITE_LINKS = [
  { href: "/how-it-works", label: "How it works" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/disclaimer", label: "Disclaimer" },
];

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        <header className="site-header">
          <div className="wrap">
            <Link href="/" className="brand">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.6}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M3.5 11h17a8.5 8.5 0 0 1-17 0Z" />
                <path d="M8 7.5c1.2-1.6 3-2.5 5-2.5" />
              </svg>
              Protein Guide
            </Link>
            <nav className="nav" aria-label="Site">
              <Link href="/how-it-works">How it works</Link>
              <Link href="/privacy" className="nav-privacy">
                Privacy
              </Link>
            </nav>
          </div>
        </header>

        <main id="main" className="wrap">
          {children}
        </main>

        <footer className="site-footer">
          <div className="wrap">
            <nav aria-label="Footer">
              <ul>
                {SITE_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
            <p>Educational reference only. Not medical advice, and not a substitute for care from a qualified clinician.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
