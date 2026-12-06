# Ayala Cakes | Design System Specification

**Version 1.0 · December 6, 2026**  
**Status:** Consolidated approved design decisions, ready for redesign implementation.  
**Scope:** The Ayala Cakes website, desktop and mobile, including the home, product, workshop, and landing pages.

This specification is the design source of truth for implementation. It consolidates the final decisions and supersedes conflicting historical guidance. Interim decisions and unresolved items are isolated in Appendix A and do not constitute final implementation approval. Design approval is not accessibility certification or evidence that changes have been deployed.

## 1. Brand identity and design direction

**Soft Boutique Minimalism.**

- Warm, personal, joyful, professional, and refined; clean but not sterile, feminine but not childish, premium yet approachable.
- Cakes and workshops are the focal points. Prioritize authentic photography over decoration.
- Preserve the visual language of the original home page (not Home V2): boxed layouts, soft corner radii, clear section divisions, and comfortable spacing.
- Combine open white areas with enclosed colored surfaces and nested surfaces. Not every section needs a container.
- Apply semantic rules according to content purpose and the immediate background rather than inventing new rules for each component. Exceptions require justification.
- Maintain consistency across custom cakes, bento cakes, and workshops. The pastel palette creates room for experiential content without changing the brand identity.

## 2. Color palette

### 2.1 Seven brand and neutral colors

| Name | HEX | Role |
|---|---|---|
| White | `#FFFFFF` | Base, open areas, products, field and button fills according to background; content on dusty rose |
| Off-white | `#FAF9F9` | Secondary surfaces, product specifications, field fill on white, content and buttons on burgundy |
| Warm gray | `#F5F2F0` | Informational and secondary surfaces |
| Powder pink | `#F7E7E2` | Personal, emotional, and experiential surfaces; primary headings on burgundy |
| Dusty rose | `#986969` | Actions, accents, icons on light surfaces, interaction indicators, and secondary surfaces |
| Burgundy | `#6D3743` | Primary headings and inline links on light surfaces, depth, visual focal points, footer |
| Brown-gray | `#645656` | Regular and secondary text, subheadings, content on pastels, forms, and dividers on light surfaces |

The new dusty rose is the sole global dusty rose base color. Do not use the former `#AD8080` as a base or action color. The grays `#757575` and `#D1CFCF` have been removed from the palette. Do not add another brown-gray shade, including `#807171`. Gradient stops and supplementary palettes are defined separately; they are not additional base colors.

### 2.2 Guiding color proportions

| Color | Proportion |
|---|---:|
| White | 45% |
| Warm gray | 15% |
| Powder pink | 25% |
| Dusty rose | 5% |
| Burgundy | 10% |

These proportions guide visual balance rather than enforce pixel quotas. They need not be met on each individual page. Off-white and brown-gray serve their defined roles without separate quotas. Photography, shadows, thin lines, and text do not require separate numerical allocations. Pastels supplement rather than replace the brand palette.

### 2.3 Supplementary pastel palette

| Shade | Background | Headings, text, and icons |
|---|---|---|
| Cream | `#EFE6D7` | `#645656` |
| Sage | `#DCE5DB` | `#645656` |
| Lilac | `#E5DDE9` | `#645656` |
| Muted blue | `#DCE4E9` | `#645656` |

A muted, refined palette primarily intended for workshops, experiential areas, and selected modular layouts. Do not assign a different foreground color to each pastel. Powder pink belongs to the main palette and retains its own content rules. Buttons, dividers, and interaction indicators on pastels follow the light-background rules. Inline link colors on pastels have not been explicitly finalized; see Appendix A.

### 2.4 Approved semantic palette

| Meaning | Background | Text and icon | Contrast ratio |
|---|---|---|---:|
| Success | `#E5EEE4` | `#4B6E54` | 4.83:1 |
| Error | `#F5E1E1` | `#98464D` | 5.05:1 |
| Warning | `#F4EAD9` | `#806033` | 4.84:1 |
| Information | `#E4EBF0` | `#526C80` | 4.57:1 |

Use these colors only for their functional meanings, not as substitutes for brand colors or pastels. Do not rely on color alone to communicate a state; include appropriate text and/or an additional indicator.

