import { calculatePayoutPlan } from "@/lib/payout-planner";

describe("calculatePayoutPlan", () => {
  it("calculates an Upwork payout through FX without tax", () => {
    const result = calculatePayoutPlan({
      platform: "upwork",
      grossAmountUSD: 1000,
      additionalEarningsUSD: 100,
      upworkFeePercent: 10,
      additionalWithdrawalFeeUSD: 5,
      targetCurrency: "PKR",
      exchangeRate: 280,
    });

    expect(result.totalGrossUSD).toBe(1100);
    expect(result.platformFeeUSD).toBe(110);
    expect(result.netUSD).toBe(985);
    expect(result.beforeTaxLocal).toBe(275800);
    expect(result.finalPayoutLocal).toBe(275800);
  });

  it("includes the selected Fiverr withdrawal charge and optional Pakistan withholding", () => {
    const result = calculatePayoutPlan({
      platform: "fiverr",
      grossAmountUSD: 200,
      additionalEarningsUSD: 20,
      fiverrWithdrawalMethod: "bank_transfer",
      targetCurrency: "PKR",
      exchangeRate: 280,
      includePakistanTax: true,
      filerStatus: "active",
      psebRegistration: "registered",
    });

    expect(result.platformFeeUSD).toBe(44);
    expect(result.platformWithdrawalFeeUSD).toBe(3);
    expect(result.netUSD).toBe(173);
    expect(result.beforeTaxLocal).toBe(48440);
    expect(result.withholdingPercent).toBe(0.25);
    expect(result.withholdingLocal).toBeCloseTo(121.1);
    expect(result.finalPayoutLocal).toBeCloseTo(48318.9);
  });

  it("does not apply Pakistan tax when a non-PKR currency is selected", () => {
    const result = calculatePayoutPlan({
      platform: "upwork",
      grossAmountUSD: 100,
      targetCurrency: "EUR",
      exchangeRate: 0.9,
      includePakistanTax: true,
    });

    expect(result.withholdingLocal).toBe(0);
    expect(result.taxRegime).toBeNull();
    expect(result.finalPayoutLocal).toBe(result.beforeTaxLocal);
  });

  it("rejects invalid amounts, rates, and Upwork fee percentages", () => {
    const base = {
      platform: "upwork" as const,
      grossAmountUSD: 100,
      targetCurrency: "PKR" as const,
      exchangeRate: 280,
    };

    expect(() =>
      calculatePayoutPlan({ ...base, grossAmountUSD: -1 })
    ).toThrow("grossAmountUSD");
    expect(() =>
      calculatePayoutPlan({ ...base, exchangeRate: 0 })
    ).toThrow("exchangeRate");
    expect(() =>
      calculatePayoutPlan({ ...base, upworkFeePercent: 16 })
    ).toThrow("Upwork fee");
  });
});
