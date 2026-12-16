import type { Metadata } from "next";
import CalculatorPage from "@/components/CalculatorPage";

export const metadata: Metadata = {
  title: "Daily Protein Reference",
  alternates: { canonical: "/glp-1-protein-calculator" },
  openGraph: {
    type: "website",
    siteName: "GLP-1 Protein Calculator",
    url: "/glp-1-protein-calculator",
    title: "Daily Protein Reference — GLP-1 Protein Calculator",
    description: "See a daily protein reference by weight and compare protein in small portions. Free, no sign-up.",
    images: [{ url: "/og-glp1.png", width: 1200, height: 630, alt: "GLP-1 Protein Calculator — daily reference and small-portion food examples" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Daily Protein Reference — GLP-1 Protein Calculator",
    description: "See a daily protein reference by weight and compare protein in small portions. Free, no sign-up.",
    images: [{ url: "/og-glp1.png", alt: "GLP-1 Protein Calculator — daily reference and small-portion food examples" }],
  },
  description:
    "Enter your weight and answer six questions to see a daily protein reference from one published review, with the arithmetic and its limits. Free, no sign-up.",
};

export default function ProteinCalculator() {
  return <CalculatorPage />;
}
