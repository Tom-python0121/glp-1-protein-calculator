import type { Metadata } from "next";
import CalculatorPage from "@/components/CalculatorPage";

export const metadata: Metadata = {
  title: "Daily Protein Reference",
  alternates: { canonical: "/glp-1-protein-calculator" },
  openGraph: { url: "/glp-1-protein-calculator" },
  description:
    "Enter your weight and answer six questions to see a daily protein reference from one published review, with the arithmetic and its limits. Free, no sign-up.",
};

export default function ProteinCalculator() {
  return <CalculatorPage />;
}
