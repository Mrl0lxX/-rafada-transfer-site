/**
 * BRAND CONFIG — the only file a new client normally needs to edit.
 * Brand-owned data lives here: name, logo, contacts. Translations live in
 * src/i18n/dictionaries/*.json and never hold brand data.
 */

export const brand = {
  name: { ar: "رفادا", en: "Rafada" },
  legalName: { ar: "رفادا للنقل", en: "Rafada Transport" },
  wordmark: "RAFADA",
  /** Logo slot: drop a square SVG/PNG into /public and point to it here. null = built-in monogram. */
  logo: null as string | null,
  monogram: "ر",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com",
} as const;

export const contact = {
  /** PLACEHOLDER: replace with the client's real number. */
  phone: "+966500000000",
  phoneDisplay: "0500 000 000",
  /** WhatsApp number, digits only, country code, no + sign. */
  whatsapp: "966500000000",
  /** PLACEHOLDER: replace with the client's inbox. */
  email: "info@example.com",
  /** PLACEHOLDER: replace with the real pickup address. */
  address: { ar: "جدة، المملكة العربية السعودية", en: "Jeddah, Saudi Arabia" },
  hours: { ar: "على مدار الساعة، طوال أيام الأسبوع", en: "24 hours, 7 days a week" },
  /** PLACEHOLDER: VAT number, or null to hide the row. */
  vatNumber: null as string | null,
} as const;

/**
 * TRUST SIGNALS — deliberately empty.
 * Never invent ratings, review counts, licence numbers or years of service:
 * a client site that ships with fabricated claims is a legal and advertising
 * problem (Google Ads rejects it). Fill in verified values only; each appears
 * on the page as soon as it is set.
 */
export const trust = {
  rating: null as number | null,
  reviewCount: null as number | null,
  reviewPlatform: null as string | null,
  licenceNumber: null as string | null,
  yearsOfService: null as number | null,
  tripsCompleted: null as number | null,
} as const;

/**
 * Placeholder mode. While true, sample testimonials and unconfirmed prices are
 * labelled on the page so nothing reads as a real claim. Set to false once the
 * client supplies real testimonials and every price is filled in.
 */
export const placeholders = {
  showSampleTestimonials: true,
  showPriceTodo: true,
} as const;

/** Brand names are not translated per language; Arabic-script locales get the Arabic name. */
const ARABIC_SCRIPT = new Set(["ar", "ur", "fa"]);

export function brandName(locale: string): string {
  return ARABIC_SCRIPT.has(locale) ? brand.name.ar : brand.name.en;
}

export function brandLegal(locale: string): string {
  return ARABIC_SCRIPT.has(locale) ? brand.legalName.ar : brand.legalName.en;
}
