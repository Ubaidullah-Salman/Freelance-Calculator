/**
 * FreelanceCalc.app — Central Rates Configuration
 *
 * Single source of truth for all fee rates, tax rules, and verification metadata.
 * Every calculator imports from here. Do not hardcode rates elsewhere.
 *
 * lastVerified: ISO date when the specific rule was last cross-checked against its source.
 * verified: false = rate not independently confirmed; treat as estimate.
 * pendingVerification: true = rule exists in draft / bill form but enacted text unconfirmed.
 */

export interface RateEntry {
  lastVerified: string; // ISO date
  source: string;       // Official URL
  verified: boolean;
  pendingVerification?: boolean;
}

// ─── Platform Fees ─────────────────────────────────────────────────────────────

export const PLATFORM_FEES = {
  upwork: {
    /** Range shown at proposal/contract start. Standard is commonly 10%. BYO/Direct = 0%. */
    min: 0,
    max: 15,
    standard: 10,
    directContract: 0,
    /**
     * Bonuses (additional payments): Upwork applies the same contract fee rate to bonuses.
     * Source: Upwork Help Center — service fees page.
     */
    bonusUsesContractRate: true,
    ...({
      lastVerified: "2026-11-30",
      source: "https://support.upwork.com/hc/en-us/articles/211062538",
      verified: true,
    } satisfies RateEntry),
  },
  fiverr: {
    /** Standard 20% seller service fee on orders, extras, AND tips. */
    rate: 20,
    appliesOnTips: true,
    ...({
      lastVerified: "2026-11-30",
      source: "https://help.fiverr.com/hc/en-us/articles/360010776317",
      verified: true,
    } satisfies RateEntry),
  },
} as const;

// ─── Withdrawal / Transfer Fees ────────────────────────────────────────────────

export const WITHDRAWAL_FEES = {
  /**
   * Payoneer: No fee charged when receiving from Upwork, Fiverr etc. (marketplace partner).
   * Currency conversion fee applies if converted; USD → PKR local bank transfer may incur
   * Payoneer's own spread/fee; exact current fee requires checking Payoneer account settings.
   */
  payoneer: {
    flatUSD: 0,
    percentOfAmount: 0,
    note: "No Fiverr/Upwork withdrawal fee to Payoneer. Payoneer may charge currency conversion spread separately.",
    ...({
      lastVerified: "2026-11-30",
      source: "https://www.payoneer.com/fees/",
      verified: false, // Payoneer fee page requires login for exact current Pakistan rates
      pendingVerification: false,
    } satisfies RateEntry),
  },
  /** Fiverr bank wire: $3 flat per withdrawal. Upwork bank wire: varies by country. */
  bankTransfer: {
    flatUSD: 3,
    percentOfAmount: 0,
    note: "$3 flat fee from Fiverr. Upwork wire transfer fee varies by region.",
    ...({
      lastVerified: "2026-11-30",
      source: "https://help.fiverr.com/hc/en-us/articles/360011219218",
      verified: true,
    } satisfies RateEntry),
  },
  other: {
    flatUSD: 0,
    percentOfAmount: 0,
    note: "Custom method — user-entered fees.",
    lastVerified: "2026-11-30",
    source: "",
    verified: false,
  },
} as const;

// ─── FX Example Rate ────────────────────────────────────────────────────────────

export const FX_EXAMPLE = {
  pkrPerUsd: 283,
  label: "Example only — enter your actual bank rate",
  note: "Mid-market rates (e.g. from Open Market Pakistan) typically differ from interbank or the rate your bank credits. Use your bank's TT/buying rate.",
  lastVerified: "2026-11-30",
  source: "https://www.sbp.org.pk/ecodata/index2.asp",
  verified: false,
} as const;

// ─── Tax Rules ─────────────────────────────────────────────────────────────────

export type TaxCategory =
  | "it_export_pseb"       // 154A — PSEB IT/ITES, 0.25%
  | "it_export_no_pseb"    // 154A — IT/ITES, no PSEB, 1%
  | "other_export"         // 154A — other export services, 1%
  | "social_media_creator" // 154B — content creator remittances, 5% (pending verification)
  | "domestic_company"     // 153 — domestic, company, 10%
  | "domestic_individual"  // 153 — domestic, individual non-company, 10% / 20%
  | "non_filer";           // Tenth Schedule — 100% surcharge (doubles the applicable rate)

export interface TaxRule extends RateEntry {
  rate: number;        // e.g. 0.25 means 0.25%
  regime: string;
  label: string;
  section: string;
  eligibility: string;
}

