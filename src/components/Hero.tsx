import { contact } from "@/config/brand";
import { lowestPrice, routes } from "@/config/prices";
import type { Dictionary } from "@/i18n/getDictionary";
import type { Locale } from "@/i18n/config";
import { Icon } from "@/components/ui";
import { BookingForm } from "@/components/BookingForm";
import { HeroVideo } from "@/components/HeroVideo";
import { Counter } from "@/components/Counter";

export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const core = routes.find((r) => r.id === "jeddah_makkah") ?? routes[0];
  const corePrice = lowestPrice("jeddah_makkah");

  return (
    <section id="home" className="relative overflow-hidden bg-brand-950 text-white">
      <HeroVideo />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(4,19,15,0.82)_0%,rgba(4,19,15,0.58)_42%,rgba(4,19,15,0.93)_100%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_85%_-10%,rgba(26,125,94,0.45),transparent_55%),radial-gradient(80%_60%_at_10%_110%,rgba(201,162,39,0.22),transparent_60%)]" />
      <div className="hero-pattern pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
      <svg className="pointer-events-none absolute inset-x-0 bottom-0 h-40 w-full text-brand-900/70" viewBox="0 0 1200 160" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 120h1200v40H0z" fill="currentColor" opacity="0.55" />
        <path d="M0 132h1200" stroke="#c9a227" strokeOpacity="0.5" strokeWidth="2" strokeDasharray="26 20" />
        <path d="M0 120h1200v6H0z" fill="#04130f" opacity="0.5" />
      </svg>

      <div className="container-page relative z-10 grid items-start gap-10 pb-20 pt-14 sm:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:pb-24">
        <div className="min-w-0 animate-rise">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white/80">
            <Icon name="plane" className="h-4 w-4 text-gold-400" />
            {dict.hero.eyebrow}
          </p>

          <h1 className="mt-6 text-[1.95rem] font-semibold leading-[1.28] sm:text-[2.6rem] lg:text-[3.4rem]">
            {dict.hero.title}
            <span className="mt-2 block text-gold-400">{dict.hero.accent}</span>
          </h1>

          <p className="mt-5 max-w-xl text-base text-white/75 sm:text-lg">{dict.hero.sub}</p>

          <ul className="mt-7 flex flex-wrap gap-2.5">
            {dict.hero.chips.map((chip) => (
              <li key={chip} className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-2 text-sm text-white/90">
                <Icon name="check" className="h-4 w-4 text-gold-400" />
                {chip}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center gap-2 rounded-xl bg-gold-500 px-5 text-base font-semibold text-brand-950 transition-colors hover:bg-gold-400">
              <Icon name="whatsapp" className="h-5 w-5" />
              {dict.cta.book}
            </a>
            <a href={`tel:${contact.phone}`} className="inline-flex h-12 items-center gap-2 rounded-xl border border-white/25 px-5 text-base font-medium text-white transition-colors hover:bg-white/10">
              <Icon name="phone" className="h-5 w-5" />
              <span className="nums">{contact.phoneDisplay}</span>
            </a>
          </div>

          <dl className="mt-9 grid max-w-lg grid-cols-3 gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-4 backdrop-blur sm:gap-4 sm:px-5">
            <div>
              <dt className="text-xs text-white/70">{dict.service.distance}</dt>
              <dd className="nums mt-1 whitespace-nowrap text-sm font-semibold text-white sm:text-base"><Counter value={core.distanceKm} /> {dict.ui.km}</dd>
            </div>
            <div className="border-x border-white/10 px-4">
              <dt className="text-xs text-white/70">{dict.service.duration}</dt>
              <dd className="nums mt-1 whitespace-nowrap text-sm font-semibold text-white sm:text-base"><Counter value={core.durationMin} /> {dict.ui.min}</dd>
            </div>
            <div>
              <dt className="text-xs text-white/70">{dict.service.price}</dt>
              <dd className="nums mt-1 whitespace-nowrap text-sm font-semibold text-gold-400 sm:text-base">
                {corePrice !== null ? `${corePrice} ${dict.ui.sar}` : dict.form.pending}
              </dd>
            </div>
          </dl>
        </div>

        <div id="booking" className="min-w-0 animate-rise lg:sticky lg:top-24">
          <BookingForm locale={locale} dict={dict} />
        </div>
      </div>
    </section>
  );
}
