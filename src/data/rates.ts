/**
 * Single source of truth for platform fee rates, tax rates, and official reference sources.
 * Audited and verified against official platform documentation and tax authority schedules.
 */

export interface FeeRateRule {
  id: string;
  platform: string;
  category: string;
  name: string;
  ratePercent: number;
  rateDisplay: string;
  description: string;
  sourceUrl: string;
  sourceName: string;
  lastVerified: string; // ISO 8601
}

export interface TaxRule {
  id: string;
  jurisdiction: string;
  authority: string;
  section: string;
  taxYear: string;
  status: string;
  ratePercent: number;
  rateDisplay: string;
  regime: "Final Tax" | "Minimum / Adjustable" | "Adjustable Withholding";
  description: string;
  sourceUrl: string;
  sourceName: string;
  lastVerified: string;
}

export interface WithdrawalFeeRule {
  method: string;
  provider: string;
  feeUsd: number;
  description: string;
  sourceUrl: string;
  lastVerified: string;
}

export const PLATFORM_FEE_RATES: readonly FeeRateRule[] = [
  {
    id: "upwork-standard",
    platform: "Upwork",
    category: "Contract Service Fee",
    name: "Standard Contract Rate",
    ratePercent: 10,
    rateDisplay: "10%",
    description: "Standard per-contract service fee applied to most fixed-price and hourly contracts.",
    sourceUrl: "https://support.upwork.com/hc/en-us/articles/211062538-Freelancer-Service-Fees",
    sourceName: "Upwork Help Center — Freelancer Service Fees",
    lastVerified: "2026-11-26T00:00:00Z",
  },
  {
    id: "upwork-direct",
    platform: "Upwork",
    category: "Contract Service Fee",
    name: "Direct Contract (BYO)",
    ratePercent: 0,
    rateDisplay: "0%",
    description: "0% freelancer service fee for Direct Contracts when you bring your own client to Upwork.",
    sourceUrl: "https://support.upwork.com/hc/en-us/articles/211062538-Freelancer-Service-Fees",
    sourceName: "Upwork Help Center — Direct Contracts",
    lastVerified: "2026-11-26T00:00:00Z",
  },
  {
    id: "upwork-enterprise",
    platform: "Upwork",
    category: "Contract Service Fee",
    name: "Specialized / Enterprise Tier",
    ratePercent: 15,
    rateDisplay: "Up to 15%",
    description: "Certain specialized enterprise contracts or non-standard arrangements may carry up to a 15% fee.",
    sourceUrl: "https://support.upwork.com/hc/en-us/articles/211062538-Freelancer-Service-Fees",
    sourceName: "Upwork Help Center — Fee Schedule",
    lastVerified: "2026-11-26T00:00:00Z",
  },
  {
    id: "fiverr-standard",
    platform: "Fiverr",
    category: "Seller Commission",
    name: "Flat Seller Fee",
    ratePercent: 20,
    rateDisplay: "20%",
    description: "Fiverr deducts a flat 20% commission from gross earnings on orders, gig extras, and tips.",
    sourceUrl: "https://help.fiverr.com/hc/en-us/articles/360010776317",
    sourceName: "Fiverr Help Center — Service Fees",
    lastVerified: "2026-11-26T00:00:00Z",
  },
] as const;

export const WITHDRAWAL_FEES: readonly WithdrawalFeeRule[] = [
  {
    method: "payoneer",
    provider: "Payoneer via Fiverr",
    feeUsd: 0,
    description: "No Fiverr deduction (Payoneer account may charge standard transfer/FX fees).",
    sourceUrl: "https://help.fiverr.com/hc/en-us/articles/360011219218",
    lastVerified: "2026-11-26T00:00:00Z",
  },
  {
    method: "paypal",
    provider: "PayPal via Fiverr",
    feeUsd: 0,
    description: "No Fiverr deduction (PayPal may charge cross-border or FX spreads).",
    sourceUrl: "https://help.fiverr.com/hc/en-us/articles/360011219218",
    lastVerified: "2026-11-26T00:00:00Z",
  },
  {
    method: "bank_transfer",
    provider: "Direct Bank Transfer via Fiverr",
    feeUsd: 3,
    description: "$3 flat fee per withdrawal deducted by Fiverr.",
    sourceUrl: "https://help.fiverr.com/hc/en-us/articles/360011219218",
    lastVerified: "2026-11-26T00:00:00Z",
  },
  {
    method: "fiverr_revenue_card",
    provider: "Fiverr Revenue Card",
    feeUsd: 1,
    description: "$1 flat fee per withdrawal ($3 for expedited).",
    sourceUrl: "https://help.fiverr.com/hc/en-us/articles/360011219218",
    lastVerified: "2026-11-26T00:00:00Z",
  },
] as const;

export const PAKISTAN_TAX_RATES: readonly TaxRule[] = [
  {
    id: "fbr-154a-pseb-active",
    jurisdiction: "Pakistan",
    authority: "Federal Board of Revenue (FBR)",
    section: "Section 154A(1)(a) & 154A(2)",
    taxYear: "Tax Year 2027 (Finance Act 2026)",
    status: "Active Filer (ATL) + Registered with PSEB",
    ratePercent: 0.25,
    rateDisplay: "0.25%",
    regime: "Final Tax",
    description: "Concessionary final tax deducted at source by authorized forex dealer bank upon realization of IT/ITES foreign remittances.",
    sourceUrl: "https://www.fbr.gov.pk/withholding-taxes-rate-card/174298/174301",
    sourceName: "FBR Official Withholding Tax Rate Card",
    lastVerified: "2026-11-26T00:00:00Z",
  },
  {
    id: "fbr-154a-standard-active",
    jurisdiction: "Pakistan",
    authority: "Federal Board of Revenue (FBR)",
    section: "Section 154A(1)(a)",
    taxYear: "Tax Year 2027 (Finance Act 2026)",
    status: "Active Filer (ATL) without PSEB Registration",
    ratePercent: 1.0,
    rateDisplay: "1.00%",
    regime: "Minimum / Adjustable",
    description: "Standard withholding tax on IT/ITES export proceeds deducted at bank realization.",
    sourceUrl: "https://www.fbr.gov.pk/withholding-taxes-rate-card/174298/174301",
    sourceName: "FBR Official Withholding Tax Rate Card",
    lastVerified: "2026-11-26T00:00:00Z",
  },
  {
    id: "fbr-154a-inactive",
    jurisdiction: "Pakistan",
    authority: "Federal Board of Revenue (FBR)",
    section: "Section 154A read with Tenth Schedule",
    taxYear: "Tax Year 2027 (Finance Act 2026)",
    status: "Inactive Taxpayer / Non-Filer",
    ratePercent: 2.0,
    rateDisplay: "2.00%",
    regime: "Adjustable Withholding",
    description: "100% penalty surcharge under Tenth Schedule applied to non-filers receiving export remittances.",
    sourceUrl: "https://www.fbr.gov.pk/withholding-taxes-rate-card/174298/174301",
    sourceName: "FBR Official Withholding Tax Rate Card",
    lastVerified: "2026-11-26T00:00:00Z",
  },
] as const;
