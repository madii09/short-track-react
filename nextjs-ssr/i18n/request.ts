
import { getRequestConfig } from 'next-intl/server';

const locales = ['en', 'ru'] as const;
type Locale = (typeof locales)[number];

async function loadMessages(locale: Locale) {
  return (await import(`../messages/${locale}.json`)).default;
}

export default getRequestConfig(async ({ locale }) => {
  const resolvedLocale: Locale = locales.includes(locale as Locale)
    ? (locale as Locale)
    : 'en';

  const messages = await loadMessages(resolvedLocale);

  return { locale: resolvedLocale, messages };
});