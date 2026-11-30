/**
 * Pakistan Freelancer Chained Take-Home Calculator Engine
 *
 * Chain: Gross USD → Platform Fee → Withdrawal Fee → FX Conversion → Pakistan Tax → Net PKR
 *
 * Also supports REVERSE mode: given a desired net PKR, back-solves to required gross USD.
 */

import { WITHDRAWAL_FEES, TAX_RULES, type TaxCategory } from "./rates-config";

// ─── Types ──────────────────────────────────────────────────────────────────────

export type Platform = "upwork" | "fiverr" | "other";
export type WithdrawalMethod = "payoneer" | "bank_transfer" | "other";

export interface TakeHomeInput {
  /** Gross amount billed to client, in USD */
  grossUSD: number;
  platform: Platform;
  /** Platform fee percentage (0–100). E.g. 10 means 10%. */
  platformFeePercent: number;
  withdrawalMethod: WithdrawalMethod;
  /** Flat withdrawal fee in USD (overrides default when method = "other") */
  withdrawalFlatUSD?: number;
  /** Percentage withdrawal fee (0–100). E.g. 1 means 1%. */
  withdrawalPercentFee?: number;
  /** User's actual bank rate: how many PKR per 1 USD */
  pkrPerUsd: number;
  taxCategory: TaxCategory;
  /** Bonus amount in USD (Upwork only). Treated same as gross for fee purposes. */
  bonusUSD?: number;
}

export interface TakeHomeStep {
  label: string;
  deductionUSD: number;   // amount deducted at this step (0 if none)
  runningUSD: number;     // running balance after this step
  deductionPKR: number;   // deduction in PKR equivalent (at final pkrPerUsd)
  runningPKR: number;     // running balance in PKR equivalent
  note?: string;
}

export interface TakeHomeResult {
  input: TakeHomeInput;
  steps: TakeHomeStep[];
  grossUSD: number;
  platformFeeUSD: number;
  afterPlatformUSD: number;
  withdrawalFeeUSD: number;
  afterWithdrawalUSD: number;
  grossPKR: number;         // afterWithdrawalUSD * pkrPerUsd
  taxAmountPKR: number;
  netPKR: number;
  effectiveTaxRate: number; // as percentage
  taxRule: typeof TAX_RULES[TaxCategory];
  disclaimer: string;
}

export interface ReverseInput {
  /** Desired net PKR in hand */
  targetNetPKR: number;
  platform: Platform;
  platformFeePercent: number;
  withdrawalMethod: WithdrawalMethod;
  withdrawalFlatUSD?: number;
  withdrawalPercentFee?: number;
  pkrPerUsd: number;
  taxCategory: TaxCategory;
}

export interface ReverseResult {
  targetNetPKR: number;
  requiredGrossUSD: number;
  requiredGrossWithBonusUSD: number; // same as requiredGrossUSD (bonus not in reverse)
  hourlyRateHint: {
    h10: number; // per hour at 10 hours/week
    h20: number; // per hour at 20 hours/week
    h40: number; // per hour at 40 hours/week
  };
  taxRule: typeof TAX_RULES[TaxCategory];
  disclaimer: string;
}

// ─── Helpers ────────────────────────────────────────────────────────────────────

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

function round0(n: number): number {
  return Math.round(n);
}

function getWithdrawalFlatUSD(method: WithdrawalMethod, overrideFlat?: number): number {
  if (overrideFlat !== undefined && overrideFlat >= 0) return overrideFlat;
  if (method === "bank_transfer") return WITHDRAWAL_FEES.bankTransfer.flatUSD;
  return 0; // payoneer and other default to 0
}

function getWithdrawalPercentFee(method: WithdrawalMethod, overridePercent?: number): number {
  if (overridePercent !== undefined && overridePercent >= 0) return overridePercent / 100;
  return 0;
}

const DISCLAIMER =
  "These are estimated figures for planning only. Actual amounts depend on your bank rate, exact platform fee, Payoneer/bank conversion, and FBR filing status. Consult a chartered accountant for official tax filings.";

// ─── Forward Calculation ────────────────────────────────────────────────────────

