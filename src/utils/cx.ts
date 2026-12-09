/**
 * Joins class names, skipping empty values.
 * cx('a', false && 'b', undefined, 'c') -> 'a c'
 */
export function cx(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ')
}
