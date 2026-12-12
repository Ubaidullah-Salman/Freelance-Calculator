# SEO Decisions & Assumptions Log — freelancecalc.app

This log tracks architectural and SEO decisions, assumptions made, and their rationale throughout the indexing remediation effort.

---

## Decision 1: Single Source of Truth (`src/lib/site.ts`)
- **Context:** The site had URL lists, titles, and dates duplicated across `sitemap.ts`, `layout.tsx`, `Footer.tsx`, `Header.tsx`, `page.tsx`, and individual route metadata files.
- **Decision:** Created `src/lib/site.ts` containing `SITE_URL` and `PAGES[]` (all 19 URLs) with exact path, title (<=60 chars), description (120–160 chars), `lastUpdated` (ISO string), `indexable: true`, `type`, and navigation labels.
- **Rationale:** Ensures zero drift between sitemap, canonical tags, navigation menus, footer links, and the automated audit script.

## Decision 2: Title Template and Character Limits
- **Context:** Next.js root layout template `%s | FreelanceCalc` appended 16 characters to child page titles, inflating 50-character titles to 66+ characters.
- **Decision:** Modified `buildPageMetadata` in `site.ts` to output `title: { absolute: page.title }`, ensuring exact title tag string rendering.
- **Rationale:** Guarantees title tags stay within 60 characters for SERP presentation.

## Decision 3: Removal of Deprecated `FAQPage` JSON-LD Schema
- **Context:** Google deprecated FAQ rich results for standard websites, restricting them to authoritative government and health sites.
- **Decision:** Removed `FAQPage` JSON-LD schema across all pages while preserving native `<details><summary>` HTML FAQs on individual pages so answer text remains in server HTML.
- **Rationale:** Prevents Google Search Console rich result warnings/penalties while preserving indexable content and user experience.

## Decision 4: AdSlot Gating and Placeholder Removal
- **Context:** Empty `aria-label="Advertisement"` containers rendered height reservations when AdSense was disabled or blocked, creating low-quality empty layout boxes.
- **Decision:** Added `AdBanner` component that returns `null` when `process.env.NEXT_PUBLIC_ADS_ENABLED !== "true"`.
- **Rationale:** Prevents layout shift and empty placeholder boxes on production when ads are disabled.

## Decision 5: Single Source of Truth for Platform Fees & Taxes (`src/data/rates.ts`)
- **Context:** Fee percentages, tax rates, and official rules were scattered in UI text.
- **Decision:** Created `src/data/rates.ts` with explicit primary source links and `lastVerified` dates.
- **Rationale:** Establishes EEAT trust signals and makes monthly verification straightforward.

## Decision 6: Author Profile and E-E-A-T Identity
- **Context:** Guides and trust pages lacked real author attribution.
- **Decision:** Added author identity (Person "Ubaidullah Salman" referencing `/about`) to Article schema, and created an explicit author profile card on `/about`.
- **Rationale:** Strengthens Experience, Expertise, Authoritativeness, and Trustworthiness (E-E-A-T).

## Decision 7: Automated Regression Guard Script & CI
- **Context:** Manual testing cannot reliably verify 19 canonical URLs, title lengths, description lengths, Jaccard similarity, and header links on every PR.
- **Decision:** Built `scripts/seo-audit.mjs` and GitHub Action `.github/workflows/seo-audit.yml`.
- **Rationale:** Prevents SEO regressions from entering `main`.
