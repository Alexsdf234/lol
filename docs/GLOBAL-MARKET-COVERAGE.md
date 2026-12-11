# Global market coverage

## Current implementation

- The directory enumerates 249 ISO 3166-1 alpha-2 country and territory codes.
- The market directory is searchable and shows tax-rule readiness explicitly.
- English and Spanish are the only implemented UI/SEO locales today.
- The language roadmap registers 28 locale targets so the product can expand without redesigning routing or the content model.
- The 12 existing core calculators are treated as global templates. Country-specific tax calculations are separate and must be implemented from local rules.

## Tax publication policy

A country appearing in the directory does not mean its tax calculator is complete. Current tax package status:
- United States: partial federal individual income tax scope.
- Colombia: partial reference data; not a complete personal income-tax calculator.
- Spain: draft / not production-ready.
- All other markets: not reviewed.

Do not publish tax calculations until the exact tax year, taxpayer profile, national and subnational rules where applicable, official source URLs, effective dates, formula tests, and local review are recorded. A passing generic formula test does not establish legal correctness.

## Locale rollout

Only `en` and `es` are active. Other locales in `src/data/marketRegistry.js` are roadmap targets, not translated products. Each locale needs reviewed UI strings, calculator titles and instructions, number/date formatting, units, SEO metadata, hreflang links, and locale-specific quality checks before activation.

## Next implementation phases

1. Add a reviewed translation layer and locale-aware calculator definitions.
2. Build country-specific non-tax calculators where local standards materially differ (currency, units, payroll conventions, dates and measurements).
3. Build country tax packages one jurisdiction and tax year at a time from official primary sources.
4. Add editorial review and publication approval in the admin panel.
5. Generate SEO pages and sitemap entries only for approved locale-market-calculator combinations.
6. Add automated checks for stale legal sources and expired tax-year packages.

## Important limitation

The directory is a coverage tracker and extensible framework. It does not claim that all 249 markets or 28 languages already have fully localized and legally complete calculators.
