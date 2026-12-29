// FFVB supplies day/month values without a year. Resolve them relative to
// the calendar week being processed, including weeks that cross New Year.
export function resolveMatchDate(
  value: string,
  reference: Date
): Date | undefined {
  const match = /^(\d{1,2})\/(\d{1,2})$/.exec(value);
  if (!match) return undefined;

  const day = Number(match[1]);
  const month = Number(match[2]) - 1;
  const year = reference.getFullYear();
  const currentYear = new Date(year, month, day);
  // Only look across the year boundary for dates close to the reference.
  const earliest = new Date(
    year,
    reference.getMonth(),
    reference.getDate() - 7
  );
  const latest = new Date(year, reference.getMonth(), reference.getDate() + 7);
  for (const candidateYear of [earliest.getFullYear(), latest.getFullYear()]) {
    if (candidateYear === year) continue;
    const candidate = new Date(candidateYear, month, day);
    if (
      candidate.getMonth() === month &&
      candidate.getDate() === day &&
      candidate >= earliest &&
      candidate <= latest
    ) {
      return candidate;
    }
  }

  return currentYear.getMonth() === month && currentYear.getDate() === day
    ? currentYear
    : undefined;
}
