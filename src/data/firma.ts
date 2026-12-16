/**
 * The company's details: one copy for every page, the footer, the JSON-LD and
 * llms.txt. The same name, address and phone everywhere is what local search
 * checks, so nothing here is ever retyped on a page.
 *
 * Name, address, coordinates and phone are the client's. What is not known or
 * not confirmed yet is marked TODO(produkcja). A value that is not known is
 * left out (undefined), and the pages show nothing in its place rather than a
 * made-up one.
 * `href` of a phone is never written by hand: `phone()` builds it from the label.
 */
import type { Geo } from "../lib/geo";
import { absoluteUrl } from "../lib/url";

export interface Phone {
  label: string;
  href: string;
}

/** A Polish number written in any spacing → label as given, `tel:` link in E.164. */
function phone(label: string): Phone {
  return { label, href: `tel:+48${label.replace(/\D/g, "")}` };
}

export interface PostalAddress {
  street: string;
  postalCode: string;
  city: string;
  /** The voivodeship, for the JSON-LD. */
  region: string;
}

/** Schema.org day names; the JSON-LD needs these, the pages use `label`. */
export type Day = "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday" | "Sunday";

export interface OpeningHours {
  label: string;
  days: Day[];
  opens: string;
  closes: string;
}

export const firma = {
  /** The name as customers know it: header, titles, map pin. */
  name: "Pellet Bieżuń",
  /** The name's two words, set one under the other in the logo and on the signs. */
  znak: ["Pellet", "Bieżuń"] as const,
  /** The registered name, for the privacy policy and the footer. */
  // TODO(produkcja): the name on OLX; confirm it is the registered one.
  legalName: "Anna Bruzda Sprzedaż Hurtowa i Detaliczna",
  /**
   * The tax number, after the registered name. On the VAT white list
   * (2026-10-05); the owner confirmed it on 2026-12-10.
   */
  nip: "511-008-94-17" as string | undefined,
  description:
    "Pellet opałowy w workach 15 kg. Dowozimy własnymi autami z windą, dostawa gratis. Odbiór w magazynie we Władysławowie.",
  address: {
    street: "Władysławowo 10",
    postalCode: "09-320",
    city: "Bieżuń",
    region: "mazowieckie",
  } satisfies PostalAddress,
  /** The warehouse's pin on the map and the point delivery distances are measured from. */
  geo: { lat: 52.9281292, lng: 19.8770384 } satisfies Geo,
  phone: phone("792 360 360"),
  /** Shown in the footer, the privacy policy, the JSON-LD and llms.txt. Forwarded to the client's mailbox. */
  email: "kontakt@pelletbiezun.pl" as string | undefined,
  // From the company's Google Business Profile (2026-10-01).
  // TODO(produkcja): confirm the hours with the client.
  hours: [
    { label: "Poniedziałek–piątek", days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "07:00", closes: "17:00" },
    { label: "Sobota", days: ["Saturday"], opens: "07:00", closes: "14:00" },
  ] satisfies OpeningHours[],
  /** Shown under the hours, for the days the table leaves out. */
  closedNote: "Niedziela: nieczynne.",
  /** The company's Google Business Profile, for the JSON-LD `sameAs`. */
  googleMaps: "https://maps.google.com/?cid=4869671231987334697",
  /** The company's OLX shop, for the footer, the contact page and the JSON-LD `sameAs`. */
  olx: "https://pelletbiezun.olx.pl/home/",
  /**
   * The company's Facebook page, for the footer, the contact page and the
   * JSON-LD `sameAs`; the client confirmed it is theirs on 2026-12-16.
   */
  facebook: "https://www.facebook.com/p/Pellet-Bie%C5%BCu%C5%84-61596386664232/",
  /**
   * The year the company was founded, the client's answer of 2026-12-16 (the
   * OLX shop says 2011). It has sold pellet for a few years only.
   */
  rokZalozenia: 2001,
  /** How customers pay, the client's answer of 2026-12-16; never in advance (zaliczki.ts). */
  platnosc: "Płatność gotówką kierowcy przy dostawie albo przelewem.",
  /** From an order to the delivery, the client's answer of 2026-12-16. */
  czasDostawy: "Dostawa trwa zwykle 1–3 dni robocze od zamówienia, czasem dłużej, gdy zamówień jest dużo.",
  /** The smallest delivery, the client's answer of 2026-12-16. */
  minimumDostawy: "Dowozimy od jednej palety.",
};

/** The company's JSON-LD `@id` (Base.astro), for the other JSON-LD objects to point at. */
export const firmaId = `${absoluteUrl("/")}#firma`;

/** "Władysławowo 10, 09-320 Bieżuń" */
export function addressLine(a: PostalAddress = firma.address): string {
  return `${a.street}, ${a.postalCode} ${a.city}`;
}

/** "7:00–17:00", from the 24-hour strings above. */
export function hoursRange(h: OpeningHours): string {
  const short = (t: string) => t.replace(/^0/, "");
  return `${short(h.opens)}–${short(h.closes)}`;
}
