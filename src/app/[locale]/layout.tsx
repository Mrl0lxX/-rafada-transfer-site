import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import { brand, contact } from "@/config/brand";
import { isLocale, localeMeta, locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { Header } from "@/components/Header";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  const languages = Object.fromEntries(locales.map((code) => [code, `/${code}/`]));
  return {
    metadataBase: new URL(brand.siteUrl),
    title: dict.meta.title,
    description: dict.meta.description,
    alternates: { canonical: `/${locale}/`, languages },
    openGraph: {
      type: "website",
      locale,
      url: `/${locale}/`,
      siteName: brand.legalName.ar,
      title: dict.meta.title,
      description: dict.meta.description,
    },
    icons: { icon: [{ url: "/icon.svg", type: "image/svg+xml" }] },
    robots: { index: true, follow: true },
    other: { "format-detection": "telephone=no" },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale as Locale);

  return (
    <html lang={locale} dir={localeMeta[locale].dir}>
      <head>
        <link rel="preload" href="/fonts/ibm-plex-sans-arabic-arabic-400.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/ibm-plex-sans-arabic-arabic-600.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <meta name="theme-color" content="#04130f" />
      </head>
      <body className="pb-20 md:pb-0">
        <Header locale={locale} dict={dict} />
        {children}
        <a href={`https://wa.me/${contact.whatsapp}`} className="sr-only">{dict.cta.whatsapp}</a>
      </body>
    </html>
  );
}
