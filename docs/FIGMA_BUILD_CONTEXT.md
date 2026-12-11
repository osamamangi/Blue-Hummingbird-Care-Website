# Blue Hummingbird Care Ltd. — build context

Written 2026-12-09 after reading `F:\Blue_Hummingbird_Care_UI_Work\HANDOFF_FIGMA_BlueHummingbirdCare.md` and the live Figma file. This file is the working brief for the local site. Do not start building until Damon says to start.

Figma: https://www.figma.com/design/ztWu4nxqi8tHYIxXhOb7Qb — "Blue Hummingbird Care Website UI". Read live through the Desktop Bridge on 2026-12-09. The file was open on page "00 Cover, Flow & Design System".

The public site https://www.bluehummingbirdcare.ca/ stays as it is until the new local site is approved. Squarespace is the current host. Firebase is available for later hosting. No online payment.

## Decisions Damon locked on 2026-12-09

These override the older Figma rules where they disagree. The site is still not started.

1. **Hosting.** Build a custom site in this folder. After Damon approves it, host on Firebase and point the domain away from Squarespace. Do not change Squarespace or DNS during the local build.
2. **Booking.** The Book page accepts only the free 45-minute consultation. Each request emails `info@bluehummingbirdcare.ca` with the person's details. No paid session can be booked on the site. No payment.
3. **Consultation format.** In-home, phone, or video. The playable Book card that says "Phone call or video call only" is wrong. Use "In-home, phone, or video."
4. **Prices to show.** The intro is a 3-hour visit for $50 CAD, with no free hours. After that, $50 CAD/hour, 3-hour minimum. Full day (8 hours) is $350 CAD. Do not write "2 free hours" or "first 2 hours are free" on the public site, including Terms, unless Damon changes this. The free offer is the 45-minute consultation only.
5. **Theme.** First build includes light mode, dark mode, text-size controls (A− / A / A+), and high contrast.
6. **Places we visit.** The site may say we visit Greater Victoria, Victoria, Sidney, and the Westshore, in British Columbia, Canada. Do not add other towns, Gulf Islands, or Juan de Fuca to the "we visit" copy. Do not expand Westshore into Langford, Colwood, View Royal, or Sooke unless Damon adds those names. SEO targets are those same four names.
7. **Map.** Use the current OpenStreetMap of Greater Victoria for now (the label-free maps already in the Figma file, credit "© OpenStreetMap contributors"). Damon will create a Google Cloud account later and supply a Maps key. Swap About and Contact to a Google Map of Greater Victoria only after that key exists. Until then, do not embed Google Maps and do not screenshot Google Maps.
8. **Background.** One scene for the whole site, not only the Home hero. It contains blue particles, hibiscus petals, rose petals, and one small hummingbird in the logo colours. Damon treats those as the same scene. The field stays on the page and reacts to the pointer: movement, hover, unhover, and click or press. Clicks must still reach buttons and links. The canvas listens for pointer activity and does not block it. `prefers-reduced-motion` shows a still frame. Text contrast stays at the ratios in section 3. This overrides the older "hero only, never behind forms" rule. Keep the motion slow, with no flashing.

## 1. What this company is

- Legal name: Blue Hummingbird Care Ltd.
- Work: non-medical in-home support for seniors. No nursing. Emergency copy says call 911.
- Place: Greater Victoria, British Columbia, Canada. Legal and governing-law wording stays "British Columbia".
- Public email, approved: `info@bluehummingbirdcare.ca`. Use it exactly. No "(placeholder)" suffix.
- Registry facts from the handoff (OrgBook / BC Registries). Do not invent extra company facts. Do not publish a founding year, founder bio, team size, or island statistics unless Damon supplies them.
  - BC incorporation number: BC1574262
  - Business number: 743462236
  - Status: Active
  - Registered: January 23, 2026
- Founder and final approver: Damon Gauthier.
- Never invent quotes, testimonials, staff names, phone numbers, addresses, prices, or certifications.

## 2. What was read

Handoff compiled 2026-12-08, with section 6.8 as the later canvas update from 2026-12-09. Where 6.8 and an older rule disagree, the canvas wins for what is drawn. Open conflicts are in section 12 of this file. Damon still has to confirm several of them before they go on the public site.

Live Figma inventory on 2026-12-09:

| Page | Id | What is on it |
|---|---|---|
| 00 Cover, Flow & Design System | 0:1 | Cover, Site Flow, Foundations, Components, three.js Background Spec, Motion notes, Dark Masters, Mobile Masters, Motion Tokens, Interaction Spec, Prototype Flow, Book Interaction Masters, Legal Overlay Masters |
| 01 Desktop | 2:2 | 7 screens, dark twins, settled twins, 6 legal overlays, 404, cookie banners, favicon, Facebook preview |
| 02 Mobile | 2:3 | Same 7 screens, dark, settled, 14 menu overlays, 6 legal overlays, mobile 404, mobile cookie banners |

"01" through "07" are screens, not Figma pages. Playable set is 7 screens × desktop/mobile × light/dark = 28, plus 28 settled twins (theme toggle targets), 14 mobile menus, and 12 legal overlay instances.

### Desktop playable frames (page 01), confirmed live