## 3. Surface treatments and gradients

| Surface | Type | Color stops |
|---|---|---|
| Powder pink | Linear | `#FDF5F2` (moderate highlight) to `#F7E7E2` |
| Burgundy | Radial | `#84525D` (soft light) to `#6D3743` |
| Dusty rose | Linear | `#996A6A` to `#986969` |

- Dusty rose: gradient B is finally approved for Filled buttons on light backgrounds, dusty rose surfaces, and the visually selected Selected-state variant. Use pure white foreground content.
- Highlight shades are reserved for gradients and do not change the base palette. Do not restore superseded gradients.
- A diagonal linear direction from top left to bottom right was illustrated. Exact angle and light position are not mandatory. Maintain a subtle surface treatment rather than a dramatic transition.
- Do not add permanent strokes to background surfaces. Preserve existing shadows.
- Input fields use flat fills without gradients. Preserve product cards as they are.

## 4. Surface combinations and composition

### 4.1 Surface roles

White, warm gray, and powder pink create space for content. Dusty rose provides accents, actions, and secondary surfaces. Burgundy provides depth, hierarchy, and visual focal points. Off-white is a secondary surface.

### 4.2 Final surface combination matrix

Rows represent outer backgrounds; columns represent inner surfaces. This matrix does not apply to text, buttons, form fields, or dividers, which have their own rules.

| Outer background / inner surface | White | Warm gray | Powder pink | Dusty rose | Burgundy | Off-white |
|---|---|---|---|---|---|---|
| White | No | Secondary | Reserve¹ | No | Reserve¹ | Reserve² |
| Warm gray | Core | No | No | Secondary | Core | Secondary |
| Powder pink | Core | No | No | Secondary | Reserve¹ | Reserve² |
| Dusty rose | No | Core | Reserve² | No | Reserve² | Secondary |
| Burgundy | No | No | No | Reserve² | No | Secondary |
| Off-white | No | No | Occasional | No | Secondary | No |

**Classification:** 4 core combinations (defaults), 7 secondary combinations (limited variety), 1 occasional combination, 8 reserve combinations, and 16 rejected combinations. Not every combination should be used on a single page. "No" means rejected for general surfaces in the redesign, not prohibited for functional components governed by separate rules.

¹ Available for occasional use according to composition, but rejected specifically for benefit cards: powder pink on white, burgundy on white, and burgundy on powder pink.

² Available for careful evaluation in full-page context: off-white on white, off-white on powder pink, dusty rose on burgundy, powder pink on dusty rose, and burgundy on dusty rose. These are neither defaults nor universally prohibited.

The pastel palette is outside the original six-surface matrix. Evaluate its use according to content hierarchy and visual balance without establishing an additional matrix upfront.

### 4.3 Layout

- Open surfaces: for content needing space and focus, including products and photographs.
- Enclosed surfaces: for independent, promotional, or emotional sections.
- Nested surfaces: for related groups of items. Avoid unnecessary nesting.
- Bento Grid, inspired by Apple feature summaries: rounded squares and rectangles of varying sizes, used selectively. Not every page or component needs this layout.
- Use small spacing between related elements, medium spacing between groups within a surface, and large spacing between independent sections. Preserve existing proportions and consistent margins and alignment. No new mandatory pixel values have been established.
- Adapt layout to mobile without sacrificing content hierarchy. Exact widths, spacing, and scrolling rhythm will be determined in actual page designs.

## 5. Foreground colors by immediate background

| Role | White, off-white, warm gray, powder pink | Dusty rose (including gradient) | Burgundy (including gradient) | Supplementary pastels |
|---|---|---|---|---|
| Primary heading | Burgundy | White | Powder pink | Brown-gray |
| Subheading | Brown-gray | White | Off-white | Brown-gray |
| Body text | Brown-gray | White | Off-white | Brown-gray |
| Secondary text | Brown-gray | White | Off-white | Brown-gray |
| Icons | Dusty rose | White | Off-white | Brown-gray |
| Inline links | Burgundy | White | Off-white | Not explicitly finalized |

- All specified foreground colors use full opacity. Establish hierarchy through size, weight, and spacing rather than additional gray shades.
- Prefer concise, limited content on dusty rose, consistent with its role as a secondary surface. For substantial content, use an appropriate inner surface.
- Button rules are distinct from inline-link rules.

