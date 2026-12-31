# grahams-gents-barbers

Independent zero-dependency static site for Henry Goldsmith. Open index.html via any static server. No build or paid services required.

## Functional scope
Forms prepare a visible visit note to read or copy on a call. Phone links open the visitor's dialler; no message is automatically sent. A reference is local, not a server booking. No payments, confirmed bookings, delivery promises or invented prices.

## Before owner launch
Confirm contact details, hours, service/menu content and accessibility needs with the owner. Replace the candidate GitHub Pages canonical/social URLs with the actual deployment URL. Search indexing is blocked by robots.txt pending owner launch approval. Remove that block and submit sitemap.xml only at approved launch. No real merchant checkout is configured.

## Security and privacy
No third-party scripts, fonts, trackers or card handling. Executable JavaScript is self-hosted and CSP permits only self scripts. Form input is escaped or inserted as text. Visit details stay in the current tab; nothing is stored or sent.

Prepared 15 November 2026.

## Verification — 15 November 2026
Browser checks: 375px, 390px, 768px and 1440px widths; no horizontal overflow. Form flows exercised without sending an email or calling. All local assets, scripts, JSON-LD, single h1 and external-link protections checked. Not tested: live telephone ownership, owner acceptance, live checkout, Safari/Firefox, Lighthouse, formal WCAG certification or Google Rich Results.

## 15 November 2026: reference-led design and evidence pass
See DESIGN.md for sources, design decisions and attribution. Live Maps and publicly accessible social details were audited; full private/social archives were not accessible. Site changes use confirmed details, original code-native illustrations and keyboard/touch interaction. No client launch or payments enabled.
## Final polish — 15 November 2026
Scroll-reveal section entrances (IntersectionObserver, reduced-motion safe), pointer parallax on the hero visual (fine-pointer only), Daisy shortlist-count pop feedback, and added structured data: contactPoint, hasOfferCatalog (barbers) and FAQPage schema, plus og:locale/og:site_name/twitter parity and sentence-case ribbon copy. All zero-dependency, still no pricing or unverified claims. Verified one h1, strict script policy, no overflow at 375/768/1440/1920, and keyboard/touch flows.

## Vibrancy pass — 15 November 2026
Brand-specific vibrancy layer appended to site.css: richer gradients and section depth, gradient headline/section headings, gradient primary buttons and glowing hover/selection states. All zero-dependency; respects prefers-reduced-motion; strict CSP unchanged; one h1 retained; no unverified claims added.

## Cleanup — 16 November 2026
Removed the unused scroll-reveal/parallax/pop CSS from site.css and the matching `data-reveal` attributes: no script ever activated them, superseding the decorative-motion notes above. Removed inert card-rack logic from direction.js. Preloaded Fraunces alongside DM Sans, set the web app name to the business name, added `aria-live="polite"` to the once-a-minute visit-status text, and replaced a hard-coded 2026 date used to name weekdays with a direct lookup. No business details, flows or launch settings changed.

## Second cleanup — 16 November 2026
Removed branches that could never run on this site: the Best Cut `studio` hour variants in app.js and experience.js (the body class here is `heritage`), and the photo-gallery/dialog module in refinement.js (this page has no gallery). The nav highlight — the only part that ran — is unchanged. Visit-note validation and listed opening hours are identical.

## Third cleanup — 16 November 2026
Trimmed experience.js to the three behaviours this page uses: service selection, the visit-status clock and the copy helper. Card-rack and booking-form code (and the `SiteUX.iso`/`pretty` helpers they alone used) had no matching elements here. Consolidated the two HairSalon JSON-LD blocks into one node with `hasOfferCatalog` and dropped the empty `sameAs` array; the business facts and offer list are unchanged.

## Shared London clock — 16 November 2026
`SiteUX.london()` now derives London wall-clock fields with `Intl.DateTimeFormat` rather than parsing a locale-formatted string, and `SiteUX.iso()` is shared with app.js. Loaded experience.js before app.js so the single helper is available at startup. The date input refreshes its min/max on focus, and submit recomputes the 120-day ceiling instead of trusting a stale attribute. Business rules and displayed hours unchanged.

