"use client";

import {
  lowestPrice,
  lowestVehicle,
  routes,
  vehicles,
  vehiclePriceFrom,
  type RouteId,
  type VehicleId,
} from "@/config/prices";
import { contact, placeholders, trust } from "@/config/brand";
import type { Dictionary } from "@/i18n/getDictionary";
import { Icon, PlaceholderTag, SectionHeading, Stars } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { Carousel } from "@/components/Carousel";
import { Counter } from "@/components/Counter";

const money = (value: number) => (Number.isInteger(value) ? String(value) : value.toFixed(2));

function Price({ value, dict }: { value: number | null; dict: Dictionary }) {
  if (value === null) {
    return (
      <span className="inline-flex flex-wrap items-center gap-2">
        <span className="nums rounded-md border border-dashed border-sand-300 px-2 py-0.5 text-sm text-muted">000</span>
        {placeholders.showPriceTodo ? <span className="text-xs text-muted">{dict.prices.todo}</span> : null}
      </span>
    );
  }
  return (
    <span className="nums font-semibold text-brand-800">
      {money(value)} <span className="text-xs font-medium text-muted">{dict.ui.sar}</span>
    </span>
  );
}

function pickVehicle(id: VehicleId, routeId?: RouteId) {
  window.dispatchEvent(new CustomEvent("select-vehicle", { detail: { vehicle: id, route: routeId } }));
  document.getElementById("booking")?.scrollIntoView({ behavior: "smooth", block: "center" });
}

