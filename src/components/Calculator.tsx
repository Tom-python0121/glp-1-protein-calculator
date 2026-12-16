"use client";

import Image from "next/image";
import Link from "next/link";
import {
  forwardRef,
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
  type Ref,
} from "react";
import {
  emptyAnswers,
  excludedIndexes,
  invalidMessage,
  isComplete,
  QUESTIONS,
  REFERRAL_TEXT,
  referralsFor,
  unansweredIndexes,
  type Answer,
} from "@/lib/screening";
import {
  formatDisplayGrams,
  formatWeightInput,
  parseWeight,
  referenceGrams,
  workingLine,
  workingLineIsExact,
  type Unit,
  type WorkingLine,
} from "@/lib/protein";
import {
  FOOD_ALLERGY_NOTE,
  FOOD_GROUPS,
  FOODS,
  FOOD_NOTE,
  FOOD_PREVIEW_PORTION,
  FOOD_SOYMILK_NOTE,
  FOOD_SOURCE,
  FOOD_SOURCE_LABEL,
  FOOD_SOURCE_URL,
  FOOD_SUB,
  FOOD_TITLE,
  foodById,
  portionProtein,
} from "@/lib/food";
import {
  FEEDINGS,
  FOOD_EXAMPLE,
  FOOD_EXAMPLE_WEIGHT_KG,
  evenSplit,
  foodExampleTotal,
  shownFeedingExample,
} from "@/lib/split";

const UNIT_OPTIONS: ReadonlyArray<{ value: Unit; label: string }> = [
  { value: "lb", label: "lb" },
  { value: "kg", label: "kg" },
];

const ANSWER_OPTIONS: ReadonlyArray<{ value: Answer; label: string }> = [
  { value: "no", label: "No" },
  { value: "yes", label: "Yes" },
  { value: "unsure", label: "Not sure" },
];

const INTRO =
  "Eating smaller meals on a GLP-1? See a daily protein reference based on weight, or compare protein in small portions of food.";
const NOTICE =
  "For ages 19+. Educational only. Not medical advice. Not reviewed by a medical professional.";
const PRIVACY_NOTE =
  "No email or sign-up. Your weight and answers stay on this page in your browser.";
const SCREENING_TITLE = "Is this reference a fit for you?";
const SCREENING_HINT =
  "These questions help check whether this reference applies. In some cases, we’ll suggest talking to a clinician instead of showing a number.";
const STOP_TEXT =
  "This calculator can’t give a reference for these answers. You can stop here.";
const SEE_GUIDANCE = "See guidance";
const CHANGE_WEIGHT = "Change weight";
const RESULT_HEADING = "Your result";
const RESULT_LABEL = "Weight-based reference from a published review";
const ROUNDED_NOTE = "Rounded to the nearest gram.";
const RESULT_NOTE =
  "This is the result of applying a reference level discussed in one review to the weight entered. It is not your personal requirement or a minimum you must meet. The review's recommendation excludes extreme calorie restriction.";
const RESULT_LIMITS =
  "Using actual body weight may overestimate protein needs in people with overweight or obesity. Individual needs vary, and evidence specific to weight-loss medications remains limited. Discuss an appropriate intake with your clinician or registered dietitian.";
const SHORT_DISCLAIMER =
  "This tool applies a reference level from one published review to the weight you enter. It is not medical advice, not a personal target, and not a substitute for care from a qualified clinician.";
const MISSING_ANSWER_TEXT = "Required. Please choose an answer.";
const CONTINUE = "Continue to 6 questions";
const VIEW_REFERENCE = "View protein reference";
const REVIEW_ANSWERS = "Review answers";
const HIDE_ANSWERS = "Hide answers";
const START_OVER = "Start over";
const SHOW_LESS = "Show less";
const COMPARE_PORTIONS = "Compare portions";

type Step = "weight" | "screening";

type WeightError = "format" | "range" | null;

type WeightField = {
  text: string;
  kg: number | null;
  error: WeightError;
};

function emptyWeight(): WeightField {
  return { text: "", kg: null, error: null };
}