/**
 * Calculates Pakistan freelancer take-home pay through the full chain.
 * All USD values rounded to 2 decimal places; PKR values to 0 decimal places.
 */
export function calculateTakeHome(input: TakeHomeInput): TakeHomeResult {
  const {
    grossUSD,
    platformFeePercent,
    withdrawalMethod,
    withdrawalFlatUSD: overrideFlat,
    withdrawalPercentFee: overridePercent,
    pkrPerUsd,
    taxCategory,
    bonusUSD = 0,
  } = input;

  if (grossUSD < 0) throw new Error("grossUSD must be non-negative");
  if (pkrPerUsd <= 0) throw new Error("pkrPerUsd must be positive");
  if (platformFeePercent < 0 || platformFeePercent > 100)
    throw new Error("platformFeePercent must be 0–100");

  const taxRule = TAX_RULES[taxCategory];
  const steps: TakeHomeStep[] = [];

  // Step 0: Starting gross (including bonus)
  const totalGrossUSD = round2(grossUSD + bonusUSD);
  steps.push({
    label: bonusUSD > 0 ? "Gross Amount (contract + bonus)" : "Gross Amount",
    deductionUSD: 0,
    runningUSD: totalGrossUSD,
    deductionPKR: 0,
    runningPKR: round0(totalGrossUSD * pkrPerUsd),
    note: bonusUSD > 0 ? `Includes $${round2(bonusUSD)} bonus` : undefined,
  });

  // Step 1: Platform fee
  const platformFeeUSD = round2(totalGrossUSD * (platformFeePercent / 100));
  const afterPlatformUSD = round2(totalGrossUSD - platformFeeUSD);
  steps.push({
    label: `Platform Fee (${platformFeePercent}%)`,
    deductionUSD: platformFeeUSD,
    runningUSD: afterPlatformUSD,
    deductionPKR: round0(platformFeeUSD * pkrPerUsd),
    runningPKR: round0(afterPlatformUSD * pkrPerUsd),
    note:
      input.platform === "upwork"
        ? `Upwork service fee (${platformFeePercent}% — set at contract start)`
        : input.platform === "fiverr"
        ? "Fiverr standard 20% seller commission"
        : "Custom platform fee",
  });

  // Step 2: Withdrawal fee
  const withdrawalFlatUSD = getWithdrawalFlatUSD(withdrawalMethod, overrideFlat);
  const withdrawalPercentRate = getWithdrawalPercentFee(withdrawalMethod, overridePercent);
  const withdrawalPercentUSD = round2(afterPlatformUSD * withdrawalPercentRate);
  const totalWithdrawalFeeUSD = round2(withdrawalFlatUSD + withdrawalPercentUSD);
  const afterWithdrawalUSD = round2(Math.max(0, afterPlatformUSD - totalWithdrawalFeeUSD));
  steps.push({
    label: `Withdrawal Fee (${withdrawalMethod === "payoneer" ? "Payoneer" : withdrawalMethod === "bank_transfer" ? "Bank Wire" : "Custom"})`,
    deductionUSD: totalWithdrawalFeeUSD,
    runningUSD: afterWithdrawalUSD,
    deductionPKR: round0(totalWithdrawalFeeUSD * pkrPerUsd),
    runningPKR: round0(afterWithdrawalUSD * pkrPerUsd),
    note:
      totalWithdrawalFeeUSD === 0
        ? "No withdrawal fee"
        : withdrawalFlatUSD > 0 && withdrawalPercentUSD === 0
        ? `$${withdrawalFlatUSD} flat fee`
        : `$${withdrawalFlatUSD} flat + ${(withdrawalPercentRate * 100).toFixed(2)}%`,
  });

  // Step 3: FX conversion to PKR
  const grossPKR = round0(afterWithdrawalUSD * pkrPerUsd);
  steps.push({
    label: `FX Conversion (${pkrPerUsd} PKR/USD)`,
    deductionUSD: 0,
    runningUSD: afterWithdrawalUSD,
    deductionPKR: 0,
    runningPKR: grossPKR,
    note: `₨${grossPKR.toLocaleString("en-PK")} at your bank rate of ${pkrPerUsd} PKR/USD`,
  });

  // Step 4: Pakistan withholding tax
  const taxAmountPKR = round0((grossPKR * taxRule.rate) / 100);
  const netPKR = round0(Math.max(0, grossPKR - taxAmountPKR));
  steps.push({
    label: `Pakistan Tax — ${taxRule.section} (${taxRule.rate}%)`,
    deductionUSD: 0,
    runningUSD: afterWithdrawalUSD,
    deductionPKR: taxAmountPKR,
    runningPKR: netPKR,
    note: taxRule.pendingVerification
      ? `⚠️ ${taxRule.label} — pending verification, rate may change`
      : taxRule.regime,
  });

  const effectiveTaxRate =
    grossPKR > 0 ? round2((taxAmountPKR / grossPKR) * 100) : 0;

  return {
    input,
    steps,
    grossUSD: totalGrossUSD,
    platformFeeUSD,
    afterPlatformUSD,
    withdrawalFeeUSD: totalWithdrawalFeeUSD,
    afterWithdrawalUSD,
    grossPKR,
    taxAmountPKR,
    netPKR,
    effectiveTaxRate,
    taxRule,
    disclaimer: DISCLAIMER,
  };
}

