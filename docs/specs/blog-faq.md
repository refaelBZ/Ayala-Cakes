# Spec: FAQ section in blog posts

**Status:** approved 2026-12-05.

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

## Decisions (owner, 2026-12-05)

1. **One shared FAQ component with two variants:** `open` (blog: H3 + visible answer)
   and `collapsed` (landing pages: `<details>` accordion, as today).
2. **`FAQPage` JSON-LD on landing pages too**, from one shared schema builder.
3. **Gemini proposes FAQ items** for the admin to edit. Answers come only from the
   post content: no prices, hours or facts that are not in the post.
4. **Products:** out of scope for now.
