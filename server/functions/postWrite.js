import {
  EMBEDDED_IMAGE_ERROR,
  hasEmbeddedDataImage,
  normalizeTypedSlug,
  slugFromTitle,
  validateSlug,
} from '@/utils/adminContentRules';
import { normalizeFaqItems } from '@/utils/faq';

export function applyPostWrite(data, { isCreate }) {
  const fields = {};
  const slugWasSent = typeof data.slug === 'string' || isCreate;
  if (slugWasSent) {
    const typed = normalizeTypedSlug(data.slug);
    data.slug = typed || (isCreate ? slugFromTitle(data.title) : '');
    data.slugGenerated = !typed && Boolean(data.slug);
    if (data.slug) {
      const slugError = validateSlug(data.slug);
      if (slugError) fields.slug = slugError;
    } else if (typed === '' && (isCreate || slugWasSent)) {
      fields.slug = 'יש להזין כתובת.';
    }
  }

  if (hasEmbeddedDataImage(data.content)) {
    fields.content = EMBEDDED_IMAGE_ERROR;
  }

  // Store only complete FAQ items (question + answer); drop empty drafts
  if (data.faq !== undefined) {
    data.faq = { items: normalizeFaqItems(data.faq?.items) };
  }

  return fields;
}