// ─── Reverse Calculation ────────────────────────────────────────────────────────

/**
 * Back-solves from desired net PKR to required gross USD.
 *
 * The chain in reverse:
 *   netPKR → grossPKR (before tax) → afterWithdrawalUSD → afterPlatformUSD → grossUSD
 *
 * Note: withdrawal flat fee is in USD, so we iterate once to handle the flat fee offset.
 */
export function calculateRequiredGross(input: ReverseInput): ReverseResult {
  const {
    targetNetPKR,
    platformFeePercent,
    withdrawalMethod,
    withdrawalFlatUSD: overrideFlat,
    withdrawalPercentFee: overridePercent,
    pkrPerUsd,
    taxCategory,
  } = input;

  if (targetNetPKR <= 0) throw new Error("targetNetPKR must be positive");
  if (pkrPerUsd <= 0) throw new Error("pkrPerUsd must be positive");

  const taxRule = TAX_RULES[taxCategory];
  const taxRate = taxRule.rate / 100; // e.g. 0.0025

  // Step 1: grossPKR before tax
  // netPKR = grossPKR * (1 - taxRate)  =>  grossPKR = netPKR / (1 - taxRate)
  const grossPKR = targetNetPKR / (1 - taxRate);

  // Step 2: USD after withdrawal (before withdrawal fee)
  const afterWithdrawalUSD_base = grossPKR / pkrPerUsd;

  // Step 3: Withdrawal fee — flat adds to required amount
  const withdrawalFlatUSD = getWithdrawalFlatUSD(withdrawalMethod, overrideFlat);
  const withdrawalPercentRate = getWithdrawalPercentFee(withdrawalMethod, overridePercent);

  // afterWithdrawalUSD = afterPlatformUSD - flatFee - afterPlatformUSD * percentRate
  //                    = afterPlatformUSD * (1 - percentRate) - flatFee
  // => afterPlatformUSD = (afterWithdrawalUSD + flatFee) / (1 - percentRate)
  const afterPlatformUSD = (afterWithdrawalUSD_base + withdrawalFlatUSD) / (1 - withdrawalPercentRate);

  // Step 4: Platform fee
  // afterPlatformUSD = grossUSD * (1 - platformFeeRate)
  const platformFeeRate = platformFeePercent / 100;
  const requiredGrossUSD = round2(afterPlatformUSD / (1 - platformFeeRate));

  // Hourly rate hints (monthly gross USD ÷ hours in a month)
  const monthlyGross = requiredGrossUSD;
  const h10 = round2(monthlyGross / (10 * 4)); // 10h/week × 4 weeks
  const h20 = round2(monthlyGross / (20 * 4));
  const h40 = round2(monthlyGross / (40 * 4));

  return {
    targetNetPKR: round0(targetNetPKR),
    requiredGrossUSD,
    requiredGrossWithBonusUSD: requiredGrossUSD,
    hourlyRateHint: { h10, h20, h40 },
    taxRule,
    disclaimer: DISCLAIMER,
  };
}
