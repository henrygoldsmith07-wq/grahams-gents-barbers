# Design and public-source audit — 15 November 2026

Henry replaced the proposed oxblood scheme with real shop references: gold lettering, black frame and pale-blue interior.

## Applied guidance
Unslop by Damir Sokolovsky (@heydamir), CC BY 4.0: https://github.com/heydamir/unslop
Anthropic frontend-design: https://github.com/anthropics/skills/tree/main/skills/frontend-design
UI/UX Pro Max was explicitly excluded by Henry.

Inspiration: https://www.inspora.design/posts/3d-website-with-claude-code ; https://www.inspora.design/posts/portfolio-website ; https://studio.motionsites.ai/explore/vasari-vhs-hero
No template code, source photographs or commercial assets copied. Illustrations are original SVG/CSS, not inventory or premises photographs.

## Evidence
Contact details, expanded hours and coordinates were checked directly on Google Maps on 15 November 2026. Current Maps Saturday close is 13:00, agreeing with Fresha; the supplied July 2020 photo shows older hours and is not used for current scheduling.

Full source URLs, dates, queries, conflicting claims and access limits are preserved in shared prospect records. Social timelines are partially login-gated; no claim of complete private/archive access. No prices, current inventory, dietary guarantees or review quotes added.

## Implementation
4px spacing rhythm, quieter navigation, sentence-case labels, one primary hero action, subject-specific composition, native form controls, touch/keyboard controls and reduced-motion support. Original booking/enquiry flows retained. Zero third-party runtime, tracking or paid dependencies.

## Verified outcomes — 15 November 2026
Browser widths: 375, 390, 768, 1440 and 1920px; no horizontal overflow. Mobile menu opens and closes on Escape. Primary hero and menu targets are at least 44px tall on 375px. CSS and JS return 200 locally; one h1, labelled fields, strict script policy and safe external links verified. Tested call-note preparation and safe literal rendering of angle-bracket input. No email or phone call initiated.

Not verified: Safari/Firefox, Lighthouse score, formal WCAG certification, complete social archives, real phone answer, owner acceptance or actual payments. GitHub Pages remains disabled; candidate canonical URLs need final launch configuration.

## Experience refinement — 15 November 2026
Kept the approved identity and verified business facts. Added locally hosted DM Sans/Fraunces Latin WOFF2 fonts with SIL OFL licenses from the official Google Fonts repository, richer original material illustrations, more intentional typography, and clearer interactions. No Google font/CDN requests occur at runtime. The web app still uses vanilla HTML/CSS/JavaScript with no runtime packages. Fonts total about 130 KB per site. No source photographs or generated paid imagery used.
## Final polish — 15 November 2026
Scroll-reveal section entrances (IntersectionObserver, reduced-motion safe), pointer parallax on the hero visual (fine-pointer only), Daisy shortlist-count pop feedback, and added structured data: contactPoint, hasOfferCatalog (barbers) and FAQPage schema, plus og:locale/og:site_name/twitter parity and sentence-case ribbon copy. All zero-dependency, still no pricing or unverified claims. Verified one h1, strict script policy, no overflow at 375/768/1440/1920, and keyboard/touch flows.

