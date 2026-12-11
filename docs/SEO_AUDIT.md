# SEO Audit — freelancecalc.app

**Audit Date:** 2026-12-11
**Branch:** `seo/indexing-fix`
**Canonical Origin:** `https://www.freelancecalc.app` (HTTPS + `www` + no trailing slash)

---

## 1. Platform & Routing Architecture (Phase 0.1)

| Layer | Configuration | Notes |
|---|---|---|
| **Framework & Version** | Next.js `16.4.6` (React `19.3.0`, Turbopack) | App Router (`src/app/`) |
| **Router & Rendering** | App Router with `cacheComponents: true`, `partialPrefetching: true` | All 26 routes prerendered as static content (`○`) |
| **Trailing Slash** | `trailingSlash: false` in `next.config.ts` | Next.js automatically 308-redirects trailing slashes to non-slash |
| **Hosting** | Vercel (production domain `https://www.freelancecalc.app`) | `http -> https` and `apex -> www` handled at Vercel edge |
| **Middleware / Proxy** | None (`src/middleware.ts` / `src/proxy.ts` absent) | No custom middleware redirects or header mutations |
| **`vercel.json`** | None | Default Vercel Next.js headers/routing |
| **Robots** | `src/app/robots.ts` | `Allow: /`, `Sitemap: https://www.freelancecalc.app/sitemap.xml`, `Host: https://www.freelancecalc.app` (Yandex-only) |
| **Sitemap** | `src/app/sitemap.ts` | 19 URLs; includes `priority` and `changeFrequency`; manually maintained |

---

## 2. Per-URL Baseline Audit (Phase 0.2 — Local Production Build & Live Production)

*Note: Local (`http://127.0.0.1:3099`) and Production (`https://www.freelancecalc.app`) returned identical status, word count, JSON-LD, and metadata on all 19 URLs. None of the 19 URLs had `noindex` in `<meta name="robots">` or `X-Robots-Tag` headers.*

| Path | Status (Local/Prod) | Hops (Local/Prod) | Canonical | Title Len | Desc Len | H1 | Main Words (excl. header/footer) | FAQ / `<details>` | JSON-LD Types | Twitter Title | "Advertisement" in HTML |
|---|---|---|---|---:|---:|---:|---:|---|---|---|---|
| `/` | 200/200 | 0/0 | `https://www.freelancecalc.app` | 54 | 126 | 1 | 531 | No / No | WebSite, Organization, WebSite (dup) | GENERIC | Yes (empty slot) |
| `/invoice-generator` | 200/200 | 0/0 | `https://www.freelancecalc.app/invoice-generator` | 71 | 141 | 1 | 666 | Yes / Yes | WebSite, Organization, WebApplication, BreadcrumbList, FAQPage | CUSTOM | Yes (empty slot) |
| `/payout-planner` | 200/200 | 0/0 | `https://www.freelancecalc.app/payout-planner` | 73 | 136 | 1 | 682 | Yes / No | WebSite, Organization, WebApplication, BreadcrumbList, FAQPage | CUSTOM | No |
| `/time-card-calculator` | 200/200 | 0/0 | `https://www.freelancecalc.app/time-card-calculator` | 73 | 140 | 1 | 1089 | Yes / Yes | WebSite, Organization, WebApplication, BreadcrumbList, FAQPage | CUSTOM | Yes (empty slot) |
| `/upwork-fee-calculator` | 200/200 | 0/0 | `https://www.freelancecalc.app/upwork-fee-calculator` | 72 | 129 | 1 | 650 | Yes / No (client-only!) | WebSite, Organization, WebApplication, FAQPage | GENERIC | Yes (empty slot) |
| `/fiverr-fee-calculator` | 200/200 | 0/0 | `https://www.freelancecalc.app/fiverr-fee-calculator` | 70 | 125 | 1 | 518 | Yes / No (client-only!) | WebSite, Organization, WebApplication, FAQPage | GENERIC | Yes (empty slot) |
| `/usd-to-pkr-calculator` | 200/200 | 0/0 | `https://www.freelancecalc.app/usd-to-pkr-calculator` | 72 | 124 | 1 | 859 | Yes / No (client-only!) | WebSite, Organization, WebApplication, FAQPage | GENERIC | Yes (empty slot) |
| `/pakistan-freelancer-tax` | 200/200 | 0/0 | `https://www.freelancecalc.app/pakistan-freelancer-tax` | 68 | 123 | 1 | 728 | Yes / No (client-only!) | WebSite, Organization, WebApplication, FAQPage | GENERIC | Yes (empty slot) |
| `/guides` | 200/200 | 0/0 | `https://www.freelancecalc.app/guides` | 71 | 159 | 1 | 518 | No / No | WebSite, Organization, CollectionPage, BreadcrumbList | GENERIC | No |
| `/guides/freelance-invoice-template` | 200/200 | 0/0 | `https://www.freelancecalc.app/guides/freelance-invoice-template` | 70 | 156 | 1 | 1187 | Yes / No | WebSite, Organization, Article, BreadcrumbList, FAQPage | GENERIC | No |
| `/guides/how-to-track-freelance-hours` | 200/200 | 0/0 | `https://www.freelancecalc.app/guides/how-to-track-freelance-hours` | 74 | 156 | 1 | 963 | Yes / No | WebSite, Organization, Article, BreadcrumbList, FAQPage | GENERIC | No |
| `/guides/upwork-fees-explained` | 200/200 | 0/0 | `https://www.freelancecalc.app/guides/upwork-fees-explained` | 66 | 125 | 1 | 1016 | Yes / No | WebSite, Organization, Article, BreadcrumbList, FAQPage | GENERIC | No |
| `/guides/fiverr-fees-explained` | 200/200 | 0/0 | `https://www.freelancecalc.app/guides/fiverr-fees-explained` | 65 | 128 | 1 | 868 | Yes / No | WebSite, Organization, Article, BreadcrumbList, FAQPage | GENERIC | No |
| `/guides/freelancer-currency-conversion` | 200/200 | 0/0 | `https://www.freelancecalc.app/guides/freelancer-currency-conversion` | 71 | 124 | 1 | 1176 | Yes / No | WebSite, Organization, Article, BreadcrumbList, FAQPage | GENERIC | No |
| `/about` | 200/200 | 0/0 | `https://www.freelancecalc.app/about` | 63 | 123 | 1 | 209 | No / No | WebSite, Organization | GENERIC | No |
| `/contact` | 200/200 | 0/0 | `https://www.freelancecalc.app/contact` | 69 | 127 | 1 | 204 | Yes / No | WebSite, Organization, BreadcrumbList | GENERIC | No |
| `/disclaimer` | 200/200 | 0/0 | `https://www.freelancecalc.app/disclaimer` | 64 | 149 | 1 | 383 | No / No | WebSite, Organization, BreadcrumbList | GENERIC | Yes (prose mention of AdSense) |
| `/privacy-policy` | 200/200 | 0/0 | `https://www.freelancecalc.app/privacy-policy` | 48 | 121 | 1 | 547 | No / No | WebSite, Organization | GENERIC | No |
| `/terms` | 200/200 | 0/0 | `https://www.freelancecalc.app/terms` | 51 | 114 | 1 | 392 | No / No | WebSite, Organization | GENERIC | No |

