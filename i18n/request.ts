import { cookies } from "next/headers";
import { getRequestConfig } from "next-intl/server";
import { defaultLocale, LOCALE_COOKIE, locales, type Locale } from "./config";

type Messages = { [key: string]: string | Messages };

/** Fusionne les traductions : les clés absentes retombent sur la langue de secours. */
function merge(base: Messages, override: Messages): Messages {
  const out: Messages = { ...base };
  for (const [k, v] of Object.entries(override)) {
    const b = out[k];
    out[k] = typeof v === "object" && typeof b === "object" ? merge(b, v) : v;
  }
  return out;
}

export default getRequestConfig(async () => {
  const store = await cookies();
  const value = store.get(LOCALE_COOKIE)?.value;
  const locale: Locale = locales.includes(value as Locale) ? (value as Locale) : defaultLocale;

  const fr = (await import("../messages/fr.json")).default as Messages;
  let messages = fr;
  if (locale !== "fr") {
    const en = (await import("../messages/en.json")).default as Messages;
    messages = merge(fr, en);
    if (locale === "ja") {
      const ja = (await import("../messages/ja.json")).default as Messages;
      messages = merge(messages, ja);
    }
  }
  return { locale, messages };
});
