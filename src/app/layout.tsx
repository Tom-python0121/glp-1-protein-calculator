import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "GLP-1 Protein Calculator — Weight-Based Reference",
    template: "%s — GLP-1 Protein Calculator",
  },
  description:
    "An educational reference tool that explains how a weight-based protein intake level for adults using GLP-1 weight-loss medications is derived, where it comes from, and where it falls short.",
  robots: {
    index: false,
    follow: false,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f6f8f7",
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
            <Link href="/" className="wordmark">
              GLP-1 Protein Calculator
            </Link>
          </div>
        </header>

        <p className="site-banner" role="note">
          Educational reference only. This tool applies one level from a
          published review to the weight you enter. It is not medical advice and
          has not been reviewed by a medical professional.
        </p>

        <main id="main" className="wrap">
          {children}
        </main>

        <footer className="site-footer">
          <div className="wrap">
            <nav aria-label="Site">
              <ul className="site-links">
                {SITE_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
            <p className="footer-note">
              Educational reference only. Not medical advice, and not a
              substitute for care from a qualified clinician.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