function readWeight(text: string, unit: Unit): WeightField {
  const parsed = parseWeight(text, unit);
  if (parsed.ok) return { text, kg: parsed.kg, error: null };
  if (parsed.reason === "empty") return { text, kg: null, error: null };
  return { text, kg: null, error: parsed.reason };
}

// Scroll only as far as needed, then move the focus without scrolling again
function moveFocus(target: HTMLElement | null) {
  if (!target) return;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({
    block: "nearest",
    behavior: reduceMotion ? "auto" : "smooth",
  });
  target.focus({ preventScroll: true });
}

function missingSummary(missing: number[]): string {
  const list = missing.map((index) => String(index + 1)).join(", ");
  return `Answer question${missing.length === 1 ? "" : "s"} ${list} before viewing the reference.`;
}

export default function Calculator() {
  const weightId = useId();
  const privacyId = useId();
  const errorId = `${weightId}-error`;
  const resultRef = useRef<HTMLHeadingElement>(null);
  const screeningTitleRef = useRef<HTMLHeadingElement>(null);
  const weightRef = useRef<HTMLInputElement>(null);
  const firstMissingRef = useRef<HTMLParagraphElement>(null);
  const guidanceRef = useRef<HTMLDivElement>(null);
  const foodTitleRef = useRef<HTMLHeadingElement>(null);
  const compareRef = useRef<HTMLButtonElement>(null);

  const [step, setStep] = useState<Step>("weight");
  const [unit, setUnit] = useState<Unit>("lb");
  const [weight, setWeight] = useState<WeightField>(emptyWeight);
  const [answers, setAnswers] = useState<(Answer | null)[]>(emptyAnswers);
  const [submitted, setSubmitted] = useState(false);
  const [attempted, setAttempted] = useState(false);
  const [weightAttempted, setWeightAttempted] = useState(false);
  const [foodOpen, setFoodOpen] = useState(false);
  const [reviewOpen, setReviewOpen] = useState(false);
  const [everBlocked, setEverBlocked] = useState(false);
  const [focusRequest, setFocusRequest] = useState(0);
  const [missingFocusRequest, setMissingFocusRequest] = useState(0);
  const [stepChange, setStepChange] = useState(0);
  const [foodFocus, setFoodFocus] = useState<"title" | "compare" | null>(null);

  const excluded = excludedIndexes(answers);
  const referrals = referralsFor(answers);
  const showResult = submitted && isComplete(answers) && referrals.length === 0;
  const line =
    showResult && weight.kg !== null
      ? workingLine(weight.text.trim(), unit, weight.kg)
      : null;

  useEffect(() => {
    if (focusRequest === 0) return;
    moveFocus(resultRef.current);
  }, [focusRequest]);

  // The inline note that takes the focus is rendered only after the failed submit
  useEffect(() => {
    if (missingFocusRequest === 0) return;
    moveFocus(firstMissingRef.current);
  }, [missingFocusRequest]);

  // The button that changed the step is gone with that step, so the step shown next has to take the focus
  useEffect(() => {
    if (stepChange === 0) return;
    moveFocus(step === "screening" ? screeningTitleRef.current : weightRef.current);
  }, [stepChange, step]);

  // The compare control and the table replace each other, so the focus has to be handed to the one that is now on screen
  useEffect(() => {
    if (foodFocus === "title") moveFocus(foodTitleRef.current);
    if (foodFocus === "compare") moveFocus(compareRef.current);
  }, [foodFocus, foodOpen]);

  // Any edit invalidates a result already on screen
  function handleWeightChange(text: string) {
    setWeight(readWeight(text, unit));
    setSubmitted(false);
  }

  // Valid weight: the normalized kg value is unchanged, so a result on screen stays valid
  // Empty or invalid: keep the typed text as is, but re-validate it against the new unit
  function handleUnitChange(nextUnit: Unit) {
    setUnit(nextUnit);
    setWeight((current) =>
      current.kg !== null
        ? { text: formatWeightInput(current.kg, nextUnit), kg: current.kg, error: null }
        : readWeight(current.text, nextUnit),
    );
  }

  function handleAnswer(index: number, value: Answer) {
    setAnswers((prev) => prev.map((answer, i) => (i === index ? value : answer)));
    setSubmitted(false);
    if (value !== "no") setEverBlocked(true);
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (step === "weight") {
      if (weight.kg === null) {
        setWeightAttempted(true);
        weightRef.current?.focus();
        return;
      }
      setWeightAttempted(false);
      setStep("screening");
      setStepChange((count) => count + 1);
      return;
    }
    if (referrals.length > 0) return;
    const missing = unansweredIndexes(answers);
    if (missing.length > 0) {
      setAttempted(true);
      setMissingFocusRequest((count) => count + 1);
      return;
    }
    setAttempted(false);
    setSubmitted(true);
    setFocusRequest((count) => count + 1);
  }

  function goToWeight() {
    setSubmitted(false);
    setAttempted(false);
    setReviewOpen(false);
    setStep("weight");
    setStepChange((count) => count + 1);
  }

  function startOver() {
    setStep("weight");
    setUnit("lb");
    setWeight(emptyWeight());
    setAnswers(emptyAnswers());
    setSubmitted(false);
    setAttempted(false);
    setWeightAttempted(false);
    setFoodOpen(false);
    setReviewOpen(false);
    setEverBlocked(false);
    setStepChange((count) => count + 1);
  }

  const weightErrorMessage =
    step === "weight" && weightAttempted && weight.kg === null
      ? invalidMessage(weight.error ?? "empty")
      : null;
  // Once a referral is showing, stop asking about missing answers: the tool already has its answer for these answers
  const missing =
    step === "screening" && attempted && excluded.length === 0
      ? unansweredIndexes(answers)
      : [];
  const firstMissing = missing[0] ?? -1;

  const pageTitle = <h1 id="page-title">GLP-1 Protein Calculator</h1>;

  const changeWeight = (
    <button type="button" className="link-button" onClick={goToWeight}>
      {CHANGE_WEIGHT}
    </button>
  );

  if (step === "screening") {
    const answeredCount = QUESTIONS.length - unansweredIndexes(answers).length;
    const guidanceIndex = excluded[0] ?? -1;

    return (
      <section className="hero" aria-labelledby="page-title">
        <div className="task">
          <div className="compact-title">
            {pageTitle}
            <Link href="/how-it-works">How it works</Link>
          </div>

          <form aria-label="Screening questions" onSubmit={handleSubmit} noValidate>
            <div className={showResult ? "task-head result-top" : "task-head"}>
              <div className="row">
                <p className="step-label">{showResult ? RESULT_HEADING : "Step 2 of 2"}</p>
                {!showResult && (
                  <p className="progress">
                    {answeredCount} of {QUESTIONS.length} answered
                  </p>
                )}
                {changeWeight}
              </div>
              {!showResult && (
                <>
                  <h2 ref={screeningTitleRef} tabIndex={-1}>
                    {SCREENING_TITLE}
                  </h2>
                  <p className="hint">{SCREENING_HINT}</p>
                </>
              )}
            </div>


            {showResult && line && (
              <ResultCard
                ref={resultRef}
                line={line}
                unit={unit}
                below={
                  <>
                    <SplitExample line={line} />
                    <FoodTable />
                    <div className="result-actions">
                      <button
                        type="button"
                        className="link-button"
                        aria-expanded={reviewOpen}
                        onClick={() => setReviewOpen((open) => !open)}
                      >
                        {reviewOpen ? HIDE_ANSWERS : REVIEW_ANSWERS}
                      </button>
                      <button type="button" className="link-button" onClick={startOver}>
                        {START_OVER}
                      </button>
                    </div>
                  </>
                }
              />
            )}

            {(!showResult || reviewOpen) && (
              <div className={showResult ? "review-panel" : "review-panel task-questions"}>
                {QUESTIONS.map((question, index) => (
                  <QuestionRow
                    key={question.id}
                    index={index}
                    question={question.text}
                    guidance={index === guidanceIndex ? referrals.map((r) => REFERRAL_TEXT[r]) : []}
                    guidanceRef={index === guidanceIndex ? guidanceRef : undefined}
                    help={question.help}
                    value={answers[index]}
                    excluded={excluded.includes(index)}
                    showsGuidance={index === guidanceIndex}
                    missing={firstMissing === index}
                    missingRef={firstMissing === index ? firstMissingRef : undefined}
                    onAnswer={handleAnswer}
                    onSeeGuidance={() => moveFocus(guidanceRef.current)}
                  />
                ))}
              </div>
            )}

            {!showResult && referrals.length > 0 && (
              <p className="sr-only" role="status">
                {STOP_TEXT}
              </p>
            )}

            {showResult ? null : referrals.length > 0 ? (
              <div className="result-actions">
                <button type="button" className="link-button" onClick={startOver}>
                  {START_OVER}
                </button>
              </div>
            ) : (
              <>
                <p className="form-note">{SHORT_DISCLAIMER}</p>
                {missing.length > 0 && (
                  <p className="error" role="alert">
                    {missingSummary(missing)}
                  </p>
                )}
                <div className="form-actions">
                  <button type="submit" className="button">
                    {VIEW_REFERENCE}
                  </button>
                </div>
              </>
            )}
          </form>
        </div>
      </section>
    );
  }

  return (
    <section className="hero" aria-labelledby="page-title">
      <div className="hero-grid">
        <div className="hero-intro">
          {pageTitle}
          <p className="lede">{INTRO}</p>
          <p className="notice">{NOTICE}</p>
        </div>

        <div className="hero-form">
          <form
            className="card"
            aria-label="Protein reference calculator"
            onSubmit={handleSubmit}
            noValidate
            autoComplete="off"
          >
            <p className="step-label">Step 1 of 2</p>
            <label className="field-label" htmlFor={weightId}>
              Your current weight
            </label>
            <div className="weight-row">
              <input
                ref={weightRef}
                id={weightId}
                name="weight"
                type="text"
                inputMode="decimal"
                autoComplete="off"
                placeholder={unit === "lb" ? "e.g. 150" : "e.g. 70"}
                value={weight.text}
                onChange={(event) => handleWeightChange(event.target.value)}
                aria-invalid={weightErrorMessage ? true : undefined}
                aria-describedby={
                  weightErrorMessage ? `${errorId} ${privacyId}` : privacyId
                }
                className="input"
              />
              <fieldset className="unit-group">
                <legend className="sr-only">Unit</legend>
                {UNIT_OPTIONS.map((option) => (
                  <label key={option.value} className="unit">
                    <input
                      type="radio"
                      name="unit"
                      value={option.value}
                      checked={unit === option.value}
                      onChange={() => handleUnitChange(option.value)}
                    />
                    {option.label}
                  </label>
                ))}
              </fieldset>
            </div>
            {weightErrorMessage && (
              <p id={errorId} className="error" role="alert">
                {weightErrorMessage}
              </p>
            )}
            <button type="submit" className="button block">
              {CONTINUE}
            </button>
            <p className="privacy-note" id={privacyId}>
              {PRIVACY_NOTE} <Link href="/privacy">Privacy</Link>
            </p>
          </form>
        </div>

        <div className="hero-food">
          {!everBlocked &&
            (foodOpen ? (
              <FoodTable
                titleRef={foodTitleRef}
                onToggle={() => {
                  setFoodOpen(false);
                  setFoodFocus("compare");
                }}
              />
            ) : (
              <FoodPreview
                compareRef={compareRef}
                onCompare={() => {
                  setFoodOpen(true);
                  setFoodFocus("title");
                }}
              />
            ))}
        </div>
      </div>
    </section>
  );
}

