import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How It Works",
  description:
    "How the weight-based protein reference is derived: the arithmetic, the published review it comes from, the exact wording of the source, and the limits of the evidence.",
};

const REVIEW_URL = "https://pmc.ncbi.nlm.nih.gov/articles/PMC11609469/";
const DOI_URL = "https://doi.org/10.1016/j.cdnut.2024.104486";

export default function HowItWorks() {
  return (
    <>
      <h1>How It Works</h1>
      <p className="lede">
        This page explains the arithmetic behind the reference, the published
        review it comes from, and what that review does and does not support.
        The prototype does not show protein numbers yet, so everything here
        describes the method rather than a result for you.
      </p>

      <section className="section" aria-labelledby="arithmetic-heading">
        <h2 id="arithmetic-heading">The arithmetic</h2>
        <div className="prose">
          <p>
            The reference applies one level to one input. The input is your
            current weight, and the level is 1.2 grams of protein per kilogram
            of body weight per day, taken from the review described below.
          </p>
          <p>
            If you enter pounds, the tool converts them to kilograms first,
            using the exact definition 1 lb = 0.45359237 kg. It then multiplies
            the weight in kilograms by 1.2 and rounds the result to the nearest
            gram for display.
          </p>
          <p>
            The calculation keeps the full precision of the converted weight
            while you switch between pounds and kilograms, so the reference does
            not change when only the unit changes.
          </p>
          <p>
            In this prototype the arithmetic exists only in the code and its
            tests. The result area shows a placeholder instead of a number.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="source-heading">
        <h2 id="source-heading">Where the level comes from</h2>
        <div className="prose">
          <p>
            The 1.2 g/kg level comes from one source: a review of diet and
            physical activity for people losing weight with newer weight-loss
            medications. It is not an average of several studies, and it is not
            a guideline from a medical organization.
          </p>
          <p>
            Grosicki GJ, Dhurandhar NV, Unick JL, et al.{" "}
            <cite>
              Sculpting Success: The Importance of Diet and Physical Activity to
              Support Skeletal Muscle Health during Weight Loss with New
              Generation Anti-Obesity Medications
            </cite>
            . Current Developments in Nutrition. 2024;8(11):104486.{" "}
            <a href={DOI_URL} rel="external">
              doi:10.1016/j.cdnut.2024.104486
            </a>{" "}
            ({" "}
            <a href={REVIEW_URL} rel="external">
              read the full text at PubMed Central
            </a>
            ). The article is open access under a CC BY 4.0 license.
          </p>
          <p>The review states its protein recommendation in two places.</p>
          <blockquote>
            <p>
              &ldquo;Based on existing evidence, a minimum total protein intake
              of 1.2 g/kg actual body weight per day in the absence of an
              extreme caloric deficit (i.e., a very low-calorie diet) is
              recommended.&rdquo;
            </p>
          </blockquote>
          <blockquote>
            <p>
              &ldquo;In sum, the available evidence appears to support that
              individuals taking new generation AOMs aim for &ge;1.2 g/kg
              actual body weight per day, but we acknowledge that
              interindividual
              variability exists and that there is a need for more
              population-specific data to confirm this recommendation.&rdquo;
            </p>
          </blockquote>
          <p>
            AOMs are anti-obesity medications. The quotation uses this term for
            the newer weight-loss medications the review covers.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="review-limits-heading">
        <h2 id="review-limits-heading">What the review says about its own limits</h2>
        <div className="prose">
          <p>
            The review does not present the 1.2 g/kg level as a settled
            finding. Its authors write that more population-specific data is
            needed to confirm the recommendation, and they describe the evidence
            as appearing to support it.
          </p>
          <p>
            The review also explains how it was written. It states that
            published findings on diet and physical activity in people taking
            these medications are lacking, and that it therefore draws on
            evidence from large weight-loss, diet, and exercise trials in other
            populations. Much of what it recommends comes from research on
            people who were not taking these medications.
          </p>
          <p>
            The authors also note that people who exercise regularly may need
            more protein than this level. This tool does not add any amount for
            exercise.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="fit-heading">
        <h2 id="fit-heading">Who the reference fits</h2>
        <div className="prose">
          <p>
            The review is written for people who are losing weight with newer
            weight-loss medications. Its protein recommendation applies when
            there is no extreme calorie deficit, such as a very low-calorie
            diet.
          </p>
          <p>
            The five questions on the{" "}
            <Link href="/">calculator</Link> are a cautious boundary set by
            this tool. They are not a list taken from the review, and the review
            does not state a minimum age. Choosing No to every question does not
            confirm that the reference is safe or right for you.
          </p>
          <p>
            This prototype accepts weights from 20 to 300 kg. That is a
            technical limit used for testing. It is not a statement that the
            reference is valid for every weight in that range.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="limits-heading">
        <h2 id="limits-heading">What the reference cannot tell you</h2>
        <div className="prose">
          <p>
            The review compares four ways to set a protein intake: per kilogram
            of actual body weight, per kilogram of fat-free mass, per kilogram of
            ideal body weight, and a fixed number of grams per day. It lists a
            limitation for each one. For actual body weight, the limitation is
            that it may overestimate protein needs for people with overweight or
            obesity, because the recommendation is based on body weight rather
            than on fat-free mass.
          </p>
          <p>
            Using actual body weight may overestimate protein needs in people
            with overweight or obesity. Individual needs vary, and evidence
            specific to weight-loss medications remains limited. Discuss an
            appropriate intake with your clinician or registered dietitian.
          </p>
          <p>
            The reference is a level discussed in one review. It is not your
            personal requirement, it is not a minimum you must meet, and it does
            not estimate what your body needs on a given day.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="reviewed-heading">
        <h2 id="reviewed-heading">How this page was checked</h2>
        <div className="prose">
          <p>
            The quotations on this page were compared with the open-access full
            text of the review on 6 December 2026. That comparison was done by
            one AI session and was not independently repeated. It has not been
            reviewed by a medical professional, and it is not a medical review
            of the source.
          </p>
          <p>
            The studies behind the review&rsquo;s 1.2 g/kg level were not
            traced one by one. If you need a protein intake that fits your own
            health, a clinician or registered dietitian can assess that.
          </p>
        </div>
      </section>
    </>
  );
}
