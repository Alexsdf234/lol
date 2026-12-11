# Product roadmap

## Product principles
- One domain, two properly localized language paths.
- Calculator pages must solve a distinct search intent.
- No mass publication of thin, duplicated or untested pages.
- Each formula must have documented assumptions, boundary tests and examples.
- Free core functionality; premium features must add durable value rather than gate trivial arithmetic.

## Workstreams

### Phase 1 — MVP
- [x] React + Vite foundation
- [x] Responsive calculator directory
- [x] English / Spanish interface switch
- [x] Search and category filters
- [x] 12 starter calculators
- [ ] Dedicated crawlable URL per calculator and language
- [ ] Unit tests for every formula
- [ ] Accessibility and mobile QA

### Phase 2 — SEO foundation
- [ ] Prerender or server-render localized calculator pages
- [ ] Unique title, description, canonical and hreflang per page
- [ ] XML sitemap generated from approved calculators
- [ ] Breadcrumbs and useful internal linking
- [ ] Unique instructions, examples and limitations per calculator
- [ ] Search Console and analytics integration

### Phase 3 — Factory administration
- [ ] Calculator registry with draft / tested / approved / published states
- [ ] Template-driven calculator scaffolding
- [ ] Formula test runner and regression checks
- [ ] Duplicate-intent and thin-content checks
- [ ] Batch generation with manual approval gate
- [ ] Rollback and audit log

### Phase 4 — Monetization
- [ ] Privacy and cookie consent
- [ ] Ad integration after traffic and policy review
- [ ] Accounts and saved calculations
- [ ] Subscription billing and customer portal
- [ ] Premium exports, batch calculations and business tools

## Initial calculator set
Percentage, discount, compound interest, loan payment, age, BMI, calorie baseline, concrete volume, paint quantity, profit margin and ROAS.

## Release gate
A calculator is publishable only after its formula, input validation, edge cases, localization, page content, metadata and responsive layout pass review.
