import { useEffect, useRef, useState } from "react";

import { createLeadRecord, submitLead, validateWaitlist } from "../../app.js";
const initialValues = Object.freeze({
  workflowArea: "",
  frequency: "",
  timeSink: "",
  willingnessToPay: "",
  name: "",
  email: "",
});

const steps = [
  {
    field: "workflowArea",
    question: "Where could AI create the most useful first win?",
    help: "Choose the closest area. This is a starting point, not the limit of a deployment.",
    choices: [
      ["lead-research", "Lead generation & research"],
      ["sales", "Sales pipeline & proposals"],
      ["marketing", "Marketing & launch operations"],
      ["admin", "Executive, inbox & admin"],
      ["finance-people-docs", "Finance, people & documents"],
      ["reporting", "Reporting & operating cadence"],
    ],
  },
  {
    field: "frequency",
    question: "How often does this work pull your team back in?",
    help: "Think about the recurring pattern rather than a one-off fire.",
    choices: [
      ["daily", "Every day"],
      ["weekly", "Every week"],
      ["monthly", "Every month"],
      ["quarterly", "Every quarter"],
    ],
  },
  {
    field: "timeSink",
    question: "What makes this work difficult today?",
    help: "A concrete example is more useful than a polished answer.",
    type: "textarea",
  },
  {
    field: "willingnessToPay",
    question: "Would you consider a focused paid pilot for this problem?",
    help: "This helps us understand whether the opportunity is worth discussing now.",
    choices: [
      ["yes", "Yes — it is costing us now"],
      ["maybe", "Maybe — show me the approach"],
      ["not-yet", "Not yet"],
    ],
  },
  {
    field: "name",
    question: "What should we call you?",
    help: "Just your name—nothing else yet.",
    type: "text",
  },
  {
    field: "email",
    question: "Where should we continue the conversation?",
    help: "Use the work email you want us to reply to.",
    type: "email",
  },
];

function emailDraft(values) {
  const answers = steps.map(({ field, question, choices }) => {
    const label = choices?.find(([value]) => value === values[field])?.[1];
    return [question, label ?? values[field]].join("\r\n");
  });
  const body = encodeURIComponent(answers.join("\r\n\r\n"));
  return `mailto:support@chair02.com?subject=Second%20Chair%20enquiry&body=${body}`;
}

