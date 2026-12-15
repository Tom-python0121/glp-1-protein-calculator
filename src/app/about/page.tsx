import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  alternates: { canonical: "/about" },
  openGraph: { url: "/about" },
  description:
    "Who built the GLP-1 Protein Calculator, why it exists, what it does not do, and how its content is checked.",
};

export default function About() {
  return (
    <>
      <h1 className="page-title">About</h1>
      <p className="static-lede">
        This is a small, independent site built by one person. It is not a
        clinic, a supplement company, or a medical organization, and no health
        professional has reviewed it.
      </p>

      <section className="section" aria-labelledby="what-heading">
        <h2 id="what-heading">What this site is</h2>
        <div className="prose">
          <p>
            The GLP-1 Protein Calculator is an educational reference tool. It
            takes a weight and explains one weight-based protein level that is
            discussed in published research on weight loss with newer
            weight-loss medications. It shows where that level comes from and
            where it falls short.
          </p>
          <p>
            The site is built and maintained by an individual developer, not by
            a company or a clinical team. It applies one published level to the
            weight you enter. The level does not change with your age, how much
            you exercise, or how much muscle you have.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="why-heading">
        <h2 id="why-heading">Why it was built</h2>
        <div className="prose">
          <p>
            Many protein calculators give a single number with no source and no
            explanation of what it means. This one tries the opposite. It uses
            one published level, quotes the source in its own words, and states
            the limits next to the result.
          </p>
          <p>
            The tool does not sell supplements, does not ask for an email
            address, and does not show advertising.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="not-heading">
        <h2 id="not-heading">What this site is not</h2>
        <div className="prose">
          <p>
            This site does not provide medical advice, diagnosis, or treatment.
            The people behind it are not doctors, dietitians, or other licensed
            health professionals, and nothing here was reviewed or endorsed by
            one. The site is not affiliated with the manufacturer of any
            medication.
          </p>
          <p>
            Questions about your own protein intake, your medication, or your
            health belong with a clinician or registered dietitian who knows
            your situation.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="checked-heading">
        <h2 id="checked-heading">How the content is checked</h2>
        <div className="prose">
          <p>
            Statements about the source were compared with the open-access
            full text of the review. That check was done with the help of AI on
            6 December 2026, and a separate AI session repeated it on 9
            December 2026. It has not been checked by an independent person or
            a medical professional. It is a reading of one paper, not a medical
            review.
          </p>
          <p>
            The{" "}
            <Link href="/how-it-works">how it works</Link> page lists the
            quotations, where they appear, and when they were compared.
          </p>
        </div>
      </section>
    </>
  );
}