| Screen | Light | Dark | Size |
|---|---|---|---|
| 01 Home | 7:1498 | 30:7391 | 1440 × 3199 |
| 02 Services | 8:2661 | 30:8128 | 1440 × 3540 |
| 03 Pricing | 8:3148 | 30:8562 | 1440 × 3676 |
| 04 Book | 8:3599 | 30:9184 | 1440 × 2574 |
| 05 About | 7:1693 | 30:9848 | 1440 × 4412 |
| 06 Careers | 8:2164 | 30:10311 | 1440 × 4049 |
| 07 Contact | 8:2825 | 30:10779 | 1440 × 2788 |

Desktop settled frames now use the `53:*` ids (Home light `53:15607`). Mobile playable Home light is `34:14470` (390 × 5293). Full id lists are in the handoff sections 4.1–4.5 and were re-checked against the live file for the top-level frames.

Also on desktop: 404 light `95:16433`, 404 dark `95:16578`, cookie light `95:16549`, cookie dark `95:16560`, favicon `95:16571` (64×64, from the real logo), Facebook preview `95:16573` (1200×630). Mobile 404 and cookie banners exist (`96:16916`, `96:16923`, `95:16878`, `95:16905`).

Screens reviewed visually on 2026-12-09: desktop Home, Services, Pricing, Book, About, and mobile Home. Dark frames are the same layouts on the dark tokens. Copy below was read from the desktop light frames, including FAQ answers that sit inside closed accordions.

Full-size exports of every playable screen, legal pop-up, mobile menu, cookie banner, and 404, in light and dark, are in `docs/figma-screens/` (70 images, saved 2026-12-10). See `docs/figma-screens/README.md`. Settled twins are not exported. They match these screens.

## 3. Design system (build to this)

Font: Figtree only. Google font. No other family.

Desktop type, from the handoff structure dump: Display / H1 56/64, section H2 34/42, lead 18/28, body 16/26, overline 13/18 uppercase. Legal overlay title 28px, body 16/25.6.

Mobile type (verified in the handoff): H1 34/42 Bold, H2 28/34 Bold, H3 20/28 SemiBold, Body 16/26, Small 14/22, Eyebrow 14/20 SemiBold, Button 16/24 SemiBold. Nothing under 12px. Mobile body 16px. Tap targets at least 44px.

Layout: desktop frame 1440, content 1200. Nav 122px, scrolled nav 64px. Mobile frame 390, side margins 20px, content 350. Mobile header is logo + "Book Now" (107×44) + 44×44 hamburger. No sticky bottom book bar (the master exists and stays unused).

Radius tokens: sm 8, md 12, lg 20, pill 999. Spacing: 4, 8, 12, 16, 24, 32, 48, 64, 96. Cards about 10–20. Legal panel radius 20. Logo plate radius 10.

One solid primary button per section uses `fill/primary` #1378AF and white label. Damon overrides that are on the canvas and should be kept until he says otherwise:

- Home hero primary button is maroon #A93F3F.
- Pricing featured Hourly Visit card stroke is maroon.
- Book "Confirm booking" is hibiscus pink #AB5883.

### Colour tokens

Two collections, same names. Light is `BHC Color`. Dark is `BHC Color — Dark`. Starter plan, so they are not modes of one collection.

| Token | Light | Dark |
|---|---|---|
| base/white | #FFFFFF | #0E1F31 |
| bg/tint-1 | #F5FAFD | #13283D |
| bg/tint-2 | #E5F5FE | #1A3350 |
| line/default | #EEF1F6 | #2E4A66 |
| text/navy | #0E4F7A | #EAF2F9 |
| text/muted | #5B6577 | #A7B6C6 |
| text/nav | #2B3A55 | #D3DEE9 |
| text/label | #4A566B | #B8C6D4 |
| brand/deep-blue | #1378AF | #45A5DC |
| brand/bright-blue | #1796DB | #33ABEC |
| brand/sky-blue | #69C0EF | #69C0EF |
| brand/maroon | #A93F3F | #D88787 |
| brand/hibiscus-pink | #AB5883 | #D08AB0 |
| fill/primary | #1378AF | #1378AF |
| state/primary-hover | #0F6698 | #0F6698 |
| state/primary-pressed | #0C5A87 | #0C5A87 |
| fill/maroon | #A93F3F | #A93F3F |
| fill/pink | #AB5883 | #AB5883 |
| text/on-fill | #FFFFFF | #FFFFFF |
| surface/logo-plate | #FFFFFF | #FFFFFF |

Do not use #1796DB as a fill behind white text (contrast 3.27:1). White on #1378AF is 4.85:1. Body text target is at least 4.5:1. Large text and UI at least 3:1.

Icons are bare, no tinted circle. Maroon = heart / care. Deep blue = practical (house, phone, check). Bright blue = step icons. Pink is rare. The Pet Care card currently reuses the Home Help house icon. Do not redraw the logo. On dark, the real logo sits on a white logo plate.

### Motion

| Token | Value |
|---|---|
| duration/hover, duration/press, duration/deselect | 150 ms |
| duration/knob, duration/state | 200 ms |
| duration/select-pop | 250 ms (125 up + 125 settle, scale 1 → 1.1 → 1) |
| duration/overlay | 180 ms dissolve |
| duration/entrance, duration/reveal | 350 ms, 60 ms stagger, 12 px rise |
| duration/decor | 400 ms fade |
| duration/page, duration/theme | 0 ms (instant cut) |
| easing/hover | cubic-bezier(0, 0, 0.2, 1) |
| easing/knob | cubic-bezier(0.4, 0, 0.2, 1) |
| easing/pop | cubic-bezier(0.34, 1.56, 0.64, 1) — only overshoot allowed |
| reduced-motion token | "instant swaps; no lift, no pop, no stagger" |

