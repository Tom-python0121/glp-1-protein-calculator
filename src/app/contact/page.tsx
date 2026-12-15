import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact",
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact" },
  description:
    "How to reach the maintainer of the GLP-1 Protein Calculator, and what this contact address can and cannot be used for.",
};

const CONTACT_EMAIL = "shixijun2021@gmail.com";

export default function Contact() {
  return (
    <>
      <h1 className="page-title">Contact</h1>
      <p className="static-lede">
        To report a mistake on this site or to ask a question about it, write
        to the maintainer at{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>

      <section className="section" aria-labelledby="use-heading">
        <h2 id="use-heading">What the address is for</h2>
        <div className="prose">
          <p>
            Use it to report an error in the text, a broken page, or a problem
            with the calculator. Reports that say which page and which sentence
            are the most helpful.
          </p>
          <p>
            Please do not send personal or health information. The site has no
            clinical staff, and email is not a secure way to share medical
            details.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="medical-heading">
        <h2 id="medical-heading">Do not use this site for medical questions</h2>
        <div className="prose">
          <p>
            This address is not a way to ask for medical advice. The site has
            no clinical staff. For questions about your own protein intake,
            your medication, or your health, speak to a clinician or registered
            dietitian. If you feel unwell or think you may need urgent help,
            contact local emergency services.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="mistake-heading">
        <h2 id="mistake-heading">If you spot a mistake</h2>
        <div className="prose">
          <p>
            The quotations on the{" "}
            <Link href="/how-it-works">how it works</Link> page were compared
            with the published review with the help of AI, on 6 December 2026
            and again in a separate AI session on 9 December 2026. No medical
            professional has reviewed them. Errors are possible, and reports
            are welcome.
          </p>
        </div>
      </section>
    </>
  );
}
