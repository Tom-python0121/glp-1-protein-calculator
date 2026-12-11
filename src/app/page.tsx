import type { Metadata } from "next";
import Link from "next/link";
import Calculator from "@/components/Calculator";

export const metadata: Metadata = {
  description:
    "A weight-based protein intake reference for adults using GLP-1 weight-loss medications. Enter your weight, answer a short screening, and see how the reference is derived.",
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
      <h1>GLP-1 Protein Calculator</h1>
      <p className="site-banner" role="note">
        Educational reference only. This tool applies one level from a published
        review to the weight you enter. It is not medical advice and has not
        been reviewed by a medical professional.
      </p>
      <p className="lede">
        A reference for protein intake while on GLP-1 medications, based on your
        current weight. Enter a weight, answer six questions, and the tool
        shows the reference and explains where it comes from and where it falls
        short.
      </p>

      <Calculator />

      <section className="section" aria-labelledby="limits-heading">
        <h2 id="limits-heading">What this reference cannot tell you</h2>
        <p>
          Using actual body weight may overestimate protein needs in people with
          overweight or obesity. Individual needs vary, and evidence specific to
          weight-loss medications remains limited. Discuss an appropriate intake
          with your clinician or registered dietitian.
        </p>
        <p>
          The six questions above are not a complete medical screening. Answering
          No to all of them does not confirm that a reference level is safe for
          you.
        </p>
      </section>

      <section className="section" aria-labelledby="faq-heading">
        <h2 id="faq-heading">Questions people ask</h2>
        {FAQ_ITEMS.map((item) => (
          <div className="faq-item" key={item.question}>
            <h3>{item.question}</h3>
            <p>{item.answer}</p>
          </div>
        ))}
      </section>

      <section className="section" aria-labelledby="sources-heading">
        <h2 id="sources-heading">Where the reference comes from</h2>
        <p>
          The reference level comes from a 2024 narrative review of diet and
          physical activity for people using newer weight-loss medications. It
          discusses a minimum total protein intake of 1.2 g per kilogram of actual
          body weight per day, for people who are not in an extreme calorie
          deficit.
        </p>
        <p>
          The arithmetic, the original wording, and the limits of that source are
          explained in full on the{" "}
          <Link href="/how-it-works">how it works</Link> page.
        </p>
      </section>
    </>
  );
}