## 6. Buttons

Three variants: Filled for primary actions, Outline for secondary actions, and Text for tertiary actions. Apply rules according to the immediate background.

| Background | Filled | Outline | Text |
|---|---|---|---|
| White | Dusty rose gradient, white text | White fill, dusty rose border and text | Dusty rose, no fill |
| Off-white | Same | Same | Burgundy, no fill |
| Warm gray | Same | Same | Burgundy, no fill |
| Powder pink / gradient | Same | Same | Burgundy, no fill |
| Four supplementary pastels | Same | Same | Burgundy, no fill |
| Dusty rose / gradient | White fill, burgundy text | Transparent, white border and text | White, no fill |
| Burgundy / gradient | Off-white fill, burgundy text | Transparent, off-white border and text | Off-white, no fill |

- Filled has no border in the default state; Text has no border. Outline on light backgrounds always uses a white fill, preserving the same dusty rose for text and border and sufficient text contrast against the fill.
- Preserve existing corner radii, shadows, and transitions. Do not add new lift or scaling effects.
- Preserving existing Hover behavior is conditional on accessibility. If removing the fill on Hover makes text insufficiently contrasted, adjust the foreground or retain a suitable fill. Evaluate the specific adaptation during implementation.

## 7. Forms and input fields

| Section background | Field fill | Default border |
|---|---|---|
| White | Off-white | Thin brown-gray |
| Off-white | White | Thin brown-gray |
| Warm gray | White | Thin brown-gray |
| Powder pink | White | Thin brown-gray |
| Burgundy | White | None |
| Dusty rose | No fields in the current design | Not applicable |
| Supplementary pastel | Fill not explicitly established | Light-background border rule |

- Placeholder and entered text: brown-gray `#645656` at full opacity, with no additional shade or transparency. The border also uses full opacity.
- Icons within fields: dusty rose `#986969`.
- Focus on light surfaces: thin dusty rose border. On dark surfaces: a light external indicator according to the Focus rules, with a gap when necessary.
- A 1px border was illustrated, not established as a mandatory token.
- Use flat fills without gradients. Never rely on placeholders as substitutes for labels. External label colors and field-specific error treatment have not been finalized; the semantic palette applies to error messages.

## 8. Dividers, borders, and depth

| Immediate background | Divider |
|---|---|
| All light backgrounds, including pastels | Brown-gray `#645656` |
| Dusty rose | White `#FFFFFF` |
| Burgundy | Off-white `#FAF9F9` |

Use thin lines only when meaningful separation is necessary; otherwise prefer spacing. The final decision is brown-gray on all light surfaces, superseding earlier warm-gray and dusty rose divider proposals. Do not use the removed light gray. Input and Outline button borders follow their dedicated rules.

- Background surfaces and sections are generally flat, without permanent strokes.
- Cards and buttons retain existing shadows for depth and hierarchy. Surfaces that already display borders on Hover preserve that behavior.
- Preserve existing radii and shadows. Do not introduce a new two-layer shadow system, lift effects, or rigid radius values.

### Existing source values to preserve (not new tokens)

| Component / source | Existing value |
|---|---|
| `app/mixins.scss`, shadow mixin | `0px 10px 20px rgba(87,43,43,0.1)` |
| Header | shadow mixin |
| Mobile menu | `0 4px 8px rgba(0,0,0,.1)` |
| OrderButton / ContactForm | `0 4px 8px rgba(0,0,0,.1)` |
| ProductItem / PostItem | `0 10px 20px rgba(0,0,0,.1)` |
| OrderButton | `transition: all .3s ease`; Hover removes shadow and fill, subject to contrast |
| Common radii | 20px for surfaces, 15px for buttons |

Preserve the actual existing values of each component rather than forcing all components to adopt these reference values.

## 9. Interaction states