Hover changes colour, opacity, underline, or border. It does not change size or padding. `prefers-reduced-motion: reduce` stops the petal loop and skips lift, pop, and stagger. There is a second reduced-motion note in the handoff (150 ms linear fade). The variable in the file says instant swaps. Use the variable unless Damon picks the fade.

Hero entrance plays once. Section reveal is a dev behaviour (Intersection Observer or CSS view timeline), about 15% in view.

## 4. Shared chrome

Top utility row: "Text size A− A A+" and "High contrast". These are real controls to build, not decoration.

Nav links: Home, Services, Pricing, Book, About, Careers, Contact. Desktop button: "Book a Free Consultation". Mobile header button: "Book Now". Phone in the header is still `(250) XXX-XXXX`. That number is not real. Do not publish it.

Footer, repeated on the main screens:

- Blurb: "Compassionate, personalized in-home care that helps seniors in Greater Victoria live safely, comfortably and independently."
- Quick links: the seven pages.
- Services column: Companionship, Home Help, Outings & Errands, Respite Care.
- Contact: `(250) XXX-XXXX`, `info@bluehummingbirdcare.ca`, "Greater Victoria, British Columbia".
- "© 2026 Blue Hummingbird Care Ltd. All rights reserved."
- Privacy Policy, Terms of Service, Accessibility open as overlays, not separate marketing pages.
- "Proudly caring for our Greater Victoria community."
- Social: Facebook, Instagram, TikTok. Icon frames exist. Profile URLs were not in the file.

The 404 footer still shows a visible "Personal Care" link. The other footers hide Personal Care. Treat the hidden state as the rule until Damon says otherwise.

Cookie banner (radius 20, stroke `line/default`): "We use cookies to run this site and remember your choices." Buttons: Decline, Accept.

404: "Page not found. This page isn't available. The address may be wrong, or the page may have moved." Button: "Back to Home".

Social preview: "Blue Hummingbird Care" / "In-home care in Greater Victoria, British Columbia".

Favicon: the real logo, 64×64.

Forms that ask for a story (Contact, Book, Careers) include "I'm not a robot" and a warning not to put medical or health details in the form.

## 5. Page copy (desktop light, as on the canvas)

### 01 Home

Sections: Hero, Services, How it works, Why families choose us, CTA, then footer.

- Eyebrow is not used in the hero. Headline: "Caring help at home in Greater Victoria".
- Lead: "Compassionate in-home care that helps seniors live safely, comfortably, and independently in the place they love."
- Buttons: maroon "Book a Free Consultation", outline "Call Us (250) XXX-XXXX".
- Trust: "No obligation • No sign-up fees • Just real help". Mobile trust drops "Just real help" so it stays one line.
- Hero photo: caregiver and an older woman at a kitchen table. Alt from the handoff: "Caregiver smiling with an older woman at her kitchen table". Pexels 7551610, Kampus Production.
- Services eyebrow "OUR SERVICES". Heading "Personalized support for daily life at home".
  - Home Help — "Light housekeeping, laundry, meal prep, grocery help, and more." Learn more.
  - Outings & Companionship — "Friendly visits, walks, errands, medical appointments, and social time." Learn more.
  - Pet Care — "Dog walks, feeding and water, litter care, and company for the pet while you are out." Learn more. Photo: Pexels 34156910, Zoriana Rusyn, woman with a cat and a dog. Local file: `F:\Blue_Hummingbird_Care_UI_Work\photos\pet-care-pexels-34156910.jpg`.
- How it works. "Getting started is simple."
  1. Get in touch — "Call or book online. We’ll learn about your needs and what matters most."
  2. We match & plan — "We match you with a caring caregiver and create a flexible care plan."
  3. Care begins — "Your caregiver arrives and care starts — with kindness every step of the way."
- Why families choose us. "Local care. Kind hearts." "We’re a local Greater Victoria team passionate about helping seniors stay at home with dignity, comfort, and joy."
  - Local & Community-Focused — "Proudly serving Greater Victoria."
  - Caregivers You Can Trust — "Carefully screened, trained, and matched with you."
  - Flexible & Personalized — "Care plans that fit your needs and your schedule."
  - Compassion in Every Visit — "We bring the kind of care we’d want in our own home."
- CTA: "Ready to try care that truly cares?" "Book a free 45-minute consultation today. No obligation, just good conversation and a helping hand." Button "Book a Free Consultation". Hibiscus and hummingbird mark sits in this band. It is the real logo artwork, not a new drawing.

Personal Care is hidden, not deleted.

### 02 Services

