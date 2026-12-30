/** English dates follow the day, month, year order, as everything happens in Europe. */
export const getDateLocale = (locale: string) =>
  locale === 'en' ? 'en-GB' : locale
