export function unique<T>(items: readonly T[]): T[] {
  return [...new Set(items)];
}

export function uniqueBy<T, K>(items: readonly T[], keySelector: (item: T) => K): T[] {
  const seen = new Set<K>();

  return items.filter((item) => {
    const key = keySelector(item);

    if (seen.has(key)) {
      return false;
    }

    seen.add(key);
    return true;
  });
}

export function chunk<T>(items: readonly T[], size: number): T[][] {
  if (!Number.isInteger(size) || size <= 0) {
    throw new RangeError("Chunk size must be a positive integer.");
  }

  const chunks: T[][] = [];
  for (let index = 0; index < items.length; index += size) {
    chunks.push(items.slice(index, index + size));
  }

  return chunks;
}