- Header: "OUR CARE SERVICES" / "Our Care Services" / "Personalized support that helps seniors live comfortably, safely, and happily at home."
- Home Help — "Practical support to keep your home running smoothly and your life easier." Tasks: Light housekeeping, Meal preparation, Groceries & errands, Simple tech support, Family updates. Button "Book this service".
- Outings & Companionship — "Enjoyable time together and help getting where you want to go." Tasks: Rides to appointments, Walks, Conversation & companionship.
- Pet Care — "Day-to-day pet care at home, for the animals who keep seniors company." Tasks: Dog walks, Feeding and water, Litter care, Company while you are out.
- Personal Care is hidden. Its tasks, if it returns: Bathing & personal hygiene, Dressing, Grooming, Mobility assistance, Medication reminders. Label "Coming soon" in legal copy only.
- FAQ heading "Frequently asked questions".
  - How do I know if my loved one needs care? — "If your loved one consistently struggles with daily household tasks, personal chores, or pet care, extra support can help them maintain their independence safely at home. Contact us today for a free assessment to see how we can help!"
  - Are your caregivers trained and background-checked? — "Yes. All caregivers undergo vulnerable sector criminal record checks, hold current First Aid/CPR and FoodSafe certifications, and are fully bonded and insured under WorkSafeBC. Reach out to meet our trusted care team."
  - Can I combine services or change them later? — "Absolutely. We offer flexible care plans tailored to your evolving needs. Call us anytime to adjust your service options."
  - Do I have to sign a long-term contract? — "No long-term commitment is required. You may pause or adjust services as needed. Cancellations require 48 hours' notice to avoid charges for scheduled shifts. Get started with no risk today!"
  - Which areas do you serve? — Canvas text: "We proudly serve Greater Victoria, Sidney, and the Westshore communities. Contact our office to confirm service availability in your neighborhood." Public copy should say we visit Greater Victoria, Victoria, Sidney, and the Westshore. Drop "your neighborhood" if it invites other place names.
- CTA: "We’re here to help." "Let’s create a care plan that fits your needs and brings peace of mind."

The Sidney / Westshore sentence and the certification sentence are on the canvas. They conflict with older rules. See section 12. Do not add Saanich, Oak Bay, Esquimalt, Langford, Colwood, View Royal, or Sooke. Those names exist only as hidden list rows on Contact.

### 03 Pricing

- "HOW IT WORKS & PRICING" / "Care that fits your life. Simple, transparent pricing." / "From your first call to ongoing support, we make the process easy and clear—so you can focus on what matters most."
- Four steps: Free consultation (phone or video) → Care plan → Caregiver match → Care begins.
- Trial band: badge "No obligation". "45-Minute Free Consultation". "In-Home, Phone call or video call. Feel confident moving forward." Button "Book a Free Consultation".
- "PRICING OPTIONS" / "Flexible care. Transparent rates." / "No hidden fees."
  - 3-Hour Intro Visit — "No-Obligation 3-Hour Intro Visit for $50." Price "$50" "first 3-hour visit". Bullets: "3 hours for $50 CAD", "3-hour minimum first booking", "Meet your caregiver at home". Pill: "Introductory Rate • First Visit Only".
  - Hourly Visit — "Most popular". "Billed per hour. For occasional or part-time support." "$50 / hour". Bullets: "3-hour minimum per visit", "Flexible scheduling", "Daily living & companionship". Pill: "Standard Hourly Service • Flexible Hours". Maroon card stroke.
  - Full Day — "8 hours of in-home care, $50 less than booking by the hour." "$350 (save $50)". Bullets: "8 hours of in-home care", "Meals, activities & companionship", "Lower rate than hourly". Pill: "Full-Day Service • Best Value for 8 Hours".
- Note: "Personalized schedules can be arranged during your 45-minute care consultation. Minimum 3-hours booking for visit."
- "Request a custom quote" is hidden.
- Pricing-card buttons were removed. The pills are not buttons. Cards on this section are detached frames, not component instances. Do not "fix" that in Figma unless Damon asks.
- FAQ:
  - What is the 3-hour intro visit? — "Following our initial consultation, we offer an introductory 3-hour visit for just $50. If you are not completely satisfied, there is no obligation to continue. Book your intro visit today!"
  - How is billing handled? — "Invoicing is processed transparently with payments accepted via major credit cards and Interac e-Transfer. Contact us for detailed rate information."
  - Is there a minimum visit length? — "Yes, we maintain a 3-hour minimum per visit to ensure comprehensive, high-quality care. Schedule your first visit today."
  - Can I cancel or reschedule a visit? — "Yes. Notice must be provided at least 48 hours in advance. Late cancellations will be billed at the standard rate for the minimum 3-hour visit."
  - Do you offer custom care packages? — "We create tailored care plans based on individual requirements during your intake consultation. Call us today to design the right plan for your family!"
- CTA: "Not sure which option fits?" "Book a free consultation call and we’ll help you choose."

No 1-hour or 2-hour bookings. Currency is CAD. The site must not take payment. The $50 and $350 figures are information. Checkout, "Pay & confirm", and card fields stay off the site.

The visible intro card does not say "2 free hours". The Terms short version and the hidden Book cards still do. See section 12.

### 04 Book

This is the only booking flow. It is a consultation request, not a payment.

