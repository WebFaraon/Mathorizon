/* An hour cell of a group tab (AB2:AB7) as a fraction of a day, from what it holds: a time is a number; the register's own button writes the hour as TEXT ("15:00");
   "9.30" is read too. Anything else is null. One function for every sheet implementation the parser reads through (memory-book.mjs and valuesBook in sync-core.mjs). */
export function hourFraction(v) {
  if (v === undefined || v === null || v === '') return null;
  if (typeof v === 'number') return v;
  const m = /^\s*(\d{1,2})\s*[:.]\s*(\d{2})\s*$/.exec(String(v));
  return m && +m[1] < 24 && +m[2] < 60 ? (+m[1] + +m[2] / 60) / 24 : null;
}
