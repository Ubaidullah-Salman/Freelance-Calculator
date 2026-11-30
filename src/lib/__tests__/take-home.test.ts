import { calculateTakeHome, calculateRequiredGross } from "../take-home";
import { TAX_RULES, type TaxCategory } from "../rates-config";

describe("calculateTakeHome (Forward)", () => {
  it("calculates Upwork 10% + Payoneer + PSEB 0.25% correctly", () => {
    const res = calculateTakeHome({
      grossUSD: 1000,
      platform: "upwork",
      platformFeePercent: 10,
      withdrawalMethod: "payoneer",
      pkrPerUsd: 283,
      taxCategory: "it_export_pseb",
    });

    expect(res.platformFeeUSD).toBe(100);
    expect(res.afterPlatformUSD).toBe(900);
    expect(res.withdrawalFeeUSD).toBe(0);
    expect(res.afterWithdrawalUSD).toBe(900);
    expect(res.grossPKR).toBe(254700);
    // 0.25% of 254,700 = 636.75 -> rounded to 637
    expect(res.taxAmountPKR).toBe(637);
    expect(res.netPKR).toBe(254063);
    expect(res.steps).toHaveLength(5);
  });

  it("calculates Upwork 0% (Direct/BYO) + bonus + Bank Wire ($3) + 1% non-PSEB", () => {
    const res = calculateTakeHome({
      grossUSD: 1000,
      bonusUSD: 200,
      platform: "upwork",
      platformFeePercent: 0,
      withdrawalMethod: "bank_transfer",
      pkrPerUsd: 280,
      taxCategory: "it_export_no_pseb",
    });

    expect(res.grossUSD).toBe(1200);
    expect(res.platformFeeUSD).toBe(0);
    expect(res.withdrawalFeeUSD).toBe(3);
    expect(res.afterWithdrawalUSD).toBe(1197);
    expect(res.grossPKR).toBe(335160);
    expect(res.taxAmountPKR).toBe(3352); // 1% of 335,160 = 3351.6 -> 3352
    expect(res.netPKR).toBe(331808);
  });

  it("calculates Upwork 15% + custom withdrawal fee", () => {
    const res = calculateTakeHome({
      grossUSD: 500,
      platform: "upwork",
      platformFeePercent: 15,
      withdrawalMethod: "other",
      withdrawalFlatUSD: 5,
      withdrawalPercentFee: 1,
      pkrPerUsd: 283,
      taxCategory: "other_export",
    });

    expect(res.platformFeeUSD).toBe(75);
    expect(res.afterPlatformUSD).toBe(425);
    // 5 flat + 1% of 425 (4.25) = 9.25
    expect(res.withdrawalFeeUSD).toBe(9.25);
    expect(res.afterWithdrawalUSD).toBe(415.75);
    expect(res.grossPKR).toBe(Math.round(415.75 * 283));
  });

  it("calculates Fiverr 20% + Bank Wire ($3) + Section 154B (5%)", () => {
    const res = calculateTakeHome({
      grossUSD: 1000,
      platform: "fiverr",
      platformFeePercent: 20,
      withdrawalMethod: "bank_transfer",
      pkrPerUsd: 283,
      taxCategory: "social_media_creator",
    });

    expect(res.platformFeeUSD).toBe(200);
    expect(res.afterPlatformUSD).toBe(800);
    expect(res.withdrawalFeeUSD).toBe(3);
    expect(res.afterWithdrawalUSD).toBe(797);
    expect(res.grossPKR).toBe(Math.round(797 * 283)); // 225551
    expect(res.taxAmountPKR).toBe(Math.round(225551 * 0.05)); // 11278
    expect(res.netPKR).toBe(225551 - 11278);
    expect(res.taxRule.pendingVerification).toBe(true);
  });

  it("handles all tax categories accurately", () => {
    const categories = Object.keys(TAX_RULES) as TaxCategory[];
    for (const cat of categories) {
      const res = calculateTakeHome({
        grossUSD: 1000,
        platform: "upwork",
        platformFeePercent: 10,
        withdrawalMethod: "payoneer",
        pkrPerUsd: 280,
        taxCategory: cat,
      });
      const expectedGrossPKR = 900 * 280;
      const expectedTax = Math.round((expectedGrossPKR * TAX_RULES[cat].rate) / 100);
      expect(res.taxAmountPKR).toBe(expectedTax);
      expect(res.netPKR).toBe(expectedGrossPKR - expectedTax);
    }
  });

  it("throws on negative gross or non-positive FX rate", () => {
    expect(() =>
      calculateTakeHome({
        grossUSD: -10,
        platform: "upwork",
        platformFeePercent: 10,
        withdrawalMethod: "payoneer",
        pkrPerUsd: 283,
        taxCategory: "it_export_pseb",
      })
    ).toThrow();

    expect(() =>
      calculateTakeHome({
        grossUSD: 100,
        platform: "upwork",
        platformFeePercent: 10,
        withdrawalMethod: "payoneer",
        pkrPerUsd: 0,
        taxCategory: "it_export_pseb",
      })
    ).toThrow();
  });
});

describe("calculateRequiredGross (Reverse)", () => {
  it("back-solves target net PKR to gross USD within rounding tolerance", () => {
    const targetNetPKR = 250000;
    const rev = calculateRequiredGross({
      targetNetPKR,
      platform: "upwork",
      platformFeePercent: 10,
      withdrawalMethod: "bank_transfer",
      pkrPerUsd: 283,
      taxCategory: "it_export_pseb",
    });

    expect(rev.requiredGrossUSD).toBeGreaterThan(950);
    expect(rev.hourlyRateHint.h40).toBeCloseTo(rev.requiredGrossUSD / 160, 1);

    // Feed back into forward calculator and verify it lands within ~10 PKR of target
    const fwd = calculateTakeHome({
      grossUSD: rev.requiredGrossUSD,
      platform: "upwork",
      platformFeePercent: 10,
      withdrawalMethod: "bank_transfer",
      pkrPerUsd: 283,
      taxCategory: "it_export_pseb",
    });
    expect(Math.abs(fwd.netPKR - targetNetPKR)).toBeLessThanOrEqual(15);
  });

  it("back-solves Fiverr 20% + non-filer 2% correctly", () => {
    const targetNetPKR = 500000;
    const rev = calculateRequiredGross({
      targetNetPKR,
      platform: "fiverr",
      platformFeePercent: 20,
      withdrawalMethod: "payoneer",
      pkrPerUsd: 283,
      taxCategory: "non_filer",
    });

    const fwd = calculateTakeHome({
      grossUSD: rev.requiredGrossUSD,
      platform: "fiverr",
      platformFeePercent: 20,
      withdrawalMethod: "payoneer",
      pkrPerUsd: 283,
      taxCategory: "non_filer",
    });
    expect(Math.abs(fwd.netPKR - targetNetPKR)).toBeLessThanOrEqual(15);
  });
});
