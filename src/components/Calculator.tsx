"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import {
  deriveState,
  emptyAnswers,
  invalidMessage,
  isComplete,
  QUESTIONS,
  REFERRAL_TEXT,
  unansweredIndexes,
  type Answer,
} from "@/lib/screening";
import {
  formatWeightInput,
  lbToKg,
  parseWeight,
  workingLine,
  type Unit,
} from "@/lib/protein";

const UNIT_OPTIONS: ReadonlyArray<{ value: Unit; label: string }> = [
  { value: "lb", label: "lb" },
  { value: "kg", label: "kg" },
];

const ANSWER_OPTIONS: ReadonlyArray<{ value: Answer; label: string }> = [
  { value: "no", label: "No" },
  { value: "yes", label: "Yes" },
  { value: "unsure", label: "Not sure" },
];

const RESULT_LABEL = "Weight-based reference from a published review";
const RESULT_NOTE =
  "This is the result of applying a reference level discussed in one review to the weight entered. It is not your personal requirement or a minimum you must meet. The review's recommendation excludes extreme calorie restriction.";
const RESULT_LIMITS =
  "Using actual body weight may overestimate protein needs in people with overweight or obesity. Individual needs vary, and evidence specific to weight-loss medications remains limited. Discuss an appropriate intake with your clinician or registered dietitian.";
const SHORT_DISCLAIMER =
  "This tool applies a reference level from one published review to the weight you enter. It is not medical advice, not a personal target, and not a substitute for care from a qualified clinician.";
const MISSING_ANSWER_TEXT = "Required. Please choose an answer.";
const MISSING_ANSWER_SUMMARY =
  "Please answer every question before viewing the reference.";
const PRIVACY_NOTE =
  "No email or sign-up. Your weight and answers are not sent to a server.";

// Static example beside the weight field; each figure comes from the same working line as a real result
const EXAMPLES: Record<Unit, { entered: string; grams: number }> = {
  lb: workingLine("150", "lb", lbToKg(150)),
  kg: workingLine("70", "kg", 70),
};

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

