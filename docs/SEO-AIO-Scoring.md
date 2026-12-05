# SEO & AIO Scoring — Source of Truth

**Purpose:** Definitive reference for the blog post SEO/AIO scoring engine.  
**If you change scoring rules, update this file and `utils/seoScore.js` together.**

---

## Architecture Overview

```
Components/AddPostForm/index.js   ← UI only (sidebar, indicators, score widget)
        │
        │  analyzePost(formData) on every formData change
        ▼
utils/seoScore.js               ← ALL scoring logic lives here (single source of truth)
```

| Concern | Location | Notes |
|---------|----------|-------|
| **Scoring / grading** | `utils/seoScore.js` | Client-side, free, real-time |
| **SEO field generation** | `server/BL/geminiService.js` via `POST /api/generate-seo` | Gemini API; does **not** compute the score |
| **Rate limit (Gemini)** | `app/api/generate-seo/route.js` | 5 req / IP / minute + admin auth |

The score is **not** AI-generated. Gemini only fills fields (`seoTitle`, `metaDescription`, `slug`, etc.). The numeric score and Hebrew directives are computed locally.

---

## Public API

### `analyzePost(formData)`

**Input:** subset of post form fields:

| Field | Used for |
|-------|----------|
| `title` | Length, keyword placement |
| `seoTitle` | Length (falls back to `title`) |
| `metaDescription` | Length, keyword, stuffing |
| `content` | HTML body (Quill output) |
| `summary` | Length (UX score) |
| `focusKeyword` | All keyword checks |
| `slug` | URL keyword check |
| `image` | Featured image (metadata) |
| `socialImage` | OG image (metadata) |

**Output:**

```js
{
  analysis: { /* per-check status + message objects */ },
  scores: { overall, keyword, content, metadata, ux },  // each 0–100
  recommendations: [ /* top 5 failed checks by impact */ ]
}
```

### `SEO_GUIDELINES`

Exported constant in `utils/seoScore.js`. **Change thresholds here first**, then update this doc.

```js
title:            { min: 30,  max: 70,  optimal: 55 }   // characters
seoTitle:         { min: 30,  max: 70,  optimal: 55 }   // characters
metaDescription:  { min: 120, max: 155, optimal: 145 }  // characters
content:          { min: 300, max: null, optimal: 900 }  // words
summary:          { min: 100, max: 155, optimal: 130 }   // characters
focusKeyword:     { min: 1,   max: 4,   optimal: 2 }    // words
headings:         { min: 2,   max: null, optimal: 4 }   // H2 + H3 count
internalLinks:    { min: 2,   max: null, optimal: 4 }
externalLinks:      { min: 1,   max: null, optimal: 2 }
paragraphLength:  { max: 150 }                            // words per <p>
sentenceLength:   { max: 25 }                             // words per sentence
keywordDensity:   { min: 0.5, max: 3.0, optimal: 1.5 }   // percent
directAnswer:     { minWords: 40, maxWords: 120 }         // opening paragraph
```

---

## Text Processing Rules

### HTML stripping (`stripHtml`)

1. Replace all HTML tags with a space (prevents word fusion at tag boundaries).
2. Replace common entities (`&nbsp;`, `&amp;`, etc.) with space.
3. Collapse whitespace.

Used for: word counts, keyword density, readability, first-paragraph extraction.

### Word count

Split on whitespace; filter empty tokens. Applied to plain text after stripping.

### Length status (`lengthStatus`)

For each measured field:

| Condition | Status | UI color class |
|-----------|--------|----------------|
| Empty | `pending` | gray |
| Below `min` | `bad` | red |
| Above `max` | `warning` | yellow |
| Within ±10% of `optimal` | `good` | green |
| Between min/max but not optimal band | `ok` | light green |

**Word-count fields:** `content`, `focusKeyword`  
**Character-count fields:** everything else

### First paragraph extraction

1. Find all `<p>...</p>` blocks in order.
2. Return text of the **first non-empty** block (skips Quill artifacts like `<p><br></p>`).
3. Fallback: first 60 words of stripped full content.

