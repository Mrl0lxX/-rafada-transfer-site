import type { ReactNode } from "react";
import { brand, brandName } from "@/config/brand";

export function Logo({ locale, className = "" }: { locale: string; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      {brand.logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={brand.logo} alt="" width={44} height={44} className="h-11 w-11 rounded-xl object-contain" />
      ) : (
        <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-gold-500 to-gold-600 text-xl font-semibold text-brand-950 shadow-sm">
          {brand.monogram}
        </span>
      )}
      <span className="hidden flex-col leading-none sm:flex">
        <span className="text-lg font-semibold tracking-tight text-current">{brandName(locale)}</span>
        {brand.wordmark ? (
          <span className="mt-1 text-[0.6rem] font-medium tracking-[0.28em] text-current/55">{brand.wordmark}</span>
        ) : null}
      </span>
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  sub,
  tone = "dark",
}: {
  eyebrow?: string;
  title: string;
  sub?: string;
  tone?: "dark" | "light";
}) {
  return (
    <div className="max-w-2xl">
      {eyebrow ? (
        <p className={`mb-3 text-sm font-medium ${tone === "light" ? "text-gold-400" : "text-brand-600"}`}>{eyebrow}</p>
      ) : null}
      <h2 className={`text-3xl font-semibold sm:text-4xl ${tone === "light" ? "text-white" : "text-ink"}`}>{title}</h2>
      {sub ? <p className={`mt-4 text-base ${tone === "light" ? "text-white/70" : "text-muted"}`}>{sub}</p> : null}
    </div>
  );
}

export function PlaceholderTag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-gold-500/60 bg-gold-500/10 px-2.5 py-1 text-[0.7rem] font-medium text-gold-600">
      {children}
    </span>
  );
}

const paths: Record<string, string> = {
  route: "M4 18h2m12 0h2M6 18a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm12 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm-8-4h6m-6-4h4a2 2 0 0 1 2 2v2",
  shield: "M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6l7-3Zm-2.5 9 2 2 3.5-4",
  clock: "M12 7v5l3 2M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z",
  car: "M5 16v-3l2-5h10l2 5v3M5 16h14M7 16v2m10-2v2M8 12h8",
  users: "M16 19v-1a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v1m13-9a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm4 9v-1a4 4 0 0 0-3-3.9M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
  bag: "M8 8V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m-9 0h10a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2Z",
  phone: "M6 3h3l2 5-2 1a11 11 0 0 0 5 5l1-2 5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2Z",
  whatsapp: "M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3Zm4.3 12.1c-.2.6-1.2 1.1-1.7 1.1-.5 0-2.4-.7-4.1-2.4-1.7-1.7-2.4-3.6-2.4-4.1 0-.5.5-1.5 1.1-1.7.3-.1.7 0 .9.4l.7 1.4c.1.3 0 .5-.2.7l-.4.4c.5 1 1.3 1.8 2.3 2.3l.4-.4c.2-.2.4-.3.7-.2l1.4.7c.4.2.5.6.4.9Z",
  mail: "M3 7l9 6 9-6M3 7v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2Z",
  pin: "M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11Zm0-8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
  check: "M4 12.5 9 17.5 20 6.5",
  star: "M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1.1 5.9L12 17l-5.3 2.7 1.1-5.9L3.5 9.7l5.9-.8L12 3.5Z",
  globe: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0 0c2.5-2.4 4-5.5 4-9s-1.5-6.6-4-9c-2.5 2.4-4 5.5-4 9s1.5 6.6 4 9ZM3.5 9h17M3.5 15h17",
  arrow: "M5 12h14m-5-5 5 5-5 5",
  menu: "M4 7h16M4 12h16M4 17h16",
  close: "M6 6l12 12M18 6 6 18",
  plane: "M10.5 13.5 4 11V9l6.5 1.5V6a1.5 1.5 0 0 1 3 0v4.5L20 9v2l-6.5 2.5V19l2.5 1v1l-4-1-4 1v-1l2.5-1v-5.5Z",
  spark: "M12 3v4m0 10v4M3 12h4m10 0h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18",
};

export function Icon({
  name,
  className = "h-5 w-5",
}: {
  name: keyof typeof paths | string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d={paths[name] ?? paths.check} />
    </svg>
  );
}

export function Stars() {
  return (
    <span className="flex gap-0.5 text-gold-500" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <Icon key={i} name="star" className="h-4 w-4 fill-current" />
      ))}
    </span>
  );
}
