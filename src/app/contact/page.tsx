import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "How to reach the maintainer of the GLP-1 Protein Calculator, and what this contact address can and cannot be used for.",
};

export default function Contact() {
  return (
    <>
      <h1>Contact</h1>
      <p className="lede">
        A contact address for this site has not been set up yet. This page will
        be updated when one is available.
      </p>

      <section className="section" aria-labelledby="status-heading">
        <h2 id="status-heading">Contact is not available yet</h2>
        <div className="prose">
          <p>
            This site is an early prototype, and no public contact channel has
            been configured. There is no email address, form, or social account
            to write to at the moment. Please do not send personal or health
            information anywhere on behalf of this site.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="medical-heading">
        <h2 id="medical-heading">Do not use this site for medical questions</h2>
        <div className="prose">
          <p>
            Even when a contact channel exists, it will not be a way to ask for
            medical advice. The site has no clinical staff. For questions about
            your own protein intake, your medication, or your health, speak to a
            clinician or registered dietitian. If you feel unwell or think you
            may need urgent help, contact local emergency services.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="mistake-heading">
        <h2 id="mistake-heading">If you spot a mistake</h2>
        <div className="prose">
          <p>
            The quotations on the{" "}
            <Link href="/how-it-works">how it works</Link> page were compared
            with the published review by one person, with the help of AI. Errors
            are possible. Once a contact channel is available, reports of
            mistakes will be welcome there.
          </p>
        </div>
      </section>
    </>
  );
}
