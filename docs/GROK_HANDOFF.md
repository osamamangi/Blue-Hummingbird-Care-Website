# Blue Hummingbird Care website — Grok handoff

**For:** Grok Bot Website Development Team  
**From:** Cursor Grok session with Damon (Product Manager)  
**Date:** 12 December 2026  
**Repo:** `F:\Blue_Hummingbird_Care_Website`  
**GitHub:** https://github.com/osamamangi/Blue-Hummingbird-Care-Website (public, `main`)  
**Figma:** https://www.figma.com/design/ztWu4nxqi8tHYIxXhOb7Qb — “Blue Hummingbird Care Website UI”

This file is the working state of the **front-end only** static site. Match Figma for layout, colour, type, and icons. Do not change the Figma file unless Damon asks.

Older brief: `docs/FIGMA_BUILD_CONTEXT.md`. Screen exports: `docs/figma-screens/`. Where this handoff disagrees with the older brief, **this file wins** (Damon locked later).

---

## 1. What this is

Static multi-page site for Blue Hummingbird Care Ltd.: non-medical in-home support for seniors in Greater Victoria, BC. No nursing. Emergencies: call 911.

- HTML + `css/site.css` + `js/site.js` + `js/scene.js` (three.js background)
- No framework, no build step
- Light and dark via `color-scheme` + `light-dark()` CSS. **Do not hardcode white backgrounds** or dark mode will break
- Forms POST to FormSubmit. No on-site payment
- Local preview: `python -m http.server 8765` from the repo root. Hard-refresh **Ctrl+F5** after CSS/JS changes
- Cache bust: every HTML file currently uses `css/site.css?v=75` and `js/site.js?v=24`. Bump both when you change those files

---

## 2. Locked business facts

Use these exactly. Do not invent quotes, staff names, extra towns, or extra prices.

| Item | Value |
|---|---|
| Legal name | Blue Hummingbird Care Ltd. |
| Email | `info@bluehummingbirdcare.ca` |
| Phone | `1 672 974 7065` (`tel:+16729747065`) |
| Office | `202 - 1007 FORT STREET, VICTORIA BC V8V 3K5, CANADA` |
| Service area copy | Greater Victoria, Victoria, Sidney, Westshore only |
| Consultation | Free. In-home, phone, or video. **Visible phrase “45-minute” / “45-Minute” was removed sitewide** |
| Booking summary Duration | Always **“10 minutes”** (visible only). Hidden form field still `name="duration" value="45 minutes"` |
| Paid rates | Intro visit $50 CAD for 3 hours. Then $50 CAD/hour, 3-hour minimum. Full day (8 hours) $350 CAD |
| **Never say** | “first 2 hours free”, “2 free hours”, or similar — even if an old Figma Terms panel still says it |
| Hours (Contact) | Mon–Fri 8–8, Sat 9–1, Sun Closed |
| Facebook | Footer Facebook mark only (white “f” on navy `#0E4F7A`). Profile “coming soon” |
| Map | OpenStreetMap of Greater Victoria. Do **not** embed Google Maps until Damon supplies a key |
| FormSubmit | `https://formsubmit.co/ajax/info@bluehummingbirdcare.ca` (public inbox, not a secret) |

---

## 3. File map

```
index.html, services.html, pricing.html, book.html, about.html, careers.html, contact.html, 404.html
legal/privacy.html, legal/terms.html, legal/accessibility.html   ← source articles for the popup
css/site.css
js/site.js          ← theme, header, scrollbars, legal dialog, forms, custom select, booking calendar
js/scene.js         ← three.js particles / petals / hummingbird; pointer-events none so clicks pass through
assets/brand/       ← logos, favicon, Facebook f, social preview. KEEP these
assets/photos/      ← current photos (see §12 — replacement is unfinished)
docs/figma-screens/ ← Figma exports for visual comparison
firebase.json       ← hosting headers + CSP
.gitignore          ← .env, keys, credentials, node_modules, _frames
```

