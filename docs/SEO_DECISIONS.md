# SEO Decisions & Assumptions Log — freelancecalc.app

This log tracks architectural and SEO decisions, assumptions made, and their rationale throughout the indexing remediation effort.

---

## Decision 1: Single Source of Truth (`src/lib/site.ts`)
- **Context:** The site had URL lists, titles, and dates duplicated across `sitemap.ts`, `layout.tsx`, `Footer.tsx`, `Header.tsx`, `page.tsx`, and individual route metadata files.
- **Decision:** Created `src/lib/site.ts` containing `SITE_URL` and `PAGES[]` (all 19 URLs) with exact path, title (<=60 chars), description (120–160 chars), `lastUpdated` (ISO string), `indexable: true`, `type`, and navigation labels.
- **Rationale:** Ensures zero drift between sitemap, canonical tags, navigation menus, footer links, and the automated audit script.

## Decision 2: Sitemap Format
- **Context:** Previous sitemap included `priority` and `changeFrequency`, which modern Googlebot ignores and which can cause validation clutter.
- **Decision:** Simplified `src/app/sitemap.ts` to output only `url` (canonical without trailing slash) and `lastModified` (from `page.lastUpdated`).
- **Rationale:** Matches current Google Search Central guidance and strictly adheres to Phase 1 requirements.

## Decision 3: Removal of `Host:` from `robots.txt`
- **Context:** `src/app/robots.ts` emitted a `Host: https://www.freelancecalc.app` directive.
- **Decision:** Removed `Host:`; retained `User-agent: *`, `Allow: /`, and `Sitemap: https://www.freelancecalc.app/sitemap.xml`.
- **Rationale:** The `Host:` directive was a Yandex-specific extension deprecated by modern crawlers and not part of the Robots Exclusion Protocol standard.

## Decision 4: Redirection Layers & Vercel Edge Behavior
- **Context:** Tested redirects across http/https x apex/www x slash/no-slash:
  - `http://www.freelancecalc.app/*` -> 308 -> `https://www.freelancecalc.app/*` (1 hop)
  - `https://freelancecalc.app/*` -> 308 -> `https://www.freelancecalc.app/*` (1 hop)
  - `https://www.freelancecalc.app/path/` -> 308 -> `/path` (1 hop via Next.js `trailingSlash: false`)
  - `http://freelancecalc.app/*` (http apex) -> 308 -> `https://freelancecalc.app/*` -> 308 -> `https://www.freelancecalc.app/*` (2 hops at Vercel edge: scheme upgrade then domain redirect).
- **Decision:** Keep Next.js `trailingSlash: false` configuration; do not add conflicting middleware redirects. Domain-level single-hop configuration for http apex is a Vercel DNS/edge setting.