## Dead files — 16 November 2026
Removed four source files that no HTML, CSS or JavaScript in this repo referenced: `style.css`, `direction.css`, `visit-collection.css` and `visit-collection.js` (about 28 KB). Their live rules are already present in the loaded stylesheets. Generated and source assets, including `assets/share-source.html`, were kept.

## Radiogroup for hero services — 16 November 2026
The four mutually exclusive hero service buttons are now a labelled ARIA radiogroup with `aria-checked`, a single tab stop and Arrow/Home/End navigation; the selected styling and form sync are unchanged. Audited in the browser: radios expose the right names/states, arrow keys move selection and focus, and the selected button keeps its cream background. Hostile form input still renders as literal text.

## Hint and live feedback — 16 November 2026
Associated the preferred-time hint with its field via `aria-describedby`, and made the service-copy line a polite live region so keyboard and screen-reader users hear the selection change. Re-checked that a valid note still builds and that editing a field hides stale output.

## Tests — 16 November 2026
Added `tests/structure.test.js`, a dependency-free contract suite run with `node tests/structure.test.js`. It checks the single h1 and unique IDs, local asset and CSS references, JSON-LD and opening hours, strict CSP, script order, radiogroup semantics, field labels and hint association, safe external links, the manifest name, the pre-launch indexing block and absence of the removed legacy modules. All 12 checks pass; a deliberate mutation of the radiogroup role was caught by the suite.

## Status and highlight polish — 16 November 2026
The navigation observer now clears `aria-current` when no observed section is in view, instead of leaving the last section highlighted. The visit-status line writes only when its text actually changes (so the polite live region is not re-announced every minute) and re-renders when a hidden tab becomes visible again. Browser re-check: status stays correct and unchanged across a visibility event; no console errors. Scroll-driven highlight was not re-verified because this session's browser tool could not scroll the tab.

## Test suite extended — 16 November 2026
The contract suite now has 14 checks, adding assertions that the honeypot is hidden from assistive tech and keyboard users, and that no third-party runtime asset or inline event handler is present. Two first-draft assertions were wrong (the `aria-hidden` sits on the wrapper, and `canonical` is a metadata link, not a runtime asset); both were corrected after the suite caught them rather than loosening the check.

## Not-found page — 16 November 2026
`404.html` now uses the site stylesheet, the same self-only CSP and a `noindex` flag. It offers a styled route home and the shop's phone number instead of bare browser defaults. Browser-rendered with no console errors; the contract suite includes the fallback and now also checks that og-image.png is 1200×630 and sitemap.xml matches the canonical URL. 16 checks pass.

## CSS prune — 16 November 2026
Removed style rules whose selectors referenced only class names present in neither the HTML nor the loaded JavaScript, saving about 14 KB (roughly a quarter of the loaded CSS). The loaded sheets were served side by side before and after: all 134 rendered elements had identical computed styles, with no console errors and working service selection, note building and menu behaviour. The contract suite now also checks that every static class keeps a CSS rule.

## Clipboard fallback focus — 16 November 2026
The `execCommand` copy fallback now restores focus to the control that invoked it. Reproduced in the browser with `clipboard.writeText` forced to fail: focus previously fell to `<body>`; it now returns to the invoking button.

## Theme colour — 16 November 2026
Aligned `theme-color` with the Graham's hero background (`#1d292c`) and added a check tying the two together.

## Nav highlight made verifiable — 16 November 2026
Moved the section-highlight update into `SiteUX.navHighlight(visibleId)` so the exact logic used by the IntersectionObserver can be exercised directly, since this browser never delivers observer callbacks. Browser verification: `visit` → `#visit`, `services` → only `#services`, `null` → no highlight, re-selecting `visit` → `#visit` again, with no console errors. Also added checks for the callable clear path and the responsive/reduced-motion breakpoints; 20 contract checks pass.

