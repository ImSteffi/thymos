"use client";

import { useState, type FormEvent } from "react";

import { useLocale } from "@/components/LocaleProvider";
import type { Locale } from "@/lib/i18n";

export const SPLATS = [
  { id: "5f41cc74", src: "/ss/s?id=5f41cc74", titleKey: "locus.demoA" },
  { id: "9a091936", src: "/ss/s?id=9a091936", titleKey: "locus.demoB" },
] as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;

/** Class names each variant stylesheet must expose for the shared parts. */
export type PartStyles = Partial<Record<string, string>>;

export function LangToggle({
  styles,
  prefix = "lang",
}: {
  styles: PartStyles;
  prefix?: string;
}) {
  const { locale, setLocale, t } = useLocale();

  const render = (value: Locale, label: string) => (
    <button
      key={value}
      type="button"
      className={
        locale === value ? styles[`${prefix}Active`] : styles[`${prefix}Btn`]
      }
      aria-pressed={locale === value}
      onClick={() => setLocale(value)}
    >
      {label}
    </button>
  );

  return (
    <div
      className={styles[prefix]}
      role="group"
      aria-label={t("locus.langLabel")}
    >
      {render("en", t("locus.langEn"))}
      {render("et", t("locus.langEt"))}
    </div>
  );
}

/**
 * One contact behavior shared by every variant; only class names differ.
 * Opens the visitor's mail client because Locus has no inbox endpoint yet.
 */
export function ContactForm({ styles }: { styles: PartStyles }) {
  const { t } = useLocale();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    message?: string;
  }>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success">("idle");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status !== "idle") return;

    const next = {
      name: name.trim() ? undefined : t("locus.contactErrorName"),
      email: EMAIL_RE.test(email.trim())
        ? undefined
        : t("locus.contactErrorEmail"),
      message: message.trim() ? undefined : t("locus.contactErrorMessage"),
    };
    setErrors(next);
    if (next.name || next.email || next.message) return;

    setStatus("sending");
    const subject = encodeURIComponent(`Locus scan request: ${name.trim()}`);
    const body = encodeURIComponent(
      `${message.trim()}\n\n${name.trim()}\n${email.trim()}`,
    );
    window.location.href = `mailto:hello@thymos.ee?subject=${subject}&body=${body}`;
    window.setTimeout(() => setStatus("success"), 400);
  }

  const label =
    status === "sending"
      ? t("locus.contactSending")
      : status === "success"
        ? t("locus.contactSuccess")
        : t("locus.contactSubmit");

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate>
      <div className={styles.field}>
        <label htmlFor="locus-name">{t("locus.contactName")}</label>
        <input
          id="locus-name"
          name="name"
          autoComplete="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
        {errors.name ? (
          <span className={styles.fieldError}>{errors.name}</span>
        ) : null}
      </div>

      <div className={styles.field}>
        <label htmlFor="locus-email">{t("locus.contactEmail")}</label>
        <input
          id="locus-email"
          name="email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
        {errors.email ? (
          <span className={styles.fieldError}>{errors.email}</span>
        ) : null}
      </div>

      <div className={styles.field}>
        <label htmlFor="locus-message">{t("locus.contactMessage")}</label>
        <textarea
          id="locus-message"
          name="message"
          rows={4}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
        />
        {errors.message ? (
          <span className={styles.fieldError}>{errors.message}</span>
        ) : null}
      </div>

      <button
        type="submit"
        className={styles.submit}
        disabled={status !== "idle"}
      >
        {label}
      </button>
    </form>
  );
}
