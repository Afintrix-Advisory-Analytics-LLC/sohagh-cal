import dayjs from "@calcom/dayjs";

export const IS_EUROPE = dayjs.tz.guess()?.indexOf("Europe") !== -1;
export const CURRENT_TIMEZONE = "America/New_York";
/** The zone of the browser itself, only for shifting a picked local time. */
export const BROWSER_TIMEZONE = dayjs.tz.guess() !== "Etc/Unknown" ? dayjs.tz.guess() : CURRENT_TIMEZONE;
