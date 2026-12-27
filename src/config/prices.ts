/**
 * PRICE CONFIG — every amount the site shows lives in this file.
 *
 * Values are SAR per trip, one-way unless the route says otherwise.
 * They are the client's prices: the reference operator's published price
 * minus 50 SAR (the client's instruction). `source` records the reference
 * figure and the listing it came from so any number can be re-checked.
 *
 * `null` means "not published yet": the UI shows a marked placeholder
 * instead of an invented number. Fill a value in and it appears everywhere
 * (price table, booking estimate, vehicle cards) with no component changes.
 */

export type VehicleId = "sedan" | "family" | "astaria" | "hiace" | "luxury";

export type RouteId =
  | "jeddah_makkah"
  | "makkah_jeddah"
  | "jeddah_madinah"
  | "makkah_madinah"
  | "jeddah_taif";

export const vehicles: { id: VehicleId; seats: number; bags: number; popular?: boolean }[] = [
  { id: "sedan", seats: 4, bags: 3 },
  { id: "family", seats: 7, bags: 6, popular: true },
  { id: "astaria", seats: 7, bags: 6 },
  { id: "hiace", seats: 11, bags: 10 },
  { id: "luxury", seats: 5, bags: 4 },
];

type PriceCell = { price: number | null; source: string };

export const routes: {
  id: RouteId;
  distanceKm: number;
  durationMin: number;
  prices: Record<VehicleId, PriceCell>;
}[] = [
  {
    id: "jeddah_makkah",
    distanceKm: 95,
    durationMin: 85,
    prices: {
      sedan: { price: 159.99, source: "209.99 — small car, Jeddah airport to Makkah, category c1330282003" },
      family: { price: 185.76, source: "235.76 — H1, Jeddah airport to Makkah, category c1962215951" },
      astaria: { price: 222.99, source: "272.99 — supplied by the client; the Staria listing shows no price (c1371214096)" },
      hiace: { price: 328.94, source: "378.94 — Hiace 11 seats, Jeddah airport to Makkah, category c1962215951" },
      luxury: { price: 233.49, source: "283.49 — Ford Torres 2026, category c1962215951" },
    },
  },
  {
    id: "makkah_jeddah",
    distanceKm: 95,
    durationMin: 85,
    prices: {
      sedan: { price: 138.04, source: "188.04 — economy sedan, Makkah to Jeddah airport, category c1962215951" },
      family: { price: null, source: "not published on the listing" },
      astaria: { price: null, source: "not published on the listing" },
      hiace: { price: null, source: "not published on the listing" },
      luxury: { price: null, source: "not published on the listing" },
    },
  },
  {
    id: "jeddah_madinah",
    distanceKm: 420,
    durationMin: 255,
    prices: {
      sedan: { price: null, source: "not published on the listing" },
      family: { price: 474.98, source: "524.98 — H1, Jeddah airport to Madinah, one way, category c1652840202" },
      astaria: { price: 519.84, source: "569.84 — Staria, Jeddah airport to Madinah, one way, category c1652840202" },
      hiace: { price: 570.43, source: "620.43 — Hiace, Jeddah airport to Madinah, one way, category c1652840202" },
      luxury: { price: null, source: "not published on the listing" },
    },
  },
  {
    id: "makkah_madinah",
    distanceKm: 430,
    durationMin: 270,
    prices: {
      sedan: { price: 474.98, source: "524.98 — economy car, Makkah to Madinah, category c280971273" },
      family: { price: 472.11, source: "522.11 — H1, Makkah to Madinah, one way, category c280971273" },
      astaria: { price: 519.84, source: "569.84 — Staria, Makkah to Madinah, one way, category c280971273" },
      hiace: { price: 567.56, source: "617.56 — Hiace, Makkah to Madinah, category c280971273" },
      luxury: { price: null, source: "not published on the listing" },
    },
  },
  {
    id: "jeddah_taif",
    distanceKm: 170,
    durationMin: 150,
    prices: {
      sedan: { price: null, source: "not published on the listing" },
      family: { price: 238.01, source: "288.01 — H1, Taif airport to Makkah and back, category c1188178184" },
      astaria: { price: 424.39, source: "474.39 — supplied by the client; the Taif listing shows no Staria price (c1188178184)" },
      hiace: { price: 376.66, source: "426.66 — Hiace, Taif airport to Makkah and back, category c1188178184" },
      luxury: { price: null, source: "not published on the listing" },
    },
  },
];

/** Cheapest published price for a route, used for "from" labels. */
export function lowestPrice(routeId: RouteId): number | null {
  const route = routes.find((r) => r.id === routeId);
  if (!route) return null;
  const values = Object.values(route.prices)
    .map((cell) => cell.price)
    .filter((value): value is number => typeof value === "number");
  return values.length ? Math.min(...values) : null;
}

/** Cheapest class for a route, shown under the price so the class is never a guess. */
export function lowestVehicle(routeId: RouteId): VehicleId | null {
  const route = routes.find((r) => r.id === routeId);
  if (!route) return null;
  const priced = (Object.entries(route.prices) as [VehicleId, PriceCell][])
    .filter((entry): entry is [VehicleId, PriceCell & { price: number }] => typeof entry[1].price === "number")
    .sort((a, b) => a[1].price - b[1].price);
  return priced.length ? priced[0][0] : null;
}

export function priceFor(routeId: RouteId, vehicleId: VehicleId): number | null {
  const route = routes.find((r) => r.id === routeId);
  return route?.prices[vehicleId].price ?? null;
}

/** Cheapest published one-way price for a vehicle class. */
export function vehiclePriceFrom(vehicleId: VehicleId): number | null {
  const values = routes
    .map((r) => r.prices[vehicleId].price)
    .filter((value): value is number => typeof value === "number");
  return values.length ? Math.min(...values) : null;
}