- "BOOK ONLINE" / "Book a free 45-minute consultation" / "We’re here to help. Choose a time that works for you and your loved one."
- Stepper: 1 Session, 2 Date & time, 3 Details, 4 Confirm & pay. Step 4 label still says "pay". The summary says no payment is needed.
- Only "Free 45-Minute Consultation" is visible. Description on the playable frame: "Phone call or video call only." State is selected. Free badge.
- Hidden, not deleted: "3-Hour Intro Visit" ("First 2 hours free, 3rd hour paid"), "Hourly Care" ("$50 CAD/hour, 3 hours minimum"), "Full Day (8 hours)" ("$350 CAD ($50 discount)").
- Calendar sample month: January 2027. Selected day in the summary: Thursday, January 14, 2027. Legend: Available, Selected, Booked.
- Times: 8:00 AM through 8:00 PM every 30 minutes (25 slots). 10:00 AM is the selected sample. The list scrolls inside a fixed viewport. The page does not grow to fit all 25.
- Details fields: Full name, Phone number, Email address, Service needed for (placeholder "Select an option"), Additional notes (optional). Helper: "Please don’t include medical details. We’ll discuss care needs with you directly." The hint `you@example.com` stays as a hint, not as a published address.
- Summary: Session Free 45-Minute Consultation, Date Thu January 14 2027, Time 10:00 AM, Duration 45 minutes, Rate $0.00, Total $0.00 CAD. Info: "No payment is needed for the free 45-minute consultation."
- "Pay & confirm" is hidden. "Confirm booking" stays (pink). Line under it: "Payment applies to paid sessions only."
- "I'm not a robot" sits above Confirm booking.

On submit, email `info@bluehummingbirdcare.ca` with every field the person entered, plus the session, date, and time. Do not charge a card. The calendar in Figma is a visual prototype (January 2027 is sample content). The real calendar has to be a working date picker, not a picture of January 2027.

Dropdown choices for "Service needed for" are not written out in the frame. Likely Home Help, Outings & Companionship, Pet Care, and "Not sure yet", but that list needs Damon's yes.

Desktop settled Book frames still say "In-Home, Phone call or video call" on the consultation card. The playable frames say "Phone call or video call only." The Pricing trial band says "In-Home, Phone call or video call."

### 05 About

- "ABOUT BLUE HUMMINGBIRD CARE" / "Boutique home care, with heart."
- "We are a local team helping seniors in Greater Victoria live safely, comfortably and independently at home, with one-on-one care shaped around each person’s story, routines and goals."
- Buttons: "Book a Free Consultation" and "Contact us".
- Our promise: "Care that feels like family, delivered like a professional." Two paragraphs about listening first, then a flexible plan, a personality match, staying in touch, and clear pricing.
- Values: Boutique care. Caring, screened caregivers. Clear and honest.
- How we match: Get in touch → "3-Hour Intro Visit for $50" ("Meet us at home, no obligation") → Your caregiver match → Ongoing check-ins.
- Service area: "Proudly serving Greater Victoria". "We provide in-home care across Greater Victoria and nearby communities. Not sure if we cover your area? Just ask." Map credit "© OpenStreetMap contributors". Alt: "Map of our home care service area". The image has no city labels and no pin.
- FAQ "Questions families ask":
  - Same "needs care" answer as Services.
  - Are your caregivers screened and trained? — "Yes. Every caregiver is carefully screened and trained before their first visit, and supported by our team on an ongoing basis." This is the milder About answer. The Services answer lists checks and certificates. They do not match.
  - Can we meet the caregiver first? — "Yes. We match caregivers on needs and personality, and you can meet them before care begins. If it isn’t the right fit, we’ll find someone who is."
  - Contract answer matches Services, including 48 hours' notice.
  - Areas answer matches Services, including Sidney and the Westshore.
- CTA: "Let’s talk about care for your loved one." "Start with a free 45-minute consultation." Second button "Call (250) XXX-XXXX".

No testimonial block is on the page. Do not add one.

### 06 Careers

- "Now hiring in Greater Victoria" / "Join a caring team." / "At Blue Hummingbird Care we believe in compassionate care, strong connections, and supporting our team as much as the seniors we serve."
- Buttons: "See open roles", "Apply today".
- Why work with us: Flexible hours. Supportive leadership. Meaningful work.
- Open roles:
  - Personal Support Worker — Full-time and Part-time. Bullets: personal care and daily-living support; mobility, meals and household routines; one-on-one with consistent clients. "Location: Greater Victoria, British Columbia (BC), Canada". "Apply now".
  - Companion Caregiver — Part-time. Companionship, conversation, activities, walks, outings. Same location line.
- Hiring steps: Apply online (about five minutes) → Friendly phone chat → Interview & references → Welcome aboard (orientation before the first visit).
- Apply form: Full name, Email, Phone, Position interested in ("Select a position"), Resume PDF/DOC/DOCX up to 5 MB, "I'm not a robot", "Submit application". "Please don’t include health or medical information in your application."
- The PSW role describes personal care while Personal Care is hidden on the service pages. Damon has not closed that decision.

### 07 Contact

- "CONTACT US" / "We’re here to help." / "Contact us to learn more about in-home senior care in Greater Victoria and surrounding areas. We usually reply within one business day."
- Form: Full name, Phone, Email, "How can we help?", no medical details, "I'm not a robot", "Send message".
- Call us: `(250) XXX-XXXX`. "Available 8:00 AM - 8:00 PM daily."
- Email us: `info@bluehummingbirdcare.ca`. "We reply within one business day."
- Office hours block: Monday – Friday "8:00 AM - 8:00 PM Daily". Saturday "9:00 AM – 1:00 PM". Sunday "Closed".
- Same map and service-area sentence as About.
- Hidden area rows (must stay hidden unless Damon approves names): Victoria, Saanich, Oak Bay, Esquimalt, View Royal, Sidney and surrounding areas.