### Key Technical Findings from Phase 0.2
1. **Title lengths exceed 60 chars** on 16/19 pages because `layout.tsx` appends `| FreelanceCalc` (+16 chars).
2. **`twitter:title` and `twitter:description`** fall back to generic site-wide strings on 16/19 pages.
3. **FAQ answers missing from server HTML** on `/upwork-fee-calculator`, `/fiverr-fee-calculator`, `/usd-to-pkr-calculator`, and `/pakistan-freelancer-tax` because `FaqSection.tsx` uses React `useState` and only renders `<p>{item.answer}</p>` when clicked.
4. **Empty "Advertisement" placeholders** appear on 7 pages (`/`, `/invoice-generator`, `/time-card-calculator`, `/upwork-fee-calculator`, `/fiverr-fee-calculator`, `/usd-to-pkr-calculator`, `/pakistan-freelancer-tax`) even without active ad units.
5. **Duplicate `WebSite` JSON-LD** on `/` (once in `layout.tsx`, once in `page.tsx`).
6. **Missing `BreadcrumbList` JSON-LD** on `/upwork-fee-calculator`, `/fiverr-fee-calculator`, `/usd-to-pkr-calculator`, `/pakistan-freelancer-tax`, `/about`, `/privacy-policy`, `/terms`.
7. **Header dropdown links** (`Payout Planner`, `Upwork`, `Fiverr`, `Currency`, `Pakistan Tax`) are NOT in desktop server HTML when closed (`calculatorsOpen && ...`). They are only in the mobile drawer HTML (`lg:hidden`).
8. **Homepage calculators** (`UpworkCalculator`, `FiverrCalculator`, etc.) should server-render default computed results above the fold without an empty state.

---

## 3. Content & Uniqueness Audit (Phase 0.3)

