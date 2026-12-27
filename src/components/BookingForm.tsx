"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { contact } from "@/config/brand";
import { priceFor, routes, vehicles, type RouteId, type VehicleId } from "@/config/prices";
import type { Dictionary } from "@/i18n/getDictionary";
import type { Locale } from "@/i18n/config";
import { Icon } from "@/components/ui";

const money = (value: number) => (Number.isInteger(value) ? String(value) : value.toFixed(2));

export function BookingForm({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const formRoutes = routes;
  const [route, setRoute] = useState<RouteId>(formRoutes[0]?.id ?? "jeddah_makkah");
  const [vehicle, setVehicle] = useState<VehicleId>("sedan");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [passengers, setPassengers] = useState("2");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<{ name?: string; phone?: string; date?: string }>({});
  const [sent, setSent] = useState<string | null>(null);
  const dateRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const today = new Date();
    const iso = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
    if (dateRef.current) dateRef.current.min = iso;
  }, []);

  useEffect(() => {
    const handler = (event: Event) => {
      const detail = (event as CustomEvent<{ vehicle?: VehicleId; route?: RouteId }>).detail;
      if (detail?.vehicle) setVehicle(detail.vehicle);
      if (detail?.route) setRoute(detail.route);
    };
    window.addEventListener("select-vehicle", handler as EventListener);
    return () => window.removeEventListener("select-vehicle", handler as EventListener);
  }, []);

  const estimate = priceFor(route, vehicle);

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next: typeof errors = {};
    if (name.trim().length < 2) next.name = dict.form.errRequired;
    if (phone.replace(/\D/g, "").length < 8) next.phone = dict.form.errPhone;
    if (!date) next.date = dict.form.errRequired;
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const lines = [
      `${dict.form.title} — ${dict.meta.title.split("|")[0].trim()}`,
      `${dict.form.route}: ${dict.routes[route]}`,
      `${dict.form.vehicle}: ${dict.vehicles[vehicle].name} (${dict.vehicles[vehicle].model})`,
      `${dict.form.date}: ${date}${time ? ` ${time}` : ""}`,
      `${dict.form.passengers}: ${passengers}`,
      `${dict.form.name}: ${name.trim()}`,
      `${dict.form.phone}: ${phone.trim()}`,
      estimate !== null ? `${dict.form.estimate}: ${money(estimate)} ${dict.ui.sar}` : `${dict.form.estimate}: ${dict.form.pending}`,
    ];
    const url = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
    setSent(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const fieldClass =
    "h-12 w-full rounded-xl border border-sand-200 bg-white px-3.5 text-[0.95rem] text-ink outline-none transition-colors focus:border-brand-600";
  const labelClass = "mb-1.5 block text-sm font-medium text-ink/80";

  return (
    <div className="rounded-3xl border border-sand-200 bg-white p-5 shadow-lift sm:p-7">
      <div className="mb-5 flex items-center justify-between gap-3">
        <h2 className="text-xl font-semibold text-ink">{dict.form.title}</h2>
        <span className="rounded-full bg-brand-100 px-3 py-1 text-xs font-medium text-brand-700">{dict.hero.chips[1]}</span>
      </div>

      <form onSubmit={submit} noValidate className="grid grid-cols-2 gap-3.5">
        <div className="col-span-2">
          <label className={labelClass} htmlFor="route">
            {dict.form.route}
          </label>
          <select id="route" value={route} onChange={(e) => setRoute(e.target.value as RouteId)} className={fieldClass}>
            {formRoutes.map((r) => (
              <option key={r.id} value={r.id}>
                {dict.routes[r.id]}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelClass} htmlFor="date">
            {dict.form.date}
          </label>
          <input
            ref={dateRef}
            id="date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            aria-invalid={Boolean(errors.date)}
            aria-describedby={errors.date ? "date-error" : undefined}
            className={fieldClass}
          />
          {errors.date ? (
            <p id="date-error" className="mt-1 text-xs text-red-700">
              {errors.date}
            </p>
          ) : null}
        </div>

        <div>
          <label className={labelClass} htmlFor="time">
            {dict.form.time}
          </label>
          <input id="time" type="time" value={time} onChange={(e) => setTime(e.target.value)} className={fieldClass} />
        </div>

        <div>
          <label className={labelClass} htmlFor="passengers">
            {dict.form.passengers}
          </label>
          <select id="passengers" value={passengers} onChange={(e) => setPassengers(e.target.value)} className={fieldClass}>
            {["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11"].map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelClass} htmlFor="vehicle">
            {dict.form.vehicle}
          </label>
          <select id="vehicle" value={vehicle} onChange={(e) => setVehicle(e.target.value as VehicleId)} className={fieldClass}>
            {vehicles.map((v) => (
              <option key={v.id} value={v.id}>
                {dict.vehicles[v.id].name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelClass} htmlFor="name">
            {dict.form.name}
          </label>
          <input
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={fieldClass}
          />
          {errors.name ? (
            <p id="name-error" className="mt-1 text-xs text-red-700">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label className={labelClass} htmlFor="phone">
            {dict.form.phone}
          </label>
          <input
            id="phone"
            type="tel"
            inputMode="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            autoComplete="tel"
            placeholder="+966"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            className={`${fieldClass} nums`}
          />
          {errors.phone ? (
            <p id="phone-error" className="mt-1 text-xs text-red-700">
              {errors.phone}
            </p>
          ) : null}
        </div>

        <div className="col-span-2 flex items-center justify-between rounded-xl bg-sand-100 px-3.5 py-3">
          <span className="text-sm text-muted">{dict.form.estimate}</span>
          <span className="nums text-base font-semibold text-brand-800">
            {estimate !== null ? `${money(estimate)} ${dict.ui.sar}` : dict.form.pending}
          </span>
        </div>

        <button
          type="submit"
          className="col-span-2 inline-flex h-13 min-h-[52px] items-center justify-center gap-2 rounded-xl bg-brand-800 text-base font-semibold text-white transition-colors hover:bg-brand-700 active:bg-brand-900"
        >
          <Icon name="whatsapp" className="h-5 w-5" />
          {dict.form.submit}
        </button>
      </form>

      {sent ? (
        <p role="status" aria-live="polite" className="mt-3 rounded-xl bg-brand-100 px-3 py-2 text-sm text-brand-800">
          {dict.form.sent}{" "}
          <a href={sent} target="_blank" rel="noopener noreferrer" className="underline">
            {dict.form.sentHint}
          </a>
        </p>
      ) : (
        <p className="mt-3 text-center text-xs text-muted">{dict.form.disclaimer}</p>
      )}
    </div>
  );
}
