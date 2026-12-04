# Villo Utvikling – Website Upgrade Plan

## Goal

Turn villoutvikling.com / villoutvikling.no from a general portfolio site into a **sales site for productized website packages for small local businesses** (tradespeople, service businesses, clubs) in Vestfold and Telemark.

Every page should answer three questions for a visitor within seconds:
1. What do you offer, and for whom?
2. What does it cost, and what do I get?
3. How do I get started?

Primary conversion: **book a free website check / 20-minute call**. Secondary: contact form.

---

## Status (updated 2026-12-04)

All phases (0–7) are done and live on main. The work after the plan is listed below, followed by what is still open.

### Done after the plan
- **Services and About pages rewritten.** All 5 service pages use the landing-page structure. About is personal and local, and says openly that Villo Utvikling runs alongside a full-time job (calls are planned ahead). The English social media URL is `/services/social-media`, with a 308 redirect from the old slug on .com.
- **Bavakt case study** filled in (challenge, solution, result). The quote shows "Kommer snart" until Bavakt sends one. The portfolio card says "Fullført".
- **Visual overhaul (same colours):**
  - Sticky header with a "Gratis nettsidesjekk" button. The old header and floating settings bar are deleted.
  - Hero with the Bavakt site in a browser and phone frame.
  - Rounder buttons and cards, gradient final CTA, process timeline, bigger prices.
  - New footer, CSS-only theme toggle, softer form fields.