Brand assets:

- `assets/brand/logo.png` — wordmark (header CTA band, footer)
- `assets/brand/logo-lockup.png` — lockup (header logo, legal dialog header)
- `assets/brand/logo-mark.png` — **transparent PNG, How it works section only**, displayed 220×166, **no white plate**
- `assets/brand/facebook-f.png` — official white f
- `assets/brand/favicon.png`, `social.png`

White plate in dark mode applies to `.logo` and `.cta-band .mark` only. **Not** `.section-head .mark`.

---

## 4. Design tokens (do not flatten)

`:root` in `css/site.css` uses `color-scheme: light dark` and `light-dark()`. Theme is stored in `localStorage` key `color-scheme` (`light` / `dark` / unset = follow system). An inline script in each page head applies it before paint.

Key colours:

- Fill / primary button: `#1378AF` (`--fill`), hover `#0F6698`, press `#0C5A87`
- Bright / How it works numbers & icons: `#1796DB`
- Navy text: `#0E4F7A`
- Sky: `#69C0EF`
- Maroon fill: `#A93F3F`
- Pink: `#AB5883`
- Footer hover underline: **`#9E3B3B`** (Quick links, Services, legal links only)

Font: **Figtree** from Google Fonts (400/500/600/700). Nothing else.

Radius: 8 / 12 / 20 / pill 999. Content wrap ~1200px.

Dark mode rule: if you add a background, use `light-dark(...)` or a token. A leftover `home.css` with hardcoded whites was deleted because it broke dark mode.

---

## 5. Shared chrome

### Header

- Sticky `.site-header`, `z-index: 5`, `overflow-anchor: none`
- Compact hysteresis in `onScroll`: compact when `scrollY > 120`, expand only when `scrollY < 8`. This stops shrink/grow flicker
- Compact hides `.utility` (text size + contrast)
- Theme toggle: crescent moon, knob-centered in both themes
- Phone in header: `1 672 974 7065`
- Primary CTA: “Book a Free Consultation”
- Mobile: hamburger opens `#mobile-menu` dialog

### Custom pill scrollbars

Windows Chrome ignores `::-webkit-scrollbar` radius when `scrollbar-color` is set, so native bars are hidden and a DOM pill is mounted (`mountPill` in `js/site.js`).

- **Page bar:** `.pill-scroll.is-page`, `position: fixed`, **`z-index: 6`** (in **front** of the nav)
- **Times list bar:** inside `.times-wrap`, **`z-index: 1`** (must stay **behind** the nav)
- Drag uses pointer capture, forces `scroll-behavior: auto` on the scroller, and moves the thumb from the pointer so `html { scroll-behavior: smooth }` does not lag the thumb

Do not put every scrollbar at the same z-index. Damon already corrected that once.

### Cookie bar

`.cookie` until `localStorage.cookie-choice` is set (`accepted` / `declined`).

---

## 6. Page-by-page

### Home (`index.html`)

- Hero with kitchen photo `assets/photos/hero-kitchen.jpg`
- Three service cards: Home Help, Outings & Companionship, Pet Care
- How it works: number circles `#1378AF`, icons `#1796DB`, text `#0E4F7A`
- How it works mark: **only** `assets/brand/logo-mark.png` (transparent)
- Why families choose us: four 34px icons; first is the Figma leaf
- CTA band still uses `logo.png`

### Services (`services.html`)

- Leaf on “OUR CARE SERVICES”
- Three service rows: title 34px, description 18px, list 16px, blue checks 22px, maroon 36px icons
- FAQ: each item is its own card (12px radius, padding 18×24). Closed: light border. Open: `#F5FAFD` + `#69C0EF` border. Multiple can stay open. Animate with `interpolate-size` / `::details-content`

### Pricing (`pricing.html`)

