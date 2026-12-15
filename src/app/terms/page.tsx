import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms",
  alternates: { canonical: "/terms" },
  openGraph: { url: "/terms" },
  description:
    "The conditions for using the GLP-1 Protein Calculator: what you may do with it, what it is provided for, and what its operator is and is not responsible for.",
};

export default function Terms() {
  return (
    <>
      <h1 className="page-title">Terms of Use</h1>
      <p className="static-lede">
        By using this site you agree to these terms. Read them together with
        the{" "}
        <Link href="/disclaimer">disclaimer</Link> and the{" "}
        <Link href="/privacy">privacy</Link> page. They are short because the
        site does little.
      </p>

      <section className="section" aria-labelledby="purpose-heading">
        <h2 id="purpose-heading">What this site is for</h2>
        <div className="prose">
          <p>
            This site provides general information about a protein intake level
            that is discussed in published research. It is for personal,
            educational use. It is not a medical service and it does not create
            a relationship between you and any clinician, dietitian, or other
            professional.
          </p>
          <p>
            The site shows one reference level that a published review
            discusses. It is not your personal requirement, and it is not a
            minimum you must meet. Anything the site displays may change or be
            removed without notice.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="use-heading">
        <h2 id="use-heading">How you may use it</h2>
        <div className="prose">
          <p>
            You may use the site for free, for your own personal use. You may
            link to it and quote short passages with credit. You may not present
            it as medical advice, present it as your own work, or use it to
            promote a product.
          </p>
          <p>
            The text and the code of this site belong to the operator. The
            research it cites and the picture on the food example are not the
            operator’s: the review is published under a CC BY 4.0 license,
            and the picture is used under a license from its maker.
          </p>
          <p>
            The site is not intended for people under 19. It is not intended for
            commercial use, and you may not sell access to it or scrape it for
            resale.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="as-is-heading">
        <h2 id="as-is-heading">Provided as is</h2>
        <div className="prose">
          <p>
            The site is provided as is and as available. The operator tries to
            keep the content accurate and the page working, but does not
            promise that it is complete, up to date, correct, or available at
            any particular time. Research changes, and a level that is discussed
            today may be revised.
          </p>
          <p>
            To the extent the law allows, the operator is not liable for losses
            that arise from using the site or from relying on its content,
            including decisions you make about food, medication, or health. Some
            places do not allow this exclusion, so parts of it may not apply to
            you. Nothing here takes away rights that the law says you keep.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="changes-heading">
        <h2 id="changes-heading">Changes and contact</h2>
        <div className="prose">
          <p>
            These terms may be updated as the site changes. The date of the last
            change appears at the end of this page. The{" "}
            <Link href="/contact">contact</Link> page explains how to reach the
            operator.
          </p>
          <p>Last updated: 15 December 2026.</p>
        </div>
      </section>
    </>
  );
}
