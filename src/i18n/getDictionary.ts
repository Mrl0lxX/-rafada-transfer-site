import type { Locale } from "./config";
import ar from "./dictionaries/ar.json";
import en from "./dictionaries/en.json";
import ur from "./dictionaries/ur.json";
import id from "./dictionaries/id.json";
import ms from "./dictionaries/ms.json";
import tr from "./dictionaries/tr.json";
import bn from "./dictionaries/bn.json";
import fr from "./dictionaries/fr.json";
import hi from "./dictionaries/hi.json";
import ru from "./dictionaries/ru.json";
import fa from "./dictionaries/fa.json";
import fil from "./dictionaries/fil.json";
import ne from "./dictionaries/ne.json";
import es from "./dictionaries/es.json";
import de from "./dictionaries/de.json";
import zh from "./dictionaries/zh.json";

/** Every locale must match the Arabic dictionary's shape exactly. */
export type Dictionary = typeof ar;

const dictionaries: Record<Locale, Dictionary> = {
  ar,
  en,
  ur,
  id,
  ms,
  tr,
  bn,
  fr,
  hi,
  ru,
  fa,
  fil,
  ne,
  es,
  de,
  zh,
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries.ar;
}