- Leaf eyebrows
- Consultation band (no “45-minute” in the heading)
- Three pricing cards: calendar icon, CAD beside amount, blue checks, bottom info pill
- “No obligation” badge text **pure `#FFFFFF`**
- Offer button `.btn.offer-btn` “Book a Free Consultation” with CSS arrow `→`

### Book (`book.html`) — see §7

### About (`about.html`)

- Values icons: house `#69c0ef`, two people `#e7a598`, shield-check `#6dcec8`

### Careers (`careers.html`)

- Hero is the **Figma two-column** (photo + copy + “See open roles” / “Apply today”). Do not flatten this to a single column
- **Only** “Now hiring in Greater Victoria” is `.hiring-pill`
- Why-work-with-us: clock (blue), two people (coral), heart (coral), plain blue eyebrow (no leaf)
- Open roles: primary tag `#1378AF`, soft secondary tag, blue checks, location, outline “Apply now” with arrow
- Apply form: max-width 792px, padding 48px, placeholders, dashed upload 163px min-height, dash `#69C0EF` 1.5px / 6, shield note, full-width Submit. No extra “Tell us about yourself” heading
- Custom select on `select[name=position]` (same widget as Book)

### Contact (`contact.html`)

- Form and three cards share the **same top edge** (`.contact-grid > .form { margin-top: 0 }`, `align-items: start`)
- Cards: Call (`1 672 974 7065`), email, office hours
- Form: placeholders, shield note, full-width outline “Send message”
- Service area: map left, OSM credit under map, “Service area” / “Proudly serving Greater Victoria” / nearby communities on the right

### Legal source pages

`legal/*.html` are articles. Footer links with `data-legal` fetch them and `renderLegal()` builds the dialog. Direct navigation still works if fetch fails.

Terms **must** keep current pricing (3-hour minimum, $50 intro, $50/hour, $350 full day). Short version may still say the free consultation is 45 minutes; visible marketing copy should not use the hyphenated “45-minute” phrase.

### 404

Styled to Figma light/dark 404 frames.

---

## 7. Booking calendar and form (`js/site.js`)

Stepper labels: **Session / Date & time / Details / Confirm** (not “Confirm & pay”). No hover underline on stepper links.

Circles fill `.is-done` with the same blue as `.is-current` when:

1. Session — always
2. Date **and** time selected
3. Details ready: name, phone valid, email valid, service chosen
4. “I’m not a robot” checked

### Date

- Today and past days **cannot** be selected (`date <= today`)
- If a stored date is today or earlier, clear it
- Previous-month control disabled when no bookable future day exists in earlier months
- Click updates classes in place. Do **not** remount the grid on date click (that caused blink)

### Time list

- `.times` max-height shows **7 full slots**, 8th must not peek
- Padding `8px 28px 8px 12px` so `select-pop` (scale 0.94 → 1.06 → 1) does not crop the pill
- Selected outline is on `:checked` (`inset 0 0 0 3px var(--bright)`), not only `:focus-visible`, so it stays after click-away
- Press-and-hold: `.is-held` / `:active` scale **0.92**, then pop on release. `bindHold` on `.day` and `.slot`
- Slot mousedown `preventDefault` so the label does not scroll-focus the radio

### Custom dropdown (`.pick`)

Used for `select[name=service]` and `select[name=position]`.

- Native `<select>` must **not** sit inside a `<label>` (that opens the OS menu as well)
- Book: service field is `<div class="field">`
- `stopPropagation` on pick pointer/click; `preventDefault` on select mousedown/click
- Placeholder text comes from the empty option

### Validation (exact copy)

Show errors only after the field is `dataset.touched`.

**Phone** (`phoneProblem`):

- Empty → `Enter your phone number.`
- Invalid (disallowed characters **or** no digit) → **exactly** `Use only numbers.`
- Allowed characters: digits, space, `+ ( ) [ ] { } . -`

**Email** (`emailProblem`):

