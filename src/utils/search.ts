export function linearSearch<T>(items: readonly T[], predicate: (item: T) => boolean): number {
  return items.findIndex(predicate);
}

export function binarySearch<T>(
  items: readonly T[],
  target: T,
  compare: (left: T, right: T) => number,
): number {
  let low = 0;
  let high = items.length - 1;

  while (low <= high) {
    const middle = Math.floor((low + high) / 2);
    const comparison = compare(items[middle], target);

    if (comparison === 0) {
      return middle;
    }

    if (comparison < 0) {
      low = middle + 1;
    } else {
      high = middle - 1;
    }
  }

  return -1;
}
