import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Disclaimer",
  alternates: { canonical: "/disclaimer" },
  openGraph: { url: "/disclaimer" },
  description:
    "The GLP-1 Protein Calculator is an educational reference. It is not medical advice and does not replace care from a qualified clinician or registered dietitian.",
};

export default function Disclaimer() {
  return (
    <>
      <h1 className="page-title">Medical Disclaimer</h1>
      <p className="static-lede">
        This site is educational. It is not medical advice, it does not assess
        your health, and it does not replace a conversation with a qualified
        clinician or registered dietitian.
      </p>

      <section className="section" aria-labelledby="advice-heading">
        <h2 id="advice-heading">Not medical advice</h2>
        <div className="prose">
          <p>
            Nothing on this site is medical or nutritional advice, a diagnosis,
            or a treatment plan. The reference it describes is a level that one
            published review discusses for a group of people. It is not an
            assessment of you, and it is not an instruction about what you
            should eat.
          </p>
          <p>
            Do not use this site to start, stop, or change a medication, a diet,
            or a treatment. Decisions like these belong with a clinician or
            registered dietitian who knows your medical history.
          </p>
          <p>
            This site is not intended for people under 19. The calculator turns
            away anyone who answers that they are under 19.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="screening-heading">
        <h2 id="screening-heading">The six questions are not a screening</h2>
        <div className="prose">
          <p>
            The questions on the calculator only check whether the tool fits
            your situation. They are not a medical screening. Answering No to
            all of them does not show that a protein level is safe or right for
            you.
          </p>
          <p>
            The eating disorder question repeats a referral step from a 2025
            joint advisory on nutrition during GLP-1 treatment. It is not a test
            for an eating disorder. Answering Yes or Not sure only means that
            this tool shows a referral instead of a number.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="emergency-heading">
        <h2 id="emergency-heading">If you need medical help</h2>
        <div className="prose">
          <p>
            This site cannot help in an emergency. If you think you may have a
            medical problem, contact a qualified health professional. If you
            feel unwell right now or think you may need urgent help, contact
            local emergency services.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="source-heading">
        <h2 id="source-heading">About the source</h2>
        <div className="prose">
          <p>
            The level described here comes from one review article. The
            quotations were compared with the published text with the help of
            AI, on 6 December 2026 and again in a separate AI session on 9
            December 2026. They have not been reviewed by a medical
            professional. The{" "}
            <Link href="/how-it-works">how it works</Link> page gives the
            citation and the limits of that source.
          </p>
        </div>
      </section>
    </>
  );
}