## 16 November 2026 — Vasari × Jiro visit collection
Applied Henry’s two supplied prompts as a scoped, additive vanilla HTML/CSS/JS section after existing content. Physical perspective covers, chapter controls, masked dialog reveal and sticky illustrated/photo column beside four numbered cards. Existing forms and content retained. Original licensed local fonts retained; no fictional film assets, PestGuard copy, invented claims, external font calls or React dependencies. Native dialog manages focus and Escape; normal anchor destinations work without JS; reduced motion disables animation. Responsive flow replaces the fixed scaled artboard to preserve readable type and zoom.
Unslop by Damir Sokolovsky (https://heydamir.design/unslop), CC BY 4.0, guided restraint and material hierarchy.
Reference: https://jiro.build/ and user-provided pasted-text.txt / pasted-text-2.txt.

Verified 16 November: structural validation, single h1, unique IDs, resolved anchors and assets, JavaScript/JSON-LD parsing. Browser tests: desktop 1920px and mobile 375px; chapter selection, arrow keys, native dialog open, Escape with focus restoration, action destinations, no document or dialog overflow; reduced-motion transition duration zero. Daisy truncated markup discovered and restored from ee23393, preserving all 13 photographs. No production payments, owner confirmation or formal accessibility audit performed.

## 16 November 2026 — integrated whole-page refinement
Henry requested improvement of all four active sites and supplied three coffee photographs. Moved the reference collection immediately after each hero, added Explore navigation, reconciled colour/type hierarchy and reduced competing gradients and glow. Daisy: distinct photographic covers, compact gallery with optional full browsing. Honeybee: supplied coffee hero/editorial photography, illustrated-image caveats and a warm cream/green palette. Graham: shop-inspired pale blue/black/gold; Best Cut: acid-yellow/forest-green with bold sans headline. Shared gallery viewer includes native dialog, arrows, Escape and focus restoration. Existing forms, source-backed contacts and noindex status preserved. No change to Imperial or public hosting.

### Henry’s correction: premium, remove tacky designs
Supersedes the decorative direction above. Removed active 3D shelf/visit collection, hero rack, clip-art hero scenes, neon palette, gradient text, glows and decorative reveal/parallax/pop effects. Chose editorial photography for Daisy/Honeybee and restrained typographic shop identity panels for the barbers; kept shortlist, filters, request forms and direct contact routes. Source modules for the earlier shelf were removed in the 16 November dead-file cleanup below.

Final checks: 16 November 2026. No horizontal overflow at 375, 768 and 1440px. Mobile menu opens and closes on Escape. Gallery expands to 13 images; native image dialog supports arrows and Escape with focus restoration. Daisy prepares a complete unsent enquiry email. Honeybee rejects Tuesday, accepts Wednesday and prepares an unsent email. Both barber service selections populate the note and prepare a complete unsent call summary. Local image dimensions reconciled to original JPEG headers to reserve layout space. Hero fonts report loaded; decorative shelves/racks/parallax absent. No formal Lighthouse/WCAG or Safari/Firefox audit. Supplied coffee photos kept as originals after Windows blocked the preparation PS1; total photos are approximately 9.4 MB, with only the 0.54 MB hero fetched eagerly.

## Premium refinement — 16 November 2026
Preserved approved identity and section order, following Unslop by Damir Sokolovsky (CC BY 4.0). Improved service-row hierarchy, selected-service feedback, form grouping, mobile spacing, safe-area clearance, FAQ targets, focus visibility and outside-click navigation dismissal. Daisy enquiry wording describes the actual unsent handoff. Local JPEG responsive derivatives preserve original assets, native lazy loading remains enabled, and gallery enlargement uses the larger derivative. No new business claims or paid services. See QA-2026-11-16.md for actual checks.

## Background-led direction — 16 November 2026
Henry requested photographs as backgrounds. Daisy and Honeybee now use the existing responsive images as full-bleed hero backdrops, with dark readability scrims and an honest illustrative-photo caption. The image remains a native responsive img behind the content rather than a CSS download so source selection and priority are preserved. Barbers have no saved shop photography: their former boxed wordmarks now form oversized decorative backgrounds across the hero, retaining their identities without implying stock photos are their premises. No new photography, factual claims, dependencies or motion.

## Dead-motion removal — 16 November 2026
The earlier "final polish" scroll-reveal, parallax and shortlist-pop rules in site.css were never activated by any loaded script (no `js-reveal`/`is-in` classes are set). Removed those rules and the matching `data-reveal` attributes, plus inert card-rack logic copied from another site in direction.js. This completes the decorative-motion removal above rather than changing the visual design. Also preloaded Fraunces, used the business name in the web app manifest, made the once-a-minute visit-status announcement live to assistive tech, and replaced a hard-coded 2026 date in the weekday lookup with a direct array. No layout, content, flow or launch-setting change.

## Second cleanup — 16 November 2026
Removed code for features this page cannot use: Best Cut (`studio`) opening-hour variants in app.js and experience.js, and the gallery/dialog module in refinement.js. The nav section highlight, the only refinement.js behaviour that ran here, is untouched. Listed hours and visit-note validation are unchanged.

## Third cleanup — 16 November 2026
experience.js now contains only service selection, the visit-status clock and the copy fallback; card-rack and booking-form code for absent elements was removed along with the two `SiteUX` helpers only those paths used. The two HairSalon JSON-LD nodes were merged into one (`hasOfferCatalog` moved into the business node) and an empty `sameAs` removed. No business facts, offers or visual design changed.

## Shared London clock — 16 November 2026
Replaced the locale-string parsing used for "now in London" with `Intl.DateTimeFormat` parts, exposed one `SiteUX.iso()` for both scripts and loaded experience.js first so app.js can use it. Date limits refresh on input focus and the 120-day ceiling is recomputed at submit, avoiding stale limits on a long-open tab. No layout or business-rule change.

## Radiogroup for hero services — 16 November 2026
The hero service choices now use radiogroup/radio semantics with roving tabindex and arrow-key selection instead of four independent toggle buttons. Visual selected states were re-verified in the browser after updating the `aria-checked` selectors in site.css, refinement.css and hero-background.css. No change to form values, copy or business facts.

## Hint and live feedback — 16 November 2026
The optional-time hint is now exposed to assistive tech through `aria-describedby`, and the service description announces selection changes. Nothing about the note text, business facts or layout changed.

## Not-found page — 16 November 2026
The 404 fallback shares the live stylesheet, strict script policy and pre-launch indexing block, with a clear route home and the confirmed shop number. No new business claims or visual redesign.

## CSS prune — 16 November 2026
Rules whose selectors referenced classes absent from both the HTML and the loaded JavaScript were dropped from the four loaded stylesheets, about 14 KB. Some inert grouped selectors remain because their class names appear in code or shared groups; the claim is a reduction, not a complete purge. Before/after computed-style fingerprints of all 134 elements were identical, so the visible design was unchanged.

## Clipboard fallback focus — 16 November 2026
When the modern clipboard API is unavailable, the temporary textarea used by the copy fallback no longer strands keyboard focus on `<body>`; the invoking control regains focus. Verified by forcing the clipboard API to reject in the browser.

## Nav highlight made verifiable — 16 November 2026
The observer now calls a named `SiteUX.navHighlight` function, so the setting and clearing logic can be checked without relying on IntersectionObserver delivery, which this browser does not provide. Verified in the browser for visit, services, no target and re-selection.

## Parallel audit sweep — 16 November 2026
A four-audit sweep improved keyboard access (menu focus, distinct link names, associated validation errors, copy status outside the live region), correctness (`MediaQueryList` fallback, full entry tracking in the section observer, initial service state, metadata/JSON-LD text parity) and details (favicon, manifest colours, 404 tokens, a single error red, no inert font axis, continuous h1 sizing at 800px). Failed clipboard copy now selects the note. The security audit found no weakness. All changes were verified in the browser and by a 134-element computed-style comparison with one intended difference.

## Browser verification — 17 November 2026
Lighthouse: accessibility 1.0, best practices 1.0, SEO 1.0, no failures. Real IntersectionObserver callbacks verified the nav highlight on `#visit`, `#services` and back to the hero. Service-link names include the visible text for axe parity. A ≤360px rule stops the form column overflowing a 215px viewport. Explicit `twitter:image`/`twitter:image:alt` now mirror the Open Graph values.

## Specific-website-design pass — 22 December 2026

**Idea sentence.** This page feels like standing inside Graham's pale-blue shop looking at the black-framed service board on the wall because the hero is a black frame with gold lettering around a pale-blue board of four services, and the thing a visitor describes to a friend is picking a service on the board and watching it turn gold and fill in the visit note.

**Real material used.** Shop name; 56a Station Road, Llanishen, Cardiff CF14 5LU; 029 2076 3442; hours Monday–Friday 09:00–17:00, Saturday 09:00–13:00, Sunday closed (Google Maps, 15 November 2026); the four services (Men’s haircut, Beard trim, Head shave, Hot towel shave) with prices to confirm with the owner; Henry's shop references (gold lettering, black frame, pale-blue interior); the existing radiogroup and visit-note builder. No photos, prices, reviews, staff or claims were added.

**References (idea copied, not layout or assets).**
1. Black-framed barber-shop mirror or window on a pale-blue wall. Reasons: (a) the frame gives the hero one strong object without needing a photo the shop does not have; (b) the pale-blue interior and black frame are the shop's own references from Henry; (c) a framed board is where a shop lists its services, so the service picker belongs there.
2. Gold-lettered shopfront lettering on a dark rail. Reasons: (a) gold on dark is the shop's lettering material; (b) a single caps line names the shop and street at a glance; (c) it lets the pale-blue wall stay light and calm.
3. Framed service list or menu card. Reasons: (a) the four services are the real offer and the page's one choice; (b) four rows are legible and tappable at phone width; (c) the selected row can carry a clear gold state without a second accent.

**Builder's defaults, and what replaced each.**
- Dark hero with a giant ghost wordmark (the template shared with Best Cut) → pale-blue wall with a black-framed service board; no ghost wordmark.
- Fraunces + DM Sans with an italic accent word → the same two licensed local faces, upright; no italic accent word.
- Pill buttons and mixed radii → one 4px radius on controls and panels; inner board surfaces square (outer 4px minus 8px padding).
- Small uppercase eyebrow labels above every heading → all three eyebrow labels removed; headings stand alone.
- Service pills floating under the hero copy → the four services as radio rows inside the black-framed board.
- Soft card shadows and bordered cards → hairline rules and spacing; zero shadows, zero gradients.
- Accent colour on logo, headings and badges → brass only on the call button, links, selected row and focus ring; gold is used only as lettering on dark surfaces.
- Two heading sizes (h1 64px, h2 44px) → one display size for h1 and h2 (63.4px desktop / 36px mobile) so every screen stays within three text sizes.

**Three directions.**
1. Black-framed service board (picked): pale-blue wall, copy left, black-framed board right with gold rail and four radio rows; ink planning band with a pale-blue form; ink directions plate.
2. Pale-blue editorial with a gold monogram: a large "GG" monogram and a single-column letterpress layout — rejected: it would drop the four-service picker from the first screen and lean on a logo the shop has not supplied.
3. Dark slate mirror: a dark hero with a gold-framed mirror panel — rejected: it repeats the dark-hero template and loses the pale-blue interior that is Graham's own reference.

**Signature move.** The black-framed service board: four services as radio rows in a black frame with a gold rail; picking one (click or arrow keys) turns the row gold, moves the radio dot and updates the visit note, the select and the service list. Rejected candidates: (a) a gold "GG" monogram stamp that animates on load — cut: decoration, not a real interaction, and the shop has not supplied a logo; (b) the board flipping to a "next opening" clock — cut: it needs JS to mean anything and would compete with the live status line in the visit section.

**Swap, squint and blind.**
- Swap: Best Cut's name and 38A address on the board breaks it (wrong name, wrong road, wrong postcode); "Cuts, trims and shaves on Station Road." and the four services break for a shop without hot towel shaves; the hours strip and visit section carry this shop's hours and address.
- Squint: at 110px the pale-blue wall, big serif headline, black-framed board with gold rail and gold selected row, and the brass call button survive; blurred, the dark board block and brass button remain.
- Blind: not run separately for this hero; the blind review recorded in the Best Cut entry compared the new Best Cut hero with Graham's previous hero, and its finding (the shop's own name and specific services read as more specific) was applied here: the board rail carries "Graham's Gents · Station Road" and the four services are named in full.

