/** `Intl` options on the Gregorian calendar, which the date grid always shows. */
const gregorian = (locale: string, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat(locale, { calendar: 'gregory', ...options })

export const formatDate = (
  date: Date,
  locale: string,
  options: Intl.DateTimeFormatOptions,
) => gregorian(locale, options).format(date)

export const formatDateRange = (
  from: Date,
  to: Date,
  locale: string,
  options: Intl.DateTimeFormatOptions,
) => gregorian(locale, options).formatRange(from, to)
