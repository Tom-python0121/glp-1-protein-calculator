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
  formatDisplayGrams,
  formatWeightInput,
  parseWeight,
  referenceGrams,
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

export default function Calculator() {
  const weightId = useId();
  const resultRef = useRef<HTMLDivElement>(null);

  const [unit, setUnit] = useState<Unit>("lb");
  const [weight, setWeight] = useState<WeightField>(emptyWeight);
  const [answers, setAnswers] = useState<(Answer | null)[]>(emptyAnswers);
  const [submitted, setSubmitted] = useState(false);
  const [attempted, setAttempted] = useState(false);
  const [focusRequest, setFocusRequest] = useState(0);

  const rawWeight = weight.kg === null ? "" : String(weight.kg);
  const state = deriveState({ rawWeight, unit: "kg", answers, submitted });

  useEffect(() => {
    if (focusRequest === 0 || !resultRef.current) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    resultRef.current.scrollIntoView({
      block: "nearest",
      behavior: reduceMotion ? "auto" : "smooth",
    });
    resultRef.current.focus({ preventScroll: true });
  }, [focusRequest]);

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
    if (weight.kg === null || !isComplete(answers)) {
      setAttempted(true);
      return;
    }
    setAttempted(false);
    setSubmitted(true);
    setFocusRequest((count) => count + 1);
  }

  // Once a referral is showing, stop nagging about missing fields: the tool already has its answer for these answers
  const showErrors = attempted && state.kind !== "excluded";
  const weightErrorMessage = !showErrors
    ? null
    : weight.error
      ? invalidMessage(weight.error)
      : weight.kg === null
        ? invalidMessage("empty")
        : null;
  const missing = showErrors ? unansweredIndexes(answers) : [];

  return (
    <form onSubmit={handleSubmit} noValidate autoComplete="off">
      <div className="field">
        <label htmlFor={weightId} className="legend">
          Your current weight
        </label>
        <div className="weight-row">
          <input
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
        {weightErrorMessage && (
          <p id={`${weightId}-error`} className="message message-error" role="alert">
            {weightErrorMessage}
          </p>
        )}
      </div>

      <fieldset className="field">
        <legend className="legend">Before you view the reference</legend>
        <p className="hint">
          These questions check whether this tool fits your situation. Answer every
          question.
        </p>
        {QUESTIONS.map((question, index) => {
          const name = `q${question.id}`;
          const isMissing = missing.includes(index);
          return (
            <div key={question.id} className="question">
              <p id={`${name}-label`} className="question-text">
                {question.text}
              </p>
              {question.help && <p className="question-help">{question.help}</p>}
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

      <button type="submit" className="button">
        View reference
      </button>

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
        {state.kind === "reference-result" && (
          <div className="result-card">
            <p className="result-label">{RESULT_LABEL}</p>
            <p className="result-value">{formatDisplayGrams(referenceGrams(state.weightKg))} g/day</p>
            <p className="result-note">{RESULT_NOTE}</p>
            <p className="result-limits">{RESULT_LIMITS}</p>
          </div>
        )}
      </div>
    </form>
  );
}
