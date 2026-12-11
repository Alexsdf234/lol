# Country Rules Engine

## Purpose
A shared formula engine plus country- and tax-year-versioned rule packs. Each calculator combines a formula, jurisdiction rules, localized content and a controlled release state.

## Rule pack requirements
- ISO 3166-1 alpha-2 country code, currency and tax year.
- Pack status and rule-level status: draft, partial or verified.
- Effective dates, official source authority, URL, review date and scope limitations.
- Published historical tax-year packs remain immutable; corrections create a reviewed revision.

## Release policy
- Only verified rule data can power production tax calculations.
- A pack may be partial when some individual facts are verified but other calculators are incomplete.
- Every calculator requires English and Spanish metadata, distinct locale URLs and executable formula tests.
- Missing or draft rules must never silently become zero or a guessed rate.
- Publishing requires a passing quality gate and an explicit approval transition.
- Tax results are estimates, not a filing determination or professional tax advice.

## Initial data
- Colombia 2026: DIAN UVT COP 52,374; this is not a complete personal income tax calculation.
- United States 2026: federal income-tax schedule for single filers and standard deduction; excludes state/local taxes, payroll taxes, credits and special cases.
- Spain: state IRPF scale reference only; intentionally draft because the autonomous-community scale and personal circumstances are needed for a complete calculation.

## Commands
- npm test: run formula, provenance and release-gate tests.
- npm run build: build the web app.


## Batch generator and local admin queue
- `generateCalculatorBatch(pack, existing)` creates bilingual calculator drafts from versioned templates and prevents duplicate IDs/slugs.
- Every generated draft runs the formula/content quality gate before it is added to the queue.
- The browser admin workspace stores its queue in localStorage and supports JSON export for backup or migration.
- The initial batch contains five jurisdiction-neutral calculators: percentage, discount, compound interest, loan payment and concrete volume.
- The admin queue is local to the current browser. It is not a shared database, does not authenticate administrators, does not publish pages and does not generate a production sitemap. Those require a backend, access control, server-rendered routes and deployment work.