export default function Calculator() {
  const weightId = useId();
  const resultRef = useRef<HTMLDivElement>(null);
  const screeningTitleRef = useRef<HTMLLegendElement>(null);
  const weightRef = useRef<HTMLInputElement>(null);

  const [step, setStep] = useState<Step>("weight");
  const [unit, setUnit] = useState<Unit>("lb");
  const [weight, setWeight] = useState<WeightField>(emptyWeight);
  const [answers, setAnswers] = useState<(Answer | null)[]>(emptyAnswers);
  const [submitted, setSubmitted] = useState(false);
  const [attempted, setAttempted] = useState(false);
  const [focusRequest, setFocusRequest] = useState(0);
  const [stepChange, setStepChange] = useState(0);

  const rawWeight = weight.kg === null ? "" : String(weight.kg);
  const state = deriveState({ rawWeight, unit: "kg", answers, submitted });
  const line =
    state.kind === "reference-result"
      ? workingLine(weight.text.trim(), unit, state.weightKg)
      : null;

  useEffect(() => {
    if (focusRequest === 0) return;
    moveFocus(resultRef.current);
  }, [focusRequest]);

  // The button that changed the step is gone with that step, so the step shown next has to take the focus
  useEffect(() => {
    if (stepChange === 0) return;
    moveFocus(step === "screening" ? screeningTitleRef.current : weightRef.current);
  }, [stepChange, step]);

  // Any edit invalidates a result already on screen; an exclusion shows its referral without waiting for submit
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
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (step === "weight") {
      if (weight.kg === null) {
        setAttempted(true);
        return;
      }
      setAttempted(false);
      setStep("screening");
      setStepChange((count) => count + 1);
      return;
    }
    if (!isComplete(answers)) {
      setAttempted(true);
      return;
    }
    setAttempted(false);
    setSubmitted(true);
    setFocusRequest((count) => count + 1);
  }

  function goToWeight() {
    setSubmitted(false);
    setAttempted(false);
    setStep("weight");
    setStepChange((count) => count + 1);
  }

  const weightErrorMessage =
    step === "weight" && attempted && weight.kg === null
      ? invalidMessage(weight.error ?? "empty")
      : null;
  // Once a referral is showing, stop nagging about missing fields: the tool already has its answer for these answers
  const missing =
    step === "screening" && attempted && state.kind !== "excluded"
      ? unansweredIndexes(answers)
      : [];

  return (
    <form onSubmit={handleSubmit} noValidate autoComplete="off" className="calculator">
      {step === "weight" && (
        <div className="field field-weight">
          <label htmlFor={weightId} className="legend">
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
              onChange={(e) => handleWeightChange(e.target.value)}
              aria-invalid={weightErrorMessage ? true : undefined}
              aria-describedby={weightErrorMessage ? `${weightId}-error` : undefined}
              className="input"
            />
            <fieldset className="unit-group">
              <legend className="sr-only">Unit</legend>
              {UNIT_OPTIONS.map((option) => (
                <label key={option.value} className="unit-option">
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
          <p className="example-card">
            <span className="example-label">Example only</span>
            <span className="example-line">
              {EXAMPLES[unit].entered}{" "}
              <span aria-hidden="true">→</span>{" "}
              <span className="sr-only">gives</span>
              {EXAMPLES[unit].grams} g/day
            </span>
          </p>
          <div className="weight-actions">
            <button type="submit" className="button">
              Check &amp; see my reference
            </button>
            {weightErrorMessage && (
              <p
                id={`${weightId}-error`}
                className="message message-error"
                role="alert"
              >
                {weightErrorMessage}
              </p>
            )}
            <p className="privacy-note">{PRIVACY_NOTE}</p>
          </div>
        </div>
      )}

      {step === "screening" && (
        <>
          <fieldset className="field">
            <legend ref={screeningTitleRef} tabIndex={-1} className="legend">
              Before you view the reference
            </legend>
            <p className="hint">
              These questions check whether this tool fits your situation. Answer every
              question.
            </p>
            {QUESTIONS.map((question, index) => {
              const name = `q${question.id}`;
              const isMissing = missing.includes(index);
              return (
                <div key={question.id} className="question">
                  <div className="question-heading">
                    <p id={`${name}-label`} className="question-text">
                      {question.text}
                    </p>
                    {question.help && (
                      <details className="question-why">
                        <summary>Why we ask</summary>
                        <p>{question.help}</p>
                      </details>
                    )}
                  </div>
                  <div
                    role="radiogroup"
                    aria-labelledby={`${name}-label`}
                    aria-describedby={isMissing ? `${name}-missing` : undefined}
                    className="answers"
                  >
                    {ANSWER_OPTIONS.map((option) => (
                      <label key={option.value} className="answer-option">
                        <input
                          type="radio"
                          name={name}
                          value={option.value}
                          checked={answers[index] === option.value}
                          onChange={() => handleAnswer(index, option.value)}
                        />
                        {option.label}
                      </label>
                    ))}
                  </div>
                  {isMissing && (
                    <p id={`${name}-missing`} className="question-missing">
                      {MISSING_ANSWER_TEXT}
                    </p>
                  )}
                </div>
              );
            })}
            {missing.length > 0 && (
              <p className="message message-error" role="alert">
                {MISSING_ANSWER_SUMMARY}
              </p>
            )}
          </fieldset>

          <p className="form-disclaimer">{SHORT_DISCLAIMER}</p>

          <div className="form-actions">
            <button type="submit" className="button">
              View reference
            </button>
            <button type="button" className="button button-secondary" onClick={goToWeight}>
              Change weight
            </button>
          </div>

          <div ref={resultRef} tabIndex={-1} aria-live="polite" className="result-area">
            {state.kind === "excluded" && (
              <div className="referral">
                <h2 className="referral-title">This tool is not a fit for your answers</h2>
                {state.referrals.map((referral) => (
                  <p key={referral} className="referral-text">
                    {REFERRAL_TEXT[referral]}
                  </p>
                ))}
              </div>
            )}
            {state.kind === "reference-result" && line && (
              <div className="result-card">
                <p className="result-label">{RESULT_LABEL}</p>
                <p className="result-value">{line.grams} g/day</p>
                <div className="result-math">
                  {unit === "lb" && (
                    <p>
                      {line.entered} ≈ {line.kg} kg
                    </p>
                  )}
                  <p>
                    {line.kg} kg × 1.2 = {line.grams} g/day
                  </p>
                </div>
                <p className="result-note">{RESULT_NOTE}</p>
                <p className="result-limits">{RESULT_LIMITS}</p>
              </div>
            )}
          </div>
        </>
      )}
    </form>
  );
}