| State | Approved rule |
|---|---|
| Hover | For components that already display an outline on Hover, use dusty rose on light backgrounds; on burgundy use off-white, and on dusty rose use white. Use a separated external indicator when needed. Preserve existing behavior and transitions subject to contrast. Buttons follow their dedicated rules. |
| Focus | Dusty rose on light backgrounds; off-white on burgundy; white on dusty rose. Ensure visible keyboard focus, using an external indicator with a gap when necessary. |
| Selected | Approved updated colors: dusty rose gradient B with pure white foreground. Final structure is pending; see Appendix A. |
| Disabled | Reduce opacity of the original component according to its colors and background, without a dedicated palette. |
| Success, error, warning, information | Use the approved semantic palette with an additional meaningful indicator where needed. |

- Selected: the latest color decision supersedes the original solid dusty rose/off-white combination. The structure (no border and an additional checkmark) remains interim; see Appendix A.
- Disabled: opacity 0.4 was an illustration only, not a mandatory value. Do not apply opacity reduction to placeholders or regular text.
- Motion: preserve existing subtle and functional animations and transitions, without bouncy or distracting effects.

## 10. Icons, photography, and cards

### Icons

Medium-weight line icons with rounded ends and corners on all backgrounds. Follow the foreground color table; use dusty rose within input fields. Do not treat the illustrated 2.2 stroke width as a mandatory token. The library, sizes, and occasional use of fills or circular wrappers will be determined as needed.

### Photography and media

Preserve existing image styling, including framing, cropping, aspect ratios, and radii. No new rule requires changes to images.

### Product cards

**Preserve existing cards in full:** structure, background, corner radii, shadows, and Hover behavior. The outer section surface may change. Apply global brand color changes through tokens rather than redesigning the cards. Evaluate necessary accessibility adjustments without disrupting the structure.

### Benefit and brand-value cards

- Preferred: white on warm gray.
- Good alternative: white on powder pink.
- Available alternatives: off-white on burgundy, warm gray on white.
- Do not use powder pink on white, burgundy on white, or burgundy on powder pink for benefit cards. This restriction is not a general prohibition for every website surface.
- Select the final combination for each section in the full-page design.

## 11. Typography

Retain the existing Rubik typeface until a replacement is explicitly approved. Do not implement a new font family yet. The desired character is soft, rounded, light, joyful, and boutique-like, with good Hebrew readability. Establish hierarchy through size, weight, and spacing, with at least two distinguishable weights, not extra gray shades.

The preferred alternative for further evaluation is detailed in Appendix A only. No new mandatory typographic dimensions have been established.

## 12. Decoration and patterns

Retain the following pattern library for use according to design needs, with no fixed placement or exclusive variant selected upfront. Prefer emotional and experiential areas; keep principal content and functional areas clean. Hearts and bows express experiences, love, celebration, and gifting without relying on direct cake illustrations. Patterns are not required on every page or surface.

### 12.1 Subtle line patterns

Two alternatives: hearts and dots; bows and dots. Transparent 80×70 tile, staggered repetition, motif scale 0.45, rotated 25 degrees to the left. Motifs were reduced by approximately 30% compared with the prior sketch. Illustrated defaults: burgundy on powder pink at 12% opacity, powder pink on burgundy at 10% opacity. Density can be adapted to the surface.

**Hearts and dots:**

```svg
<svg xmlns="http://www.w3.org/2000/svg" width="80" height="70" viewBox="0 0 80 70" color="#6D3743" opacity=".12">
<defs><g id="motif" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M0 12 C-28 -5 -12 -20 0 -9 C12 -20 28 -5 0 12Z"/></g></defs>
<use href="#motif" transform="translate(20 17.5) rotate(-25) scale(.45)"/>
<use href="#motif" transform="translate(60 52.5) rotate(-25) scale(.45)"/>
<g fill="currentColor"><circle cx="60" cy="17.5" r=".95"/><circle cx="20" cy="52.5" r=".95"/><circle cx="0" cy="35" r=".95"/><circle cx="40" cy="0" r=".95"/><circle cx="40" cy="70" r=".95"/><circle cx="80" cy="35" r=".95"/></g>
</svg>
```

**Bows and dots:**