The hours lines disagree with each other (8–8 daily versus Saturday morning and Sunday closed). The handoff still treats phone and hours as unknown. See section 12.

## 6. Legal overlays

Effective date on all three: December 7, 2026. Company line: "Blue Hummingbird Care Ltd." These are overlays from the footer, desktop and mobile, light and dark. Not a substitute for a lawyer. Recommend a lawyer review before launch.

Privacy (9 sections): Who we are, What we collect, Why, Sharing, Keeping it safe, How long, Your rights, Questions or complaints, Changes.

Short version: "We collect only what we need to arrange your care. We never sell it, and you can see or correct it at any time."

- Who we are: non-medical in-home support in British Columbia. BC PIPA, and PIPEDA where it applies.
- What we collect: name, phone, email, service, preferred times, notes. Job applications: resume and application details. Basic site data such as light or dark mode. Do not send health details through forms.
- Why: answer, plan, schedule, match a caregiver, bill, review applications. Marketing email only with opt-in and an unsubscribe link.
- Sharing: assigned caregiver and providers for scheduling, payments, email, and hosting. Some providers may store data outside Canada.
- Keeping it safe: limited access, secure systems, caregiver confidentiality. Breach with real risk of harm: tell the person and the OIPC for BC.
- How long: as long as needed, and at least one year after information is used to make a decision, then destroy it.
- Rights: see, correct, or withdraw consent. Reply within 30 business days.
- Questions: "Contact our Privacy Officer through our Contact page." Then oipc.bc.ca. The email is not yet in this sentence.
- Changes: post updates with a new effective date.

Terms (8 sections on the canvas). The handoff wanted a new Payment section and a renumber to 9. That delta is not in the file. The canvas text is more specific than the placeholder delta.

Short version: "Visits are at least 3 hours. Your first 2 hours are free. After that, care costs $50 CAD per hour, or $350 CAD for an 8-hour day."

- Our services: non-medical home support in clients' homes in Greater Victoria: home help, outings and companionship. Personal care is coming soon. No medical, nursing, or emergency care. Call 911.
- Bookings and pricing: 3-hour minimum. First booking: first 2 hours free, 3rd hour $50 CAD. Then $50 CAD/hour, or $350 CAD for 8 hours. Prices in CAD. Confirmed visits keep their price. "Invoices are issued according to your service agreement and are payable upon receipt via credit card or Interac e-Transfer. Late payments may be subject to standard administrative fees as permitted under British Columbia law."
- Confirmation: written confirmation with date, time, length, and total.
- Cancellations: 48 hours' notice, written or verbal. Less than 48 hours is charged for the scheduled shift, minimum 3 hours.
- Safety, liability (does not limit BC Business Practices and Consumer Protection Act rights), governing law (British Columbia and applicable federal law), contact through the Contact page.

Accessibility (4 sections, no summary box): Our commitment (working to meet WCAG 2.1 AA, not claiming certification), What's built in (contrast, light/dark, keyboard, focus, alt text, labels, reduced motion), Other ways to reach us (Contact page), Feedback.

Privacy section 8, Terms contact, and Accessibility contact still say "through our Contact page" rather than `info@bluehummingbirdcare.ca` and `[PLACEHOLDER: phone]`.

## 7. three.js background

Damon's locked scene is in the decisions section: site-wide particles, hibiscus petals, rose petals, and one hummingbird, reacting to the pointer. The notes below are the original Figma spec. Where they disagree, the decisions section wins.

Approved spec:

- Calm particle and hibiscus-petal field in the logo blues, with rare pink.
- Particles 2–12 px in #69C0EF and #1796DB. Petals tumble slowly. Pink #AB5883 is about 1 in 10 petals, never particles.
- Density higher on the right so the left text column stays calm.
- Loop 20 seconds or longer, target 24 seconds. Slow upward or diagonal drift. Gentle rotation. No flashing. No fast moves.
- Pointer parallax: max ±12 px near, ±4 px far, lerp 0.05. No scroll-jacking.
- Full strength behind the Home hero only. About 30% opacity and fewer particles on other pages' header bands.
- Never behind forms, the booking flow, pricing cards, or the FAQ.
- Text sits on an ~80% white wash from the left, fading out by about 75% of the width. Contrast must hold on every frame of the loop.
- `prefers-reduced-motion`: show the still and stop the loop. Pause when the tab is hidden or the hero leaves the viewport.
- Canvas is decorative: `aria-hidden`, no focus, no pointer capture.
- Mobile: about 40% of the particles, no pointer parallax, cap 30 fps and device pixel ratio 1.5. Desktop: cap pixel ratio 2, one draw call (instanced points and petals). Static image fallback if WebGL fails.
- The decor fades in with the hero over 400 ms. No camera moves.

Damon's new request, not yet in that spec: a small cute hummingbird in the same colours as the logo, with hibiscus or rose petals. The logo already contains a hummingbird, a heart, and a hibiscus. A second hummingbird in the background must not look like a second logo, must not steal contrast from the headline, and must respect reduced motion. Rose petals are not in the spec. Hibiscus petals are.

## 8. Maps

Local build uses the OpenStreetMap images below. A Google Map replaces them after Damon supplies a key. The design uses a self-rendered, label-free OpenStreetMap image. Credit only "© OpenStreetMap contributors", in the caption, not burned into the picture. No pin. Alt text: "Map of our home care service area". Extent used for the render: northwest 48.5791057, −123.6020279 to southeast 48.3710758, −123.1982803. That geography is Greater Victoria. The image shows no names.

