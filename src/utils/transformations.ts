export function groupBy<T, K>(items: readonly T[], keySelector: (item: T) => K): Map<K, T[]> {
  const groups = new Map<K, T[]>();

  for (const item of items) {
    const key = keySelector(item);
    const group = groups.get(key);

    if (group) {
      group.push(item);
    } else {
      groups.set(key, [item]);
    }
  }

  return groups;
}

export function sumBy<T>(items: readonly T[], valueSelector: (item: T) => number): number {
  return items.reduce((sum, item) => sum + valueSelector(item), 0);
}

export function averageBy<T>(
  items: readonly T[],
  valueSelector: (item: T) => number,
): number | undefined {
  if (items.length === 0) {
    return undefined;
  }

  return sumBy(items, valueSelector) / items.length;
}
