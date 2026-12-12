import type { Metadata } from "next";

export const SITE_URL = "https://www.freelancecalc.app";

export type PageType = "home" | "tool" | "hub" | "guide" | "company" | "legal";

export interface SitePage {
  path: string;
  title: string;
  description: string;
  lastUpdated: string; // ISO 8601 string
  indexable: boolean;
  type: PageType;
  navLabel?: string;
  shortDesc?: string;
}

export const PAGES: readonly SitePage[] = [
  {
    path: "/",
    title: "Freelance Fee Calculator — Upwork, Fiverr & Payouts",
    description:
      "Free fee calculators for freelancers. Calculate Upwork and Fiverr platform fees, currency conversion, time card hours, invoices, and net bank payouts.",
    lastUpdated: "2026-12-07T00:00:00Z",
    indexable: true,
    type: "home",
    navLabel: "Home",
  },
  {
    path: "/invoice-generator",
    title: "Free Invoice Generator — Download PDF Invoices",
    description:
      "Generate professional client PDF invoices free in your browser. Add line items, taxes, discounts, and custom payment details with zero sign-up required.",
    lastUpdated: "2026-11-30T00:00:00Z",
    indexable: true,
    type: "tool",
    navLabel: "Invoices",
    shortDesc: "Prepare a client invoice with line items and totals.",
  },
  {
    path: "/payout-planner",
    title: "Freelance Payout Planner — Net Income Calculator",
    description:
      "Calculate your net freelance payout from gross contract value through platform fees, withdrawal charges, provider exchange rates, and tax withholding.",
    lastUpdated: "2026-12-07T00:00:00Z",
    indexable: true,
    type: "tool",
    navLabel: "Payout Planner",
    shortDesc: "Estimate take-home after platform and provider fees.",
  },
  {
    path: "/time-card-calculator",
    title: "Free Time Card Calculator — Work Hours & Timesheets",
    description:
      "Track freelance work sessions, calculate unpaid breaks, and compute overtime hours. Export clean PDF and CSV timesheets for client billing and records.",
    lastUpdated: "2026-11-30T00:00:00Z",
    indexable: true,
    type: "tool",
    navLabel: "Time Card",
    shortDesc: "Record sessions, unpaid breaks, and estimated gross pay.",
  },
  {
    path: "/upwork-fee-calculator",
    title: "Upwork Fee Calculator — Exact Take-Home Pay (2026)",
    description:
      "Calculate your exact Upwork take-home earnings under 0% to 15% contract fee tiers, standard 10% rates, direct contracts, and net bank conversion payouts.",
    lastUpdated: "2026-11-26T00:00:00Z",
    indexable: true,
    type: "tool",
    navLabel: "Upwork Fees",
    shortDesc: "Instant take-home from any Upwork contract.",
  },
  {
    path: "/fiverr-fee-calculator",
    title: "Fiverr Fee Calculator — 20% Cut & Net Seller Payout",
    description:
      "See exactly how much you keep after Fiverr's flat 20% seller fee on gig packages, extras, and tips. Includes Payoneer, PayPal, and bank withdrawal fees.",
    lastUpdated: "2026-11-26T00:00:00Z",
    indexable: true,
    type: "tool",
    navLabel: "Fiverr Fees",
    shortDesc: "Calculate net earnings after Fiverr's 20% cut.",
  },
  {
    path: "/usd-to-pkr-calculator",
    title: "Freelance Currency Converter — USD to PKR & Global",
    description:
      "Convert USD freelance earnings to PKR, INR, PHP, and EUR using your actual provider exchange rate. See daily, weekly, monthly, and annual projections.",
    lastUpdated: "2026-11-26T00:00:00Z",
    indexable: true,
    type: "tool",
    navLabel: "Currency Converter",
    shortDesc: "USD to PKR, INR, PHP and more at your bank rate.",
  },
  {
    path: "/pakistan-freelancer-tax",
    title: "Pakistan Freelancer Tax Calculator — FBR Section 154A",
    description:
      "Calculate FBR Section 154A withholding tax on foreign IT export remittances: 0.25% PSEB registered rate vs 1.00% non-registered and non-filer penalties.",
    lastUpdated: "2026-11-26T00:00:00Z",
    indexable: true,
    type: "tool",
    navLabel: "Pakistan Tax",
    shortDesc: "FBR Section 154A withholding on remittances.",
  },
  {
    path: "/guides",
    title: "Freelancer Guides — Platform Fees, Invoicing & Taxes",
    description:
      "Practical guides for freelancers on Upwork fees, Fiverr commission rules, currency conversion spreads, time tracking best practices, and tax withholding.",
    lastUpdated: "2026-12-07T00:00:00Z",
    indexable: true,
    type: "hub",
    navLabel: "All Guides",
    shortDesc: "Comprehensive guides to freelance pricing, contracts, and taxes.",
  },
  {
    path: "/guides/freelance-invoice-template",
    title: "Freelance Invoice Template & Best Invoicing Practices",
    description:
      "Learn what every professional freelance invoice must include, how to number invoices, how to handle milestone deposits, and when to send payment reminders.",
    lastUpdated: "2026-11-26T00:00:00Z",
    indexable: true,
    type: "guide",
    navLabel: "Invoice Template Guide",
    shortDesc: "What every freelance invoice must include, with numbering and terms.",
  },
  {
    path: "/guides/how-to-track-freelance-hours",
    title: "How to Track Freelance Hours — Billable Time Guide",
    description:
      "Master tracking freelance hours: billable versus non-billable time, converting minutes to decimal hours, handling unpaid breaks, and attaching timesheets.",
    lastUpdated: "2026-11-26T00:00:00Z",
    indexable: true,
    type: "guide",
    navLabel: "Track Freelance Hours",
    shortDesc: "Billable vs non-billable hours, decimal conversion, and timesheets.",
  },
  {
    path: "/guides/upwork-fees-explained",
    title: "How Much Does Upwork Take? 2026 Fee Guide Explained",
    description:
      "A complete breakdown of Upwork's 0% to 15% contract fee schedule, how fees are calculated, zero-fee direct contract rules, and tips to protect take-home pay.",
    lastUpdated: "2026-11-26T00:00:00Z",
    indexable: true,
    type: "guide",
    navLabel: "Upwork Fee Guide",
    shortDesc: "Understand Upwork's 0%–15% contract fees, tiers, and net earnings.",
  },
  {
    path: "/guides/fiverr-fees-explained",
    title: "Fiverr Fees Explained — 20% Seller Fee Breakdown",
    description:
      "Understand Fiverr's flat 20% seller fee on orders and tips, the 14-day clearance policy, buyer service charges, and pricing strategies for target net earnings.",
    lastUpdated: "2026-11-26T00:00:00Z",
    indexable: true,
    type: "guide",
    navLabel: "Fiverr Fees Explained",
    shortDesc: "Fiverr's 20% cut on orders, extras, tips, and withdrawal options.",
  },
  {
    path: "/guides/freelancer-currency-conversion",
    title: "Freelancer Currency Conversion — Avoid Bank Spread Loss",
    description:
      "Why bank exchange rates differ from Google mid-market rates and how international freelancers can reduce forex conversion spreads on Upwork and Fiverr payouts.",
    lastUpdated: "2026-11-26T00:00:00Z",
    indexable: true,
    type: "guide",
    navLabel: "Currency Conversion",
    shortDesc: "Why bank rates differ from Google rates, and how to avoid spread losses.",
  },
  {
    path: "/about",
    title: "About FreelanceCalc — Mission & Calculation Methods",
    description:
      "Learn about FreelanceCalc, our client-side privacy model, independent calculation methods, and commitment to clear fee estimates for remote contractors.",
    lastUpdated: "2026-11-26T00:00:00Z",
    indexable: true,
    type: "company",
    navLabel: "About Us",
  },
  {
    path: "/contact",
    title: "Contact FreelanceCalc — Support, Feedback & Updates",
    description:
      "Get in touch with the FreelanceCalc team for tool questions, calculator bug reports, fee rule updates, or general feedback. We respond within 24 to 48 hours.",
    lastUpdated: "2026-11-26T00:00:00Z",
    indexable: true,
    type: "company",
    navLabel: "Contact Us",
  },
  {
    path: "/disclaimer",
    title: "Disclaimer — Independent Calculations & Disclosures",
    description:
      "Important disclaimer regarding FreelanceCalc: independent platform fee calculations, informational estimates, affiliate links, and third-party trademarks.",
    lastUpdated: "2026-11-26T00:00:00Z",
    indexable: true,
    type: "legal",
    navLabel: "Disclaimer",
  },
  {
    path: "/privacy-policy",
    title: "Privacy Policy — 100% Client-Side Privacy Guarantee",
    description:
      "Read the FreelanceCalc privacy policy. Learn why your rate inputs and calculations stay in your browser and are never stored on external servers or tracked.",
    lastUpdated: "2026-11-26T00:00:00Z",
    indexable: true,
    type: "legal",
    navLabel: "Privacy Policy",
  },
  {
    path: "/terms",
    title: "Terms of Service — Website Usage & Permitted Use",
    description:
      "Review terms of service for FreelanceCalc. Understand permitted personal use, accuracy of estimation tools, limitation of liability, and trademark notices.",
    lastUpdated: "2026-11-26T00:00:00Z",
    indexable: true,
    type: "legal",
    navLabel: "Terms of Service",
  },
] as const;