export function PilotConversation() {
  const [activeStep, setActiveStep] = useState(0);
  const [values, setValues] = useState(initialValues);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("idle");
  const [delayed, setDelayed] = useState(false);
  const started = useRef(false);
  useEffect(() => {
    if (status !== "sending") return;
    const timer = setTimeout(() => setDelayed(true), 8_000);
    return () => clearTimeout(timer);
  }, [status]);
  const formRef = useRef(null);
  const step = steps[activeStep];
  const [referral, setReferral] = useState("");
  useEffect(() => {
    setReferral(
      new URLSearchParams(globalThis.location?.search ?? "").get("ref") ?? "",
    );
  }, []);

  useEffect(() => {
    const control = formRef.current?.querySelector("input, textarea, button");
    if (started.current) control?.focus();
  }, [activeStep]);

  function update(field, value) {
    if (status === "error") setStatus("idle");
    setValues((current) => ({ ...current, [field]: value }));
    setError("");
  }

  function currentError() {
    return validateWaitlist(values)[step.field] ?? "";
  }

  function next() {
    const message = currentError();
    if (message) return setError(message);
    setActiveStep((current) => Math.min(current + 1, steps.length - 1));
  }

  function back() {
    setStatus("idle");
    setError("");
    setActiveStep((current) => Math.max(current - 1, 0));
  }

  async function submit(event) {
    event.preventDefault();
    if (status === "sending") return;
    started.current = true;
    if (activeStep < steps.length - 1) return next();
    const errors = validateWaitlist(values);
    if (Object.keys(errors).length > 0) {
      const firstInvalid = steps.findIndex(({ field }) => errors[field]);
      setActiveStep(firstInvalid);
      setError(errors[steps[firstInvalid].field]);
      return;
    }

    setDelayed(false);
    setStatus("sending");
    setError("");
    try {
      const record = createLeadRecord(values, { referral });
      await submitLead(record);
      setStatus("sent");
      setValues(initialValues);
    } catch {
      setStatus("error");
      setError("We couldn’t confirm delivery.");
    }
  }

  const busy = status === "sending";
  const last = activeStep === steps.length - 1;
  const fieldProps = {
    id: "answer",
    name: step.field,
    value: values[step.field],
    onChange: (event) => update(step.field, event.target.value),
    "aria-describedby": error ? "hint error" : "hint",
    "aria-invalid": !!error,
    disabled: busy,
  };
  if (status === "sent")
    return (
      <div className="step-panel" role="status">
        <h3>Thanks. We have enough for a useful first discussion.</h3>
        <p>
          We’ll reply about the opportunity you described and whether a focused
          Second Chair pilot makes sense.
        </p>
        <button
          className="button button--quiet"
          onClick={() => {
            setStatus("idle");
            setActiveStep(0);
          }}
        >
          Send another note
        </button>
      </div>
    );
  return (
    <>
      <div className="step-count" aria-live="polite">
        <span>
          Question {activeStep + 1} of {steps.length}
        </span>
      </div>
      <div className={"progress step-" + (activeStep + 1)} aria-hidden="true">
        <span />
      </div>
      <form
        ref={formRef}
        onSubmit={submit}
        noValidate
        aria-labelledby="question"
      >
        <div key={step.field} className="step-panel">
          <h3 id="question">{step.question}</h3>
          <p id="hint">{step.help}</p>
          {step.choices ? (
            <div
              className="choices"
              role="radiogroup"
              aria-labelledby="question"
              aria-describedby={fieldProps["aria-describedby"]}
            >
              {step.choices.map(([value, label]) => (
                <label key={value}>
                  <input
                    type="radio"
                    name={step.field}
                    value={value}
                    checked={values[step.field] === value}
                    onChange={fieldProps.onChange}
                  />
                  {label}
                </label>
              ))}
            </div>
          ) : step.type === "textarea" ? (
            <>
              <label className="field" htmlFor="answer">
                Your example
              </label>
              <textarea
                {...fieldProps}
                rows={5}
                maxLength={500}
                placeholder="Our team keeps gathering the same context before anyone can reply…"
              />
            </>
          ) : (
            <>
              <label className="field" htmlFor="answer">
                {last ? "Work email" : "Your name"}
              </label>
              <input
                {...fieldProps}
                type={step.type}
                maxLength={last ? 254 : 80}
                autoComplete={step.field}
                placeholder={last ? "you@company.com" : "Your full name"}
              />
            </>
          )}
          {busy && delayed && (
            <p role="status" className="notice">
              Still waiting for confirmation. This can take up to two minutes.
              Please leave this page open.
            </p>
          )}
          {error && (
            <p id="error" className="err" role="alert">
              {error}
              {status === "error" && (
                <>
                  {" "}
                  <a href={emailDraft(values)}>
                    Open your answers in an email to support@chair02.com
                  </a>{" "}
                  and send it from your email app.
                </>
              )}
            </p>
          )}
        </div>
        <div className="actions">
          {activeStep > 0 ? (
            <button
              type="button"
              disabled={busy}
              className="button button--quiet"
              onClick={back}
            >
              Back
            </button>
          ) : (
            <span />
          )}
          <button type="submit" disabled={busy} className="button">
            {busy ? "Sending…" : last ? "Send" : "Continue"}
            <svg
              aria-hidden="true"
              viewBox="0 0 18 18"
              width="17"
              height="17"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 9h11M9 4l5 5-5 5" />
            </svg>
          </button>
        </div>
        {last && (
          <p className="notice">
            <a href="/privacy">Website privacy notice</a>
          </p>
        )}
      </form>
    </>
  );
}