export function Service({ dict }: { dict: Dictionary }) {
  const route = routes.find((r) => r.id === "jeddah_makkah") ?? routes[0];
  return (
    <section id="service" className="container-page py-16 sm:py-24">
      <Reveal className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading eyebrow={dict.nav.service} title={dict.service.title} sub={dict.service.body} />
          <ul className="mt-7 space-y-3.5">
            {dict.service.bullets.map((item) => (
              <li key={item} className="flex gap-3 text-[0.95rem] text-ink/85">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-100 text-brand-700">
                  <Icon name="check" className="h-4 w-4" />
                </span>
                {item}
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => pickVehicle("family", "jeddah_makkah")}
            className="mt-8 inline-flex h-12 items-center gap-2 rounded-xl bg-brand-800 px-5 text-base font-semibold text-white transition-colors hover:bg-brand-700"
          >
            {dict.service.cta}
            <Icon name="arrow" className="h-5 w-5 rtl:rotate-180" />
          </button>
        </div>

        <div className="rounded-3xl border border-sand-200 bg-white p-6 shadow-soft sm:p-8">
          <p className="flex items-center gap-2 text-sm text-muted">
            <Icon name="pin" className="h-4 w-4 text-brand-600" />
            {dict.service.from}
          </p>
          <div className="my-4 flex items-center gap-2" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-brand-600" />
            <span className="h-px flex-1 border-t border-dashed border-sand-300" />
            <Icon name="car" className="h-5 w-5 text-brand-700" />
            <span className="h-px flex-1 border-t border-dashed border-sand-300" />
            <span className="h-2 w-2 rounded-full bg-gold-500" />
          </div>
          <p className="flex items-center gap-2 text-sm text-muted">
            <Icon name="pin" className="h-4 w-4 text-gold-600" />
            {dict.service.to}
          </p>

          <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-sand-200 pt-5 text-sm">
            <div>
              <dt className="text-muted">{dict.service.distance}</dt>
              <dd className="nums mt-1 text-lg font-semibold text-ink">
                {route.distanceKm} {dict.ui.km}
              </dd>
            </div>
            <div>
              <dt className="text-muted">{dict.service.duration}</dt>
              <dd className="nums mt-1 text-lg font-semibold text-ink">
                {route.durationMin} {dict.ui.min}
              </dd>
            </div>
            <div className="col-span-2 rounded-2xl bg-sand-100 px-4 py-3">
              <dt className="text-muted">{dict.service.price}</dt>
              <dd className="mt-1 text-xl">
                <Price value={lowestPrice("jeddah_makkah")} dict={dict} />
              </dd>
            </div>
          </dl>
        </div>
      </Reveal>
    </section>
  );
}

export function Stats({ dict, locale }: { dict: Dictionary; locale: string }) {
  const route = routes.find((r) => r.id === "jeddah_makkah") ?? routes[0];
  const items = [
    { value: route.distanceKm, unit: dict.ui.km, label: dict.service.distance },
    { value: route.durationMin, unit: dict.ui.min, label: dict.service.duration },
    { value: vehicles.length, unit: "", label: dict.stats.classes },
    { value: 16, unit: "", label: dict.stats.languages },
  ];
  return (
    <section className="bg-brand-950 py-10 text-white">
      <div className="container-page grid grid-cols-2 gap-6 sm:grid-cols-4" data-locale={locale}>
        {items.map((item, index) => (
          <Reveal key={item.label} delay={index * 70}>
            <div className="text-center">
              <p className="text-3xl font-semibold text-gold-400 sm:text-4xl">
                <Counter value={item.value} />
                {item.unit ? <span className="ms-1 text-base font-medium text-white/70">{item.unit}</span> : null}
              </p>
              <p className="mt-1 text-sm text-white/70">{item.label}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Features({ dict }: { dict: Dictionary }) {
  const icons = ["users", "shield", "car", "clock"];
  return (
    <section id="features" className="bg-white py-16 sm:py-24">
      <div className="container-page">
        <Reveal>
          <SectionHeading title={dict.features.title} sub={dict.features.sub} />
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {dict.features.items.map((item, i) => (
            <Reveal key={item.t} delay={i * 80} className="h-full">
              <div className="h-full rounded-2xl border border-sand-200 bg-sand-50 p-5 transition-transform duration-300 hover:-translate-y-1">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-800 text-gold-400">
                  <Icon name={icons[i] ?? "check"} className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-base font-semibold text-ink">{item.t}</h3>
                <p className="mt-2 text-sm text-muted">{item.b}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Fleet({ dict }: { dict: Dictionary }) {
  const cards = vehicles.map((v) => (
    <div
      key={v.id}
      className={`flex h-full flex-col rounded-2xl border bg-white p-5 shadow-soft transition-transform duration-300 hover:-translate-y-1 ${
        v.popular ? "border-brand-600 ring-1 ring-brand-600/20" : "border-sand-200"
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="text-lg font-semibold text-ink">{dict.vehicles[v.id].name}</h3>
          <p className="mt-0.5 text-sm text-muted">{dict.vehicles[v.id].model}</p>
        </div>
        {v.popular ? (
          <span className="rounded-full bg-brand-100 px-2.5 py-1 text-[0.7rem] font-medium text-brand-700">{dict.fleet.popular}</span>
        ) : null}
      </div>
      <div className="mt-4 flex gap-4 text-sm text-muted">
        <span className="inline-flex items-center gap-1.5">
          <Icon name="users" className="h-4 w-4" />
          <span className="nums">{v.seats}</span> {dict.fleet.seats}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Icon name="bag" className="h-4 w-4" />
          <span className="nums">{v.bags}</span> {dict.fleet.bags}
        </span>
      </div>
      <div className="mt-auto flex items-end justify-between gap-3 border-t border-sand-200 pt-4">
        <div>
          <p className="text-xs text-muted">{dict.fleet.from}</p>
          <Price value={vehiclePriceFrom(v.id)} dict={dict} />
        </div>
        <button
          type="button"
          onClick={() => pickVehicle(v.id)}
          className="inline-flex h-11 items-center rounded-xl border border-brand-700 px-3.5 text-sm font-semibold text-brand-800 transition-colors hover:bg-brand-800 hover:text-white"
        >
          {dict.fleet.choose}
        </button>
      </div>
    </div>
  ));

  return (
    <section id="fleet" className="container-page py-16 sm:py-24">
      <Reveal>
        <SectionHeading title={dict.fleet.title} sub={dict.fleet.sub} />
      </Reveal>
      <div className="mt-6">
        <Carousel
          items={cards}
          label={dict.fleet.title}
          prevLabel={dict.ui.prev}
          nextLabel={dict.ui.next}
          itemClass="w-[85%] sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.7rem)] h-auto"
        />
      </div>
    </section>
  );
}

export function Prices({ dict }: { dict: Dictionary }) {
  return (
    <section id="prices" className="bg-white py-16 sm:py-24">
      <div className="container-page">
        <Reveal>
          <SectionHeading title={dict.prices.title} sub={dict.prices.sub} />
        </Reveal>
        <Reveal className="mt-8">
          <div className="overflow-hidden rounded-2xl border border-sand-200">
            <table className="w-full border-collapse text-start text-sm">
              <thead className="bg-sand-100 text-ink/70">
                <tr>
                  <th scope="col" className="px-4 py-3 text-start font-medium">{dict.prices.route}</th>
                  <th scope="col" className="hidden px-4 py-3 text-start font-medium sm:table-cell">{dict.service.distance}</th>
                  <th scope="col" className="px-4 py-3 text-start font-medium">{dict.prices.price}</th>
                </tr>
              </thead>
              <tbody>
                {routes.map((r) => (
                  <tr key={r.id} className="border-t border-sand-200">
                    <th scope="row" className="px-4 py-4 text-start font-medium text-ink">{dict.routes[r.id]}</th>
                    <td className="hidden px-4 py-4 text-muted nums sm:table-cell">{r.distanceKm} {dict.ui.km}</td>
                    <td className="px-4 py-4">
                      <Price value={lowestPrice(r.id)} dict={dict} />
                      {lowestVehicle(r.id) ? (
                        <span className="mt-0.5 block text-xs text-muted">{dict.vehicles[lowestVehicle(r.id)!].name}</span>
                      ) : null}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-muted">{dict.prices.note}</p>
        </Reveal>
      </div>
    </section>
  );
}

export function Reviews({ dict }: { dict: Dictionary }) {
  const cards = [0, 1, 2].map((i) => (
    <figure
      key={i}
      className="flex h-full flex-col rounded-2xl border border-dashed border-sand-300 bg-white/70 p-5 transition-transform duration-300 hover:-translate-y-1"
    >
      {trust.rating ? <Stars /> : null}
      <blockquote className="mt-3 flex-1 text-sm text-ink/80">{dict.reviews.quote}</blockquote>
      <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-sand-200 pt-3">
        <span className="text-sm font-medium text-ink/60">— {dict.reviews.name}</span>
        {placeholders.showSampleTestimonials ? <PlaceholderTag>{dict.reviews.sampleTag}</PlaceholderTag> : null}
      </figcaption>
    </figure>
  ));

  return (
    <section id="reviews" className="container-page py-16 sm:py-24">
      <Reveal>
        <SectionHeading title={dict.reviews.title} sub={dict.reviews.sub} />
      </Reveal>
      <div className="mt-6">
        <Carousel
          items={cards}
          label={dict.reviews.title}
          prevLabel={dict.ui.prev}
          nextLabel={dict.ui.next}
          itemClass="w-[88%] sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.7rem)] h-auto"
        />
      </div>
      {trust.rating || trust.licenceNumber || trust.yearsOfService ? null : (
        <p className="mt-6 text-xs text-muted">
          {dict.trust.licence}: {trust.licenceNumber ?? "—"} · {dict.trust.rating}: {trust.rating ?? dict.trust.empty}
        </p>
      )}
    </section>
  );
}

export function Faq({ dict }: { dict: Dictionary }) {
  return (
    <section id="faq" className="bg-brand-950 py-16 text-white sm:py-24">
      <div className="container-page grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <SectionHeading tone="light" title={dict.faq.title} sub={dict.faq.sub} />
        </Reveal>
        <Reveal delay={80}>
          <div className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/5">
            {dict.faq.items.map((item) => (
              <details key={item.q} className="group px-5">
                <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 py-4 text-base font-medium">
                  {item.q}
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-white/20 text-gold-400 transition-transform duration-300 group-open:rotate-45">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </summary>
                <p className="mt-3 pb-2 text-sm text-white/70">{item.a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Contact({ dict }: { dict: Dictionary }) {
  const items = [
    { icon: "phone", label: dict.contact.phone, value: contact.phoneDisplay, href: `tel:${contact.phone}` },
    { icon: "whatsapp", label: dict.contact.whatsapp, value: contact.phoneDisplay, href: `https://wa.me/${contact.whatsapp}` },
    { icon: "mail", label: dict.contact.email, value: contact.email, href: `mailto:${contact.email}` },
  ];
  return (
    <section id="contact" className="container-page py-16 sm:py-24">
      <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:gap-12">
        <Reveal>
          <SectionHeading title={dict.contact.title} sub={dict.contact.body} />
          <ul className="mt-7 grid gap-3 sm:grid-cols-2">
            {items.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-sand-200 bg-white px-4 py-3.5 transition-colors hover:border-sand-300"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-sand-100 text-brand-700">
                    <Icon name={item.icon} className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs text-muted">{item.label}</span>
                    <span className="block truncate text-sm font-medium text-ink nums">{item.value}</span>
                  </span>
                </a>
              </li>
            ))}
            <li className="rounded-xl border border-sand-200 bg-white px-4 py-3.5">
              <span className="block text-xs text-muted">{dict.contact.hours}</span>
              <span className="mt-0.5 block text-sm font-medium text-ink">{contact.hours.ar}</span>
            </li>
            <li className="rounded-xl border border-sand-200 bg-white px-4 py-3.5">
              <span className="block text-xs text-muted">{dict.contact.address}</span>
              <span className="mt-0.5 block text-sm font-medium text-ink">{contact.address.ar}</span>
            </li>
          </ul>
        </Reveal>

        <Reveal delay={80}>
          <div className="relative h-full overflow-hidden rounded-3xl bg-brand-900 p-7 text-white sm:p-9">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_70%_at_100%_0%,rgba(201,162,39,0.22),transparent_60%)]" />
            <div className="relative flex h-full flex-col justify-center">
              <h3 className="text-2xl font-semibold">{dict.form.title}</h3>
              <p className="mt-3 text-sm text-white/70">{dict.contact.body}</p>
              <a
                href={`https://wa.me/${contact.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex h-12 items-center gap-2 self-start rounded-xl bg-gold-500 px-5 font-semibold text-brand-950 transition-colors hover:bg-gold-400"
              >
                <Icon name="whatsapp" className="h-5 w-5" />
                {dict.contact.cta}
              </a>
              <a href={`tel:${contact.phone}`} className="mt-3 flex items-center gap-2 text-sm text-white/70 hover:text-white">
                <Icon name="phone" className="h-4 w-4" />
                <span className="nums">{contact.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
