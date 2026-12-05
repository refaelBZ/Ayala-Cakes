// Pure client-side SEO/AIO scoring for blog posts (Hebrew-aware).
// Returns the exact state shapes consumed by Components/AddPostForm:
//   { analysis, scores: { overall, keyword, content, metadata, ux, aio }, recommendations }

import { cleanMetaText } from '@/utils/metaText';
import { normalizeFaqItems } from '@/utils/faq';

export const SEO_GUIDELINES = {
  title: { min: 30, max: 70, optimal: 55 },
  seoTitle: { min: 30, max: 70, optimal: 55 },
  metaDescription: { min: 120, max: 155, optimal: 145 },
  content: { min: 300, max: null, optimal: null }, // words; no optimal (Google: no preferred length)
  summary: { min: 100, max: 155, optimal: 130 },
  focusKeyword: { min: 1, max: 4, optimal: 2 }, // words
  headings: { min: 2, max: null, optimal: 4 },
  internalLinks: { min: 2, max: null, optimal: 4 },
  externalLinks: { min: 1, max: null, optimal: 2 },
  paragraphLength: { max: 150 }, // words per paragraph
  sentenceLength: { max: 25 }, // words per sentence
  keywordDensity: { min: 0.5, max: 3.0, optimal: 1.5 }, // percent
  directAnswer: { minWords: 40, maxWords: 120 }, // opening paragraph
  numberFacts: { min: 3 }, // numeric facts in content
  emDashWordsPer: 150, // at most one em dash per this many words
};

// Overall = weighted sub-scores (weights sum to 1)
export const SCORE_WEIGHTS = { keyword: 0.2, content: 0.25, metadata: 0.2, ux: 0.15, aio: 0.2 };

// The <title> a blog post actually renders with (app/blog/[slug]/page.jsx).
// Scoring must measure this, not the on-page H1 title.
export const BLOG_TITLE_SUFFIX = ' - בלוג הקונדיטוריה של אילה';

// The <title> the page renders: whitespace collapsed, so the score measures the same text.
export function getPostSeoTitle({ seoTitle = '', title = '' } = {}) {
  const cleanSeoTitle = cleanMetaText(seoTitle);
  const cleanTitle = cleanMetaText(title);
  return cleanSeoTitle || (cleanTitle ? `${cleanTitle}${BLOG_TITLE_SUFFIX}` : '');
}

// OG image the page actually uses: socialImage, else the featured image.
// Only a real URL counts (guards against stray text in the field).
export function isImageUrl(value) {
  return /^(https?:)?\/\//i.test((value || '').trim()) || (value || '').trim().startsWith('/');
}

export function getPostSocialImage({ socialImage = '', image = '' } = {}) {
  if (isImageUrl(socialImage)) return socialImage;
  return isImageUrl(image) ? image : '';
}

