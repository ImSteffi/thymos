import en from "@/locales/en.json";
import et from "@/locales/et.json";

export const LOCALES = ["en", "et"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";
export const LOCALE_STORAGE_KEY = "thymos_locale";

export type Dictionary = typeof en;

export const dictionaries: Record<Locale, Dictionary> = {
  en,
  et,
};

export function isLocale(value: string): value is Locale {
  return LOCALES.includes(value as Locale);
}

type Params = Record<string, string | number>;

function getByPath(dict: Dictionary, path: string): string | undefined {
  const parts = path.split(".");
  let current: unknown = dict;

  for (const part of parts) {
    if (current == null || typeof current !== "object") return undefined;
    current = (current as Record<string, unknown>)[part];
  }

  return typeof current === "string" ? current : undefined;
}

export function translate(
  dict: Dictionary,
  key: string,
  params?: Params,
): string {
  let value = getByPath(dict, key) ?? key;
  if (!params) return value;

  for (const [name, param] of Object.entries(params)) {
    value = value.replaceAll(`{${name}}`, String(param));
  }
  return value;
}
