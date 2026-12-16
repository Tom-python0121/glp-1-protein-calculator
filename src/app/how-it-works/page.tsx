import type { Metadata } from "next";
import Link from "next/link";
import { FOODS, portionProtein } from "@/lib/food";

export const metadata: Metadata = {
  title: "How It Works",
  alternates: { canonical: "/how-it-works" },
  openGraph: { url: "/how-it-works" },
  description:
    "How the weight-based protein reference is derived: the arithmetic, the published review it comes from, the exact wording of the source, and the limits of the evidence.",
};

const REVIEW_URL = "https://pmc.ncbi.nlm.nih.gov/articles/PMC11609469/";
const DOI_URL = "https://doi.org/10.1016/j.cdnut.2024.104486";
const ADVISORY_URL = "https://pmc.ncbi.nlm.nih.gov/articles/PMC12304835/";

export default function HowItWorks() {
  return (
    <>
      <h1 className="page-title">How It Works</h1>
      <p className="static-lede">
        This page explains the arithmetic behind the reference, the published
        review it comes from, the food examples on the home page, and what that
        review does and does not support.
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
            The reference is shown for weights from 45 to 150 kg, which is about
            100 to 330 lb. For example, 70 kg gives 84 g/day and 150 lb gives 82
            g/day.
          </p>
          <p>
            The result card repeats the sum under the number. The kilograms in
            that sum are rounded to the fewest decimals that still give the
            number shown, so 150 lb appears as 68 kg there while the reference
            itself is calculated from 68.0388555 kg.
          </p>
          <p>
            The sign between the two sides tells you which kind of sum it is.
            An equals sign appears only when the kilograms shown, multiplied by
            1.2, are exactly the number shown, as in 70 kg × 1.2 = 84 g/day. Any
            other line uses a sign that looks like an equals sign with a wave
            above it. It shows that a figure in the line is rounded: either the
            kilograms were converted from pounds, or the product was rounded to
            the nearest gram.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="food-heading">
        <h2 id="food-heading">Where the food amounts come from</h2>
        <div className="prose">
          <p>
            The food examples on the home page are a fixed list. They are not
            worked out from your weight or your answers.
          </p>
          <p>
            Each amount uses the protein per 100 g published by USDA FoodData
            Central, multiplied by the portion in grams and rounded to the
            nearest gram.
          </p>
          <table>
            <caption>Protein in the twelve food examples</caption>
            <thead>
              <tr>
                <th scope="col">Food and portion</th>
                <th scope="col">Protein per 100 g</th>
                <th scope="col" className="sum">Sum</th>
                <th scope="col">Shown as</th>
              </tr>
            </thead>
            <tbody>
              {FOODS.map((food) => (
                <tr key={food.id}>
                  <td>
                    {food.name}, {food.portion}
                  </td>
                  <td>{food.proteinPer100g} g</td>
                  <td className="sum">
                    {food.proteinPer100g} &times; {food.portionGrams / 100}
                  </td>
                  <td>&asymp; {portionProtein(food)} g</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>
            The yogurt row has a second line on the home page. The full 170 g
            container has about 17 g of protein. Each amount is rounded on its
            own from the unrounded figure, so the full container is not twice
            the half.
          </p>
          <p>
            The chicken, salmon, tuna and tofu portions are small portions we
            chose. They are not the portion sizes listed in the USDA records.
            The soymilk entry covers original and vanilla varieties. Tofu sold
            as soft, firm or extra firm varies between brands, so the tofu
            portion is given in grams only. The foods are examples. They do
            not add up to a full day of eating.
          </p>
          <p>
            Amounts vary by brand and portion. Check the label on your food.
            The entries are USDA FoodData Central records:{" "}
            {FOODS.map((food) => `${food.usdaId} (${food.name})`).join(", ")}.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="split-heading">
        <h2 id="split-heading">How the feeding example is worked out</h2>
        <div className="prose">
          <p>
            Under the result, the page shows the reference divided by four and
            rounded to the nearest gram, for morning, midday, afternoon and
            evening. The four rounded amounts can add up to a slightly
            different figure from the reference. For 45 kg the reference is 54
            g and the four amounts add up to 56 g.
          </p>
          <p>
            The food example that can be opened below is fixed. It is worked
            out for a 70 kg adult, whose reference is 84 g a day. Each row uses
            the protein per 100 g of its foods, multiplied by the grams shown,
            and is rounded to the nearest gram. The four rows add up to about
            82 g. It is not a full day of eating.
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
            The six questions on the{" "}
            <Link href="/">calculator</Link> are a cautious boundary set by
            this tool. They are not a list taken from the review, and the review
            does not state a minimum age. Choosing No to every question does not
            confirm that the reference is safe or right for you.
          </p>
          <p>
            One question has a source outside the review. A 2025 joint advisory
            on nutrition during GLP-1 treatment, from the American College of
            Lifestyle Medicine, the American Society for Nutrition, the Obesity
            Medicine Association, and The Obesity Society, says that people who
            screen positive for an eating disorder or have a history of one
            should be seen by an obesity medicine specialist and an eating
            disorders specialist before starting GLP-1 medication (Mozaffarian
            D, Agarwal M, Aggarwal M, et al.{" "}
            <cite>Nutritional priorities to support GLP-1 therapy for obesity</cite>
            . Obesity. 2025;33(8):1475&ndash;1503.{" "}
            <a href={ADVISORY_URL} rel="external">
              read the full text at PubMed Central
            </a>
            ). That advisory is written for clinicians, and this site repeats
            its referral step as the reason for showing no number.
          </p>
          <p>
            The weight range of 45 to 150 kg is not stated in the review or in
            that advisory. It is a boundary set by this site. The review gives
            its level per kilogram of body weight and does not say which weights
            it was studied in. Outside this range the tool shows no number and
            asks you to speak with a doctor or registered dietitian.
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
            text of the review on 6 December 2026. On 9 December 2026 a second,
            separate AI session compared them again with the same full text and
            found them identical. Both comparisons were done by AI. Neither has
            been reviewed by a medical professional, and neither is a medical
            review of the source.
          </p>
          <p>
            The second comparison also checked how the review attributes the
            1.2 g/kg level. The review&rsquo;s own conclusion supports at least
            1.2 g per kilogram of actual body weight, and that is the only level
            this tool uses. The review also cites a 2021 paper for a range of
            1.0 to 1.5 g per kilogram of actual body weight, but that paper
            states its range per kilogram of ideal body weight, for people on a
            very-low-calorie ketogenic diet. This tool therefore does not use
            that range.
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
