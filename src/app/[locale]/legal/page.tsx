import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { Footer } from "@/components/Footer";

export default async function LegalPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <>
      <main id="main" className="container-page max-w-3xl py-16">
        <h1 className="text-3xl font-semibold text-ink">{dict.legal.title}</h1>
        <p className="mt-2 text-sm text-muted">{dict.legal.note}</p>

        <section className="mt-10">
          <h2 className="text-xl font-semibold text-ink">{dict.legal.privacyTitle}</h2>
          <p className="mt-3 text-[0.95rem] text-ink/80">{dict.legal.privacy}</p>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-semibold text-ink">{dict.legal.termsTitle}</h2>
          <p className="mt-3 text-[0.95rem] text-ink/80">{dict.legal.terms}</p>
        </section>
      </main>
      <Footer locale={locale} dict={dict} />
    </>
  );
}
