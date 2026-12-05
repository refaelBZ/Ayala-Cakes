# Spec (draft): FAQ section in blog posts

**Status:** draft, waiting for owner approval. No code yet.

## Why

AI answer engines lift short question-and-answer pairs straight into their answers.
Microsoft Bing's AI-answers guidance (Oct 2025) recommends direct questions with
short answers, FAQ schema, and **not** hiding answers in tabs or expandable menus.
Google shows FAQ rich results only for government and health sites since Aug 2023,
so the gain on Google is the visible content, not a rich result.
Sources: `docs/SEO-AIO-Scoring.md` → "Sources".

## What the reader sees

At the end of the post body, before the CTA: an H2 "שאלות נפוצות", then each
question as an H3 with its answer below it. 3–6 questions.

## What the admin does

In `AddPostForm`: a "שאלות נפוצות" section where she can add, edit, reorder and
remove items (question + answer). The AI post generator also proposes FAQ items,
which she can edit.

## Data

`post.faq.items[]`, the same shape landing pages already use:
`{ question, blocks: [{ type: 'paragraph', text } | { type: 'list', items }] }`.
One shape lets the editor and the display be shared components.

## Structured data

`FAQPage` JSON-LD built from the same items, only when there are items.
Text in the markup must match the visible text (Google rule).

## Score

A post with ≥ 2 FAQ items passes "question headings" in the AIO sub-score.

## Reuse

- Editor: extract the FAQ item editor from `LandingPageForm` into a shared component, used by both forms.
- Display: extract the FAQ block from `WorkshopLanding` into a shared component.

## Open questions

1. **Accordion or open?** Landing pages show FAQ in `<details>` (closed accordion).
   Bing advises against hiding answers in expandable menus. Options:
   a. Blog: always open (H3 + answer); landing pages stay as they are.
   b. One shared component with an `open`/`collapsed` variant.
   c. Change landing pages to open too.
2. **Landing pages JSON-LD:** add `FAQPage` to landing pages too, in the same work?
3. **AI generation:** Gemini does not return FAQ today (the `faqSection` handling is an
   unfinished TODO). Add FAQ to the full-post and SEO-fields prompts?
4. **Products:** `AddProductForm` has the same FAQ TODO. Out of scope for now?
