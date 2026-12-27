"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { brand, contact } from "@/config/brand";
import { locales, localeMeta, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/getDictionary";
import { Icon, Logo } from "@/components/ui";

export function Header({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const nav = [
    { href: `/${locale}/#service`, label: dict.nav.service },
    { href: `/${locale}/#fleet`, label: dict.nav.fleet },
    { href: `/${locale}/#prices`, label: dict.nav.prices },
    { href: `/${locale}/#reviews`, label: dict.nav.reviews },
    { href: `/${locale}/#faq`, label: dict.nav.faq },
    { href: `/${locale}/#contact`, label: dict.nav.contact },
  ];

  const switchTo = (code: string) => {
    const rest = pathname.replace(new RegExp(`^/${locale}`), "").replace(/\/$/, "");
    router.push(`/${code}${rest}/`);
  };

  return (
    <header className={`sticky top-0 z-50 border-b bg-sand-50/95 backdrop-blur transition-shadow ${scrolled ? "border-sand-200 shadow-[0_1px_0_rgba(10,31,25,0.06)]" : "border-transparent"}`}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:start-2 focus:z-50 focus:rounded-lg focus:bg-brand-800 focus:px-4 focus:py-2 focus:text-sm focus:text-white">
        {dict.ui.skip}
      </a>
      <div className="container-page flex h-[72px] items-center justify-between gap-4">
        <Link href={`/${locale}/`} className="flex items-center text-ink" aria-label={brand.name.ar}>
          <Logo locale={locale} />
        </Link>

        <nav aria-label="primary" className="hidden items-center gap-5 lg:flex xl:gap-7">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="text-[0.95rem] font-medium text-ink/75 transition-colors hover:text-brand-700">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <label className="sr-only" htmlFor="locale-switch">
            {dict.ui.lang}
          </label>
          <div className="relative flex items-center text-ink">
            <Icon name="globe" className="pointer-events-none absolute start-1.5 h-4 w-4 text-muted sm:start-2" />
            <select
              id="locale-switch"
              value={locale}
              onChange={(e) => switchTo(e.target.value)}
              className="h-11 w-[6.75rem] appearance-none truncate rounded-lg border border-sand-200 bg-white ps-7 pe-1.5 text-sm font-medium text-ink hover:border-sand-300 sm:w-auto sm:max-w-[10rem] sm:ps-8 sm:pe-2"
            >
              {locales.map((code) => (
                <option key={code} value={code}>
                  {localeMeta[code].native}
                </option>
              ))}
            </select>
          </div>

          <a
            href={`tel:${contact.phone}`}
            className="hidden h-11 items-center gap-2 rounded-lg border border-sand-200 bg-white px-3 text-sm font-medium text-ink hover:border-sand-300 xl:inline-flex"
          >
            <Icon name="phone" className="h-4 w-4" />
            <span className="nums">{contact.phoneDisplay}</span>
          </a>

          <a
            href={`https://wa.me/${contact.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 w-11 items-center justify-center gap-2 rounded-lg bg-brand-800 text-sm font-semibold text-white transition-colors hover:bg-brand-700 sm:w-auto sm:px-4"
          >
            <Icon name="whatsapp" className="h-4 w-4" />
            <span className="hidden sm:inline">{dict.cta.book}</span>
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? dict.ui.close : dict.ui.menu}
            className="grid h-11 w-11 place-items-center rounded-lg border border-sand-200 bg-white text-ink lg:hidden"
          >
            <Icon name={open ? "close" : "menu"} className="h-5 w-5" />
          </button>
        </div>
      </div>

      {open ? (
        <div id="mobile-menu" className="border-t border-sand-200 bg-sand-50 lg:hidden">
          <nav aria-label="mobile" className="container-page flex flex-col py-3">
            {nav.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="border-b border-sand-200/70 py-3 text-base font-medium text-ink last:border-0">
                {item.label}
              </a>
            ))}
            <div className="mt-3 flex items-center gap-2">
              <label htmlFor="locale-switch-mobile" className="text-sm text-muted">
                {dict.ui.lang}
              </label>
              <select
                id="locale-switch-mobile"
                value={locale}
                onChange={(e) => switchTo(e.target.value)}
                className="h-10 flex-1 rounded-lg border border-sand-200 bg-white px-3 text-sm font-medium text-ink"
              >
                {locales.map((code) => (
                  <option key={code} value={code}>
                    {localeMeta[code].native}
                  </option>
                ))}
              </select>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
