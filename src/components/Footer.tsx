import Link from "next/link";
import { brandLegal, contact } from "@/config/brand";
import type { Dictionary } from "@/i18n/getDictionary";
import type { Locale } from "@/i18n/config";
import { Icon, Logo } from "@/components/ui";

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-brand-950 text-white">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href={`/${locale}/`} className="text-white">
            <Logo locale={locale} />
          </Link>
          <p className="mt-4 max-w-xs text-sm text-white/60">{dict.footer.blurb}</p>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-white/90">{dict.footer.links}</h2>
          <ul className="mt-4 space-y-1 text-sm text-white/70">
            {[
              { href: `/${locale}/#service`, label: dict.nav.service },
              { href: `/${locale}/#fleet`, label: dict.nav.fleet },
              { href: `/${locale}/#prices`, label: dict.nav.prices },
              { href: `/${locale}/#faq`, label: dict.nav.faq },
            ].map((item) => (
              <li key={item.href}>
                <a href={item.href} className="inline-flex min-h-[36px] items-center hover:text-white">{item.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-white/90">{dict.footer.contact}</h2>
          <ul className="mt-4 space-y-1 text-sm text-white/70">
            <li><a href={`tel:${contact.phone}`} className="nums inline-flex min-h-[36px] items-center hover:text-white">{contact.phoneDisplay}</a></li>
            <li><a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[36px] items-center hover:text-white">{dict.cta.whatsapp}</a></li>
            <li><a href={`mailto:${contact.email}`} className="inline-flex min-h-[36px] items-center hover:text-white">{contact.email}</a></li>
            <li>{contact.hours.ar}</li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-white/90">{dict.contact.cta}</h2>
          <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex h-11 items-center gap-2 rounded-xl bg-gold-500 px-4 text-sm font-semibold text-brand-950 hover:bg-gold-400">
            <Icon name="whatsapp" className="h-4 w-4" />
            {dict.cta.book}
          </a>
          <p className="mt-4 text-xs text-white/65">{contact.address.ar}</p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-3 py-5 text-xs text-white/65 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {brandLegal(locale)}. {dict.footer.rights}.</p>
          <div className="flex flex-wrap items-center gap-4">
            {contact.vatNumber ? <span className="nums">{dict.footer.vat}: {contact.vatNumber}</span> : null}
            <Link href={`/${locale}/legal/`} className="hover:text-white/80">{dict.footer.legal}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