## Parallel audit sweep — 16 November 2026
Four independent read-only audits (security, accessibility/UX, design details, correctness/tests) fed one integrated change set:
- Accessibility: distinct `aria-label`s for the four "Ask about this" links; opening the mobile menu focuses its first link; validation errors get a stable `aria-describedby`/`aria-invalid` pair and clear on edit; copy feedback moved out of the result live region into its own polite status.
- Correctness: `MediaQueryList` listener falls back to `addListener`; the section observer tracks all observed entries rather than only changed ones; initial service state is applied on load; JSON-LD service name uses the same typographic apostrophe as the page; `og:title` matches the document title.
- Details: favicon and web manifest use the final brand palette; the 404 page loads the token-finalising sheets; one error red; removed an inert Fraunces axis declaration; smoothed the h1 size across the 800px breakpoint.
- Reliability: when clipboard copy fails, the note is actually selected and focused with an actionable message.
The security audit found no remaining concrete weakness. Contract suite grew to **26 checks** (now 27 with hour-table parity).

## Browser verification — 17 November 2026
Lighthouse on the local build scored 1.0 accessibility, 1.0 best practices and 1.0 SEO with zero failures. Real IntersectionObserver callbacks confirmed the nav highlight: top → none, `#visit` in view → `#visit`, `#services` in view → `#services`, back to top → none. At a 215px viewport the form column caused 13px of horizontal overflow; the ≤360px rule now constrains the grid track with `minmax(0,1fr)` and reduces form padding, and the document no longer overflows. The service-link accessible names now include their visible "Ask about this" text, satisfying axe's label-content-name rule. The test suite has 27 checks. Browser verification: menu focus "Services", error shown/described/cleared, copy failure selects the note and keeps the button label stable, 404 accent `#65532f`. A 134-element before/after computed-style comparison found exactly one intentional difference — the newly selected initial service row.

## Social metadata parity — 17 November 2026
Added explicit `twitter:image` and `twitter:image:alt` matching the Open Graph values, completing the card parity declared by `twitter:card`. The contract suite now has 28 checks and asserts that parity.

## Dead CSS follow-up — 17 November 2026
Removed a further ~8.3 KB (21%) of stylesheet rules whose selectors only referenced classes from other brands or templates absent from this page (`.jiro-*`, `.coffee-*`, `.photo-hero`, `.studio`, `.address-panel`, and similar), including the dead ≤440px breakpoint and empty media blocks. Verified inert by serving original and pruned copies side by side and comparing computed styles for 176 elements at 1905px: zero differences. The contract suite now checks the real ≤360px form-grid rule instead of the dead one, and fails if a CSS class token unused by the page is reintroduced. Corrected the scope line above (phone links, not email links). No business details or launch settings changed.

## Mobile menu focus and guard tests — 17 November 2026
An independent review found that activating a mobile nav link hid the menu while focus was still on the link, dropping focus to `<body>`; the page scrolled to the section but keyboard users lost their place. Nav links now hand focus to the target section (`tabindex="-1"` and `preventScroll`) while Escape and outside clicks still return focus to the Menu button. Added source guards for six behaviours the static markup checks could not see (honeypot short-circuit, Sunday and past-time guards, result focus, radiogroup keys, nav-link focus handoff): 30 checks pass. Browser-verified at 305px: menu focus, Escape, both fragment links and the phone link. No horizontal overflow at 305/360/753px; reduced-motion emulation disables transitions.

## Runtime tests — 17 November 2026
Added two dependency-free DOM harnesses. `tests/behavior.test.js` runs `app.js` and exercises the visit-note form: date limits from the shared clock, honeypot short-circuit, Sunday rejection with error association, weekday note content and result focus, Saturday and past-time validation, and clearing stale output on edit. `tests/interaction.test.js` runs `experience.js` and covers initial radiogroup state, click selection, Arrow/Home/End keys with focus movement, and ignoring unrelated keys. Run everything with `node --test tests/*.test.js` (30 static checks plus 9 runtime tests, all passing). Temporary mutations — changing the Sunday guard, and disabling the arrow-key handler — made the relevant tests fail, then restoring each file returned the suite to green, so the harnesses catch real regressions. Clocks are fixed stubs; no live date, business fact or launch setting changed.