CARTO was abandoned (API key). Do not use it.

Damon asked for a real Google Map of Greater Victoria where a map is needed, if it is free. Google Maps Embed has a no-cost tier but it needs a Google Cloud project, an API key, and a billing account. The key must be restricted (HTTP referrer, Maps Embed API only). A key in page source is visible, so restriction matters. The OSM image needs no key and matches the approved frames. About and Contact are the only map placements.

## 9. Booking email, hosting, security, SEO

Booking and contact and careers forms must reach `info@bluehummingbirdcare.ca` with the person's details. No payment provider. No card fields.

A `mailto:` link is not enough. It depends on the visitor's email app and often arrives incomplete. A real send needs a server step: Firebase (or another function) plus an email provider, or a form endpoint Damon approves. The function must check the captcha, reject medical-detail fields if someone pastes a health story is not something we can perfectly detect, but the form copy already tells people not to include it. Rate-limit submissions. Do not put SMTP passwords, API keys, or service-account JSON in the static site.

"I'm not a robot" in Figma is a checkbox drawing. A real check needs a provider (for example Cloudflare Turnstile or reCAPTCHA) and keys Damon creates. Without keys, the local build can validate fields and still needs a spam control before launch.

Hosting intent from Damon: build only inside `F:\Blue_Hummingbird_Care_Website` first. Squarespace holds the live site and the domain today. Firebase is the likely host for this custom site because a three.js page does not fit a normal Squarespace template. Pointing `bluehummingbirdcare.ca` at Firebase is a later DNS cutover, after Damon approves the local site. Do not change Squarespace or DNS during the local build.

Security bar for the local build, and for launch:

- HTTPS on the host. No mixed content.
- Security headers: a content security policy that allows the font host, the map host if any, and the captcha host, and blocks everything else. `X-Content-Type-Options: nosniff`. Referrer policy. Frame ancestors none, except where a map embed requires otherwise.
- No secrets in the repo. `.env` stays local and untracked.
- Forms: required fields, email shape check, length limits, honeypot, server-side check, generic error messages.
- Privacy: cookie banner actually controls non-essential storage. Theme and text-size can be essential preferences.
- Dependencies pinned. No payment scripts.
- Legal text reachable without an account.

SEO intent: rank for home care and home help in Greater Victoria, BC. Do this with the approved wording, not with stuffed neighbourhood lists, until Damon allows town names.

- Unique title and description per page. Home title along the lines of in-home senior care in Greater Victoria. Do not promise "number one" or invent rankings.
- One H1 per page, matching the Figma headline.
- Canonical URL on the real domain once the domain is known. Local preview uses a local canonical or none.
- `LocalBusiness` / `ProfessionalService` JSON-LD only with facts Damon confirms: name, url, email, areaServed Greater Victoria, address and phone only when real, priceRange only if he wants the $50 rate public in structured data.
- XML sitemap, robots.txt, Open Graph and Twitter cards using the 1200×630 preview, favicon from the real logo.
- Fast LCP: the petal canvas must not block first paint. Poster image first, WebGL after. Compress photos. Width and height on images. Alt text from section 10.
- Indexable HTML, not a blank shell. Internal links use the real nav. FAQ content can be FAQ structured data because the questions and answers are visible on the page.
- Do not buy links, do not cloak, do not spin doorway pages for every municipality unless Damon asks for those pages and supplies the copy.

## 10. Photos and alt text

Real Pexels photos only. Free to use commercially. Do not generate people. Do not upload these photos to a third-party design tool.

| Slot | Pexels | Alt text |
|---|---|---|
| Home hero | 7551610 Kampus Production | Caregiver smiling with an older woman at her kitchen table |
| Home Help card | 7551589 Kampus Production | Caregiver helping an older man fold laundry at home |
| Outings card | 17066532 Danik Prihodko | Caregiver walking arm in arm with an older woman along a tree-lined park path |
| Pet Care | 34156910 Zoriana Rusyn | Use a plain description of the real photo: a woman holding a cat, with a dog beside her. Confirm the exact alt with Damon. Keep it under 125 characters. No "image of". |
| Why choose us | — | Older couple relaxing in their living room with a caregiver |
| Services meal | 7551581 | Caregiver preparing a simple meal with an older woman |
| Services outings | 7551606 | Older man and caregiver chatting on a park bench |
| About hero | 16364305 Jsme MILA | Caregiver sharing a warm moment with an older woman at home |
| Careers hero | 18509803 Jsme MILA | Smiling caregiver at work, pushing a supply cart |
| Contact hero | 20955068 Vitaly Gariev | Smiling care team member taking a call at her desk |
| Logo | real file | Blue Hummingbird Care logo |
| three.js canvas | decorative | empty alt |

The outings alt was corrected on paper to "tree-lined park path". An older script still said "seaside path". Use the park-path sentence if the photo matches. Laundry and park-bench slots were marked unresolved in the handoff. Pet Care's icon is still the house icon.

Map images must stay label-free. Credit OpenStreetMap in the caption.

## 11. Accessibility already designed in