- **Speed/SEO:** Lighthouse mobile on the live site is 96–100 in all categories. The About portrait now loads first.
- **Email on our own domain:** mail to `post@villoutvikling.no` is forwarded to Gmail by `app/api/inbound-email/route.ts`. Resend receives the mail and calls the webhook; the route forwards it with reply-to set to the original sender.
  - Both domains are in Resend, and both have the root MX record `receive-euw1.forge.rmta.net`: .no at Domeneshop, .com at Namecheap.
  - Environment variables in Vercel: `RESEND_API_KEY`, `RESEND_WEBHOOK_SECRET` (the webhook's `whsec_…`), `FORWARD_TO_EMAIL` (Gmail).
  - The contact form sends new requests to `FORWARD_TO_EMAIL` when it is set.
- **Google Business Profile** created (name, category, service area, phone, website, description, photos, verification).

### Decisions from Joakim
- Prices: Start 7 900 kr, Bedrift 17 900 kr, Vedlikehold 390 kr/month. Without maintenance: 10 900 / 21 900 kr.
- Delivery time is "2–4 uker", counted from when the customer has sent text and images.
- No booking system (Cal.com etc.). The flow is "reply by email, then agree on a time". Copy must not promise quick calls or response times.
- "Eks. mva" is not shown for now.
- Staying on the Vercel free (Hobby) tier for now. Note: Hobby is for non-commercial use, so upgrade to Pro when the business grows.
- Analytics: Vercel Web Analytics. No cookies, so there is no cookie popup.
- Never invent quotes, results or other business facts. Use a hidden `_todo` note in the JSON instead.

### Next steps
1. **Test the email forwarding again** now that `villoutvikling.no` is in Resend: send from Hotmail to `post@villoutvikling.no`.
   - Expected: the email is listed in Resend → Emails → Receiving, the webhook delivery log shows 200, and the email arrives in Gmail. Replying from Gmail should go to the sender.
   - If it fails: a 400 in the log means a wrong `RESEND_WEBHOOK_SECRET`, 503 means an env var is missing in Vercel, and 502 means the forward could not be sent (check the domain status in Resend).
2. **When forwarding works, switch the public email** `business.email` in `messages/no.json` and `messages/en.json` from Gmail to `post@villoutvikling.no`. It is used in the footer, contact page, privacy page, JSON-LD and as reply-to on the auto-reply to customers. Also update the privacy page text about where email goes, if needed.
3. **Google Business Profile:** add Services with prices (on Google Search, search for the business while logged in, then "Rediger tjenester"). Ask existing clients for reviews ("Be om anmeldelser"). Send Claude the profile link so it can be added to `sameAs` in the JSON-LD.
4. **LinkedIn:** paste the headline, About text and the Villo Utvikling job entry to Claude for review. LinkedIn blocks automated fetching. A suggested headline and About text are in the Claude chat from 2026-12-03/04.
5. **Content TODOs** (hidden `_todo` notes in `messages/no.json`):
   - Review the 5 service pages, the About page facts and the privacy page.
   - Add the Bavakt quote when it arrives.

### Continuing on another PC
- `.env.local` is not in git. Copy it from this PC, or run `vercel env pull .env.local`. It needs `RESEND_API_KEY`, and for testing the inbound route also `RESEND_WEBHOOK_SECRET` and `FORWARD_TO_EMAIL`.
- Testing the contact form locally sends real email when the real `RESEND_API_KEY` is set. Use a dummy key and a fake Resend server (`RESEND_BASE_URL`) for automated tests.
- Run `npm run build` and `npm run lint` after changes. Pushing `main` deploys production.

---

## Instructions for Claude Code

- **Explore first.** Before changing anything, map the repo: routing (`/no` and `/en`, plus the .com/.no domain setup), i18n JSON files, components (SplashScreen, CookiePopup, Header, NavBar, Footer, mobile nav), the contact form (Resend), and the 3D components (TheCosmos, Rubik's Cube). Summarize findings and confirm the plan before Phase 1.
- **Work phase by phase.** Finish one phase, run `npm run build` and `npm run lint`, summarize changes, and wait for approval before the next phase.
- **Follow existing conventions:**
  - Keep the language the repo already uses. Do not convert TypeScript ↔ JavaScript.
  - Prefer simple, readable code. No unnecessary abstractions, interfaces or wrapper components.
  - Unquoted object keys where valid.
  - Tailwind `dark:` utilities for dark mode. No theme abstraction layer.
  - All user-facing text goes in the separate Norwegian and English JSON files. Never hardcode copy in components.
  - Semantic, accessible HTML (landmarks, headings in order, labels, alt text, focus states).
- **Do not invent business facts.** Prices, testimonials, client results and package contents marked `TODO(Joakim)` must be left as clearly marked placeholders in the JSON files.
- **Ask before** adding new dependencies, removing existing pages, or changing domain/redirect config.

---

## Phase 0 – Audit (no code changes)

Report on:
- [x] Canonical and `hreflang` setup. The .com homepage currently has `canonical: https://www.villoutvikling.no` — verify whether each language version has a correct self-referencing canonical plus `hreflang` alternates (`nb`/`no`, `en`, `x-default`).
- [x] The splash screen: does it delay content (page shows "Loading..." first)? Measure impact.
- [x] Lighthouse scores (mobile) for home, services, portfolio, contact.
- [x] Bundle size impact of TheCosmos / Rubik's Cube and whether they load on pages where they're not needed.
- [x] Metadata issues (e.g. `og:image:type` says png but the file is jpg; outdated `keywords` meta).
- [x] Spelling/grammar issues in English and Norwegian copy (e.g. "the latest the technology", "Villo development" vs "Villo Utvikling" in footer).
- [x] Contact form: validation, error states, spam protection, what the email contains.

Output: a short list of findings, ranked by impact.

---

## Phase 1 – Technical fixes (quick wins)

- [x] Remove the blocking splash screen, or make it non-blocking so content renders immediately (good for SEO, LCP and conversion).
- [x] Fix canonical + `hreflang` for all pages in both languages.
- [x] Lazy-load 3D scenes (`dynamic` import, `ssr: false`, load only when in viewport) and keep them off the critical path of the home page.
- [x] Fix metadata issues from the audit. Remove `keywords` meta.
- [x] Add `LocalBusiness` / `ProfessionalService` JSON-LD (name, address, phone, email, area served: Vestfold, Telemark), in both languages.
- [x] Ensure `sitemap.xml` and `robots.txt` include all new pages from later phases.
- [x] Fix copy typos found in the audit (in the JSON files).

Acceptance: build passes, Lighthouse mobile ≥ 90 on performance, SEO and accessibility for home and contact.

---

## Phase 2 – New positioning and home page

Rewrite the home page around the offer. Suggested section order:

1. **Hero:** clear headline for the target customer, e.g. NO: "Nettsider for lokale bedrifter i Vestfold og Telemark – ferdig på 2 uker, fast pris." One primary CTA ("Bestill gratis nettsidesjekk") and one secondary ("Se pakker").
2. **Problem → solution:** 3 short points (customers search on mobile, outdated sites lose jobs, you don't have time to maintain it).
3. **Packages preview:** 2–3 package cards linking to `/pakker` (see Phase 3).
4. **Case study teaser:** Bavakt, linking to the full case study.
5. **How it works:** 3–4 steps (free check → fixed offer → build in ~2 weeks → maintenance).
6. **Testimonial(s):** placeholder `TODO(Joakim)`.
7. **FAQ:** price, timeline, who owns the site, what maintenance includes, can I update content myself.
8. **Final CTA.**

Keep a 3D element only as a subtle accent if it doesn't hurt performance; the offer must be visible above the fold on mobile.

Add `FAQPage` JSON-LD for the FAQ.

---

## Phase 3 – Packages / pricing page

New route (NO: `/pakker`, EN: `/packages`), linked in main nav. Existing service pages (website, SEO, webcontent, CMS, social media integration) become add-ons or are linked from the packages.

Structure each package in the JSON files with: name, short description, who it's for, included items, delivery time, one-time price, monthly price, CTA.

Suggested starting packages (all content and prices `TODO(Joakim)` to confirm):
- **Start:** one-page site, mobile-friendly, contact form, basic SEO, Google Business Profile setup.
- **Bedrift:** up to ~5 pages, request/booking form, CMS so the customer can edit content, SEO setup.
- **Maintenance (monthly):** hosting, updates, small content changes, uptime monitoring.

Also include: a comparison table (accessible `<table>`), "What's not included" note, and a CTA to the free website check.

---

## Phase 4 – Case studies and portfolio

- [x] Case study template page: client, problem, solution, what was built, result, testimonial, screenshots.
- [x] First case study: **Bavakt AS** (pool service) – website and service-request form with image attachments. Results and quote: `TODO(Joakim)`.
- [x] Restructure the portfolio page: client work first, personal/experimental projects (TheCosmos, Rubik's Cube) in a separate "Lab" section further down.

---

## Phase 5 – Contact and conversion

- [x] Contact page leads with "Bestill gratis nettsidesjekk": fields for name, business name, email, phone (optional), current website URL (optional), package of interest (select), message.
- [x] Support `?pakke=<id>` so package CTAs preselect the package.
- [x] Add honeypot spam protection (no new dependency) and clear success/error states with `aria-live`.
- [x] Include all fields in the Resend email; send an auto-reply confirmation to the customer (text in JSON files).
- [x] ~~Optional, ask first: embed a booking link (e.g. Cal.com) for a 20-minute call.~~ Declined by Joakim: no booking system.
- [x] Sticky mobile CTA button on key pages.

---

## Phase 6 – Local SEO landing pages

Create a reusable landing page driven by JSON data, one entry per niche/area, e.g.:
- `/nettside-for-handverkere`
- `/nettside-for-bassengservice` (or broader: service businesses)
- `/nettsider-tonsberg`, `/nettsider-sandefjord`, `/nettsider-larvik`, `/nettsider-skien`

Each page: unique title/description, niche-specific problems, relevant package, relevant case study, CTA. Avoid duplicate thin content – each entry needs genuinely different copy (`TODO(Joakim)` to review).

---

## Phase 7 – Measurement

- [x] Ask Joakim which privacy-friendly analytics to use (e.g. Vercel Analytics or Plausible). Make sure the cookie popup matches what's actually stored.
- [x] Track conversion events: CTA clicks, form submissions, package selections.

---

## Out of scope / for Joakim to decide

- Business email on own domain instead of Gmail (recommended for trust). In progress: see Status.
- Final prices and package contents.
- Testimonials and client results.
- Google Business Profile and LinkedIn updates. In progress: see Status.
