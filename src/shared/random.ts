export function randomIndex(maxExclusive: number, avoidIndex?: number): number {
  if (maxExclusive <= 1) return 0;
  let idx = Math.floor(Math.random() * maxExclusive);
  if (avoidIndex === undefined) return idx;
  // Avoid immediate repeat when possible.
  if (idx === avoidIndex) idx = (idx + 1 + Math.floor(Math.random() * (maxExclusive - 1))) % maxExclusive;
  return idx;
}