export const TAX_RULES: Record<TaxCategory, TaxRule> = {
  it_export_pseb: {
    rate: 0.25,
    regime: "Final Tax",
    label: "IT/ITES Export — PSEB Registered (0.25%)",
    section: "Section 154A(1)(a) & 154A(2)",
    eligibility:
      "Active Taxpayer List (ATL) + active PSEB or PBIT registration + annual income tax and sales tax returns filed on time + proceeds through banking channel.",
    lastVerified: "2026-11-30",
    source: "https://www.fbr.gov.pk/withholding-taxes-rate-card/174298/174301",
    verified: true,
  },
  it_export_no_pseb: {
    rate: 1.0,
    /**
     * Label verification note:
     * Section 154A(1)(a) for non-PSEB-registered IT exporters is a standard
     * withholding deduction. FBR rate cards describe this as "Minimum Tax" on
     * export proceeds; however the Final Tax treatment (154A(2)) applies ONLY
     * to the PSEB-registered 0.25% category. The 1% rate is therefore correctly
     * described as Minimum / Adjustable per the FBR rate card wording.
     * We retain "Minimum / Adjustable Tax" as the regime label.
     */
    regime: "Minimum / Adjustable Tax",
    label: "IT/ITES Export — No PSEB Registration (1%)",
    section: "Section 154A(1)(a)",
    eligibility: "Active Taxpayer List (ATL) without active PSEB/PBIT registration.",
    lastVerified: "2026-11-30",
    source: "https://www.fbr.gov.pk/withholding-taxes-rate-card/174298/174301",
    verified: true,
  },
  other_export: {
    rate: 1.0,
    regime: "Minimum / Adjustable Tax",
    label: "Other Export Services — Consultancy, Marketing, etc. (1%)",
    section: "Section 154A(1)(b)",
    eligibility: "Active Taxpayer List (ATL). Covers non-IT export services.",
    lastVerified: "2026-11-30",
    source: "https://www.fbr.gov.pk/withholding-taxes-rate-card/174298/174301",
    verified: true,
  },
  social_media_creator: {
    rate: 5.0,
    regime: "Final Tax",
    label: "Social Media / Content Creator Remittances (5%) — Section 154B",
    section: "Section 154B",
    eligibility:
      "Foreign remittances received by social media influencers / content creators. Introduced in Finance Bill 2026. Verify enacted form before filing.",
    lastVerified: "2026-11-30",
    source: "https://www.fbr.gov.pk",
    verified: false,
    pendingVerification: true,
  },
  domestic_company: {
    rate: 10.0,
    regime: "Adjustable Withholding",
    label: "Domestic Services — Company (10%)",
    section: "Section 153(1)(b)",
    eligibility: "Pakistani company receiving payment for services from a withholding agent.",
    lastVerified: "2026-11-30",
    source: "https://www.fbr.gov.pk/withholding-taxes-rate-card/174298/174301",
    verified: true,
  },
  domestic_individual: {
    rate: 10.0,
    regime: "Adjustable Withholding",
    label: "Domestic Services — Individual / AOP (10%)",
    section: "Section 153(1)(b)",
    eligibility:
      "Individual or AOP receiving payment for services from a withholding agent (active filer). Non-filers pay 20%.",
    lastVerified: "2026-11-30",
    source: "https://www.fbr.gov.pk/withholding-taxes-rate-card/174298/174301",
    verified: true,
  },
  non_filer: {
    rate: 2.0, // base export rate doubled under Tenth Schedule
    regime: "Adjustable Withholding (Tenth Schedule)",
    label: "Non-Filer / Inactive Taxpayer — All Export Services (2%)",
    section: "Section 154A read with Tenth Schedule",
    eligibility: "Not on Active Taxpayer List (ATL). Rate is 100% higher than filer rate.",
    lastVerified: "2026-11-30",
    source: "https://www.fbr.gov.pk/withholding-taxes-rate-card/174298/174301",
    verified: true,
  },
};

// ─── Affiliate / Referral ───────────────────────────────────────────────────────

export const AFFILIATE_CONFIG = {
  /**
   * Set to your Payoneer referral URL to show the affiliate tip with disclosure.
   * Leave empty string to hide the affiliate section entirely.
   */
  payoneerReferralUrl: "",
  disclosure: "FreelanceCalc.app may earn a commission if you sign up via this link, at no extra cost to you.",
} as const;

// ─── Global Config ──────────────────────────────────────────────────────────────

export const RATES_LAST_VERIFIED = "2026-11-30";
export const RATES_VERSION = "2.0.0";
