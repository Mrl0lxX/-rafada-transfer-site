/**
 * Locale registry. Adding a language means: add the code here, add its
 * metadata below, and add its dictionary in getDictionary.ts.
 */
export const locales = [
  "ar",
  "en",
  "ur",
  "id",
  "ms",
  "tr",
  "bn",
  "fr",
  "hi",
  "ru",
  "fa",
  "fil",
  "ne",
  "es",
  "de",
  "zh",
] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "ar";

/** Right-to-left languages. Everything else renders left-to-right. */
export const rtlLocales: Locale[] = ["ar", "ur", "fa"];

type LocaleMeta = {
  dir: "rtl" | "ltr";
  /** Language name in that language, used in the switcher. */
  native: string;
  /** Short code shown in metadata. */
  code: string;
};

export const localeMeta: Record<Locale, LocaleMeta> = {
  ar: { dir: "rtl", native: "العربية", code: "AR" },
  en: { dir: "ltr", native: "English", code: "EN" },
  ur: { dir: "rtl", native: "اردو", code: "UR" },
  id: { dir: "ltr", native: "Bahasa Indonesia", code: "ID" },
  ms: { dir: "ltr", native: "Bahasa Melayu", code: "MS" },
  tr: { dir: "ltr", native: "Türkçe", code: "TR" },
  bn: { dir: "ltr", native: "বাংলা", code: "BN" },
  fr: { dir: "ltr", native: "Français", code: "FR" },
  hi: { dir: "ltr", native: "हिन्दी", code: "HI" },
  ru: { dir: "ltr", native: "Русский", code: "RU" },
  fa: { dir: "rtl", native: "فارسی", code: "FA" },
  fil: { dir: "ltr", native: "Filipino", code: "FIL" },
  ne: { dir: "ltr", native: "नेपाली", code: "NE" },
  es: { dir: "ltr", native: "Español", code: "ES" },
  de: { dir: "ltr", native: "Deutsch", code: "DE" },
  zh: { dir: "ltr", native: "中文", code: "ZH" },
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function dirOf(locale: Locale): "rtl" | "ltr" {
  return localeMeta[locale].dir;
}