export function getPageByPath(path: string): SitePage | undefined {
  const normalized = path === "" ? "/" : path.startsWith("/") ? path : `/${path}`;
  const clean = normalized.length > 1 && normalized.endsWith("/") ? normalized.slice(0, -1) : normalized;
  return PAGES.find((p) => p.path === clean);
}

export function getCanonicalUrl(path: string): string {
  if (path === "/" || path === "") return SITE_URL;
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  const trimmed = cleanPath.length > 1 && cleanPath.endsWith("/") ? cleanPath.slice(0, -1) : cleanPath;
  return `${SITE_URL}${trimmed}`;
}

export function buildPageMetadata(
  path: string,
  overrides?: Partial<Metadata>
): Metadata {
  const page = getPageByPath(path);
  if (!page) {
    throw new Error(`Unknown page path in buildPageMetadata: ${path}`);
  }
  const canonicalUrl = getCanonicalUrl(page.path);
  const ogType = page.type === "guide" ? "article" : "website";

  return {
    title: { absolute: page.title },
    description: page.description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      siteName: "FreelanceCalc",
      title: page.title,
      description: page.description,
      url: canonicalUrl,
      type: ogType,
      locale: "en_US",
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: page.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
      images: ["/og-image.png"],
    },
    ...overrides,
  };
}
