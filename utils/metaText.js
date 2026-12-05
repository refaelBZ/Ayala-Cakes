/** Collapse whitespace and line breaks in a DB value before it goes into <title> or meta tags. */
export function cleanMetaText(value) {
  return typeof value === 'string' ? value.replace(/\s+/g, ' ').trim() : '';
}