- Empty → `Enter your email address.`
- Bad format → `Enter a valid email address, like name@example.com.`
- Regex: `^[^\s@]+@[^\s@]+\.[^\s@]+$`

`.field-error` wraps (`overflow-wrap: anywhere`). `.form-grid` uses `minmax(0, 1fr)` and `align-items: start` so columns stay top-aligned.

### Forms

All `form[data-deliver]` → FormSubmit AJAX. Honeypot `_honey`. Files max 5 MB. Careers drop zone sets `input.files` via `DataTransfer`.

---

## 8. Legal popups (Privacy, Terms, Accessibility)

Built in `renderLegal()`. Chrome matches Figma: logo header, ON THIS PAGE nav, short-version card, numbered cards, Back to top, Contact us.

Dialog: `width: min(980px, calc(100vw - 32px))`, height `min(760px, calc(100vh - 32px))`, radius 20px, **1px outline** `light-dark(#d3e0ea, #3d5a78)`.

### Left nav

- Default: **first option selected** (`01 …`) as soon as the panel opens
- Click keeps that item selected even if the card cannot scroll fully to the top (`stick`)
- Wheel / touch / key on the scroll pane clears `stick` and follows scroll again
- **Selection frame** `.legal-indicator` slides (`transform` + `height`, 340ms) from the previous row to the next. Do not put the pill background on the `<a>` itself
- Press/release **zoom is on `.legal-copy` (the text) only**, not the frame. Hold scale 0.92, release `select-pop`
- Active row: white/navy pill + 3px blue bar on the left

### Close button (`.close-x`)

- `cursor: pointer` (hand)
- Hold scale 0.92, release `select-pop`, **then** close after ~280ms so the animation is visible
- Same widget on the mobile menu close button
- Capture-phase click handler in `js/site.js` intercepts `.close-x` inside an open dialog

### Short version card

Left accent `4px solid var(--sky)` (`#69C0EF`).

Active nav on scroll uses `getBoundingClientRect` vs the **scroll container**, not `offsetTop` (that highlighted the last section).

---

## 9. Footer hover underline

WillowGG-style, **no zoom**.

Applies to:

- `.footer-links a` (Quick links **and** Services columns)
- `.footer-legal a` (Privacy Policy, Terms of Service, Accessibility)

`::after` line, `scaleX(0)` → `scaleX(1)` from **center**, 200ms ease-out, colour **`#9E3B3B`**.

Do **not** add this zoom/underline to Contact phone/email, header nav, or buttons unless Damon asks.

---

## 10. Motion notes

`@keyframes select-pop`: 0% 0.94 / 55% 1.06 / 100% 1.

Used on: date cells, time slots, close button, legal nav **text**.

`prefers-reduced-motion: reduce` disables those transitions/animations and smooth scroll.

Background canvas (`js/scene.js`) must stay `pointer-events: none` (or equivalent) so it never steals clicks. Reduced motion: still frame.

---

## 11. How to keep working without breaking things

1. Front-end only. No payment, no Google Maps key, no backend.
2. After CSS or JS edits, bump `?v=` on **all** HTML files and tell Damon to Ctrl+F5.
3. Dark mode: tokens / `light-dark()` only.
4. Main scrollbar in front of nav (`z-index: 6`). Times scrollbar behind nav (`z-index: 1`).
5. Header compact hysteresis: 120 down / 8 up.
6. Custom select never inside a `<label>`.
7. Phone error string is sacred: `Use only numbers.`
8. Do not write “45-minute” / “45-Minute” in public copy. “45 minutes” as duration in FAQ/terms is OK.
9. Booking summary Duration stays “10 minutes”.
10. Do not restyle global `.ticks` (Careers uses a masked check; Services uses inline SVG checks).
11. How it works logo: only `logo-mark.png`, transparent, 220×166.
12. Careers hero: two-column with photo; only the hiring line is a pill.
13. Git: conventional commits. Do not `git config`. Do not commit `.env` or keys. Ask before commit/push unless Damon requests it.
14. Figma MCP (`user-figma-console`): `figma_pair_plugin` then `figma_execute` **without** `fileKey` in Cloud Mode. Pairing codes expire (~5 min).

