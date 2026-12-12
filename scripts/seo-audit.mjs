#!/usr/bin/env node
/**
 * Automated SEO & Indexing Regression Guard for freelancecalc.app
 *
 * Usage:
 *   node scripts/seo-audit.mjs                  # auto-starts `next start` on port 3199
 *   node scripts/seo-audit.mjs --base-url=http://localhost:3000
 */

import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const EXPECTED_CANONICAL_ORIGIN = "https://www.freelancecalc.app";
const MAX_JACCARD_THRESHOLD = 0.35;
const EXPECTED_URL_COUNT = 19;

function parseArgs() {
  const args = process.argv.slice(2);
  let baseUrl = null;
  let jsonOut = null;
  for (const arg of args) {
    if (arg.startsWith("--base-url=")) {
      baseUrl = arg.split("=")[1].replace(/\/+$/, "");
    } else if (arg.startsWith("--json=")) {
      jsonOut = arg.split("=")[1];
    }
  }
  return { baseUrl, jsonOut };
}

function decodeHtmlEntities(str) {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&nbsp;/g, " ");
}

function stripHtmlTags(html) {
  return decodeHtmlEntities(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<noscript[\s\S]*?<\/noscript>/gi, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim()
  );
}

function extractMainContentText(html) {
  const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
  const body = mainMatch ? mainMatch[1] : html;
  return stripHtmlTags(body);
}

function buildFiveGrams(text) {
  const words = text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
  const grams = new Set();
  for (let i = 0; i <= words.length - 5; i++) {
    grams.add(words.slice(i, i + 5).join(" "));
  }
  return grams;
}

function jaccardSimilarity(setA, setB) {
  if (setA.size === 0 || setB.size === 0) return 0;
  let intersection = 0;
  for (const item of setA) {
    if (setB.has(item)) intersection++;
  }
  const union = setA.size + setB.size - intersection;
  return union === 0 ? 0 : intersection / union;
}

function extractMetaTag(html, attrName, attrVal) {
  const regex = new RegExp(
    `<meta[^>]*\\b${attrName}=["']${attrVal}["'][^>]*>`,
    "i"
  );
  const match = html.match(regex);
  if (!match) return null;
  const contentMatch = match[0].match(/\bcontent=["']([^"']*)["']/i);
  return contentMatch ? decodeHtmlEntities(contentMatch[1]) : null;
}

async function waitForServer(url, timeoutMs = 20000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(`${url}/robots.txt`);
      if (res.ok) return;
    } catch {
      // ignore until ready
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error(`Timed out waiting for server at ${url}`);
}

