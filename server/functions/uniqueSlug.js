export async function duplicateSlugMessage(model, slug, excludeId) {
  if (!slug || !model) return '';
  const query = excludeId ? { slug, _id: { $ne: excludeId } } : { slug };
  const existing = await model.exists(query);
  return existing ? 'הכתובת כבר בשימוש. בחרו כתובת אחרת.' : '';
}

/** A slug taken by one document stops redirecting from any other document. */
export async function releasePreviousSlug(model, slug, excludeId) {
  if (!slug || !model) return;
  await model.updateMany(
    { previousSlugs: slug, ...(excludeId ? { _id: { $ne: excludeId } } : {}) },
    { $pull: { previousSlugs: slug } }
  );
}

export function fieldsErrorResponse(fields) {
  const message = Object.values(fields)[0] || 'יש לתקן את השדות המסומנים.';
  return { success: false, error: message, fields };
}
