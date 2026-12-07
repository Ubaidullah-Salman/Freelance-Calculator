import {
  GLOBAL_FREELANCE_CURRENCIES,
  type TargetCurrencyCode,
} from "@/lib/currency";
import {
  FIVERR_WITHDRAWAL_OPTIONS,
  type FiverrWithdrawalMethod,
} from "@/lib/fiverr";
import {
  calculatePakistanWithholdingTax,
  type FilerStatus,
  type PsebRegistration,
  type TaxYear,
} from "@/lib/tax";

export type PayoutPlatform = "upwork" | "fiverr";

export interface PayoutPlanInput {
  platform: PayoutPlatform;
  grossAmountUSD: number;
  additionalEarningsUSD?: number;
  upworkFeePercent?: number;
  fiverrWithdrawalMethod?: FiverrWithdrawalMethod;
  additionalWithdrawalFeeUSD?: number;
  targetCurrency: TargetCurrencyCode;
  exchangeRate: number;
  includePakistanTax?: boolean;
  taxYear?: TaxYear;
  filerStatus?: FilerStatus;
  psebRegistration?: PsebRegistration;
}

export interface PayoutPlanResult {
  platform: PayoutPlatform;
  grossAmountUSD: number;
  additionalEarningsUSD: number;
  totalGrossUSD: number;
  platformFeePercent: number;
  platformFeeUSD: number;
  afterPlatformFeeUSD: number;
  platformWithdrawalFeeUSD: number;
  additionalWithdrawalFeeUSD: number;
  totalWithdrawalFeeUSD: number;
  netUSD: number;
  targetCurrency: TargetCurrencyCode;
  exchangeRate: number;
  beforeTaxLocal: number;
  withholdingLocal: number;
  withholdingPercent: number;
  taxRegime: string | null;
  finalPayoutLocal: number;
}

function assertNonNegative(value: number, label: string): void {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error(`${label} must be a finite non-negative number`);
  }
}

export function calculatePayoutPlan(input: PayoutPlanInput): PayoutPlanResult {
  assertNonNegative(input.grossAmountUSD, "grossAmountUSD");
  const additionalEarningsUSD = input.additionalEarningsUSD ?? 0;
  const additionalWithdrawalFeeUSD = input.additionalWithdrawalFeeUSD ?? 0;
  assertNonNegative(additionalEarningsUSD, "additionalEarningsUSD");
  assertNonNegative(additionalWithdrawalFeeUSD, "additionalWithdrawalFeeUSD");

  if (!Number.isFinite(input.exchangeRate) || input.exchangeRate <= 0) {
    throw new Error("exchangeRate must be a finite positive number");
  }
  if (!GLOBAL_FREELANCE_CURRENCIES[input.targetCurrency]) {
    throw new Error("targetCurrency is not supported");
  }

  const platformFeePercent =
    input.platform === "fiverr" ? 20 : (input.upworkFeePercent ?? 10);
  if (
    !Number.isFinite(platformFeePercent) ||
    platformFeePercent < 0 ||
    platformFeePercent > (input.platform === "fiverr" ? 20 : 15)
  ) {
    throw new Error(
      input.platform === "fiverr"
        ? "Fiverr fee must be 20%"
        : "Upwork fee must be between 0% and 15%"
    );
  }

  const totalGrossUSD = input.grossAmountUSD + additionalEarningsUSD;
  const platformFeeUSD = totalGrossUSD * (platformFeePercent / 100);
  const afterPlatformFeeUSD = Math.max(0, totalGrossUSD - platformFeeUSD);
  const platformWithdrawalFeeUSD =
    input.platform === "fiverr"
      ? FIVERR_WITHDRAWAL_OPTIONS[
          input.fiverrWithdrawalMethod ?? "payoneer"
        ].fee
      : 0;
  const totalWithdrawalFeeUSD =
    platformWithdrawalFeeUSD + additionalWithdrawalFeeUSD;
  const netUSD = Math.max(0, afterPlatformFeeUSD - totalWithdrawalFeeUSD);
  const beforeTaxLocal = netUSD * input.exchangeRate;

  const taxResult =
    input.includePakistanTax && input.targetCurrency === "PKR"
      ? calculatePakistanWithholdingTax({
          grossAmountPkr: beforeTaxLocal,
          taxYear: input.taxYear ?? "2027",
          incomeCategory: "it_export",
          filerStatus: input.filerStatus ?? "active",
          psebRegistration: input.psebRegistration ?? "registered",
        })
      : null;
  const withholdingLocal = taxResult?.estimatedWithholdingPkr ?? 0;

  return {
    platform: input.platform,
    grossAmountUSD: input.grossAmountUSD,
    additionalEarningsUSD,
    totalGrossUSD,
    platformFeePercent,
    platformFeeUSD,
    afterPlatformFeeUSD,
    platformWithdrawalFeeUSD,
    additionalWithdrawalFeeUSD,
    totalWithdrawalFeeUSD,
    netUSD,
    targetCurrency: input.targetCurrency,
    exchangeRate: input.exchangeRate,
    beforeTaxLocal,
    withholdingLocal,
    withholdingPercent: taxResult?.applicableRate ?? 0,
    taxRegime: taxResult?.taxRegimeType ?? null,
    finalPayoutLocal: Math.max(0, beforeTaxLocal - withholdingLocal),
  };
}