- Text size A− / A / A+.
- High contrast toggle, separate from light/dark if both stay. Confirm whether high contrast is a third theme or a stronger contrast on the current theme. The control exists. Its token set was not a separate variable collection.
- Light and dark mode.
- Keyboard access, visible focus, 44px targets.
- Form labels, not placeholder-only labels.
- Reduced motion.
- Legal and menu overlays: Esc closes, focus moves into the dialog, focus returns on close. Figma could not set the scrim click. The site should close on scrim click and on Esc.
- Cookie buttons are real choices, not a single "accept".

## 12. Conflicts Damon needs to settle before build

Locked answers are in "Decisions Damon locked on 2026-12-09". Items 1 and 2 below are now decided. The rest are still open. Do not silently "fix" them.

1. **Decided.** Public pricing is a $50 3-hour intro with no free hours, then $50/hour (3-hour minimum) and $350 for a full day. The free offer is the 45-minute consultation. Terms text that says "your first 2 hours are free" must be rewritten to match before launch. Hidden Book cards stay hidden.
2. **Decided.** The 45-minute consultation can be in-home, phone, or video.
3. Phone is still `(250) XXX-XXXX`. There is no public number to print until Damon gives one.
4. Hours on Contact contradict themselves: "8:00 AM – 8:00 PM daily", Saturday 9:00 AM – 1:00 PM, Sunday closed. The handoff said hours are unknown.
5. No street address anywhere. Do not invent one. LocalBusiness schema should omit `streetAddress` until one exists.
6. Cancellation (48 hours, late fee equals the booked shift, minimum 3 hours) is written as fact in FAQ and Terms. The older handoff left it as a placeholder.
7. Payment methods in FAQ and Terms: credit card and Interac e-Transfer, payable on receipt, off the website. Damon also said the site will not take payment. Confirm the off-site methods are allowed in the copy.
8. Services FAQ lists vulnerable sector checks, First Aid/CPR, FoodSafe, bonded, and WorkSafeBC. About FAQ only says screened and trained. Publish the stronger claim only if Damon confirms each item.
9. **Decided.** Visit copy and SEO names are Greater Victoria, Victoria, Sidney, and the Westshore only. Remove the FAQ line that adds other communities. Do not publish Saanich, Oak Bay, Esquimalt, Langford, Colwood, View Royal, Sooke, or the Gulf Islands as places we visit.
10. Footer services (Companionship, Home Help, Outings & Errands, Respite Care) do not match the three cards (Home Help, Outings & Companionship, Pet Care). Respite Care has no page. Pet Care is missing from the footer.
11. Personal Support Worker is an open role while Personal Care is hidden.
12. Pricing "not satisfied, no obligation to continue" can be read as a refund promise. Confirm before it is public.
13. **Decided.** Site-wide background: particles, hibiscus petals, rose petals, and one small logo-coloured hummingbird, reacting to pointer move, hover, and click without blocking those clicks. Reduced motion uses a still.
14. **Decided for the local build.** OpenStreetMap image now. Google Map after Damon provides a key.
15. Legal email lines and the new Terms "Payment" section from the handoff delta are not what the canvas shows. The canvas Terms already talk about invoices inside "Bookings and pricing".
16. Social URLs are missing. Icons are Facebook, Instagram, TikTok.
17. "Service needed for" and "Position interested in" options are not listed.
18. Maroon hero button and pink confirm button break the one-blue-button rule on purpose. Keep them unless Damon wants them normalised to #1378AF.
19. High-contrast control versus dark mode: both exist. Behaviour needs a decision if it is not obvious once we implement.
20. Cookie banner has Accept and Decline. Analytics must stay off until Accept, and must have a provider Damon chooses. Do not add analytics by default.

## 13. Build plan (do not start until Damon says so)

All work stays in `F:\Blue_Hummingbird_Care_Website`. The live Squarespace site is not touched.

1. Lock the section 12 decisions, or mark each unknown as a visible placeholder in the UI. No fake phone, no fake hours, no fake testimonials.
2. Static multi-page site: Home, Services, Pricing, Book, About, Careers, Contact, 404. Figtree. Light and dark if Damon wants both in the first build. Shared header, footer, cookie bar, legal dialogs, text-size and contrast controls.
3. Content from section 5 and section 6, with his decisions applied. Semantic HTML. One H1. Skip-to-content link.
4. three.js hero per the spec he confirms. Poster fallback. Reduced motion. Pause off-screen. No WebGL behind forms, pricing cards, or FAQ.
5. Book, Contact, and Careers forms post to a small function that emails `info@bluehummingbirdcare.ca`. Confirmation state on the page. No payment. Spam control. Field limits.
6. Map on About and Contact: OSM image unless he chooses a restricted Google embed.
7. SEO: titles, descriptions, sitemap, robots, Open Graph, JSON-LD with confirmed facts only, compressed images, alt text.
8. Security headers and a content security policy. Secrets outside the site folder.
9. Check desktop and mobile in the browser: nav, theme, book flow, form errors, legal dialogs, reduced motion, keyboard.
10. He reviews locally. Hosting cutover to Firebase, and the domain move off Squarespace, are a separate step.

## 14. Local folder

`F:\Blue_Hummingbird_Care_Website` had no site files when this note was written. This document is the first file. Photos for Pet Care live in `F:\Blue_Hummingbird_Care_UI_Work\photos\`. Other photos are inside the Figma file and should be exported when the build starts, with the credits above kept in the site.
