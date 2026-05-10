export function seededRandom(seed: number): number {
  const x = Math.sin(seed * 9301 + 49297) * 49297;
  return x - Math.floor(x);
}

export function hashIndex(i: number): number {
  return ((i * 2654435761) >>> 0) % 2147483647;
}