| Page | Unique Value | Weaknesses / Claims Needing Primary-Source Verification |
|---|---|---|
| `/` | Hub linking all 7 tools and featured guides. | Generic "How It Works" 3-step filler; "Official FBR Rules" badge implies government affiliation; no methodology/rates-and-sources table. |
| `/payout-planner` | End-to-end Upwork/Fiverr → withdrawal → FX → optional Pakistan FBR 154A withholding with local save, share link, CSV export. | Needs links into it as the flagship from other calculators; needs `data/rates.ts` single source of truth. |
| `/upwork-fee-calculator` | Calculates 0%–15% Upwork fee + bonus + currency conversion. | Claims 0%–15% variable fee (10% standard, 0% Direct Contract/BYO) without primary Upwork Help Center link or `lastVerified` date; lacks reverse mode ("charge X to keep Y"), hourly target mode, and withdrawal+FX chaining. |
| `/fiverr-fee-calculator` | Calculates Fiverr 20% fee + withdrawal method ($0/$1/$3) + conversion. | Claims 20% flat seller fee and withdrawal fees ($0 PayPal/Fiverr Revenue Card, $1 Payoneer, $3 Bank Transfer) without primary Fiverr Help link or `lastVerified` date; lacks reverse mode and hourly target mode. |
| `/usd-to-pkr-calculator` | Multi-currency converter with daily/weekly/monthly/annual projections. | Title claims "Real Bank Rates (USD/PKR)" while having zero live rates (only static defaults and user-entered rate). Needs live mid-market rate with timestamp OR honest retitling. |
| `/pakistan-freelancer-tax` | FBR Section 154A withholding calculator (PSEB 0.25% vs 1% vs non-filer). | Claims "Tax Year 2027 Official Withholding Rates", "Finance Act 2026", 0.25% FTR, 1.00% non-PSEB, 2.00% non-filer, 10%/20% domestic Section 153. Every figure must be verified against FBR / Finance Act primary sources with `lastVerified`. |
| `/invoice-generator` | Full client-side PDF invoice generator with draft persistence and JSON import/export. | Clean utility; needs `<details>` FAQ check and `metadata` / `og` / `twitter` alignment. |
| `/time-card-calculator` | Session-based time card tracker with overnight shifts, breaks, overtime, PDF/CSV export. | Clean utility; needs `metadata` / `twitter` alignment and `data/rates.ts` / `lib/site.ts` integration. |
| `/guides` | Index of 6 freelancer money/admin guides. | Links `/pakistan-freelancer-tax` as one of the 6 guides; good hub, needs `lib/site.ts` alignment. |
| `/guides/freelance-invoice-template` | Practical invoice numbering, payment terms, deposits, multi-currency guide. | Unique vs tool page; needs real author from `/about` and `lastVerified`/dates. |
| `/guides/how-to-track-freelance-hours` | 3 tracking methods, billable vs non-billable, decimal hours, timesheet attachment. | Unique vs tool page; needs real author from `/about` and dates. |
| `/guides/upwork-fees-explained` | Explains Upwork 0%–15% model, Direct Contracts, Connects, and pricing strategy. | Claims 0%–15% variable fee, Direct Contracts 0%, Connects cost; needs primary source links and `lastVerified`. |
| `/guides/fiverr-fees-explained` | Explains 20% seller cut, 14-day/7-day clearance, buyer fee (~5.5%), pricing formula. | Claims 20% cut, 14/7-day clearance, buyer fee ~5.5%; needs primary Fiverr source links and `lastVerified`. |
| `/guides/freelancer-currency-conversion` | Explains mid-market vs TT buying rate, Payoneer/Wise/bank spreads (3%–7%), FBR 154A note. | Claims 3%–7% spreads and Payoneer/Wise comparisons; needs clear illustrative vs verified framing. |
| `/about` | Explains mission, client-side privacy, independence. | Thin (209 words); no real author/maintainer identity, no verification cadence, no methodology; uses "Official Rules". |
| `/contact` | Email (`support@freelancecalc.app`), report fee change link, FAQ. | Thin (204 words); mailto-only (no interactive form or tested endpoint). |
| `/disclaimer`, `/privacy-policy`, `/terms` | Legal/AdSense trust pages. | Adequate; keep as-is except metadata/canonical/twitter hygiene. |

---

## 4. Internal Links & Host Hygiene (Phase 0.4)

- Grep for `href="/.../"` (internal links with trailing slashes) and `http://freelancecalc` / `https://freelancecalc.app` (non-www) in `src/`: **0 matches** (already clean).
- Remaining issues to fix in Phase 1–5:
  - `src/app/robots.ts` includes `host: SITE_URL` (Yandex-only).
  - `src/app/layout.tsx` sets `alternates.canonical: ${SITE_URL}/` (trailing slash on root is fine, but subpages must not inherit it; also check social links in `Footer.tsx` and `layout.tsx` `sameAs` for active accounts).