const HEBREW_LETTER = /[֐-׿]/;

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function stripHtml(html) {
  return (html || '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;|&amp;|&lt;|&gt;|&quot;|&#39;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function wordCount(text) {
  return text ? text.split(/\s+/).filter(Boolean).length : 0;
}

// JS \b never matches around Hebrew letters (they are not \w), so we use
// Unicode letter/number lookarounds instead. Attached Hebrew prefixes
// (ו/ב/ל/מ/ש/כ/ה, e.g. "לעוגת בנטו") still count as a match.
function countKeyword(text, keyword) {
  if (!text || !keyword) return 0;
  const esc = escapeRegex(keyword.trim().toLowerCase());
  try {
    const re = new RegExp(
      `(?<![\\p{L}\\p{N}])[ובלמשכה]{0,2}${esc}(?![\\p{L}\\p{N}])`,
      'gu'
    );
    return (text.toLowerCase().match(re) || []).length;
  } catch {
    // Very old engines without lookbehind: naive substring count
    return text.toLowerCase().split(keyword.trim().toLowerCase()).length - 1;
  }
}

function includesKeyword(text, keyword) {
  if (!text || !keyword) return false;
  return text.toLowerCase().includes(keyword.trim().toLowerCase());
}

function lengthStatus(field, value) {
  const guideline = SEO_GUIDELINES[field];
  if (!guideline) return { status: 'neutral', message: '' };

  const isWordCountField = field === 'focusKeyword' || field === 'content';
  const text = field === 'content' ? stripHtml(value) : value || '';
  const actualLength = isWordCountField ? wordCount(text) : text.length;
  const unit = isWordCountField ? 'מילים' : 'תווים';

  if (actualLength === 0) {
    return { status: 'pending', message: 'לא הוזן תוכן' };
  }
  if (actualLength < guideline.min) {
    return { status: 'bad', message: `קצר מדי (${actualLength} ${unit}, מינימום ${guideline.min})` };
  }
  if (guideline.max && actualLength > guideline.max) {
    return { status: 'warning', message: `ארוך מדי (${actualLength} ${unit}, מקסימום ${guideline.max})` };
  }
  if (!guideline.optimal) {
    return { status: 'good', message: `אורך תקין (${actualLength} ${unit})` };
  }
  if (Math.abs(actualLength - guideline.optimal) <= guideline.optimal * 0.1) {
    return { status: 'good', message: `אורך אופטימלי (${actualLength} ${unit})` };
  }
  return { status: 'ok', message: `אורך טוב (${actualLength} ${unit})` };
}

// First paragraph with real text (skips empty Quill artifacts like <p><br></p>)
function firstParagraphText(content) {
  const blocks = (content || '').match(/<p[^>]*>[\s\S]*?<\/p>/g) || [];
  for (const block of blocks) {
    const text = stripHtml(block);
    if (text) return text;
  }
  return stripHtml(content).split(/\s+/).slice(0, 60).join(' ');
}

export function analyzePost(formData) {
  const {
    title = '',
    seoTitle = '',
    metaDescription = '',
    content = '',
    summary = '',
    focusKeyword = '',
    slug = '',
    image = '',
    socialImage = '',
    faq = null,
  } = formData;
  const faqCount = normalizeFaqItems(faq?.items).length;

  const plainText = stripHtml(content);
  const totalWords = wordCount(plainText);

  // ---- Field lengths -------------------------------------------------------
  const renderedTitle = getPostSeoTitle({ seoTitle, title });
  const ogImage = getPostSocialImage({ socialImage, image });
  const titleLength = lengthStatus('title', title);
  const seoTitleLength = lengthStatus('seoTitle', renderedTitle);
  const descriptionLength = lengthStatus('metaDescription', metaDescription);
  const contentLength = lengthStatus('content', content);
  const summaryLength = lengthStatus('summary', summary);
  const focusKeywordCount = lengthStatus('focusKeyword', focusKeyword);

  // ---- Keyword signals -----------------------------------------------------
  const keywordOccurrences = countKeyword(plainText, focusKeyword);
  const keywordDensity = totalWords > 0 ? (keywordOccurrences / totalWords) * 100 : 0;
  const keywordInTitle = includesKeyword(renderedTitle, focusKeyword);
  const keywordInDescription = includesKeyword(metaDescription, focusKeyword);
  const keywordInContent = keywordOccurrences > 0 || includesKeyword(plainText, focusKeyword);
  const firstParagraph = firstParagraphText(content);
  const keywordInFirstParagraph = includesKeyword(firstParagraph, focusKeyword);
  // Slugs are usually English while the keyword is Hebrew: then the check
  // cannot pass by design, so it is N/A (null) and left out of the score.
  const decodedSlug = (() => {
    try { return decodeURIComponent(slug); } catch { return slug; }
  })();
  const urlSlugApplicable = !(
    HEBREW_LETTER.test(focusKeyword) && !HEBREW_LETTER.test(decodedSlug)
  );
  const urlSlugOptimal = urlSlugApplicable
    ? Boolean(
        decodedSlug && focusKeyword &&
        decodedSlug.toLowerCase().includes(focusKeyword.trim().toLowerCase().replace(/\s+/g, '-'))
      )
    : null;

  const { min: dMin, max: dMax } = SEO_GUIDELINES.keywordDensity;
  const densityInRange = keywordDensity >= dMin && keywordDensity <= dMax;
  const keywordDensityStatus = !focusKeyword
    ? { status: 'pending', message: 'הוסף מילת מפתח להערכה' }
    : keywordOccurrences === 0
      ? { status: 'bad', message: 'מילת המפתח לא נמצאה בתוכן — שלבי אותה באופן טבעי' }
      : keywordDensity < dMin
        ? { status: 'warning', message: `צפיפות מילת מפתח נמוכה (${keywordDensity.toFixed(1)}%) — שלבי אותה עוד כמה פעמים` }
        : keywordDensity > dMax
          ? { status: 'warning', message: `צפיפות מילת מפתח גבוהה מדי (${keywordDensity.toFixed(1)}%) — הורידי חזרות` }
          : { status: 'good', message: `צפיפות מילת מפתח אופטימלית (${keywordDensity.toFixed(1)}%)` };

  // Stuffing: over-density, or the keyword repeated inside title / meta description
  const keywordInTitleCount = countKeyword(renderedTitle, focusKeyword);
  const keywordInDescCount = countKeyword(metaDescription, focusKeyword);
  const isStuffing = Boolean(
    focusKeyword && (keywordDensity > dMax || keywordInTitleCount >= 2 || keywordInDescCount >= 2)
  );
  const keywordStuffing = !focusKeyword
    ? { status: 'pending', message: 'הוסף מילת מפתח להערכה' }
    : isStuffing
      ? { status: 'bad', message: 'זוהתה דחיסת מילות מפתח — הפחיתי חזרות בכותרת, בתיאור ובתוכן' }
      : { status: 'good', message: 'אין דחיסת מילות מפתח' };

  // ---- Structure -----------------------------------------------------------
  const h1Count = (content.match(/<h1[\s>]/g) || []).length;
  const h2Count = (content.match(/<h2[\s>]/g) || []).length;
  const h3Count = (content.match(/<h3[\s>]/g) || []).length;
  const totalHeadings = h2Count + h3Count;
  const headingHierarchyOk = !(h3Count > 0 && h2Count === 0);

  const headings = totalHeadings < SEO_GUIDELINES.headings.min
    ? { status: 'warning', message: `יש להוסיף כותרות משנה (יש ${totalHeadings}, מומלץ לפחות ${SEO_GUIDELINES.headings.min})` }
    : !headingHierarchyOk
      ? { status: 'warning', message: 'יש H3 ללא H2 — שמרי על היררכיית כותרות תקינה' }
      : { status: 'good', message: `מבנה כותרות תקין (${h2Count} H2, ${h3Count} H3)` };

  const h1InContent = h1Count > 0
    ? { status: 'bad', message: `הסירי ${h1Count === 1 ? 'כותרת H1' : `${h1Count} כותרות H1`} מהתוכן — כותרת הפוסט היא ה-H1 של העמוד` }
    : { status: 'good', message: 'אין H1 כפול בתוכן' };

  const headingTexts = (content.match(/<h[23][^>]*>[\s\S]*?<\/h[23]>/g) || []).map(stripHtml);
  const questionHeadingCount = headingTexts.filter((t) => t.includes('?')).length;
  // A FAQ section (≥ 2 items) is question-answer structure too
  const hasQuestions = questionHeadingCount > 0 || faqCount >= 2;
  const questionHeadings = hasQuestions
    ? {
        status: 'good',
        message: faqCount >= 2
          ? `${faqCount} שאלות נפוצות${questionHeadingCount ? ` ו-${questionHeadingCount} כותרות בניסוח שאלה` : ''} — מצוין למנועי AI`
          : `${questionHeadingCount} כותרות בניסוח שאלה — מצוין למנועי AI ולמקטעים מומלצים`,
      }
    : totalHeadings === 0
      ? { status: 'warning', message: 'הוסיפי שאלות נפוצות, או כותרת משנה בניסוח שאלה' }
      : { status: 'warning', message: 'נסחי כותרת משנה כשאלה, או הוסיפי שאלות נפוצות' };

  // ---- AIO: direct answer + scannability -----------------------------------
  const fpWords = wordCount(firstParagraph);
  const { minWords, maxWords } = SEO_GUIDELINES.directAnswer;
  const directAnswerOk =
    fpWords >= minWords && fpWords <= maxWords && (!focusKeyword || keywordInFirstParagraph);
  const directAnswer = fpWords === 0
    ? { status: 'pending', message: 'אין פסקת פתיחה לבדיקה' }
    : directAnswerOk
      ? { status: 'good', message: 'פסקת הפתיחה מספקת תשובה ישירה — מעולה ל-Google ולמנועי AI' }
      : {
          status: 'warning',
          message: `פסקת הפתיחה צריכה לענות ישירות על שאלת החיפוש: ${minWords}-${maxWords} מילים (יש ${fpWords})${focusKeyword && !keywordInFirstParagraph ? ', ולכלול את מילת המפתח' : ''}`,
        };

  const hasTable = /<table[\s>]/.test(content);
  const hasList = /<[ou]l[\s>]/.test(content) || hasTable;
  const lists = hasList
    ? { status: 'good', message: `התוכן כולל ${hasTable ? 'טבלה' : 'רשימה'} — טוב לסריקה ע"י משתמשים ומנועי AI` }
    : { status: 'warning', message: 'הוסיפי רשימה או טבלה — תוכן מובנה נסרק היטב ע"י מנועי AI' };

  // Concrete facts (GEO paper: statistics addition; Bing: anchor claims in specifics)
  const numberFacts = (plainText.match(/\d+(?:[.,]\d+)?/g) || []).length;
  const { min: factsMin } = SEO_GUIDELINES.numberFacts;
  const specifics = numberFacts >= factsMin
    ? { status: 'good', message: `${numberFacts} נתונים מספריים (כמויות, זמנים, מידות) — מנועי AI מעדיפים לצטט פרטים מדויקים` }
    : { status: 'warning', message: `הוסיפי נתונים מדויקים: כמויות, זמני אפייה, טמפרטורות, מחירים (יש ${numberFacts}, מומלץ ${factsMin}+)` };

  // Quotations (GEO paper: quotation addition was the strongest single method)
  // Straight quotes are skipped: Hebrew acronyms (צה"ל) use them
  const curlyQuote = plainText.match(/[“«]([^”»]+)[”»]/);
  const hasQuote = /<blockquote[\s>]/.test(content) ||
    Boolean(curlyQuote && wordCount(curlyQuote[1]) >= 3);
  const quotation = hasQuote
    ? { status: 'good', message: 'התוכן כולל ציטוט' }
    : { status: 'info', message: 'שקלי להוסיף ציטוט (של לקוחה, מומחה או מקור) — מעלה סיכוי לציטוט ע"י מנועי AI' };

  // Em dash overuse (Bing: avoid decorative punctuation and overused em dashes)
  const emDashCount = (plainText.match(/—/g) || []).length;
  const emDashes = totalWords > 0 && emDashCount > Math.max(2, totalWords / SEO_GUIDELINES.emDashWordsPer)
    ? { status: 'info', message: `יש הרבה מקפים ארוכים (${emDashCount}) — פצלי למשפטים או השתמשי בפסיק` }
    : { status: 'good', message: 'פיסוק נקי' };

  // ---- Links (internal vs external) ----------------------------------------
  const linkHrefs = [...(content || '').matchAll(/<a[^>]+href="([^"]*)"/g)].map((m) => m[1]);
  const internalCount = linkHrefs.filter(
    (h) => h.startsWith('/') || h.includes('ayacakes.biz')
  ).length;
  const externalCount = linkHrefs.length - internalCount;

  const internalLinks = internalCount >= SEO_GUIDELINES.internalLinks.min
    ? { status: 'good', message: `קישורים פנימיים: ${internalCount}` }
    : { status: 'warning', message: `הוסיפי קישורים פנימיים לחנות או לפוסטים (יש ${internalCount}, מומלץ ${SEO_GUIDELINES.internalLinks.min}+)` };

  const externalLinks = externalCount >= SEO_GUIDELINES.externalLinks.min
    ? { status: 'good', message: `קישורים חיצוניים: ${externalCount}` }
    : { status: 'warning', message: 'הוסיפי קישור חיצוני למקור אמין' };

  const links = linkHrefs.length === 0
    ? { status: 'warning', message: 'אין קישורים בתוכן' }
    : { status: 'good', message: `סה"כ קישורים: ${linkHrefs.length} (${internalCount} פנימיים, ${externalCount} חיצוניים)` };

  // ---- Readability ----------------------------------------------------------
  const paragraphTexts = ((content || '').match(/<p[^>]*>[\s\S]*?<\/p>/g) || [])
    .map(stripHtml)
    .filter(Boolean);
  const paragraphCount = paragraphTexts.length;
  const longParagraphs = paragraphTexts.filter(
    (p) => wordCount(p) > SEO_GUIDELINES.paragraphLength.max
  );
  const paragraphLength = paragraphCount === 0
    ? { status: 'pending', message: 'לא הוזן תוכן' }
    : longParagraphs.length > 0
      ? { status: 'warning', message: `${longParagraphs.length} פסקאות ארוכות מדי (מעל ${SEO_GUIDELINES.paragraphLength.max} מילים) — פצלי אותן` }
      : { status: 'good', message: 'אורך הפסקאות טוב לקריאות' };

  const sentences = plainText.split(/[.!?]+/).map((s) => s.trim()).filter(Boolean);
  const longSentences = sentences.filter(
    (s) => wordCount(s) > SEO_GUIDELINES.sentenceLength.max
  );
  const sentenceLength = sentences.length === 0
    ? { status: 'pending', message: 'לא הוזן תוכן' }
    : longSentences.length > sentences.length * 0.2
      ? { status: 'warning', message: `יותר מדי משפטים ארוכים (${longSentences.length}/${sentences.length}) — קצרי מתחת ל-${SEO_GUIDELINES.sentenceLength.max} מילים` }
      : { status: 'good', message: 'אורך המשפטים טוב לקריאות' };

  // ---- Media -----------------------------------------------------------------
  const imagesCount = ((content || '').match(/<img/g) || []).length;
  const hasImages = imagesCount > 0;
  const imagesWithAlt = ((content || '').match(/alt="[^"]+"/g) || []).length;
  const allImagesHaveAlt = imagesCount === 0 || imagesWithAlt >= imagesCount;

  const images = image
    ? { status: 'good', message: 'תמונה ראשית קיימת' }
    : { status: 'warning', message: 'חסרה תמונה ראשית' };
  const imageAlt = hasImages && !allImagesHaveAlt
    ? { status: 'warning', message: `לא לכל התמונות בתוכן יש טקסט חלופי (${imagesWithAlt}/${imagesCount})` }
    : hasImages
      ? { status: 'good', message: 'כל התמונות כוללות טקסט חלופי' }
      : { status: 'neutral', message: 'אין תמונות בתוכן' };
  const socialImageStatus = socialImage && !isImageUrl(socialImage)
    ? { status: 'bad', message: 'בשדה התמונה לרשתות יש טקסט ולא קישור לתמונה' }
    : isImageUrl(socialImage)
      ? { status: 'good', message: 'תמונה לרשתות חברתיות קיימת' }
      : ogImage
        ? { status: 'good', message: 'בשיתוף תוצג התמונה הראשית' }
        : { status: 'warning', message: 'חסרה תמונה לרשתות חברתיות' };

  // ---- Scores ---------------------------------------------------------------
  // Density is a weak signal (Google: no ideal density), so it weighs 15 only
  let keywordScore = 0;
  if (keywordInTitle) keywordScore += 25;
  if (keywordInDescription) keywordScore += 15;
  if (keywordInContent) keywordScore += 15;
  if (keywordInFirstParagraph) keywordScore += 20;
  if (urlSlugOptimal) keywordScore += 10;
  if (densityInRange) keywordScore += 15;
  // N/A slug check: rescale so the max stays reachable (90 → 100)
  if (!urlSlugApplicable) keywordScore = (keywordScore / 90) * 100;
  if (isStuffing) keywordScore -= 25; // active penalty, not just a warning
  keywordScore = Math.round(Math.max(0, Math.min(100, keywordScore)));

  // No bonus for an "optimal" length: Google has no preferred word count.
  // Only content below the minimum loses points.
  let contentScore = 0;
  if (totalWords >= SEO_GUIDELINES.content.min) contentScore += 15;
  if (totalHeadings >= SEO_GUIDELINES.headings.min && headingHierarchyOk) contentScore += 15;
  if (h1Count === 0) contentScore += 10;
  if (hasImages) contentScore += 15;
  if (allImagesHaveAlt) contentScore += 15;
  if (internalCount >= SEO_GUIDELINES.internalLinks.min) contentScore += 20;
  if (paragraphCount >= 3) contentScore += 10;
  // "No H1" / "all alt" pass trivially on an empty body
  contentScore = totalWords === 0 ? 0 : Math.min(100, contentScore);

  // AIO: what answer engines extract and cite (Bing AI-answers guidance,
  // GEO paper KDD 2024). See docs/SEO-AIO-Scoring.md for sources.
  const hasSource = externalCount >= SEO_GUIDELINES.externalLinks.min;
  let aioScore = 0;
  if (directAnswerOk) aioScore += 25;
  if (numberFacts >= factsMin) aioScore += 20;
  else if (numberFacts > 0) aioScore += 10;
  if (hasQuestions) aioScore += 15;
  if (hasList) aioScore += 15;
  if (hasSource) aioScore += 15;
  if (hasQuote) aioScore += 10;
  aioScore = Math.min(100, aioScore);

  let metadataScore = 0;
  if (seoTitleLength.status === 'good') metadataScore += 20;
  else if (seoTitleLength.status === 'ok') metadataScore += 15;
  if (descriptionLength.status === 'good') metadataScore += 20;
  else if (descriptionLength.status === 'ok') metadataScore += 15;
  if (slug) metadataScore += 20;
  if (image) metadataScore += 20;
  if (ogImage) metadataScore += 20;
  metadataScore = Math.min(100, metadataScore);

  let uxScore = 0;
  if (summaryLength.status === 'good' || summaryLength.status === 'ok') uxScore += 30;
  if (sentences.length > 0 && longSentences.length <= sentences.length * 0.1) uxScore += 25;
  if (paragraphCount >= 5) uxScore += 20;
  if (paragraphCount > 0 && longParagraphs.length === 0) uxScore += 25;
  uxScore = Math.min(100, uxScore);

  const overall = Math.round(
    keywordScore * SCORE_WEIGHTS.keyword +
    contentScore * SCORE_WEIGHTS.content +
    metadataScore * SCORE_WEIGHTS.metadata +
    uxScore * SCORE_WEIGHTS.ux +
    aioScore * SCORE_WEIGHTS.aio
  );

  // ---- Prioritized recommendations (impact = sub-points × category weight) ----
  const candidates = [
    { failed: isStuffing, status: 'bad', message: keywordStuffing.message, points: 25, area: 'keyword' },
    { failed: Boolean(focusKeyword) && !densityInRange && !isStuffing, status: 'warning', message: keywordDensityStatus.message, points: 15, area: 'keyword' },
    { failed: contentLength.status === 'bad', status: 'bad', message: `התוכן קצר מדי — הרחיבי לפחות ל-${SEO_GUIDELINES.content.min} מילים`, points: 15, area: 'content' },
    { failed: Boolean(focusKeyword) && !keywordInTitle, status: 'bad', message: 'הוסיפי את מילת המפתח לכותרת ה-SEO (או לכותרת הפוסט)', points: 25, area: 'keyword' },
    { failed: descriptionLength.status === 'bad' || descriptionLength.status === 'pending', status: 'warning', message: `כתבי Meta Description באורך ${SEO_GUIDELINES.metaDescription.min}-${SEO_GUIDELINES.metaDescription.max} תווים`, points: 20, area: 'metadata' },
    { failed: descriptionLength.status === 'warning', status: 'warning', message: descriptionLength.message ? `Meta Description ${descriptionLength.message}` : `קצרי את ה-Meta Description מתחת ל-${SEO_GUIDELINES.metaDescription.max} תווים`, points: 20, area: 'metadata' },
    { failed: !image, status: 'warning', message: 'הוסיפי תמונה ראשית לפוסט', points: 20, area: 'metadata' },
    { failed: !ogImage || (Boolean(socialImage) && !isImageUrl(socialImage)), status: socialImageStatus.status, message: socialImageStatus.message, points: 20, area: 'metadata' },
    { failed: fpWords > 0 && !directAnswerOk, status: 'warning', message: directAnswer.message, points: 25, area: 'aio' },
    { failed: plainText && numberFacts < factsMin, status: 'warning', message: specifics.message, points: 20, area: 'aio' },
    { failed: Boolean(plainText) && !hasQuestions, status: 'warning', message: questionHeadings.message, points: 15, area: 'aio' },
    { failed: plainText && !hasSource, status: 'warning', message: 'הוסיפי קישור למקור חיצוני אמין — מנועי AI מעדיפים תוכן עם מקורות', points: 15, area: 'aio' },
    { failed: plainText && !hasQuote, status: 'info', message: quotation.message, points: 10, area: 'aio' },
    { failed: h1Count > 0, status: 'bad', message: h1InContent.message, points: 10, area: 'content' },
    { failed: Boolean(focusKeyword) && !keywordInFirstParagraph, status: 'bad', message: 'שלבי את מילת המפתח בפסקה הראשונה', points: 20, area: 'keyword' },
    { failed: Boolean(focusKeyword) && !keywordInDescription, status: 'warning', message: 'שלבי את מילת המפתח ב-Meta Description', points: 15, area: 'keyword' },
    { failed: totalHeadings < SEO_GUIDELINES.headings.min, status: 'warning', message: `הוסיפי כותרות משנה (H2) לחלוקת התוכן — יש ${totalHeadings}, מומלץ ${SEO_GUIDELINES.headings.min}+`, points: 15, area: 'content' },
    { failed: !hasList, status: 'warning', message: lists.message, points: 15, area: 'aio' },
    { failed: internalCount < SEO_GUIDELINES.internalLinks.min, status: 'warning', message: internalLinks.message, points: 20, area: 'content' },
    { failed: hasImages && !allImagesHaveAlt, status: 'warning', message: imageAlt.message, points: 15, area: 'content' },
    { failed: paragraphCount > 0 && longParagraphs.length > 0, status: 'warning', message: paragraphLength.message, points: 25, area: 'ux' },
  ].map((c) => ({ ...c, impact: c.points * SCORE_WEIGHTS[c.area] }));

  const recommendations = candidates
    .filter((c) => c.failed)
    .sort((a, b) => b.impact - a.impact)
    .slice(0, 5)
    .map(({ status, message }) => ({ status, message }));

  const analysis = {
    keywordDensity,
    keywordDensityStatus,
    keywordStuffing,
    keywordInTitle,
    keywordInDescription,
    keywordInContent,
    keywordInFirstParagraph,
    urlSlugOptimal,
    titleLength,
    seoTitleLength,
    descriptionLength,
    contentLength,
    summaryLength,
    focusKeywordCount,
    headings,
    h1InContent,
    questionHeadings,
    directAnswer,
    lists,
    specifics,
    quotation,
    emDashes,
    images,
    imageAlt,
    links,
    internalLinks,
    externalLinks,
    sentenceLength,
    paragraphLength,
    socialImage: socialImageStatus,
    mobileOptimization: { status: 'info', message: 'יש לבדוק תאימות למובייל ומהירות טעינה' },
  };

  return {
    analysis,
    scores: {
      overall,
      keyword: keywordScore,
      content: contentScore,
      metadata: metadataScore,
      ux: uxScore,
      aio: aioScore,
    },
    recommendations,
  };
}
