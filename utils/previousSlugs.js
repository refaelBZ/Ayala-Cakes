/**
 * Old public slugs kept for permanent redirects after a slug change.
 * A published document that moves to a new slug keeps its old one here;
 * the new slug is never kept as "previous".
 */
export function nextPreviousSlugs(existing, nextSlug) {
  const previous = new Set(existing?.previousSlugs || []);
  if (existing?.status === 'published' && existing.slug && existing.slug !== nextSlug) {
    previous.add(existing.slug);
  }
  previous.delete(nextSlug);
  return [...previous];
}