```svg
<svg xmlns="http://www.w3.org/2000/svg" width="80" height="70" viewBox="0 0 80 70" color="#6D3743" opacity=".12">
<defs><g id="motif" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M-2 -1 C-24 -18 -25 12 -2 2 M2 -1 C24 -18 25 12 2 2 M-1 3 Q-3 10 -12 16 M1 3 Q3 10 12 16"/><rect x="-3" y="-4" width="6" height="8" rx="2"/></g></defs>
<use href="#motif" transform="translate(20 17.5) rotate(-25) scale(.45)"/>
<use href="#motif" transform="translate(60 52.5) rotate(-25) scale(.45)"/>
<g fill="currentColor"><circle cx="60" cy="17.5" r=".95"/><circle cx="20" cy="52.5" r=".95"/><circle cx="0" cy="35" r=".95"/><circle cx="40" cy="0" r=".95"/><circle cx="40" cy="70" r=".95"/><circle cx="80" cy="35" r=".95"/></g>
</svg>
```

Repeat on both axes over a separate background (`background-repeat: repeat`). On burgundy, change `color` to `#F7E7E2` and `opacity` to `.10`. Denser dot variant: centers at `(0,0), (40,0), (80,0), (0,35), (40,35), (80,35), (60,17.5), (20,52.5), (20,0), (60,35), (40,70), (0,70), (80,70)`.

### 12.2 More pronounced colored patterns, filled heart

Upright hearts with no rotation, staggered diagonal repetition through positioning alone, and dots without strokes. Retain all four alternatives. Dusty rose in the code and table has been adapted to the new global token in accordance with the global color replacement decision. Evaluate the visual result in page context.

| Background | Motif | Opacity |
|---|---|---:|
| Powder pink `#F7E7E2` | Dusty rose `#986969` | 65% |
| Powder pink `#F7E7E2` | Burgundy `#6D3743` | 65% |
| Burgundy `#6D3743` | Powder pink `#F7E7E2` | 65% |
| White `#FFFFFF` | Dusty rose `#986969` | 85% |

```svg
<svg xmlns="http://www.w3.org/2000/svg" width="80" height="70" viewBox="0 0 80 70">
  <defs>
    <path id="heart" d="M0 12 C-28 -5 -12 -20 0 -9 C12 -20 28 -5 0 12Z"/>
  </defs>
  <g fill="#986969" opacity=".65">
    <use href="#heart" transform="translate(20 17.5) scale(.45)"/>
    <use href="#heart" transform="translate(60 52.5) scale(.45)"/>
    <circle cx="60" cy="17.5" r="1.2"/>
    <circle cx="20" cy="52.5" r="1.2"/>
    <circle cx="0" cy="35" r="1.2"/>
    <circle cx="40" cy="0" r="1.2"/>
    <circle cx="40" cy="70" r="1.2"/>
    <circle cx="80" cy="35" r="1.2"/>
  </g>
</svg>
```

Transparent 80×70 tile, motif scale 0.45, dot radius 1.2. Substitute `fill` and `opacity` according to the table and repeat the tile on both axes. Do not rotate the upright heart in the colored variant.

## 13. Accessibility and quality assurance

Solid-color contrast ratios were recalculated using the WCAG contrast formula. The AA target is 4.5:1 for normal text and 3:1 for large text and relevant functional graphical indicators. The table alone does not establish full compliance.

| Color pair | Ratio | Note |
|---|---:|---|
| White on dusty rose `#986969` | 4.61:1 | Passes for normal text |
| White on the lighter stop `#996A6A` | 4.54:1 | Passes, with limited safety margin |
| Dusty rose on white | 4.61:1 | Outline on white fill; Text on white |
| Off-white on dusty rose | 4.38:1 | Fails for normal text; use pure white |
| Dusty rose on powder pink | 3.83:1 | Fails for normal text; use burgundy for Text buttons |
| Dusty rose on burgundy | 2.00:1 | Fails for functional indicators; use off-white |
| Brown-gray on off-white | 6.64:1 | Passes for normal text |
| Brown-gray on sage | 5.41:1 | Passes for normal text |
| Powder pink on burgundy highlight `#84525D` | 5.23:1 | Passes for normal text |
| Off-white on burgundy highlight | 5.97:1 | Passes for normal text |

Acceptance checks before release:

