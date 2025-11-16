const obj: Record<string, number> = {
  a: 1,
  b: 2
}

function swapKeysAndValues<T extends PropertyKey, U extends PropertyKey>(
  obj: Record<T, U>
): Record<U, T> {
  return Object.fromEntries(
    Object.entries(obj).map(([key, value]) => [value, key])
  ) as Record<U, T>;
}

const res = swapKeysAndValues(obj);
/*
{
  1: 'a',
  2: 'b'
}
*/
