export function randomPick<T>(list: T[], n: number): T[] {
  const shuffled = [...list].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(n, list.length));
}

export function maybe(probability: number): boolean {
  return Math.random() < probability;
}