- Test foregrounds against actual backgrounds in every state, including all gradient stops, Hover, Focus, Selected, errors, transparent layers, and patterns. Do not lighten the approved button gradient without retesting.
- Verify the contrast of input boundaries, buttons, and state indicators, not just button text. If a button blends into a similarly colored surface, adjust the composition or provide an appropriate indicator.
- Distinguish inline links from surrounding text without relying on color alone. Ensure visible keyboard focus. Selection and error states require indicators beyond color alone.
- Verify label readability, form behavior, mobile content order, spacing, target sizes, and text resizing. Do not establish new implementation values without testing.
- Decoration must not compete with content, photography, or the primary action. Avoid excessive colored surfaces, gradients, patterns, and nesting.

## Appendix A. Items not finally decided

This appendix deliberately separates approved design rules from choices that are not yet binding. These pending details are not grounds for reopening the rest of the design system.

| Topic | Current status |
|---|---|
| Font replacement | Open. Keep Rubik. Preferred alternative: Fredoka for headings and Assistant for text; Varela Round remains an evaluated heading alternative. |
| Alternative typography hierarchy B | Conditional on approval of font replacement: H1 Fredoka 44px/500; H2 Fredoka 32px/500; H3 Assistant 23px/600; body Assistant 18px/400; buttons Assistant 600. Illustrative values, not binding specifications. Button size, line height, and mobile adaptations remain open. |
| Selected | Structure C is an interim choice: approved dusty rose gradient, white foreground, no border, additional checkmark. Evaluate in a full-page design. Updated colors are approved, but structure is not final. |
| Disabled | Reduced-opacity principle approved; exact opacity to be evaluated during implementation. |
| Forms | External labels, field-specific error treatment, and pastel field fills are not explicitly finalized. Do not invent mandatory rules for them. |
| Inline links on pastels | Not explicitly established; regular text, headings, and icons use brown-gray. |
| Icons | Library, exact sizes, circular wrappers, and occasional filled variants. |
| Composition | Placement of colors, patterns, gradients, and surface types per section; dimensions, widths, responsive spacing; selection of reserve surface combinations as needed. |
| Accessibility | Full-interface testing and actual interactions; adjustments to Hover, Focus, Selected, inline links, and boundaries. |

## Appendix B. Implementation sequence and references

Next: apply the system to desktop and mobile home and product page designs, assess the complete composition, decide on typography, refine the designs, and conduct accessibility QA before development handoff. Map workshop and additional pages afterward. The consolidated changes are not yet fully implemented.

Recorded Figma status: the Home V2 desktop and mobile headers and footers, and the mobile menu header, received gradients without strokes while preserving shadows. The radial burgundy gradient was applied; powder pink still uses the earlier darkening variant and awaits the approved lighter version. Other redesign decisions, including the new dusty rose, have not been implemented according to the decision record. This is not a fresh audit of the Figma file or code.

- [Original home page - desktop](https://www.figma.com/design/XCuG5dFCsoVws4346X0qlP/Ayala-Cakes?node-id=2-2)
- [Original home page - mobile](https://www.figma.com/design/XCuG5dFCsoVws4346X0qlP/Ayala-Cakes?node-id=3-2)
- [Home V2 - desktop](https://www.figma.com/design/XCuG5dFCsoVws4346X0qlP/Ayala-Cakes?node-id=46-2)
- [Home V2 - mobile](https://www.figma.com/design/XCuG5dFCsoVws4346X0qlP/Ayala-Cakes?node-id=46-178)
- [Mobile menu](https://www.figma.com/design/XCuG5dFCsoVws4346X0qlP/Ayala-Cakes?node-id=54-159)
- [Product page - desktop](https://www.figma.com/design/XCuG5dFCsoVws4346X0qlP/Ayala-Cakes?node-id=7-2)
- [Product page - mobile](https://www.figma.com/design/XCuG5dFCsoVws4346X0qlP/Ayala-Cakes?node-id=6-2)
- [Source repository](https://github.com/yakovMoshel/Ayala-Cakes/tree/main)
- [Header styles](https://github.com/yakovMoshel/Ayala-Cakes/blob/main/Components/Header/style.module.scss)
- [Mixins](https://github.com/yakovMoshel/Ayala-Cakes/blob/main/app/mixins.scss)
- [OrderButton styles](https://github.com/yakovMoshel/Ayala-Cakes/blob/main/Components/OrderButton/style.module.scss)
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