Used for: keyword-in-first-paragraph, direct-answer (AIO) check.

---

## Hebrew Keyword Matching

JavaScript `\b` word boundaries **do not work** for Hebrew (Hebrew letters are not `\w`). The engine uses Unicode lookarounds instead.

### `countKeyword(text, keyword)`

Regex pattern (simplified):

```
(?<![\p{L}\p{N}])[ובלמשכה]{0,2}{keyword}(?![\p{L}\p{N}])
```

- Keyword is regex-escaped.
- Optional Hebrew prefixes (ו/ב/ל/מ/ש/כ/ה) before the keyword still count as a match.  
  Example: keyword `עוגת בנטו` matches `לעוגת בנטו`.
- Fallback on engines without lookbehind: naive substring count.

### `includesKeyword(text, keyword)`

Case-insensitive substring check. Used for title, meta description, first paragraph presence (not density).

### Keyword density formula

```
density = (keywordOccurrences / totalWords) * 100
```

- `keywordOccurrences` = `countKeyword(plainText, focusKeyword)`
- `totalWords` = word count of stripped content
- Optimal range: **0.5% – 3.0%**

**Note:** Multi-word keywords use the same density math as single words (industry-standard; may slightly understate density for long phrases).

---

## Per-Check Reference

Each check returns `{ status, message }` unless noted as boolean.

### Keywords

| Check | Pass condition | Fail message (Hebrew) |
|-------|----------------|---------------------|
| Keyword in title | `includesKeyword(getPostSeoTitle(post), focusKeyword)` — the rendered `<title>` (`seoTitle`, else `title` + `BLOG_TITLE_SUFFIX`) | הוסיפי את מילת המפתח לכותרת ה-SEO |
| Keyword in meta description | `includesKeyword(metaDescription, focusKeyword)` | שלבי את מילת המפתח ב-Meta Description |
| Keyword in content | `countKeyword > 0` or substring in plain text | מילת המפתח לא נמצאה בתוכן |
| Keyword in first paragraph | keyword in `firstParagraphText(content)` | שלבי את מילת המפתח בפסקה הראשונה |
| Keyword in slug | decoded slug contains keyword with spaces → hyphens. **N/A (`null`)** when the keyword is Hebrew and the slug has no Hebrew; the keyword sub-score is then rescaled (÷90×100) | הוסף את מילת המפתח ל-URL |
| Density in range | 0.5% ≤ density ≤ 3.0% | נמוכה/גבוהה מדי + percentage |
| **Keyword stuffing** | NOT (density > 3% OR keyword ≥2× in title OR ≥2× in meta) | זוהתה דחיסת מילות מפתח |

Stuffing is the only check that **actively deducts points** from the keyword sub-score (−25).

### Structure (HTML in Quill content)

| Check | Pass condition |
|-------|----------------|
| Headings (H2/H3) | `h2Count + h3Count >= 2` AND valid hierarchy |
| Heading hierarchy | NOT (`h3Count > 0` AND `h2Count === 0`) |
| No H1 in content | `h1Count === 0` — post title is the page `<h1>` |
| Question headings | Bonus/info only: any H2/H3 text contains `?` |

Quill toolbar allows H1/H2/H3. **Admins should use H2/H3 only** in body content.

### AIO (AI answer engines: ChatGPT, Perplexity, Gemini, AI Overviews)

Shown in its own sidebar group ("מנועי AI (AIO)") and scored as the `aio` sub-score.

