import { notFound } from "next/navigation";
import { brand, contact, trust } from "@/config/brand";
import { lowestPrice, routes } from "@/config/prices";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { Hero } from "@/components/Hero";
import { Contact, Faq, Features, Fleet, Prices, Reviews, Service, Stats } from "@/components/Sections";
import { Footer } from "@/components/Footer";
import { MobileBar } from "@/components/MobileBar";

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        name: brand.legalName.ar,
        url: `${brand.siteUrl}/${locale}`,
        telephone: contact.phone,
        email: contact.email,
        address: { "@type": "PostalAddress", addressLocality: "Jeddah", addressCountry: "SA" },
        areaServed: ["Jeddah", "Makkah", "Madinah", "Taif"],
        openingHoursSpecification: { "@type": "OpeningHoursSpecification", dayOfWeek: "Monday Tuesday Wednesday Thursday Friday Saturday Sunday", opens: "00:00", closes: "23:59" },
        ...(trust.rating && trust.reviewCount ? { aggregateRating: { "@type": "AggregateRating", ratingValue: trust.rating, reviewCount: trust.reviewCount } } : {}),
      },
      {
        "@type": "Service",
        serviceType: dict.service.title,
        provider: { "@type": "LocalBusiness", name: brand.legalName.ar },
        areaServed: "Makkah Province, Saudi Arabia",
        offers: routes
          .filter((r) => lowestPrice(r.id) !== null)
          .map((r) => ({
            "@type": "Offer",
            name: dict.routes[r.id],
            priceCurrency: "SAR",
            price: lowestPrice(r.id),
          })),
      },
      {
        "@type": "FAQPage",
        mainEntity: dict.faq.items.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };

  return (
    <>
      <main id="main">
        <Hero locale={locale} dict={dict} />
        <Service dict={dict} />
        <Stats dict={dict} locale={locale} />
        <Features dict={dict} />
        <Fleet dict={dict} />
        <Prices dict={dict} />
        <Reviews dict={dict} />
        <Faq dict={dict} />
        <Contact dict={dict} />
      </main>
      <Footer locale={locale} dict={dict} />
      <MobileBar dict={dict} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
    </>
  );
}
