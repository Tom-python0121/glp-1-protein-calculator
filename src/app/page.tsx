import type { Metadata } from "next";
import CalculatorPage from "@/components/CalculatorPage";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { url: "/" },
  description:
    "See a daily protein reference based on your weight, plus protein in small portions like half a container of Greek yogurt. Free, no sign-up.",
};

export default function Home() {
  return <CalculatorPage />;
}