| Check | Pass condition | Source |
|-------|----------------|--------|
| **Direct answer** | First paragraph: 40–120 words AND (no keyword set OR keyword present) | Bing: short answers that make sense out of context |
| **Numeric facts** | ≥ 3 numbers in plain text (quantities, times, temperatures, prices) | GEO paper: statistics addition; Bing: anchor claims in specifics |
| **Questions** | Any H2/H3 contains `?`, OR the post has ≥ 2 complete FAQ items (`formData.faq`) | Bing: direct questions with short answers |
| **Lists / tables** | `<ul>`, `<ol>` or `<table>` | Bing: lists and comparison tables |
| **External source** | ≥ 1 external link | GEO paper: cite sources |
| **Quotation** | `<blockquote>`, or curly-quoted text (`“…”`, `«…»`) of ≥ 3 words. Straight quotes are ignored (Hebrew acronyms like צה"ל) | GEO paper: quotation addition (strongest single method) |
| Em dashes | Info only: more than max(2, words/150) `—` | Bing: avoid overused em dashes |

### FAQ section (spec: `docs/specs/blog-faq.md`)

| Concern | Location |
|---------|----------|
| Item shape, normalize, `FAQPage` builder | `utils/faq.js` |
| Display (`open` in blog, `collapsed` in landing pages) | `Components/FaqSection` |
| Editor (blog + landing pages) | `Components/FaqEditor` (parts from `Components/LandingPageForm/parts.jsx`) |
| Stored on post | `postModel.faq.items`; empty drafts dropped on write (`server/functions/postWrite.js`) |
| JSON-LD | `app/blog/[slug]/page.jsx`, `Components/LandingPageView` |
| AI proposal | `generatePostSEO` returns `faq.items`; rules in `getPostFaqRulesBlock()` (answers only from post content). Fills the editor only when it is empty |

**What the sources say not to do** (and the score therefore does not reward): optimal word count, keyword density targets, splitting content into tiny chunks (Google), llms.txt (Google: not needed; no major engine states it uses it).

### Sources (read 2026-12-05)

- Google, *Optimizing your website for generative AI features on Google Search* — developers.google.com/search/docs/appearance/ai-features. No special AI optimization; no ideal length; no need to chunk; structured data must match visible content.
- Google, *Changes to HowTo and FAQ rich results* (Aug 2023) — FAQ rich results only for well-known government and health sites.
- Google, *Creating helpful, reliable, people-first content* — no preferred word count; clear bylines.
- Microsoft Bing, *Optimizing your content for inclusion in AI search answers* (Oct 2025, about.ads.microsoft.com).
- Aggarwal et al., *GEO: Generative Engine Optimization*, KDD 2024 (arXiv 2311.09735). Quotations ≈ +40%, statistics ≈ +33%, cite sources ≈ +28%, keyword stuffing ≈ −9% visibility. Limits: two engines, LLM-rewritten text.
- OpenAI (OAI-SearchBot) and Perplexity (PerplexityBot) crawler docs: `app/robots.js` already allows both.

### Links

Parsed from `<a href="...">` in content:

| Type | Classification |
|------|----------------|
| Internal | `href` starts with `/` OR contains `ayacakes.biz` |
| External | everything else |

Minimums: **2 internal**, **1 external** (external is `info` if missing, not hard fail).

### Readability

| Check | Pass condition |
|-------|----------------|
| Sentence length | ≤20% of sentences exceed 25 words |
| Paragraph length | No `<p>` block exceeds 150 words |
| Paragraph count | ≥3 paragraphs helps content score; ≥5 helps UX score |

Sentence split: `.`, `!`, `?`

### Media

| Check | Field | Pass condition |
|-------|-------|----------------|
| Featured image | `formData.image` | non-empty URL |
| Social / OG image | `getPostSocialImage(post)` | a URL in `socialImage`, else the featured image (same fallback as the page). Text that is not a URL → `bad` |
| In-content images | HTML `<img>` | optional; alt text checked if present |
| Alt text | in-content images | every `<img>` has non-empty `alt="..."` |

### Mobile optimization

Static reminder only (`status: info`). Not measured. Message: יש לבדוק תאימות למובייל ומהירות טעינה.

---

## Scoring Model

Five sub-scores (each capped 0–100), combined into **overall** with `SCORE_WEIGHTS`:

```
overall = round(keyword × 0.20 + content × 0.25 + metadata × 0.20 + ux × 0.15 + aio × 0.20)
```

UI thresholds (same as before upgrade):

| Overall | Color |
|---------|-------|
| ≥ 80 | green (`good`) |
| ≥ 50 | yellow (`ok`) |
| < 50 | red (`bad`) |

### Keyword sub-score (max 100)

| Signal | Points |
|--------|--------|
| Keyword in rendered title | +25 |
| Keyword in meta description | +15 |
| Keyword in content | +15 |
| Keyword in first paragraph | +20 |
| Keyword in slug (N/A → rescaled ÷90×100) | +10 |
| Density in range (0.5–3%) | +15 (weak signal: Google has no ideal density) |
| **Keyword stuffing detected** | **−25** |

Final: `clamp(0, 100)`, rounded.

### Content sub-score (max 100)

| Signal | Points |
|--------|--------|
| Content ≥ 300 words (no "optimal" bonus) | +15 |
| Headings ≥ min AND hierarchy OK | +15 |
| No H1 in content | +10 |
| Has in-content images | +15 |
| All in-content images have alt | +15 |
| Internal links ≥ 2 | +20 |
| Paragraph count ≥ 3 | +10 |

Final: `min(100)`; `0` when the body is empty.

### AIO sub-score (max 100)

| Signal | Points |
|--------|--------|
| Direct answer OK | +25 |
| ≥ 3 numeric facts (1–2 → +10) | +20 |
| Question heading | +15 |
| List or table | +15 |
| External source link | +15 |
| Quotation | +10 |

Final: `min(100)`.

### Metadata sub-score (max 100)

| Signal | Points |
|--------|--------|
| Rendered `<title>` length `good` | +20 |
| Rendered `<title>` length `ok` | +15 |
| Meta description `good` | +20 |
| Meta description `ok` | +15 |
| Slug present | +20 |
| Featured image present | +20 |
| OG image resolvable (social or featured) | +20 |

Final: `min(100)`.

### UX sub-score (max 100)

| Signal | Points |
|--------|--------|
| Summary length `good` or `ok` | +30 |
| ≤10% long sentences (>25 words) | +25 |
| Paragraph count ≥ 5 | +20 |
| No paragraphs over 150 words | +25 |

Final: `min(100)`.

---

## Recommendations ("מה לתקן קודם")

When checks fail, candidates are ranked by **estimated impact on overall score**:

```
impact = subScorePoints × categoryWeight
```

Each candidate declares `points` and `area`; impact is computed as `points × SCORE_WEIGHTS[area]`, so it follows the weights automatically.

Example: stuffing penalty = 25 pts × 0.20 keyword weight = **5 impact**.

Top **5** failing checks are returned as `recommendations[]` and rendered at the top of the ניתוח SEO panel in `AddPostForm`.

To change recommendation priority, edit `points` / `area` in the `candidates` array in `analyzePost()` (`utils/seoScore.js`).

---

## UI Integration (`Components/AddPostForm/index.js`)

### When analysis runs

```js
useEffect(() => {
  analyzeSEO();
}, [formData, analyzeSEO]);
```

Every keystroke / Quill change re-runs scoring (client-only, no debounce).

### State mapping

| State | Source |
|-------|--------|
| `seoAnalysis` | `result.analysis` |
| `seoScores` | `result.scores` |
| `seoRecommendations` | `result.recommendations` |

### Indicator statuses → CSS

`SeoStatusIndicator` maps status to icon + `styles[status]`:

`good` | `ok` | `bad` | `warning` | `pending` | `info` | `neutral`

Do not rename statuses without updating SCSS in `Components/AddPostForm/style.module.scss`.

### Sidebar sections using analysis

1. **מה לתקן קודם** — `seoRecommendations` (top 5)
2. **מילות מפתח** — boolean checks + density + stuffing
3. **מבנה התוכן** — length, headings, H1, direct answer, lists, links, readability
4. **מדיה** — featured, alt, social
5. **התאמה למובייל** — static info
6. **Score breakdown** — four sub-scores

Per-field indicators (title, summary, content, meta description) also read from `seoAnalysis.*Length`.

---

## Gemini AI Generation (separate from scoring)

Files:
- `server/BL/geminiService.js` — API calls
- `server/BL/context/business.md` — עסק, קהל יעד, איסורים (נערך ידנית)
- `server/BL/context/writingStyle.md` — טון, סגנון ניסוח, דוגמאות (נערך ידנית)
- `server/BL/context/loadContext.js` — מייבא את קבצי ה-MD כ-string ב-build (חשוב ל-Vercel; לא קורא מ-disk)

- `server/BL/seoPromptRules.js` — SEO/AIO checklist for full-blog prompts
- `app/api/generate-seo/route.js` — admin API

| Setting | SEO fields (`post`) | Full blog (`post-full`) |
|---------|---------------------|-------------------------|
| Model | `GEMINI_MODEL` env or `gemini-3.5-flash` | same |
| `responseMimeType` | `application/json` | `application/json` |
| `temperature` | 0.4 | 0.5 |
| `maxOutputTokens` | 2048 | 8192 |
| Rate limit | 5 req / IP / minute | 2 req / IP / minute |
| Vercel `maxDuration` | 60s (shared route) | 60s — required (2 Gemini calls) |

### API types (`POST /api/generate-seo`)

| `type` | Purpose | Required input |
|--------|---------|----------------|
| `post` | SEO fields from existing content | `title`, `summary`, `content`, `author` |
| `post-full` | Full new blog post | `topic`, optional `userKeywords`, `userNotes`, `author` |
| `product` | Product SEO fields | product data |
| `slug` | English slug from title | `title` |

Full blog output fills title, summary, content (HTML), all SEO keyword fields, slug, CTA. **No links or images** in generated HTML — admin adds manually.

Generation runs in **two steps**: (1) blog content HTML, (2) SEO fields from that content — avoids truncated JSON on long posts.

Generated fields populate the form; **scoring runs client-side** via `analyzePost()` after fill. AI does not compute the numeric score.

**Do not** move scoring into Gemini — it adds latency, cost, and non-deterministic grades.

Override model via `.env`: `GEMINI_MODEL=gemini-3.5-flash`

---

## How to Change Rules Safely

1. Edit `SEO_GUIDELINES` and/or scoring blocks in `utils/seoScore.js`.
2. Update this document to match.
3. Verify in admin: `/admin/posts/new` or edit an existing post.
4. Confirm:
   - Sub-scores still 0–100
   - Overall widget color thresholds still make sense
   - Recommendation order reflects your intent
5. Run `npm run build` (no server changes needed for scoring-only edits).

### Common change examples

| Goal | What to edit |
|------|--------------|
| Require longer posts | `SEO_GUIDELINES.content.min` |
| Stricter meta description | `SEO_GUIDELINES.metaDescription.max` |
| More keyword weight in overall | Increase `0.25` keyword multiplier in overall formula |
| New check (e.g. FAQ block) | Add detection in `analyzePost`, add points to a sub-score, add to `candidates` for recommendations, add UI row in `AddPostForm` |
| Softer stuffing penalty | Change `keywordScore -= 25` |

---

## Known Limitations

1. **Hebrew density for multi-word keywords** — counted as occurrences / total words, not per-phrase industry TF-IDF.
2. **Link detection** — only double-quoted `href="..."`; single quotes not parsed.
3. **Alt text** — counts `alt="..."` presence, not quality or keyword relevance.
4. **Mobile / CWV** — not measured in editor; site-level concern (see `docs/Critical-Rules.md`).
5. **No debounce** — large posts re-score on every formData change (acceptable for admin use).
6. **Product posts** — this engine is **blog-only**; product SEO uses Gemini generation without this score UI.

---

## Related Files

| File | Role |
|------|------|
| `utils/seoScore.js` | Scoring engine (edit here) |
| `Components/AddPostForm/index.js` | Admin UI consumer |
| `Components/AddPostForm/style.module.scss` | Indicator / score widget styles |
| `server/BL/geminiService.js` | AI field generation |
| `app/api/generate-seo/route.js` | API + rate limit |
| `docs/Critical-Rules.md` | Site-wide SEO/architecture rules |

---

*Last synced with codebase: SEO/AIO scoring upgrade (utils/seoScore.js).*
