export const AFINTRIX_TIMEZONE = "America/New_York";

type DateInput = Date | number | string | null | undefined;

const formatters = new Map<string, Intl.DateTimeFormat>();

const partsOf = (value: DateInput, timeZone?: string) => {
  const key = timeZone ?? "";
  let formatter = formatters.get(key);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat("en-US", {
      ...(timeZone && { timeZone }),
      weekday: "long",
      year: "2-digit",
      month: "2-digit",
      day: "2-digit",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
    formatters.set(key, formatter);
  }
  const date = value === null || value === undefined ? new Date() : new Date(value);
  return Object.fromEntries(formatter.formatToParts(date).map(({ type, value: text }) => [type, text]));
};

/**
 * Takes the place of Intl.DateTimeFormat where a date or a time is shown: 12/28/26 and 6:30pm in every language.
 * The options only decide which of the weekday, the date and the time are shown.
 */
export function afxDateFormat(locale?: string | string[], options: Intl.DateTimeFormatOptions = {}) {
  const { timeZone, dateStyle, timeStyle, weekday, day, month, year, hour, minute } = options;
  const time = Boolean(timeStyle || hour || minute);
  const date = Boolean(dateStyle || day) || !(time || weekday || month || year);
  const format = (value?: DateInput) => {
    if (!time && !date) return new Intl.DateTimeFormat(locale, options).format(new Date(value ?? Date.now()));
    const parts = partsOf(value, timeZone);
    const name = weekday ?? (dateStyle === "full" ? "long" : undefined);
    const dayName =
      name && new Intl.DateTimeFormat(locale, { weekday: name, timeZone }).format(new Date(value ?? Date.now()));
    return [
      date && `${dayName ? `${dayName}, ` : ""}${parts.month}/${parts.day}/${parts.year}`,
      time && `${parts.hour}:${parts.minute}${parts.dayPeriod.toLowerCase()}`,
    ]
      .filter(Boolean)
      .join(" ");
  };
  const formatRange = (start: DateInput, end: DateInput) => {
    const [from, to] = [format(start), format(end)];
    return from === to ? from : `${from} - ${to}`;
  };
  return { format, formatRange };
}

/** A moment in Eastern time, for example 12/28/26 6:30pm. */
export const easternDateTime = (value: DateInput) =>
  value ? afxDateFormat("en", { dateStyle: "short", timeStyle: "short", timeZone: AFINTRIX_TIMEZONE }).format(value) : "";

/** The Eastern day of a moment, for example 12/28/26. */
export const easternDate = (value: DateInput) =>
  value ? afxDateFormat("en", { dateStyle: "short", timeZone: AFINTRIX_TIMEZONE }).format(value) : "";
