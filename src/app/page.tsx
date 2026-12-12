import type { Metadata } from "next";
import Link from "next/link";
import Calculator from "@/components/Calculator";

export const metadata: Metadata = {
  description:
    "See a daily protein reference based on your weight, plus protein in small portions like half a container of Greek yogurt. Free, no sign-up.",
};

const FAQ_ITEMS = [
  {
    question: "Is this a personal protein target?",
    answer:
      "No. It applies a reference level discussed in one published review to the weight you enter. It is not your personal requirement, and it is not a minimum you must meet.",
  },
  {
    question: "Why does the tool ask six questions before showing anything?",
    answer:
      "The reference comes from research that does not cover every situation. The questions check whether this tool fits yours. If any answer suggests it does not, the tool shows a referral message instead of a number.",
  },
  {
    question: "Why is there a weight range?",
    answer:
      "The tool gives a reference for weights from 45 to 150 kg (about 100 to 330 lb). The review does not state a weight range, so this is a boundary set by this site, not a medical limit. Outside it, the tool shows no number. Please ask a doctor or registered dietitian instead.",
  },
  {
    question: "Does the calculator account for exercise or strength training?",
    answer:
      "No. The review notes that people who exercise regularly may need more protein, but this tool does not add an exercise multiplier. It shows one reference level only.",
  },
  {
    question: "Does it estimate how much water I should drink?",
    answer:
      "No. This version does not calculate fluid needs. Total water includes the water in food and drinks, and no single number fits everyone. Ask your clinician if you have been advised to limit fluids.",
  },
  {
    question: "Is my weight saved or sent anywhere?",
    answer:
      "No. Your weight, answers, and result stay in this page's memory on your device. They are not saved and not sent to a server when you use the calculator.",
  },
];

export default function Home() {
  return (
    <>
      <Calculator />

      <div className="lower">
        <div className="lower-row">
          <div>
            <h2>How this works</h2>
            <p>
              Enter your weight and answer six questions. If the reference fits
              your situation, the page shows a daily protein number with the
              arithmetic and its limits.
            </p>
            <p>
              <Link href="/how-it-works">Read how it works</Link>
            </p>
          </div>
          <div>
            <h2>What the number means</h2>
            <p>
              The number applies a reference level from one published review to
              the weight you enter. It is not a personal requirement or a
              minimum to meet.
            </p>
            <h2>Source and limits</h2>
            <p>
              The review discusses adults who are not in an extreme calorie
              deficit. Evidence specific to weight-loss medications remains
              limited.
            </p>
            <p>
              <Link href="/how-it-works">About the source</Link>
            </p>
          </div>
        </div>

        <section aria-labelledby="faq-heading">
          <h2 id="faq-heading">Common questions</h2>
          {FAQ_ITEMS.map((item) => (
            <details className="faq-item" key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </section>
      </div>
    </>
  );
}