## Specific-website-design pass — 22 December 2026
Replaced the dark ghost-wordmark hero with a pale-blue wall and a black-framed service board (gold rail, four radio rows, gold selected row) beside the copy; removed the three eyebrow labels, unified h1/h2 on one display size, one 4px radius, zero shadows and zero gradients, and rewrote the four stylesheets around one token block (31.4 KB to 12.7 KB). First screen now has 3 text sizes, 2 fonts and one radius at 390 and 1440px. The FAQ section now has a real h2 matching its aria-label. All 30 structure checks and 9 behaviour/interaction tests pass; screenshots and states checked in Chrome at 390x844 and 1440x900. No business facts, prices, hosting or indexing changed. See DESIGN.md for the idea sentence, references, rejected directions, signature move and swap/squint notes.

## Share card refresh — 26 December 2026
Rebuilt `assets/share-source.html` and re-rendered `og-image.png` (1200×630) in the current pale-blue wall and black-framed service board design. The card uses the site tokens (`#e4edf1`, `#1d292c`, `#d6c49c`, `#7a5a16`, `#f3f8fa`), the local Fraunces and DM Sans faces, and only copy already on the page: the hero label, the business name, the h1 line, the address, the phone number, the listed hours and the four-row service board with Men’s haircut selected. The previous dark card (`#15181d` background, `#e0b94b` left bar, "CARDIFF WEBSITE" eyebrow) and the older light share source (`#f5f7f6`, `#253537`, `#e1eaeb`) are gone. The contract suite now checks the share source palette and the rendered image's dominant colour; 31 checks pass. No business facts, prices, hosting or indexing changed.

## Mobile menu runtime tests — 27 December 2026
Added `tests/navigation.test.js`, a dependency-free DOM harness that runs `direction.js`: opening and closing the menu, Escape returning focus to the toggle, the outside-click close, the phone link closing without moving focus, nav links handing focus to their section, and the desktop breakpoint closing the menu. Removed the `MediaQueryList.addListener` branch from `direction.js`: the page already requires `replaceChildren` (Chrome 86 / Safari 14 / Firefox 78) and `MediaQueryList.addEventListener` landed earlier (Chrome 84 / Safari 14 / Firefox 69), so no browser that can run the page reaches that branch. The contract suite adds a guard that the fallback stays gone. 32 structure checks and 19 runtime tests pass (`node tests/structure.test.js`; `node --test tests/*.test.js`). No page copy, layout, business facts, hosting or indexing changed.

## Beautiful-UI pass — 29 December 2026
Design pass against the fleet design bar (one strong visual anchor per screen, one accent colour per screen, real materials and soft shadows, big numerals, one idea per screen) plus the unslop rules 1–5, the taste rules and the dark-mode rules:
- Services: every row is now one whole-row link — big Fraunces numeral (01–04), the service name in Fraunces, and an "Ask about this →" cue; the selected row is a soft gold wash instead of a 3px left bar (unslop rule 1) with a hover tint (rule 8). The structure check was updated with the markup.
- Soft shadows: a shared `--shadow` token on the service board and the directions plate; the visit-note form gets a deep soft shadow and a 1px light top edge (dark-mode rule 8).
- Material: a 4% SVG paper grain on the pale-blue wall.
- Live status: `#visit-status` is a display line (Fraunces, clamp 24–30px) so the open/closed state reads at a glance.
- `.inline-error` lost its coloured left bar and gained a rounded brass outline.
- Checks: 33 structure checks (new: balanced CSS braces) and 19 runtime tests pass; the 390px render has no horizontal overflow. Before/after phone screenshots taken in Chrome via CDP (390×844, dsf 2).
