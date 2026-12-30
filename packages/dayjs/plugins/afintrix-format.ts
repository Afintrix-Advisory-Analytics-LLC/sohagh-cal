import type { PluginFunc } from "dayjs";

// Dates are shown as MM/DD/YY and times as 6:30pm everywhere. Formats that are read by a program
// (YYYY-MM-DD, HH:mm, a month on its own) are left as they are.
const DATE = "MM/DD/YY";
const DAY = "(?:Do|DD?)";
const MONTH = "MMMM?";
const RULES: [RegExp, string][] = [
  [/\bLLLL\b/g, `dddd, ${DATE} h:mma`],
  [/\bllll\b/g, `ddd, ${DATE} h:mma`],
  [/\b(?:LLL|lll)\b/g, `${DATE} h:mma`],
  [/\b(?:LL|ll|L|l)\b/g, DATE],
  [/\bLTS?\b/g, "h:mma"],
  [new RegExp(`${MONTH} ${DAY} ?,? ?YYYY`, "g"), DATE],
  [new RegExp(`${DAY} ${MONTH},? ?YYYY`, "g"), DATE],
  [new RegExp(`YYYY ${MONTH} ${DAY}`, "g"), DATE],
  [new RegExp(`${MONTH} ${DAY}`, "g"), DATE],
  [new RegExp(`${DAY} ${MONTH}`, "g"), DATE],
  [/DD[-/]MM(?:[-/]YYYY)?/g, DATE],
  [/hh?:mm ?[aA]/g, "h:mma"],
];
const known = new Map<string, string>();

export const afintrixFormat = (template: string) => {
  let result = known.get(template);
  if (result === undefined) {
    result = template
      .split(/(\[[^\]]*\])/)
      .map((part, index) =>
        index % 2 ? part : RULES.reduce((text, [from, to]) => text.replace(from, to), part)
      )
      .join("");
    known.set(template, result);
  }
  return result;
};

const plugin: PluginFunc = (_options, dayjsClass) => {
  const format = dayjsClass.prototype.format;
  dayjsClass.prototype.format = function (template?: string) {
    return format.call(this, template && afintrixFormat(template));
  };
};

export default plugin;
