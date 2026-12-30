const SMALL = new Set("a an and as at but by for from in nor of on or per the to via vs with".split(" "));

/** Title case for headings. Words that already hold a capital or a digit stay as written. */
export const headingCase = <T,>(text: T): T =>
  typeof text !== "string" || /[.?!]\s/.test(text) || text.length > 90
    ? text
    : (text
        .split(" ")
        .map((word, index) =>
          !/^[a-z][a-z'’-]*[:,.!?]?$/.test(word) || (index > 0 && SMALL.has(word))
            ? word
            : word.charAt(0).toUpperCase() + word.slice(1)
        )
        .join(" ") as T);
