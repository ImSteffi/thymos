"use client";

import { useMemo, useState, type FormEvent } from "react";
import IntlTelInput from "@intl-tel-input/react";
import "intl-tel-input/styles";

import { useLocale } from "@/components/LocaleProvider";
import { INQUIRY_TYPES, type InquiryType } from "@/lib/inquiry";

import styles from "./index.module.scss";

type FieldErrors = {
  name?: string;
  email?: string;
  project?: string;
  phone?: string;
  message?: string;
};

type SubmitState = "idle" | "loading" | "success" | "error";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
const NAME_MAX = 200;
const MESSAGE_MAX = 10000;

const API_ERROR_KEYS: Record<string, string> = {
  service_unavailable: "inquiry.errors.serviceUnavailable",
  invalid_json: "inquiry.errors.invalidJson",
  invalid_name: "inquiry.errors.invalidName",
  invalid_email: "inquiry.errors.invalidEmail",
  invalid_project: "inquiry.errors.invalidProject",
  invalid_message: "inquiry.errors.invalidMessage",
  send_failed: "inquiry.errors.sendFailed",
};

export default function Inquiry({
  defaultProject,
  titleKey = "inquiry.title",
}: {
  defaultProject?: InquiryType;
  titleKey?: string;
} = {}) {
  const { t } = useLocale();
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [phone, setPhone] = useState("");
  const [phoneValid, setPhoneValid] = useState(false);
  const [showErrors, setShowErrors] = useState(false);
  const [messageLen, setMessageLen] = useState(0);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const phoneError = useMemo(() => {
    if (!showErrors) return undefined;
    if (!phone.trim()) return undefined;
    if (!phoneValid) return t("inquiry.errors.phoneInvalid");
    return undefined;
  }, [phone, phoneValid, showErrors, t]);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitState === "loading" || submitState === "success") return;

    setShowErrors(true);
    setSubmitError(null);

    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const project = String(data.get("project") || "").trim();
    const message = String(data.get("message") || "").trim();

    const nextErrors: FieldErrors = {
      name: !name
        ? t("inquiry.errors.nameRequired")
        : name.length > NAME_MAX
          ? t("inquiry.errors.nameTooLong", { max: NAME_MAX })
          : undefined,
      email: !email
        ? t("inquiry.errors.emailRequired")
        : !EMAIL_RE.test(email)
          ? t("inquiry.errors.emailInvalid")
          : undefined,
      project: project ? undefined : t("inquiry.errors.projectRequired"),
      message: !message
        ? t("inquiry.errors.messageRequired")
        : message.length > MESSAGE_MAX
          ? t("inquiry.errors.messageTooLong", { max: MESSAGE_MAX })
          : undefined,
      phone:
        phone.trim() && !phoneValid
          ? t("inquiry.errors.phoneInvalid")
          : undefined,
    };

    setErrors(nextErrors);

    const hasError = Object.values(nextErrors).some(Boolean);
    if (hasError) {
      const focusMap: Record<keyof FieldErrors, string> = {
        name: '[name="name"]',
        email: '[name="email"]',
        project: '[name="project"]',
        phone: ".iti__tel-input",
        message: '[name="message"]',
      };
      const order: (keyof FieldErrors)[] = [
        "name",
        "email",
        "project",
        "phone",
        "message",
      ];
      const first = order.find((key) => nextErrors[key]);
      if (first) {
        form.querySelector<HTMLElement>(focusMap[first])?.focus();
      }
      return;
    }

    setSubmitState("loading");

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          project,
          phone: phone.trim() || undefined,
          message,
        }),
      });

      if (!response.ok) {
        const payload = (await response.json().catch(() => null)) as {
          error?: string;
        } | null;
        const code = payload?.error || "send_failed";
        const key = API_ERROR_KEYS[code] || "inquiry.errors.sendFailed";
        throw new Error(t(key));
      }

      setSubmitState("success");
      form.reset();
      setPhone("");
      setPhoneValid(false);
      setMessageLen(0);
      setShowErrors(false);
      setErrors({});
    } catch (error) {
      setSubmitState("error");
      setSubmitError(
        error instanceof Error ? error.message : t("inquiry.errors.sendFailed"),
      );
    }
  };

  return (
    <div className={styles.inquiry}>
      <div className={styles.header}>
        <span className={styles.eyebrow}>{t("inquiry.eyebrow")}</span>
        <h2 id="inquiry-heading" className={styles.title}>
          {t(titleKey)}
        </h2>
      </div>

      <form id="inquiry-form" className={styles.form} onSubmit={onSubmit} noValidate>
        <label className={styles.field}>
          <span className={styles.label}>{t("inquiry.company")}</span>
          <input
            className={[styles.input, errors.name ? styles.invalid : ""].filter(Boolean).join(" ")}
            type="text"
            name="name"
            autoComplete="organization"
            required
            maxLength={NAME_MAX}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "error-name" : undefined}
          />
          {errors.name ? (
            <span id="error-name" className={styles.error} role="alert">
              {errors.name}
            </span>
          ) : null}
        </label>

        <label className={styles.field}>
          <span className={styles.label}>{t("inquiry.email")}</span>
          <input
            className={[styles.input, errors.email ? styles.invalid : ""].filter(Boolean).join(" ")}
            type="email"
            name="email"
            autoComplete="email"
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "error-email" : undefined}
          />
          {errors.email ? (
            <span id="error-email" className={styles.error} role="alert">
              {errors.email}
            </span>
          ) : null}
        </label>

        <label className={styles.field}>
          <span className={styles.label}>{t("inquiry.projectType")}</span>
          <select
            className={[styles.select, errors.project ? styles.invalid : ""]
              .filter(Boolean)
              .join(" ")}
            name="project"
            required
            defaultValue={defaultProject ?? ""}
            aria-invalid={Boolean(errors.project)}
            aria-describedby={errors.project ? "error-project" : undefined}
          >
            <option value="" disabled>
              {t("inquiry.projectSelect")}
            </option>
            {INQUIRY_TYPES.map((type) => (
              <option key={type} value={type}>
                {t(`inquiry.types.${type}`)}
              </option>
            ))}
          </select>
          {errors.project ? (
            <span id="error-project" className={styles.error} role="alert">
              {errors.project}
            </span>
          ) : null}
        </label>

        <div className={styles.field}>
          <span className={styles.label}>
            {t("inquiry.phone")}{" "}
            <span className={styles.optional}>{t("inquiry.optional")}</span>
          </span>
          <div
            className={[styles.phone, (errors.phone || phoneError) ? styles.invalidPhone : ""]
              .filter(Boolean)
              .join(" ")}
          >
            <IntlTelInput
              initialCountry="ee"
              loadUtils={() => import("intl-tel-input/utils")}
              onChangeNumber={(value) => {
                setPhone(value);
                if (submitState === "error") setSubmitState("idle");
              }}
              onChangeValidity={setPhoneValid}
              inputProps={{
                name: "phone",
                autoComplete: "tel",
              }}
            />
          </div>
          {errors.phone || phoneError ? (
            <span id="error-phone" className={styles.error} role="alert">
              {errors.phone || phoneError}
            </span>
          ) : null}
        </div>

        <label className={`${styles.field} ${styles.fieldGrow}`}>
          <span className={styles.label}>{t("inquiry.message")}</span>
          <textarea
            className={[styles.textarea, errors.message ? styles.invalid : ""]
              .filter(Boolean)
              .join(" ")}
            name="message"
            rows={3}
            required
            maxLength={MESSAGE_MAX}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={
              [
                errors.message ? "error-message" : null,
                messageLen >= MESSAGE_MAX ? "message-count" : null,
              ]
                .filter(Boolean)
                .join(" ") || undefined
            }
            onChange={(event) => {
              setMessageLen(event.target.value.length);
              if (submitState === "error") setSubmitState("idle");
            }}
          />
          {messageLen >= MESSAGE_MAX ? (
            <span id="message-count" className={styles.charCountFull} role="status">
              {MESSAGE_MAX} / {MESSAGE_MAX}
            </span>
          ) : null}
          {errors.message ? (
            <span id="error-message" className={styles.error} role="alert">
              {errors.message}
            </span>
          ) : null}
        </label>

        <div className={styles.actions}>
          {submitState === "success" ? (
            <p className={styles.success} role="status">
              {t("inquiry.success")} <span aria-hidden="true">✓</span>
            </p>
          ) : (
            <button
              className={styles.submit}
              type="submit"
              disabled={submitState === "loading"}
              aria-busy={submitState === "loading"}
            >
              {submitState === "loading" ? (
                <span className={styles.loader} aria-label={t("inquiry.sending")} />
              ) : (
                t("inquiry.submit")
              )}
            </button>
          )}
          {submitState === "error" && submitError ? (
            <p className={styles.submitError} role="alert">
              {submitError}
            </p>
          ) : null}
        </div>
      </form>
    </div>
  );
}
