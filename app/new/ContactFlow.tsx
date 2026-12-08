"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type KeyboardEvent } from "react";
import { flushSync } from "react-dom";

import { useLocale } from "@/components/LocaleProvider";

import { LINKEDIN_URL } from "./stories";
import styles from "./ContactFlow.module.scss";

// The /new contact flow: a call to action, then one question at a time (name, email, message),
// posted to the shared /api/inquiry route. The message step takes voice input where the browser can.

type Step = "rest" | "name" | "email" | "message" | "sent";
type SendState = "idle" | "sending" | "error";

const QUESTIONS = ["name", "email", "message"] as const;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
const NAME_MAX = 200;
const MESSAGE_MAX = 10000;

// Web Speech API: not in every DOM typing, so only the parts used here.
type Recognition = {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
};
type RecognitionCtor = new () => Recognition;

const noop = () => () => {};

function speechApi(): RecognitionCtor | null {
  const w = window as unknown as {
    SpeechRecognition?: RecognitionCtor;
    webkitSpeechRecognition?: RecognitionCtor;
  };
  return w.SpeechRecognition || w.webkitSpeechRecognition || null;
}

export default function ContactFlow() {
  const { t, locale } = useLocale();
  const [step, setStep] = useState<Step>("rest");
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [error, setError] = useState<string | null>(null);
  const [sendState, setSendState] = useState<SendState>("idle");
  const micSupported = useSyncExternalStore(
    noop,
    () => Boolean(speechApi()),
    () => false,
  );
  const [micFailed, setMicFailed] = useState(false);
  const micReady = micSupported && !micFailed;
  const [listening, setListening] = useState(false);
  const inputRef = useRef<HTMLInputElement & HTMLTextAreaElement>(null);
  const startRef = useRef<HTMLButtonElement>(null);
  const sentRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<Recognition | null>(null);

  useEffect(() => () => recognitionRef.current?.abort(), []);

  const stopListening = () => {
    recognitionRef.current?.abort();
    recognitionRef.current = null;
    setListening(false);
  };

  // State changes flush synchronously so focus() runs inside the user's click or key press:
  // that is what lets phone keyboards open without another tap.
  const go = (next: Step) => {
    stopListening();
    flushSync(() => {
      setError(null);
      setStep(next);
    });
    if (next === "rest") startRef.current?.focus();
    else inputRef.current?.focus();
  };

  const index = QUESTIONS.indexOf(step as (typeof QUESTIONS)[number]);

  const validate = (): string | null => {
    const value = step === "rest" || step === "sent" ? "" : values[step].trim();
    if (step === "name") return value ? null : t("home2.contact.errors.name");
    if (step === "email") return EMAIL_RE.test(value) ? null : t("home2.contact.errors.email");
    if (step === "message") return value ? null : t("home2.contact.errors.message");
    return null;
  };

  const next = () => {
    const problem = validate();
    if (problem) {
      setError(problem);
      inputRef.current?.focus();
      return;
    }
    if (step === "name") go("email");
    else if (step === "email") go("message");
    else if (step === "message") void send();
  };

  const send = async () => {
    if (sendState === "sending") return;
    stopListening();
    setError(null);
    setSendState("sending");
    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          message: values.message.trim(),
        }),
      });
      if (!response.ok) throw new Error(String(response.status));
      setSendState("idle");
      flushSync(() => {
        setValues({ name: "", email: "", message: "" });
        setStep("sent");
      });
      sentRef.current?.focus();
    } catch {
      setSendState("error");
    }
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) return;
    event.preventDefault();
    next();
  };

  const toggleMic = () => {
    if (listening) {
      recognitionRef.current?.stop();
      return;
    }
    const Ctor = speechApi();
    if (!Ctor) return;
    const recognition = new Ctor();
    recognition.lang = locale === "et" ? "et-EE" : "en-US";
    recognition.interimResults = true;
    recognition.continuous = true;
    const base = values.message.trimEnd();
    recognition.onresult = (event) => {
      const spoken = Array.from(event.results, (result) => result[0].transcript).join("");
      setValues((v) => ({
        ...v,
        message: [base, spoken.trim()].filter(Boolean).join(" ").slice(0, MESSAGE_MAX),
      }));
    };
    // Any real failure hides the mic and typing carries on (Brave reports "network" here).
    recognition.onerror = (event) => {
      if (event.error === "aborted" || event.error === "no-speech") return;
      setMicFailed(true);
      inputRef.current?.focus();
    };
    recognition.onend = () => {
      if (recognitionRef.current === recognition) recognitionRef.current = null;
      setListening(false);
    };
    try {
      recognition.start();
    } catch {
      setMicFailed(true);
      return;
    }
    recognitionRef.current = recognition;
    setListening(true);
    setError(null);
  };

  const update = (field: (typeof QUESTIONS)[number], value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
    if (error) setError(null);
    if (sendState === "error") setSendState("idle");
  };

  if (step === "rest") {
    return (
      <div className={styles.stage}>
        <div className={styles.pane}>
          <h3 className={styles.title}>{t("home2.contact.title")}</h3>
          <button ref={startRef} type="button" className={styles.start} onClick={() => go("name")}>
            {t("home2.contact.start")}
          </button>
          <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className={styles.linkedin}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
            </svg>
            {t("home2.about.linkedin")}
          </a>
        </div>
      </div>
    );
  }

  if (step === "sent") {
    return (
      <div className={styles.stage}>
        <div ref={sentRef} className={styles.pane} role="status" tabIndex={-1}>
          <svg className={styles.check} viewBox="0 0 52 52" aria-hidden="true">
            <circle className={styles.checkCircle} cx="26" cy="26" r="24" />
            <path className={styles.checkMark} d="M15 27l7.5 7.5L37 19" />
          </svg>
          <h3 className={styles.title}>{t("home2.contact.sent.title")}</h3>
          <p className={styles.sub}>{t("home2.contact.sent.sub")}</p>
        </div>
      </div>
    );
  }

  const field = step;
  const question = t(`home2.contact.steps.${field}`);
  const errorId = "contact-flow-error";
  const sending = sendState === "sending";
  const inputProps = {
    id: `contact-${field}`,
    ref: inputRef,
    name: field,
    value: values[field],
    className: styles.input,
    placeholder: t(`home2.contact.placeholders.${field}`),
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? errorId : field === "message" ? undefined : `contact-hint-${field}`,
    onKeyDown,
    onChange: (event: { target: { value: string } }) => update(field, event.target.value),
  };

  // Back sits bottom left on every step after the first, styled like Send but outlined.
  const backButton =
    index > 0 ? (
      <button type="button" className={styles.back} onClick={() => go(QUESTIONS[index - 1])} disabled={sending}>
        {t("home2.contact.back")}
      </button>
    ) : null;

  return (
    <div className={styles.stage}>
      <p className={styles.srOnly} aria-live="polite">
        {t("home2.contact.stepOf", { n: index + 1, total: QUESTIONS.length })}: {question}
      </p>
      <div className={styles.top}>
        <ol className={styles.dots} aria-hidden="true">
          {QUESTIONS.map((q, i) => (
            <li key={q} className={styles.dot} data-state={i < index ? "done" : i === index ? "current" : undefined} />
          ))}
        </ol>
      </div>

      <div key={field} className={styles.question}>
        <label htmlFor={`contact-${field}`} className={styles.ask}>
          {question}
        </label>

        {field === "message" ? (
          <>
            <textarea {...inputProps} rows={4} maxLength={MESSAGE_MAX} readOnly={sending} />
            <div className={styles.row}>
              {backButton}
              {listening ? (
                <p className={styles.listening}>
                  <span className={styles.pulse} aria-hidden="true" />
                  {t("home2.contact.mic.listening")}
                </p>
              ) : null}
              <div className={styles.buttons}>
                {micReady ? (
                  <button
                    type="button"
                    className={styles.mic}
                    onClick={toggleMic}
                    aria-pressed={listening}
                    aria-label={listening ? t("home2.contact.mic.stop") : t("home2.contact.mic.start")}
                    title={listening ? t("home2.contact.mic.stop") : t("home2.contact.mic.start")}
                    disabled={sending}
                  >
                    {listening ? (
                      <span className={styles.pulse} aria-hidden="true" />
                    ) : (
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <rect x="9" y="3" width="6" height="12" rx="3" />
                        <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
                      </svg>
                    )}
                  </button>
                ) : null}
                <button type="button" className={styles.send} onClick={next} disabled={sending} aria-busy={sending}>
                  {sending ? <span className={styles.spinner} aria-hidden="true" /> : null}
                  {sending
                    ? t("home2.contact.sending")
                    : sendState === "error"
                      ? t("home2.contact.retry")
                      : t("home2.contact.send")}
                </button>
              </div>
            </div>
          </>
        ) : (
          <>
            <div className={styles.line}>
              <input
                {...inputProps}
                type={field === "email" ? "email" : "text"}
                inputMode={field === "email" ? "email" : undefined}
                autoComplete={field}
                enterKeyHint="next"
                maxLength={field === "name" ? NAME_MAX : undefined}
              />
              <span className={styles.nextWrap}>
                <button type="button" className={styles.next} onClick={next} aria-label={t("home2.contact.next")}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </button>
                <span id={`contact-hint-${field}`} className={styles.hint}>
                  {t("home2.contact.hints.enter")}
                </span>
              </span>
            </div>
          </>
        )}

        {/* Name and email show the error as red input text and underline; the words are for screen readers. */}
        {error ? (
          <p id={errorId} className={field === "message" ? styles.error : styles.srOnly} role="alert">
            {error}
          </p>
        ) : null}
        {sendState === "error" ? (
          <p className={styles.error} role="alert">
            {t("home2.contact.errors.send")}
          </p>
        ) : null}
        {field !== "message" && backButton ? <div className={styles.row}>{backButton}</div> : null}
      </div>
    </div>
  );
}