type QuestionRowProps = {
  index: number;
  question: string;
  help?: string;
  value: Answer | null;
  excluded: boolean;
  showsGuidance: boolean;
  missing: boolean;
  missingRef?: Ref<HTMLParagraphElement>;
  guidance: string[];
  guidanceRef?: Ref<HTMLDivElement>;
  onAnswer: (index: number, value: Answer) => void;
  onSeeGuidance: () => void;
};

function QuestionRow({
  index,
  question,
  help,
  value,
  excluded,
  showsGuidance,
  missing,
  missingRef,
  guidance,
  guidanceRef,
  onAnswer,
  onSeeGuidance,
}: QuestionRowProps) {
  const name = `q${index + 1}`;
  const labelId = `${name}-label`;
  return (
    <div className="question">
      <p
        id={labelId}
        className="question-text"
        ref={missing ? missingRef : undefined}
        tabIndex={missing ? -1 : undefined}
      >
        {question}
      </p>
      <div
        className="answers"
        role="radiogroup"
        aria-labelledby={labelId}
        aria-describedby={missing ? `${name}-missing` : undefined}
      >
        {ANSWER_OPTIONS.map((option) => (
          <label
            key={option.value}
            className={
              excluded && value === option.value ? "answer flag" : "answer"
            }
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={() => onAnswer(index, option.value)}
            />
            <span className="dot" aria-hidden="true" />
            {option.label}
          </label>
        ))}
      </div>
      {missing && (
        <p id={`${name}-missing`} className="missing">
          {MISSING_ANSWER_TEXT}
        </p>
      )}
      {help && (
        <details className="why">
          <summary>Why we ask</summary>
          <p>{help}</p>
        </details>
      )}
      {showsGuidance && (
        <div
          className="referral"
          id="referral-guidance"
          ref={guidanceRef}
          tabIndex={-1}
        >
          <p className="stop">{STOP_TEXT}</p>
          {guidance.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      )}
      {excluded && !showsGuidance && (
        <p className="see-guidance">
          <button type="button" className="link-button" onClick={onSeeGuidance}>
            {SEE_GUIDANCE}
          </button>
        </p>
      )}
    </div>
  );
}

type ResultCardProps = {
  line: WorkingLine;
  unit: Unit;
  below: ReactNode;
};

const ResultCard = forwardRef<HTMLHeadingElement, ResultCardProps>(
  function ResultCard({ line, unit, below }, ref) {
    return (
      <>
        <div className="result-card">
          <h2 ref={ref} tabIndex={-1} className="value" id="result-heading">
            <span className="label">{RESULT_LABEL}</span>
            {line.grams}
            <small> g/day</small>
          </h2>
          <p className="math">
            {unit === "lb" && (
              <>
                {line.entered} ≈ {line.kg} kg ·{" "}
              </>
            )}
            {line.kg} kg × 1.2 {workingLineIsExact(line) ? "=" : "≈"} {line.grams} g/day
          </p>
          <p className="round">{ROUNDED_NOTE}</p>
          <div className="body">
            <p>{RESULT_NOTE}</p>
            <p>{RESULT_LIMITS}</p>
          </div>
          <p className="how">
            <Link href="/how-it-works">How this was calculated</Link>
          </p>
        </div>
        {below}
      </>
    );
  },
);

const SPLIT_TITLE = "One way to spread it through the day";
const SPLIT_INTRO =
  "This is an example, not a plan you have to follow. The review suggests spreading protein roughly evenly across the day. Four feedings is just an example, so adjust it to fit your own routine.";
const SPLIT_NOTE =
  "Each feeding is about the same, and that is only one way to do it. These numbers are not amounts you have to finish at every meal.";
const FOOD_EXAMPLE_TOTAL = Math.round(foodExampleTotal());
const FOOD_EXAMPLE_LABEL = `See a food example for a ${FOOD_EXAMPLE_WEIGHT_KG} kg adult (about ${FOOD_EXAMPLE_TOTAL} g of protein)`;
const FOOD_EXAMPLE_INTRO = `This example adds up to about ${FOOD_EXAMPLE_TOTAL} g of protein. It is for a ${FOOD_EXAMPLE_WEIGHT_KG} kg adult, whose reference is ${formatDisplayGrams(referenceGrams(FOOD_EXAMPLE_WEIGHT_KG))} g a day. It shows how foods can be spread through the day. It is not a full day of eating.`;
const FOOD_EXAMPLE_NOTE =
  "If you have nausea or vomiting, or you are not sure how to eat, talk to your doctor or a registered dietitian.";

function SplitExample({ line }: { line: WorkingLine }) {
  return (
    <div className="split-example">
      <h2>{SPLIT_TITLE}</h2>
      <p>{SPLIT_INTRO}</p>
      <table className="even-split">
        <thead>
          <tr>
            <th scope="col">Feeding</th>
            <th scope="col" className="num">
              Protein
            </th>
          </tr>
        </thead>
        <tbody>
          {FEEDINGS.map((feeding) => (
            <tr key={feeding}>
              <td>{feeding}</td>
              <td className="num">about {evenSplit(line.grams)} g</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>{SPLIT_NOTE}</p>
      <details>
        <summary>{FOOD_EXAMPLE_LABEL}</summary>
        <p>{FOOD_EXAMPLE_INTRO}</p>
        <table className="food-example">
          <thead>
            <tr>
              <th scope="col">Feeding</th>
              <th scope="col" className="num">
                Protein
              </th>
              <th scope="col">Food</th>
            </tr>
          </thead>
          <tbody>
            {FOOD_EXAMPLE.map((row) => (
              <tr key={row.feeding}>
                <td className="feeding">{row.feeding}</td>
                <td className="num">about {shownFeedingExample(row)} g</td>
                <td>{row.text}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>{FOOD_EXAMPLE_NOTE}</p>
      </details>
    </div>
  );
}

function FoodTable({
  titleRef,
  onToggle,
}: {
  titleRef?: Ref<HTMLHeadingElement>;
  onToggle?: () => void;
}) {
  return (
    <div className="food-table" id="food-table">
      <h2 ref={titleRef} tabIndex={titleRef ? -1 : undefined}>
        {FOOD_TITLE}
      </h2>
      <p className="sub">{FOOD_SUB}</p>
      {FOOD_GROUPS.map((group) => (
        <section className="group" key={group.key}>
          <h3>{group.title}</h3>
          <table>
            <thead>
              <tr>
                <th scope="col">Food</th>
                <th scope="col">Portion</th>
                <th scope="col" className="num">
                  Protein
                </th>
              </tr>
            </thead>
            <tbody>
              {FOODS.filter((food) => food.group === group.key).map((food) => (
                <tr key={food.id}>
                  <td className="food">{food.name}</td>
                  <td className="portion-cell">
                    <span className="portion">{food.portion}</span>
                    {food.extra && <span className="extra">{food.extra}</span>}
                  </td>
                  <td className="num">
                    ≈ {portionProtein(food)} g
                    <span className="mobile-unit"> protein</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ))}
      <p className="note">
        {FOOD_NOTE}
        <br />
        {FOOD_SOYMILK_NOTE}
        <br />
        {FOOD_ALLERGY_NOTE}
        <br />
        {FOOD_SOURCE_LABEL}
        <a href={FOOD_SOURCE_URL} target="_blank" rel="noopener noreferrer">
          {FOOD_SOURCE}
        </a>
      </p>
      {onToggle && (
        <p className="toggle">
          <button type="button" className="link-button" onClick={onToggle}>
            {SHOW_LESS}
          </button>
        </p>
      )}
    </div>
  );
}

function FoodPreview({
  compareRef,
  onCompare,
}: {
  compareRef?: Ref<HTMLButtonElement>;
  onCompare: () => void;
}) {
  const yogurt = foodById("yogurt");

  return (
    <div className="food-preview">
      <Image
        className="art"
        src="/greek-yogurt.webp"
        alt=""
        width={224}
        height={224}
        unoptimized
      />
      <div className="food-text">
        <p className="food-name">{yogurt.name}</p>
        <p className="food-portion">{FOOD_PREVIEW_PORTION}</p>
        <p className="food-amount">
          <strong>≈ {portionProtein(yogurt)} g protein</strong>
        </p>
        <p className="food-foot">
          <button
            type="button"
            className="link-button"
            ref={compareRef}
            onClick={onCompare}
          >
            {COMPARE_PORTIONS}
          </button>
        </p>
      </div>
    </div>
  );
}