async function main() {
  const { baseUrl: argBaseUrl, jsonOut } = parseArgs();
  let serverProc = null;
  const baseUrl = argBaseUrl || "http://127.0.0.1:3199";

  if (!argBaseUrl) {
    const port = "3199";
    serverProc = spawn("npx", ["next", "start", "-p", port, "-H", "127.0.0.1"], {
      stdio: "ignore",
      detached: false,
    });
    await waitForServer(baseUrl);
  }

  const failures = [];
  const results = [];

  try {
    // 1. Check robots.txt
    const robotsRes = await fetch(`${baseUrl}/robots.txt`);
    if (robotsRes.status !== 200) {
      failures.push(`robots.txt returned status ${robotsRes.status}`);
    } else {
      const robotsText = await robotsRes.text();
      if (!robotsText.includes(`Sitemap: ${EXPECTED_CANONICAL_ORIGIN}/sitemap.xml`)) {
        failures.push("robots.txt missing canonical Sitemap directive");
      }
      if (/^host:/im.test(robotsText)) {
        failures.push("robots.txt still contains non-standard Host: directive");
      }
    }

    // 2. Fetch and parse sitemap.xml
    const sitemapRes = await fetch(`${baseUrl}/sitemap.xml`);
    if (sitemapRes.status !== 200) {
      throw new Error(`sitemap.xml returned status ${sitemapRes.status}`);
    }
    const sitemapXml = await sitemapRes.text();
    const locMatches = [...sitemapXml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].trim());

    if (locMatches.length !== EXPECTED_URL_COUNT) {
      failures.push(`Expected ${EXPECTED_URL_COUNT} URLs in sitemap.xml, found ${locMatches.length}`);
    }
    if (/<priority>|<changefreq>/i.test(sitemapXml)) {
      failures.push("sitemap.xml contains deprecated <priority> or <changefreq> tags");
    }

    // 3. Audit every URL in sitemap.xml
    const pageGrams = new Map();

    for (const canonicalUrl of locMatches) {
      if (!canonicalUrl.startsWith(EXPECTED_CANONICAL_ORIGIN)) {
        failures.push(`Sitemap URL has wrong origin: ${canonicalUrl}`);
        continue;
      }
      if (canonicalUrl !== EXPECTED_CANONICAL_ORIGIN && canonicalUrl.endsWith("/")) {
        failures.push(`Sitemap URL has trailing slash: ${canonicalUrl}`);
      }

      const pathPart = canonicalUrl.slice(EXPECTED_CANONICAL_ORIGIN.length) || "/";
      const targetUrl = `${baseUrl}${pathPart}`;

      const res = await fetch(targetUrl, { redirect: "manual" });
      if (res.status !== 200) {
        failures.push(`${pathPart} returned HTTP ${res.status}`);
        continue;
      }

      const html = await res.text();

      // Canonical tag check
      const canonicalMatch = html.match(/<link[^>]*rel=["']canonical["'][^>]*>/i);
      const hrefMatch = canonicalMatch?.[0].match(/href=["']([^"']*)["']/i);
      const renderedCanonical = hrefMatch ? hrefMatch[1] : null;
      if (renderedCanonical !== canonicalUrl) {
        failures.push(`${pathPart}: canonical mismatch (got "${renderedCanonical}", expected "${canonicalUrl}")`);
      }

      // Noindex check
      const robotsMeta = extractMetaTag(html, "name", "robots");
      if (robotsMeta && /noindex/i.test(robotsMeta)) {
        failures.push(`${pathPart}: has noindex robots meta ("${robotsMeta}")`);
      }

      // Title check
      const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
      const title = titleMatch ? decodeHtmlEntities(titleMatch[1].trim()) : "";
      if (!title || title.length > 60) {
        failures.push(`${pathPart}: title length ${title.length} outside (1..60): "${title}"`);
      }

      // Meta description check
      const desc = extractMetaTag(html, "name", "description") || "";
      if (desc.length < 120 || desc.length > 160) {
        failures.push(`${pathPart}: description length ${desc.length} outside (120..160)`);
      }

      // Twitter card check
      const twitterCard = extractMetaTag(html, "name", "twitter:card");
      if (!twitterCard) {
        failures.push(`${pathPart}: missing twitter:card meta tag`);
      }

      // Single H1 check
      const h1Matches = [...html.matchAll(/<h1\b[^>]*>[\s\S]*?<\/h1>/gi)];
      if (h1Matches.length !== 1) {
        failures.push(`${pathPart}: expected 1 <h1>, found ${h1Matches.length}`);
      }

      // JSON-LD validity & no FAQPage schema
      const ldMatches = [...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
      let ldCount = 0;
      for (const m of ldMatches) {
        ldCount++;
        try {
          const parsed = JSON.parse(m[1]);
          const serialized = JSON.stringify(parsed);
          if (serialized.includes('"FAQPage"')) {
            failures.push(`${pathPart}: contains deprecated FAQPage JSON-LD schema`);
          }
        } catch (err) {
          failures.push(`${pathPart}: invalid JSON-LD block: ${err.message}`);
        }
      }

      // No empty ad placeholders when NEXT_PUBLIC_ADS_ENABLED is not true
      if (process.env.NEXT_PUBLIC_ADS_ENABLED !== "true") {
        if (html.includes('aria-label="Advertisement"') || html.includes("ad-slot")) {
          failures.push(`${pathPart}: renders empty Advertisement placeholder`);
        }
      }

      // No trailing slash internal links
      const hrefLinks = [...html.matchAll(/<a[^>]*\bhref=["']([^"']*)["'][^>]*>/gi)].map((m) => m[1]);
      for (const link of hrefLinks) {
        if (
          (link.startsWith("/") && link.length > 1 && link.endsWith("/")) ||
          link === `${EXPECTED_CANONICAL_ORIGIN}/` ||
          (link.startsWith(`${EXPECTED_CANONICAL_ORIGIN}/`) && link.endsWith("/"))
        ) {
          failures.push(`${pathPart}: internal link has trailing slash: "${link}"`);
        }
      }

      // Word count & 5-gram Jaccard
      const mainText = extractMainContentText(html);
      const wordCount = mainText.split(/\s+/).filter(Boolean).length;
      pageGrams.set(pathPart, buildFiveGrams(mainText));

      results.push({
        path: pathPart,
        status: res.status,
        titleLen: title.length,
        descLen: desc.length,
        h1Count: h1Matches.length,
        wordCount,
        ldBlocks: ldCount,
        canonicalOk: renderedCanonical === canonicalUrl,
      });
    }

    // 4. Pairwise 5-gram Jaccard duplicate check
    const paths = [...pageGrams.keys()];
    let maxJaccard = 0;
    let maxPair = null;
    for (let i = 0; i < paths.length; i++) {
      for (let j = i + 1; j < paths.length; j++) {
        const sim = jaccardSimilarity(pageGrams.get(paths[i]), pageGrams.get(paths[j]));
        if (sim > maxJaccard) {
          maxJaccard = sim;
          maxPair = `${paths[i]} <-> ${paths[j]}`;
        }
        if (sim >= MAX_JACCARD_THRESHOLD) {
          failures.push(
            `Duplicate content risk: ${paths[i]} <-> ${paths[j]} 5-gram Jaccard=${sim.toFixed(3)} (>= ${MAX_JACCARD_THRESHOLD})`
          );
        }
      }
    }

    // 5. Check 404 handling for non-existent path
    const notFoundRes = await fetch(`${baseUrl}/non-existent-seo-check-page`, { redirect: "manual" });
    if (notFoundRes.status !== 404) {
      failures.push(`Expected 404 for unknown path, got ${notFoundRes.status}`);
    }

    if (jsonOut) {
      fs.writeFileSync(
        path.resolve(jsonOut),
        JSON.stringify({ results, maxJaccard, maxPair, failures }, null, 2)
      );
    }

    console.log(`\nSEO Audit Summary (${results.length} URLs checked)`);
    console.log(`Max 5-gram Jaccard similarity: ${maxJaccard.toFixed(3)} (${maxPair})`);
    console.table(results);

    if (failures.length > 0) {
      console.error("\n❌ SEO Audit Failed with the following issues:");
      for (const f of failures) console.error(`  - ${f}`);
      process.exitCode = 1;
    } else {
      console.log("\n✅ All SEO & indexing checks passed!");
    }
  } finally {
    if (serverProc) {
      serverProc.kill("SIGTERM");
    }
  }
}

main().catch((err) => {
  console.error("Fatal error running SEO audit:", err);
  process.exit(1);
});