---

## 12. Open / unfinished work

### Photos (blocked, last request before legal/footer polish)

Damon supplied **7** photos and asked to:

1. Use **only** those photos on the site
2. Remove Adobe Stock watermarks and ID text
3. Delete **all previous photos** from the project

**Not done.** Six of the seven files are Adobe Stock **previews** with watermarks. Stripping watermarks would ship unlicensed images. Ask Damon for **licensed Adobe downloads** (clean files). Then:

Suggested mapping:

| Use | Photo |
|---|---|
| Home hero | Two women at a walker in a living room |
| Home Help | Caregiver with a man on a sofa |
| Outings | Younger woman and older woman with a book |
| Pet Care | Woman with cat and dog in a yard (this one had no obvious stock mark) |
| About | Close portrait, hand on shoulder |
| Contact | Conversation on a sofa by a window |
| Careers | Caregiver combing hair |

Current photos still in `assets/photos/`: `hero-kitchen.jpg`, `hero.jpg`, `home-help.jpg`, `outings.jpg`, `pet-care.jpg`, `about.jpg`, `careers.jpg`, `contact.jpg`, `meal.jpg`.

**Do not delete brand PNGs** (`assets/brand/*`) unless Damon confirms. The site and Figma depend on them. “Delete all previous images” was aimed at stock photos, not logos.

Temp copies of the new files may exist under the agent attachments folder; they are **not** wired into the HTML.

### Other follow-ups Damon may still want

- Swap OSM for Google Maps when a key exists
- Facebook profile URL when the page is live
- Hosting cutover: Firebase is prepared (`firebase.json`); public site is still Squarespace until Damon approves
- `docs/FIGMA_BUILD_CONTEXT.md` still mentions “45-minute” in places; public pages were cleaned, that internal doc was not fully rewritten

---

## 13. Local git / GitHub

- Origin: `https://github.com/osamamangi/Blue-Hummingbird-Care-Website`
- Author used when committing (do **not** run `git config`): Osama Mangi, `30834182+osamamangi@users.noreply.github.com`
- At the start of the last session there were **uncommitted** edits across almost every HTML page, `css/site.css`, `js/site.js`, legal pages, and untracked `assets/brand/logo-mark.png`
- Later work (legal popup, footer underline, cache bumps) is also likely uncommitted. **Check `git status` before pushing**
- `.gitignore` already excludes secrets and `_frames/`

---

## 14. Verification checklist for the next agent

- [ ] Light and dark on Home, Services, Pricing, Book, About, Careers, Contact
- [ ] Header shrink without flicker; page scrollbar above nav; times scrollbar below nav
- [ ] Book: cannot pick today/past; prev month locks; 7 full time slots; selected outline stays; press/release pop; custom service dropdown without native menu
- [ ] Phone / email messages exact; step 3 fills only when details are valid
- [ ] Summary Duration “10 minutes”; no visible “45-minute”
- [ ] Careers hero two-column; hiring pill only; apply form 792px / dashed upload
- [ ] Contact form and cards same top; OSM area card
- [ ] Legal dialog: outline, first item selected, sliding indicator, text-only press zoom, close hand cursor + press/release then close
- [ ] Footer Quick links / Services / legal: center-out underline `#9E3B3B`, no zoom
- [ ] How it works mark is transparent `logo-mark.png` only
- [ ] Ctrl+F5 after deploys because of `?v=` cache

---

## 15. Contact for product decisions

Damon is the founder and final approver. Do not invent company facts. If Figma and this file conflict on **pricing or “free hours”**, this file and the live HTML win until Damon says otherwise.