**Finish-rule counts (first screen, measured in Chrome at 390×844 and 1440×900).**

| Rule | Before | After |
| --- | --- | --- |
| Text sizes | 8 mobile / 6 desktop (incl. 160px decorative wordmark) | 3 mobile (13, 16, 36) / 3 desktop (13, 16, 63.4) |
| Fonts | 3 (Georgia, DM Sans, Fraunces) | 2 (DM Sans, Fraunces) |
| Text colours | 5 | 3 mobile / 4 desktop (ink, gold, glass, brass) |
| Radii | 3px and 8px | 4px only |
| Shadows | 11 box-shadow declarations | 0 |
| Gradients | — | 0 |
| Eyebrow labels | 4 `label` elements | 0 on the page (`.label` kept for the 404 page) |
| Loaded stylesheets | 4 files, 31.4 KB | 4 files, 12.7 KB total (tokens in site.css; hero, sections and hero background split to keep the repo's existing cascade and tests) |

**Checks actually done (22 December 2026).**
- `node tests/structure.test.js`: 30 checks pass.
- `node --test tests/behavior.test.js tests/interaction.test.js`: 9 pass.
- Chrome headless via CDP at 390×844 and 1440×900: screenshots looked at; no sideways scroll (390 / 1440); call button visible on the first screen at both widths; first screen 3 text sizes, 2 fonts, one 4px radius, 0 shadows, 0 gradients.
- States: mobile menu open/close; custom validation error ("Enter the name the shop should use.", aria-invalid, focus on name); visit-note result (result region focused, note text, no overflow); radio row click updates copy, select, aria-checked, roving tabindex and selected row; no-JS first screen shows the h1 and call button; reduced motion: 0 elements with transitions or animations; 404 page renders with 3 sizes and no overflow; first Tab shows a 3px brass focus outline on the skip link.
- FAQ section now has a real h2 "A few useful details" matching its aria-label (previously a `<p class="label">` under aria-label "Common questions").

**Unchecked / not done.** Cold review by a fresh reviewer for this hero; Safari/Firefox; formal WCAG audit; Lighthouse/performance measurement; real phone answer or owner acceptance; GitHub Pages remains disabled and canonical URLs still point at the non-live Pages URL.

**Files changed.** index.html, 404.html, site.css, refinement.css, finishing.css, hero-background.css, site.webmanifest (theme/background colour), DESIGN.md, README.md. No JS changed.

## Share card refresh — 26 December 2026

The 22 December design pass changed the page but not the social share image: `og-image.png` was still the earlier dark card (`#15181d` background, `#e0b94b` left bar, "CARDIFF WEBSITE" eyebrow, bold sans title) and `assets/share-source.html` was an even older light layout (`#f5f7f6`, `#253537`, `#e1eaeb`) that no longer reproduced the image. Both were rebuilt from the page's own tokens and copy.

**Idea sentence.** A share card is the hero at card size: pale-blue wall, the shop's name in Fraunces, the h1 line, the address, phone and listed hours, beside the black-framed service board with Men’s haircut selected in gold.

**Signature move.** The black-framed service board (ink frame, gold rail, glass rows, gold selected row with a 4px radio ring) — the same element that carries the hero, so a shared link looks like the page it opens.

**What was copied from where.** Tokens and component rules from `site.css`, `refinement.css` and `finishing.css`; copy from `index.html` (hero label, h1, address, phone, ribbon hours, board rail, service names) and `experience.js` (the selected-service line); fonts from the repo's own `assets/dm-sans.woff2` and `assets/fraunces.woff2`. No new facts, prices, claims or third-party assets.

**Rejected directions.** (1) Keeping the dark card and only swapping its colours — it would still be a different composition from the page. (2) A photo-led card — the repo has no licensed shop photography, and stock photos would imply the premises. (3) A text-only card — it would drop the one element that makes the page recognisable.

**Swap and squint tests.** Swap test: replacing the name and address with another barber's would leave the board and the "Cuts, trims and shaves on Station Road." line, which are specific to this shop's page; the card is not a generic template. Squint test: at card size the pale-blue field, the dark board and the gold selected row survive; the label and hours are secondary. Blind test: not run with a fresh reviewer (unchecked).

**Unslop / taste audit.** No coloured left borders (the old gold bar is gone), no gradients, no shadows, one 4px radius, two local faces, plain copy from the page. The card repeats "56a Station Road" in the hero label and the address line — kept because both are the page's own wording; flagged as a two-way-door choice.

**Checks actually done (26 December 2026).** `node tests/structure.test.js`: 31 checks pass (new check: share source carries the five site tokens and none of the stale ones; rendered PNG is 1200×630, 8-bit non-interlaced, dominant colour `#e4edf1`). `node --test tests/behavior.test.js tests/interaction.test.js`: 9 pass. Rendered with Chrome headless at 1200×630 and looked at; pixel sample: `#e4edf1` 76.0%, `#f3f8fa` 10.4%, `#1d292c` 8.2%, `#d6c49c` 2.7%. Before: old card dominant `#15181d` 93.7% with `#e0b94b` 1.4%.

**Unchecked / not done.** Fresh-reviewer blind test; Safari/Firefox rendering of the card; real social-platform preview fetch (no deployment); owner acceptance.

**Files changed.** `assets/share-source.html`, `og-image.png`, `tests/structure.test.js`, `README.md`, `DESIGN.md`. No page HTML, CSS or JS changed.

## Mobile menu runtime coverage and legacy listener removal — 27 December 2026

**Workaround audit (26 December standing check).** Reviewed every legacy-browser branch in the code. Only `direction.js` had an explicit one: `if(mq.addEventListener)…else mq.addListener(…)`. The page already depends on `replaceChildren` (Chrome 86 / Safari 14 / Firefox 78), optional chaining (Chrome 80 / Safari 13.1 / Firefox 74) and `hourCycle` (Chrome 73 / Safari 13 / Firefox 58); `MediaQueryList.addEventListener` is Chrome 84 / Safari 14 / Firefox 69 — older than the floor set by `replaceChildren` — so the `addListener` fallback was unreachable and was removed. The clipboard `execCommand` fallback, `<noscript>`, the `IntersectionObserver` guard and the Safari/iOS CSS prefixes stay: each still does something a supported browser needs.

**New tests.** `tests/navigation.test.js` runs `direction.js` against a small DOM stub: open/close, Escape focus restore, Escape while closed, outside click, toggle click not treated as outside, nav-link focus handoff to the section (`tabindex="-1"`, `preventScroll`), phone link closing without moving focus, breakpoint close, and the absence of the legacy listener. 10 tests.

**Checks.** `node tests/structure.test.js`: 32 checks pass. `node --test tests/behavior.test.js tests/interaction.test.js tests/navigation.test.js`: 19 pass. Before (HEAD `f32181e`): the new structure check failed (`not ok - no legacy MediaQueryList listener fallback remains`) and the legacy-listener test failed.

**Files changed.** `direction.js`, `tests/structure.test.js`, `tests/navigation.test.js`, `README.md`, `DESIGN.md`. No page copy or layout changed.

## Beautiful-UI pass — 29 December 2026

**Design bar check (Henry, 29 Dec).** One visual anchor per screen: the black-framed service board (hero) and the numbered service rows (services). One accent colour per screen: brass `#7a5a16` on the pale-blue wall, gold `#d6c49c` on the ink band. Real materials and soft shadows: SVG paper grain on the wall; a `--shadow` token on the board and the directions plate; a deep drop shadow plus a light top edge on the form card. Big numerals: 01–04 on the services. One idea per screen: hero = the board, services = the numbered list, visit = the live open/closed line.

**What changed.**
- Services list (`index.html`, `finishing.css`): `li` rows became `a.service-row` whole-row links with a decorative numeral (`service-num`, Fraunces 32px brass), the name as `h3` (Fraunces 20px) and a `service-go` cue ("Ask about this →", 13px brass, nowrap). Selected row: soft `rgba(214,196,156,.34)` wash (the 3px brass left bar — unslop rule 1 — is gone); hover: `rgba(29,41,44,.05)`.
- Shadows: new `--shadow` token (`site.css`); applied to `.service-board` (`refinement.css`) and `.map-art`; the form card also gets `inset 0 1px 0 rgba(255,255,255,.9)` (dark-mode rule 8: thin light top edge).
- Material: `body` gets a 4%-opacity `feTurbulence` SVG grain data URI (no third-party request; CSP `img-src 'self' data:` already allows it).
- `#visit-status` is `display:block` Fraunces clamp(24px, 5.5vw, 30px) — the live "Listed open until 5pm" line is now the visit screen's anchor.
- `.inline-error` uses a full 1px brass border + 4px radius instead of a coloured left border (unslop rule 1).
- Tests: the service-links check now asserts the numbered whole-row links; new check "stylesheets keep balanced braces" (caught a missing `}` during this pass — the one real bug in the first attempt).

**Screens at 390px (Chrome CDP, 390×844, dsf 2).** Hero: unchanged copy, the board now carries a soft shadow and the wall a faint grain. Services: 01–04 in gold Fraunces, the selected Men’s haircut row washed gold. Visit: "Listed open until 5pm" set at 24px display size. No horizontal overflow (`scrollWidth 390`).
**Checks:** 33 structure checks pass; 19 runtime tests pass; `git diff --check` clean.
**Unchecked:** Safari/Firefox; a fresh-reviewer blind test; Lighthouse re-run.
**Files changed:** `index.html`, `finishing.css`, `site.css`, `refinement.css`, `tests/structure.test.js`, `README.md`, `DESIGN.md`.
