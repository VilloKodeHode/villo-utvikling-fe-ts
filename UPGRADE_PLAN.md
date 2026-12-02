# Villo Utvikling – Website Upgrade Plan

## Goal

Turn villoutvikling.com / villoutvikling.no from a general portfolio site into a **sales site for productized website packages for small local businesses** (tradespeople, service businesses, clubs) in Vestfold and Telemark.

Every page should answer three questions for a visitor within seconds:
1. What do you offer, and for whom?
2. What does it cost, and what do I get?
3. How do I get started?

Primary conversion: **book a free website check / 20-minute call**. Secondary: contact form.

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
- [ ] Canonical and `hreflang` setup. The .com homepage currently has `canonical: https://www.villoutvikling.no` — verify whether each language version has a correct self-referencing canonical plus `hreflang` alternates (`nb`/`no`, `en`, `x-default`).
- [ ] The splash screen: does it delay content (page shows "Loading..." first)? Measure impact.
- [ ] Lighthouse scores (mobile) for home, services, portfolio, contact.
- [ ] Bundle size impact of TheCosmos / Rubik's Cube and whether they load on pages where they're not needed.
- [ ] Metadata issues (e.g. `og:image:type` says png but the file is jpg; outdated `keywords` meta).
- [ ] Spelling/grammar issues in English and Norwegian copy (e.g. "the latest the technology", "Villo development" vs "Villo Utvikling" in footer).
- [ ] Contact form: validation, error states, spam protection, what the email contains.

Output: a short list of findings, ranked by impact.

---

## Phase 1 – Technical fixes (quick wins)

- [ ] Remove the blocking splash screen, or make it non-blocking so content renders immediately (good for SEO, LCP and conversion).
- [ ] Fix canonical + `hreflang` for all pages in both languages.
- [ ] Lazy-load 3D scenes (`dynamic` import, `ssr: false`, load only when in viewport) and keep them off the critical path of the home page.
- [ ] Fix metadata issues from the audit. Remove `keywords` meta.
- [ ] Add `LocalBusiness` / `ProfessionalService` JSON-LD (name, address, phone, email, area served: Vestfold, Telemark), in both languages.
- [ ] Ensure `sitemap.xml` and `robots.txt` include all new pages from later phases.
- [ ] Fix copy typos found in the audit (in the JSON files).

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

- [ ] Case study template page: client, problem, solution, what was built, result, testimonial, screenshots.
- [ ] First case study: **Bavakt AS** (pool service) – website and service-request form with image attachments. Results and quote: `TODO(Joakim)`.
- [ ] Restructure the portfolio page: client work first, personal/experimental projects (TheCosmos, Rubik's Cube) in a separate "Lab" section further down.

---

## Phase 5 – Contact and conversion

- [ ] Contact page leads with "Bestill gratis nettsidesjekk": fields for name, business name, email, phone (optional), current website URL (optional), package of interest (select), message.
- [ ] Support `?pakke=<id>` so package CTAs preselect the package.
- [ ] Add honeypot spam protection (no new dependency) and clear success/error states with `aria-live`.
- [ ] Include all fields in the Resend email; send an auto-reply confirmation to the customer (text in JSON files).
- [ ] Optional, ask first: embed a booking link (e.g. Cal.com) for a 20-minute call.
- [ ] Sticky mobile CTA button on key pages.

---

## Phase 6 – Local SEO landing pages

Create a reusable landing page driven by JSON data, one entry per niche/area, e.g.:
- `/nettside-for-handverkere`
- `/nettside-for-bassengservice` (or broader: service businesses)
- `/nettsider-tonsberg`, `/nettsider-sandefjord`, `/nettsider-larvik`, `/nettsider-skien`

Each page: unique title/description, niche-specific problems, relevant package, relevant case study, CTA. Avoid duplicate thin content – each entry needs genuinely different copy (`TODO(Joakim)` to review).

---

## Phase 7 – Measurement

- [ ] Ask Joakim which privacy-friendly analytics to use (e.g. Vercel Analytics or Plausible). Make sure the cookie popup matches what's actually stored.
- [ ] Track conversion events: CTA clicks, form submissions, package selections.

---

## Out of scope / for Joakim to decide

- Business email on own domain instead of Gmail (recommended for trust).
- Final prices and package contents.
- Testimonials and client results.
- Google Business Profile and LinkedIn updates.
