# Ayala Cakes | Design Decision Log

**Date:** December 6, 2026  
**Purpose:** Historical record of the redesign discussion, including rationale, explored alternatives, interim decisions, and subsequent corrections.  
**Implementation authority:** [Design System Specification](./design-system.md). This log is not a second implementation specification. Earlier decisions are intentionally retained as history and may be superseded by later entries.

## 1. Initial review and direction

References: [original desktop home](https://www.figma.com/design/XCuG5dFCsoVws4346X0qlP/Ayala-Cakes?node-id=2-2), [original mobile home](https://www.figma.com/design/XCuG5dFCsoVws4346X0qlP/Ayala-Cakes?node-id=3-2), [Home V2 desktop](https://www.figma.com/design/XCuG5dFCsoVws4346X0qlP/Ayala-Cakes?node-id=46-2), [Home V2 mobile](https://www.figma.com/design/XCuG5dFCsoVws4346X0qlP/Ayala-Cakes?node-id=46-178), [mobile menu](https://www.figma.com/design/XCuG5dFCsoVws4346X0qlP/Ayala-Cakes?node-id=54-159), [desktop product](https://www.figma.com/design/XCuG5dFCsoVws4346X0qlP/Ayala-Cakes?node-id=7-2), [mobile product](https://www.figma.com/design/XCuG5dFCsoVws4346X0qlP/Ayala-Cakes?node-id=6-2).

The existing design used white as a site background, numerous rounded powder-pink sections, burgundy for value cards and footer, dusty rose for buttons, Rubik in several weights, soft shadows and commonly 20px surface radii and 15px button radii. The desktop Hero was split into two columns; mobile placed media above text. These were observations, not all mandatory preservation requirements.

**Approved:** Soft Boutique Minimalism: warm, personal, refined, clean but not sterile, feminine but not childish, premium but accessible. Keep photography central. Preserve the general shape language of the original home page rather than V2, with boxed layouts, soft corners, clear divisions and spacing.

## 2. Initial palette and roles

| Color | Initial HEX | Guiding share | Role |
|---|---|---:|---|
| White | #FFFFFF | 45% | Open space, photography and products |
| Warm gray | #F5F2F0 | 15% | Information, trust, testimonials, ordering process, FAQ |
| Powder pink | #F7E7E2 | 25% | Personal, emotional and experiential sections |
| Dusty rose | #AD8080 | 5% | Actions, accents, borders and secondary surfaces |
| Burgundy | #6D3743 | 10% | Headings, depth, footer and visual focal points |

Shares are visual guidance, not pixel quotas. Photos, shadows, thin borders and neutral text need no separate quota. Burgundy was not selected as the principal Filled button color. Off-white was explored as the action color on burgundy.

Additional colors identified in existing product and form designs:

- #FAF9F9: off-white, product specification background.
- #645656: brown-gray, product descriptions and details.
- #757575: medium gray, form placeholders; considered too cool.
- #D1CFCF: light gray, desktop product specification dividers.
- #807171: warmer alternative proposed but not adopted.

Initially deferred; later decisions retained off-white and brown-gray and removed both medium and light gray. The original dusty rose HEX was subsequently replaced globally (see section 13).

A concept featuring a powder-pink header, white Hero, warm-gray trust strip, white product section, powder-pink workshop section, warm-gray testimonials with white cards, and burgundy conversion area was well received. This was not a final section allocation.

## 3. Gradients, material and shadows

Initially selected powder pink darkening gradient #F7E7E2 to #EFD9D3 and soft radial burgundy #84525D to #6D3743, without strokes and with existing shadows. The powder gradient was later replaced by the approved moderate highlight #FDF5F2 to #F7E7E2. The burgundy gradient remained approved. Highlight colors are for gradients only, not new base colors.

The first dusty rose gradient choice C was linear #AD8080 to #9D7171 for Filled buttons, illustrated diagonally from top left to bottom right; exact angle not binding. Subsequently superseded by the accessibility review.

Existing shadows and Hover behavior were inspected in source code. The alternatives of added lift and a two-layer shadow system were rejected. Preserve actual component values, not a single forced shadow:

| Source / component | Existing value |
|---|---|
| app/mixins.scss shadow | 0 10px 20px rgba(87,43,43,0.1) |
| Header | shadow mixin |
| Mobile menu | 0 4px 8px rgba(0,0,0,.1) |
| OrderButton / ContactForm | 0 4px 8px rgba(0,0,0,.1) |
| ProductItem / PostItem | 0 10px 20px rgba(0,0,0,.1) |
| OrderButton | transition: all .3s ease; removes shadow and fill on Hover |

[Header styles](https://github.com/yakovMoshel/Ayala-Cakes/blob/main/Components/Header/style.module.scss), [Mixins](https://github.com/yakovMoshel/Ayala-Cakes/blob/main/app/mixins.scss), [OrderButton styles](https://github.com/yakovMoshel/Ayala-Cakes/blob/main/Components/OrderButton/style.module.scss).

The recorded Figma edits affected Home V2 desktop and mobile headers and footers, and mobile menu header. The earlier powder gradient and approved radial burgundy were applied without strokes; existing effects were preserved. The newer powder gradient and other decisions were not yet implemented in Figma according to the record. This is historical status, not a fresh audit.

## 4. Composition and decoration

Approved combination C + D: airy minimalism with nested surfaces. Expand white open areas, combine enclosed colored surfaces with white inner cards, alternate open and enclosed sections, preserve original layout proportions and radii.

Later approved selective Bento Grid inspiration from Apple feature summaries: modular rounded rectangles of varied sizes, not a mandatory all-site grid. Open surfaces suit content needing space; enclosed surfaces suit independent emotional or marketing content; nested surfaces suit related groups. Maintain alignment, spacing and mobile hierarchy; avoid unnecessary nesting.

Spacing: small between related elements, medium between groups in a surface, large between independent sections. Preserve existing proportions; no new mandatory pixel sizes. Depth: generally flat sections, existing shadows where needed, no permanent strokes on background surfaces. Existing Hover outlines and dedicated functional borders are exceptions. Preserve subtle functional transitions, no bouncy or distracting motion.

## 5. Pattern exploration

Two subtle line patterns retained: hearts and dots, and bows and dots. The brand sells experiences, love, celebration and gifting rather than just cakes. Motifs were reduced by approximately 30% versus the earlier sketch, rotated 25 degrees left, and staggered. Transparent 80×70 repeat tiles, scale .45. Burgundy on powder pink at 12% opacity, powder pink on burgundy at 10%. Density and placement are contextual.

### Historical SVG: line heart

```svg
<svg xmlns="http://www.w3.org/2000/svg" width="80" height="70" viewBox="0 0 80 70" color="#6D3743" opacity=".12">
<defs><g id="motif" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M0 12 C-28 -5 -12 -20 0 -9 C12 -20 28 -5 0 12Z"/></g></defs>
<use href="#motif" transform="translate(20 17.5) rotate(-25) scale(.45)"/>
<use href="#motif" transform="translate(60 52.5) rotate(-25) scale(.45)"/>
<g fill="currentColor"><circle cx="60" cy="17.5" r=".95"/><circle cx="20" cy="52.5" r=".95"/><circle cx="0" cy="35" r=".95"/><circle cx="40" cy="0" r=".95"/><circle cx="40" cy="70" r=".95"/><circle cx="80" cy="35" r=".95"/></g>
</svg>
```

### Historical SVG: line bow

```svg
<svg xmlns="http://www.w3.org/2000/svg" width="80" height="70" viewBox="0 0 80 70" color="#6D3743" opacity=".12">
<defs><g id="motif" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M-2 -1 C-24 -18 -25 12 -2 2 M2 -1 C24 -18 25 12 2 2 M-1 3 Q-3 10 -12 16 M1 3 Q3 10 12 16"/><rect x="-3" y="-4" width="6" height="8" rx="2"/></g></defs>
<use href="#motif" transform="translate(20 17.5) rotate(-25) scale(.45)"/>
<use href="#motif" transform="translate(60 52.5) rotate(-25) scale(.45)"/>
<g fill="currentColor"><circle cx="60" cy="17.5" r=".95"/><circle cx="20" cy="52.5" r=".95"/><circle cx="0" cy="35" r=".95"/><circle cx="40" cy="0" r=".95"/><circle cx="40" cy="70" r=".95"/><circle cx="80" cy="35" r=".95"/></g>
</svg>
```

Repeat both axes over a separate background. For burgundy backgrounds set color to #F7E7E2 and opacity to .10. The denser dot variant used centers (0,0), (40,0), (80,0), (0,35), (40,35), (80,35), (60,17.5), (20,52.5), (20,0), (60,35), (40,70), (0,70), (80,70).

### Filled heart exploration

The more pronounced colored pattern was also liked. Upright hearts were preferred to rotated hearts; the diagonal rhythm comes from positions alone. Four variants retained:

| Variant | Background | Original motif color | Opacity |
|---|---|---|---:|
| A | #F7E7E2 | #AD8080 | 65% |
| B | #F7E7E2 | #6D3743 | 65% |
| C | #6D3743 | #F7E7E2 | 65% |
| D | #FFFFFF | #AD8080 | 85% |

```svg
<svg xmlns="http://www.w3.org/2000/svg" width="80" height="70" viewBox="0 0 80 70">
  <defs>
    <path id="heart" d="M0 12 C-28 -5 -12 -20 0 -9 C12 -20 28 -5 0 12Z"/>
  </defs>
  <g fill="#AD8080" opacity=".65">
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

This is the historical original tile; the current specification updates dusty rose to the new global base. The tile is 80×70, motif scale .45, dot radius 1.2, no stroke. Substitute fill and opacity as needed. All retained variants remain available; no exclusive pattern or fixed location was required. Use decor selectively, especially in emotional and experiential sections; keep central content and functional areas clean.

## 6. Cards and surface combinations

Product cards were approved for preservation without redesign: structure, fill, radii, shadows and Hover. Outer section backgrounds may change.

For benefit/value cards, white on warm gray was preferred; white on powder pink was also liked. Off-white on burgundy and warm gray on white were retained for further contextual exploration. Powder pink on white, burgundy on white, and burgundy on powder pink were rejected specifically for benefit cards, not universally for all surfaces.

### Initial general matrix (historical)

29 of 36 combinations had been classified; 14 choices were reviewed again in examples with actual content. Rows are outer backgrounds; columns are inner surfaces. This matrix is historical, not the final implementation matrix.

| Outer / inner | White | Warm gray | Powder pink | Dusty rose | Burgundy | Off-white |
|---|---|---|---|---|---|---|
| White | Rejected | Open | Open | Approved | Open | Review |
| Warm gray | Open | Rejected | Rejected | Approved | Approved | Approved |
| Powder pink | Open | Rejected | Rejected | Approved | Open | Review |
| Dusty rose | Rejected | Approved | Review | Rejected | Review | Approved |
| Burgundy | Approved | Rejected | Rejected | Review | Rejected | Open |
| Off-white | Rejected | Rejected | Approved | Rejected | Approved | Rejected |

Initial counts: 10 approved, 14 rejected, 5 review, 7 open. Evaluated combinations using content cards, marketing blocks, split sections and compact highlights. Approval did not mandate use or extend to text/buttons.

First refinement: dusty rose on white and white on burgundy rejected; dusty rose on warm gray, off-white on warm gray, burgundy on off-white classified secondary. Second refinement: dusty rose on powder pink and off-white on dusty rose secondary; warm gray on dusty rose and burgundy on warm gray core; powder pink on off-white occasional.

### Final classifications

| Outer / inner | White | Warm gray | Powder pink | Dusty rose | Burgundy | Off-white |
|---|---|---|---|---|---|---|
| White | No | Secondary | Reserve | No | Reserve | Reserve |
| Warm gray | Core | No | No | Secondary | Core | Secondary |
| Powder pink | Core | No | No | Secondary | Reserve | Reserve |
| Dusty rose | No | Core | Reserve | No | Reserve | Secondary |
| Burgundy | No | No | No | Reserve | No | Secondary |
| Off-white | No | No | Occasional | No | Secondary | No |

4 core, 7 secondary, 1 occasional, 16 rejected, 8 reserve. All eight reserve combinations were ultimately retained on the side rather than made defaults. Powder pink on white, burgundy on white and burgundy on powder pink can be explored for occasional use outside benefit cards; off-white on white/powder pink, dusty rose on burgundy, and powder pink/burgundy on dusty rose should be reviewed cautiously in context. This classification is independent of component-specific color rules.

## 7. Foreground colors before contrast review

Approved approach C for white, warm gray, powder pink and off-white: primary headings and inline links burgundy #6D3743; all subheadings, body and secondary text brown-gray #645656 at full opacity; icons originally dusty rose #AD8080. Hierarchy through size, weight and spacing, not another text gray.

Approved approach A for dusty rose: all foregrounds initially off-white #FAF9F9, limited content and accents. Contrast concerns were explicitly recognized; short text alone does not solve inadequate contrast.

Burgundy, including radial gradient: primary heading powder pink; subheadings, all other text, icons and links off-white. This remained approved.

## 8. Button exploration before contrast review

Three variants established: Filled (primary), Outline (secondary), Text (tertiary). Initial light-surface Filled used dusty rose with white text, Outline and Text used dusty rose. Outline was then given white fill on warm gray and powder pink, with transparent fill on white/off-white. Filled used the original gradient C. On burgundy, Filled used off-white with burgundy text; Outline and Text off-white on transparent. Powder pink and dusty rose button colors on burgundy were rejected. The same off-white button scheme was initially approved for dusty rose backgrounds.

The color scheme was aesthetic approval only, not WCAG approval. All of these button color details were subsequently revisited in the contrast review. Radii, shadows and Hover behavior were to remain consistent with existing components, subject to accessibility.

## 9. Forms and dividers before contrast review

Approved flat fills: off-white field on white; white field on warm gray, powder pink and off-white. White field on burgundy; no fields on dusty rose in the current design.

Default border alternatives were a thin light-gray #D1CFCF border or no border. The user later preferred borders only on light backgrounds, and no default border on burgundy. Focus was thin dusty rose, with 1px illustrated but not mandatory. Placeholder initially preferred #D1CFCF, entered text #645656, icons dusty rose. Placeholder contrast was recognized as inadequate. External labels were not explicitly finalized.

Initial divider rule: #D1CFCF on all backgrounds except powder pink, where dusty rose was chosen. This applied to functional dividers, not every card or surface; dedicated input and button borders remained separate. This rule was later superseded when light gray was removed.

## 10. Typography, icons and media

Rubik was retained pending a font replacement decision. Assistant was preferred for body text in the font exploration. Fredoka and Varela Round were liked for headings; Frank Ruhl Libre was rejected. Fredoka 500, Varela Round 400 and Assistant 400 were shown in comparisons. The desired character was rounded, soft, cheerful, boutique-like and readable in Hebrew.

Three hierarchy variants were explored; B was preferred conditionally, not approved for implementation:

| Role | A (soft) | B (balanced) | C (strong) |
|---|---|---|---|
| H1 | Fredoka 38/400 | Fredoka 44/500 | Fredoka 48/600 |
| H2 | Fredoka 30/400 | Fredoka 32/500 | Fredoka 35/500 |
| H3 | Assistant 22/600 | Assistant 23/600 | Fredoka 24/500 |
| Body | Assistant 17/400 | Assistant 18/400 | Assistant 18/400 |
| UI weight | 600 | 600 | 700 |

Sizes in px were illustrative. A body line height 1.65; B/C 1.6. Responsive scaling was illustrative, not final. The final font decision remains open; do not replace Rubik yet.

Icon style B approved: medium-weight rounded line icons, across all backgrounds. Stroke width 2.2 was illustrative. Circular wrappers were explored, including dusty rose circle with white icon on burgundy, but not approved; comparison was requested without circles. Library, sizes and occasional filled variants remain contextual.

Media styling approved for preservation: framing, cropping, aspect ratios and radii. No new image treatment required.

## 11. Interaction state exploration

Hover B initially approved: dusty rose outline on white, off-white, warm gray, powder pink and burgundy; burgundy outline on dusty rose. Applies only to components with existing Hover outline behavior, not a requirement for every component. Preserve transitions, shadows and border thickness. Later contrast review changed the dark-background indicators.

Initial semantic palette (historical):

| Meaning | Background | Initial foreground |
|---|---|---|
| Success | #E5EEE4 | #52765B |
| Error | #F5E1E1 | #A34F55 |
| Warning | #F4EAD9 | #8B6B3C |
| Info | #E4EBF0 | #526C80 |

Selected C was an interim preference: solid dusty rose, off-white text/icon, no border, additional checkmark. Disabled A approved: reduced opacity of original component, no dedicated palette; 0.4 was illustrative. Exact opacity, selection structure and actual accessibility remained open.

## 12. Pastels and remaining visual choices

Three pastel families were explored: warm A, festive B, muted C. The user chose C: cream #EFE6D7, sage #DCE5DB, lilac #E5DDE9, muted blue #DCE4E9, with existing powder pink #F7E7E2 included for comparison only.

Foreground A offered matched darker hues: powder #6D3743, cream #786044, sage #4F6650, lilac #695674, muted blue #4C6475. Foreground B used uniform brown-gray #645656. A hybrid (matched headings/icons, brown-gray body) was suggested but not approved. User approved B for all four new pastel backgrounds; existing powder-pink foreground rules were retained. Pastels are supplementary, mainly experiential and workshop areas. Placement and proportions remain contextual.

The eight unclassified general surface combinations were retained as reserves. Pattern placement was delegated to actual design needs. Medium gray #757575 was removed from the palette rather than replaced with another cool gray.

## 13. Design review and contrast correction

A holistic review identified two principal issues: accumulating decorative treatments could overwhelm the boutique aesthetic, and several color pairs did not provide adequate text or functional contrast. The recommendation was to preserve design direction, resolve contrast using the smallest necessary palette adjustments, and separate the current specification from the historical decision log.

The first correction proposed #895A60 and #80535A as deeper dusty rose shades; #7B6C6C and #8C7E7E as additional warm form grays; a deeper selected state, accessible indicators, and darker semantic text. The user preferred a closer match to the existing dusty rose and questioned the need for another brown-gray.

Intermediate dusty rose candidates:

| Candidate | HEX | Outcome |
|---|---|---|
| Original | #AD8080 | Replaced as global base |
| Original gradient end | #9D7171 | Historical |
| A | #986969 | Selected globally |
| B | #956767 | Explored, not selected |
| C | #906363 | Explored, not selected |
| Deeper original proposal | #895A60 | Not selected |

The user chose A globally and asked whether a lighter gradient could preserve the visual character. A gradient does not itself solve text contrast; the lightest stop behind white text must remain sufficiently dark. The finally selected gradient B uses #996A6A to #986969, with pure white text. The user approved the same gradient for dusty rose surfaces and the Selected color treatment, and the darker end for functional icons and indicators on light backgrounds.

No additional brown-gray shade was selected. The user rejected opacity in the proposed form colors; placeholder, entered text and light-background input borders use full-opacity #645656. The light gray #D1CFCF was then removed entirely, as was #757575 previously. Off-white #FAF9F9 was explicitly retained.

### Final semantic palette correction

| Meaning | Background | Approved foreground |
|---|---|---|
| Success | #E5EEE4 | #4B6E54 |
| Error | #F5E1E1 | #98464D |
| Warning | #F4EAD9 | #806033 |
| Information | #E4EBF0 | #526C80 |

All four corrected semantic pairs were approved. Backgrounds remained unchanged. No new general-purpose semantic colors were introduced.

### Final button and indicator correction

The user wanted Outline text and border in the same dusty rose rather than mixing burgundy text with a rose border. On powder pink and other non-white light backgrounds the new rose does not meet normal-text contrast on a transparent button. White fill resolves this while keeping both text and border rose. Approved final rules:

- Filled on light: gradient B with white text.
- Outline on light: white fill, rose text and border.
- Text: rose on pure white, burgundy on other light backgrounds, including pastels.
- Burgundy: off-white Filled with burgundy text; transparent off-white Outline/Text.
- Dusty rose: pure white Filled with burgundy text; transparent white Outline/Text.
- All foregrounds on dusty rose surfaces use pure white rather than off-white.
- Light background Hover/Focus indicators: #986969. Burgundy: #FAF9F9. Dusty rose: #FFFFFF. Use external indicators and separation where needed.
- Preserve Hover behavior only where contrast remains sufficient.

### Final divider correction

After removing light gray, warm gray or rose dividers on light surfaces were initially proposed. The final recorded decision superseded this with brown-gray #645656 on all light surfaces (including pastels), white on dusty rose and off-white on burgundy. Use thin dividers only when necessary; prefer spacing otherwise. The final specification records this latest rule.

## 14. Remaining implementation decisions

The design direction and the current general rules were considered sufficiently defined to proceed with full-page designs. Open or contextual items remain: font replacement; Selected structure (interim C); exact Disabled opacity; external form label colors, field-specific error treatments and pastel field fills; inline links on pastels; icon library and exact dimensions; section mapping, spacing, widths and responsive adaptation; pattern placement and reserve surfaces.

The final review requires actual rendering and interaction testing, not only color-pair arithmetic. Accessibility checks include text and non-text contrast, all gradient stops, Hover and Focus states, visible keyboard navigation, meaningful selection indicators, link distinction, form labels, mobile hierarchy, target sizes and resizing. No full WCAG compliance claim has been made.

## 15. Handoff status

The Hebrew working decision record remains separately preserved as the original historical source. This English log consolidates its successive decisions by topic, rather than reproducing every intermediate repeated paragraph. Historical HEX values and original pattern SVGs are intentionally retained here. For current implementation use [design-system.md](./design-system.md), not superseded values in this log.

At the recorded handoff, the latest design changes had not been fully applied to Figma or production code. Next: full desktop and mobile home/product compositions, font decision in context, visual refinement and accessibility QA. No implementation changes are included in this documentation contribution.
