"use client";

import { useState, useCallback, useRef } from "react";
import { calculateTakeHome, calculateRequiredGross, type TakeHomeInput, type ReverseInput, type Platform, type WithdrawalMethod } from "@/lib/take-home";
import { TAX_RULES, PLATFORM_FEES, FX_EXAMPLE, RATES_LAST_VERIFIED, AFFILIATE_CONFIG, type TaxCategory } from "@/lib/rates-config";
import { formatPKR, formatUSD } from "@/lib/formatters";

const TAX_CATEGORY_OPTIONS: { value: TaxCategory; label: string; short: string }[] = [
  { value: "it_export_pseb", label: "IT/ITES Export — PSEB Registered (0.25%)", short: "PSEB IT Export 0.25%" },
  { value: "it_export_no_pseb", label: "IT/ITES Export — No PSEB (1%)", short: "IT Export 1%" },
  { value: "other_export", label: "Other Export Services (1%)", short: "Other Export 1%" },
  { value: "social_media_creator", label: "Social Media / Content Creator (5%) ⚠️", short: "Creator 5%" },
  { value: "domestic_company", label: "Domestic Services — Company (10%)", short: "Domestic 10%" },
  { value: "domestic_individual", label: "Domestic Services — Individual (10%)", short: "Domestic 10%" },
  { value: "non_filer", label: "Non-Filer / Inactive Taxpayer (2% export)", short: "Non-Filer 2%" },
];

interface Props {
  defaultPlatform?: Platform;
  defaultPlatformFeePercent?: number;
  defaultWithdrawalMethod?: WithdrawalMethod;
  defaultTaxCategory?: TaxCategory;
}

export default function TakeHomeCalculator({
  defaultPlatform = "upwork",
  defaultPlatformFeePercent = PLATFORM_FEES.upwork.standard,
  defaultWithdrawalMethod = "payoneer",
  defaultTaxCategory = "it_export_pseb",
}: Props) {
  const [mode, setMode] = useState<"forward" | "reverse">("forward");

  // Forward inputs
  const [grossStr, setGrossStr] = useState("1000");
  const [bonusStr, setBonusStr] = useState("0");
  const [platform, setPlatform] = useState<Platform>(defaultPlatform);
  const [feeStr, setFeeStr] = useState(String(defaultPlatformFeePercent));
  const [withdrawalMethod, setWithdrawalMethod] = useState<WithdrawalMethod>(defaultWithdrawalMethod);
  const [customFlatStr, setCustomFlatStr] = useState("0");
  const [customPctStr, setCustomPctStr] = useState("0");
  const [pkrStr, setPkrStr] = useState(String(FX_EXAMPLE.pkrPerUsd));
  const [taxCategory, setTaxCategory] = useState<TaxCategory>(defaultTaxCategory);

  // Reverse inputs
  const [targetPkrStr, setTargetPkrStr] = useState("250000");

  const [copied, setCopied] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);

  const grossUSD = parseFloat(grossStr) || 0;
  const bonusUSD = parseFloat(bonusStr) || 0;
  const feePercent = parseFloat(feeStr);
  const pkrPerUsd = parseFloat(pkrStr);
  const isValidFee = !isNaN(feePercent) && feePercent >= 0 && feePercent <= 100;
  const isValidFx = !isNaN(pkrPerUsd) && pkrPerUsd > 0;

  const forwardInput: TakeHomeInput = {
    grossUSD,
    bonusUSD,
    platform,
    platformFeePercent: isValidFee ? feePercent : 10,
    withdrawalMethod,
    withdrawalFlatUSD: withdrawalMethod === "other" ? (parseFloat(customFlatStr) || 0) : undefined,
    withdrawalPercentFee: withdrawalMethod === "other" ? (parseFloat(customPctStr) || 0) : undefined,
    pkrPerUsd: isValidFx ? pkrPerUsd : FX_EXAMPLE.pkrPerUsd,
    taxCategory,
  };

  const fwdResult = mode === "forward" && grossUSD > 0 && isValidFee && isValidFx
    ? calculateTakeHome(forwardInput)
    : null;

  const reverseInput: ReverseInput = {
    targetNetPKR: parseFloat(targetPkrStr) || 0,
    platform,
    platformFeePercent: isValidFee ? feePercent : 10,
    withdrawalMethod,
    withdrawalFlatUSD: withdrawalMethod === "other" ? (parseFloat(customFlatStr) || 0) : undefined,
    withdrawalPercentFee: withdrawalMethod === "other" ? (parseFloat(customPctStr) || 0) : undefined,
    pkrPerUsd: isValidFx ? pkrPerUsd : FX_EXAMPLE.pkrPerUsd,
    taxCategory,
  };

  const revResult = mode === "reverse" && reverseInput.targetNetPKR > 0 && isValidFee && isValidFx
    ? calculateRequiredGross(reverseInput)
    : null;

  const buildCopyText = useCallback(() => {
    if (fwdResult) {
      const lines = [
        "FreelanceCalc.app — Pakistan Freelancer Take-Home Estimate",
        `Gross: ${formatUSD(fwdResult.grossUSD)}`,
        ...fwdResult.steps.slice(1).map(s =>
          `  ${s.label}: ${s.deductionPKR > 0 ? `−₨${s.deductionPKR.toLocaleString("en-PK")}` : `₨${s.runningPKR.toLocaleString("en-PK")}`}`
        ),
        `Net take-home: ${formatPKR(fwdResult.netPKR)}`,
        "Rates last verified: " + RATES_LAST_VERIFIED,
        "freelancecalc.app/pakistan-freelancer-take-home/",
      ];
      return lines.join("\n");
    }
    if (revResult) {
      return [
        "FreelanceCalc.app — Required Gross USD",
        `Target net PKR: ${formatPKR(revResult.targetNetPKR)}`,
        `Required gross USD: ${formatUSD(revResult.requiredGrossUSD)}`,
        `Hourly rate hint (40h/week): ${formatUSD(revResult.hourlyRateHint.h40)}/hr`,
        "freelancecalc.app/pakistan-freelancer-take-home/",
      ].join("\n");
    }
    return "";
  }, [fwdResult, revResult]);

  const handleCopy = useCallback(async () => {
    const text = buildCopyText();
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback: select text
    }
  }, [buildCopyText]);

  const handleDownloadCard = useCallback(() => {
    if (!fwdResult && !revResult) return;
    const canvas = document.createElement("canvas");
    const W = 900, H = 500;
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Background
    ctx.fillStyle = "#1c1917";
    ctx.fillRect(0, 0, W, H);

    // Header band
    ctx.fillStyle = "#15803d";
    ctx.fillRect(0, 0, W, 70);

    // Title
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 22px system-ui, sans-serif";
    ctx.fillText("Pakistan Freelancer Take-Home — Estimated", 30, 44);

    const taxOpt = TAX_CATEGORY_OPTIONS.find(o => o.value === taxCategory);

    if (fwdResult) {
      ctx.fillStyle = "#d6d3d1";
      ctx.font = "15px system-ui, sans-serif";
      let y = 110;
      fwdResult.steps.forEach(step => {
        ctx.fillStyle = step.deductionPKR > 0 ? "#fca5a5" : "#a7f3d0";
        ctx.fillText(step.label, 40, y);
        const valStr = step.deductionPKR > 0
          ? `−₨${step.deductionPKR.toLocaleString("en-PK")}`
          : `₨${step.runningPKR.toLocaleString("en-PK")}`;
        ctx.fillText(valStr, W - 240, y);
        y += 46;
      });

      // Net PKR
      ctx.fillStyle = "#6ee7b7";
      ctx.font = "bold 28px system-ui, sans-serif";
      ctx.fillText("Net Take-Home: " + formatPKR(fwdResult.netPKR), 40, y + 30);
      ctx.font = "13px system-ui, sans-serif";
      ctx.fillStyle = "#78716c";
      ctx.fillText(`Tax: ${taxOpt?.short ?? ""} | ${fwdResult.grossPKR > 0 ? (fwdResult.effectiveTaxRate.toFixed(2) + "% effective") : ""}`, 40, y + 60);
    }

    // Watermark
    ctx.fillStyle = "#57534e";
    ctx.font = "13px system-ui, sans-serif";
    ctx.fillText("freelancecalc.app | Estimated — verify with your CA", 30, H - 20);
    ctx.fillText("Rates verified: " + RATES_LAST_VERIFIED, W - 220, H - 20);

    canvas.toBlob(blob => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "take-home-estimate.png";
      a.click();
      URL.revokeObjectURL(url);
    });
  }, [fwdResult, revResult, taxCategory]);

  const inputClass = "w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500";
  const labelClass = "block text-xs font-semibold text-stone-600 mb-1";

  return (
    <div ref={resultRef} className="space-y-6">
      {/* Mode toggle */}
      <div className="flex items-center gap-2">
        <span className="text-xs font-semibold text-stone-500 uppercase tracking-wider">Mode</span>
        <div className="inline-flex rounded-lg border border-stone-200 p-0.5 bg-stone-50 text-xs">
          <button
            type="button"
            onClick={() => setMode("forward")}
            className={["px-3 py-1.5 rounded-md font-semibold transition-colors", mode === "forward" ? "bg-stone-900 text-white" : "text-stone-500 hover:text-stone-800"].join(" ")}
          >
            Gross USD → Net PKR
          </button>
          <button
            type="button"
            onClick={() => setMode("reverse")}
            className={["px-3 py-1.5 rounded-md font-semibold transition-colors", mode === "reverse" ? "bg-stone-900 text-white" : "text-stone-500 hover:text-stone-800"].join(" ")}
          >
            I need PKR X → Quote
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:divide-x md:divide-stone-200">
        {/* ── Inputs ── */}
        <div className="space-y-5 md:pr-8">

          {/* Step 1: Amount */}
          {mode === "forward" ? (
            <div className="space-y-3">
              <div>
                <label htmlFor="th-gross" className={labelClass}>Gross amount billed (USD)</label>
                <div className="relative">
                  <span className="absolute left-3 top-2 text-stone-400 text-sm">$</span>
                  <input id="th-gross" type="number" min="0" step="10" value={grossStr} onChange={e => setGrossStr(e.target.value)} className={inputClass + " pl-6"} placeholder="1000" />
                </div>
              </div>
              <div>
                <label htmlFor="th-bonus" className={labelClass}>Bonus / additional payment (USD)</label>
                <div className="relative">
                  <span className="absolute left-3 top-2 text-stone-400 text-sm">$</span>
                  <input id="th-bonus" type="number" min="0" step="10" value={bonusStr} onChange={e => setBonusStr(e.target.value)} className={inputClass + " pl-6"} placeholder="0" />
                </div>
              </div>
            </div>
          ) : (
            <div>
              <label htmlFor="th-target-pkr" className={labelClass}>Target net take-home (PKR)</label>
              <div className="relative">
                <span className="absolute left-3 top-2 text-stone-400 text-sm">₨</span>
                <input id="th-target-pkr" type="number" min="0" step="1000" value={targetPkrStr} onChange={e => setTargetPkrStr(e.target.value)} className={inputClass + " pl-6"} placeholder="250000" />
              </div>
              <p className="mt-1 text-[11px] text-stone-500">The PKR amount you want to actually receive in your bank account</p>
            </div>
          )}

          {/* Step 2: Platform */}
          <div>
            <label className={labelClass}>Platform</label>
            <div className="grid grid-cols-3 gap-2">
              {(["upwork", "fiverr", "other"] as Platform[]).map(p => (
                <button key={p} type="button" onClick={() => { setPlatform(p); if (p === "upwork") setFeeStr(String(PLATFORM_FEES.upwork.standard)); if (p === "fiverr") setFeeStr(String(PLATFORM_FEES.fiverr.rate)); }}
                  className={["rounded-lg border p-2.5 text-xs font-semibold transition-colors", platform === p ? "border-emerald-500 bg-emerald-50 text-emerald-900" : "border-stone-200 text-stone-700 hover:border-stone-300"].join(" ")}
                >
                  {p === "upwork" ? "Upwork" : p === "fiverr" ? "Fiverr" : "Other"}
                </button>
              ))}
            </div>
            <div className="mt-2">
              <label htmlFor="th-fee-pct" className={labelClass}>Platform fee %</label>
              <div className="relative">
                <input id="th-fee-pct" type="number" min="0" max="100" step="1" value={feeStr} onChange={e => setFeeStr(e.target.value)} className={inputClass + " pr-7"} />
                <span className="absolute right-3 top-2 text-stone-400 text-sm">%</span>
              </div>
              {platform === "upwork" && <p className="mt-1 text-[11px] text-stone-500">Upwork: 0% (Direct/BYO) to 15%. Standard contracts often 10%. Check your contract.</p>}
              {platform === "fiverr" && <p className="mt-1 text-[11px] text-stone-500">Fiverr: flat 20% on all orders, extras, and tips.</p>}
            </div>
          </div>

          {/* Step 3: Withdrawal */}
          <div>
            <label className={labelClass}>Withdrawal / payout method</label>
            <div className="grid grid-cols-3 gap-2">
              {(["payoneer", "bank_transfer", "other"] as WithdrawalMethod[]).map(m => (
                <button key={m} type="button" onClick={() => setWithdrawalMethod(m)}
                  className={["rounded-lg border p-2.5 text-xs font-semibold transition-colors", withdrawalMethod === m ? "border-emerald-500 bg-emerald-50 text-emerald-900" : "border-stone-200 text-stone-700 hover:border-stone-300"].join(" ")}
                >
                  {m === "payoneer" ? "Payoneer" : m === "bank_transfer" ? "Bank Wire ($3)" : "Custom"}
                </button>
              ))}
            </div>
            {withdrawalMethod === "other" && (
              <div className="mt-2 grid grid-cols-2 gap-2">
                <div>
                  <label htmlFor="th-flat" className={labelClass}>Flat fee (USD)</label>
                  <input id="th-flat" type="number" min="0" step="0.5" value={customFlatStr} onChange={e => setCustomFlatStr(e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label htmlFor="th-pct" className={labelClass}>% fee</label>
                  <input id="th-pct" type="number" min="0" max="20" step="0.1" value={customPctStr} onChange={e => setCustomPctStr(e.target.value)} className={inputClass} />
                </div>
              </div>
            )}
          </div>

          {/* Step 4: FX rate */}
          <div>
            <label htmlFor="th-pkr" className={labelClass}>Your bank rate (PKR per USD)</label>
            <div className="relative">
              <input id="th-pkr" type="number" min="1" step="0.5" value={pkrStr} onChange={e => setPkrStr(e.target.value)} className={inputClass + " pr-14"} />
              <span className="absolute right-3 top-2 text-stone-400 text-xs font-medium">PKR</span>
            </div>
            <p className="mt-1 text-[11px] text-stone-500">{FX_EXAMPLE.label} · Use the TT/buying rate your bank credits.</p>
          </div>

          {/* Step 5: Tax category */}
          <div>
            <label htmlFor="th-tax-cat" className={labelClass}>Pakistan tax category (FBR)</label>
            <select id="th-tax-cat" value={taxCategory} onChange={e => setTaxCategory(e.target.value as TaxCategory)}
              className={inputClass}
            >
              {TAX_CATEGORY_OPTIONS.map(o => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
            {TAX_RULES[taxCategory].pendingVerification && (
              <p className="mt-1 text-[11px] text-amber-700 bg-amber-50 border border-amber-200 rounded px-2 py-1">
                ⚠️ Section 154B rate pending official gazette verification. Treat as estimate.
              </p>
            )}
            <p className="mt-1 text-[11px] text-stone-500">{TAX_RULES[taxCategory].eligibility}</p>
          </div>
        </div>

        {/* ── Results ── */}
        <div className="md:pl-8">
          {fwdResult ? (
            <div className="space-y-4">
              {/* Step breakdown */}
              <div className="rounded-xl border border-stone-200 overflow-hidden">
                <div className="bg-stone-50 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-stone-500 border-b border-stone-200">
                  Step-by-Step Breakdown
                </div>
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-b border-stone-100">
                      <th className="text-left px-4 py-2 text-stone-500 font-medium">Step</th>
                      <th className="text-right px-4 py-2 text-stone-500 font-medium">Deduction</th>
                      <th className="text-right px-4 py-2 text-stone-500 font-medium">Running</th>
                    </tr>
                  </thead>
                  <tbody>
                    {fwdResult.steps.map((step, i) => (
                      <tr key={i} className={["border-b border-stone-50", i === fwdResult.steps.length - 1 ? "bg-emerald-50" : ""].join(" ")}>
                        <td className="px-4 py-2.5 text-stone-700 font-medium leading-tight">
                          {step.label}
                          {step.note && <span className="block text-[10px] text-stone-400 font-normal mt-0.5">{step.note}</span>}
                        </td>
                        <td className="px-4 py-2.5 text-right text-red-600 font-medium">
                          {step.deductionPKR > 0 ? `−${formatPKR(step.deductionPKR)}` : "—"}
                          {step.deductionUSD > 0 && <span className="block text-[10px] text-stone-400">{formatUSD(step.deductionUSD)}</span>}
                        </td>
                        <td className={["px-4 py-2.5 text-right font-semibold", i === fwdResult.steps.length - 1 ? "text-emerald-700 text-sm" : "text-stone-900"].join(" ")}>
                          {formatPKR(step.runningPKR)}
                          {step.runningUSD > 0 && step.runningUSD !== fwdResult.grossUSD && i < 3 &&
                            <span className="block text-[10px] text-stone-400 font-normal">{formatUSD(step.runningUSD)}</span>}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Net summary */}
              <div className="rounded-xl border-2 border-emerald-200 bg-emerald-50 px-5 py-4">
                <p className="text-xs text-emerald-700 font-semibold uppercase tracking-wider">Estimated Net Take-Home</p>
                <p className="text-3xl font-bold text-emerald-900 mt-1">{formatPKR(fwdResult.netPKR)}</p>
                <div className="mt-2 flex gap-4 text-xs text-stone-600">
                  <span>Tax: {fwdResult.effectiveTaxRate.toFixed(2)}% effective</span>
                  <span>·</span>
                  <span>{TAX_RULES[taxCategory].section}</span>
                </div>
              </div>

              {/* Disclaimer */}
              <p className="text-[11px] text-stone-500 leading-relaxed border-t border-stone-100 pt-3">
                ⓘ {fwdResult.disclaimer}
              </p>

              {/* Action buttons */}
              <div className="flex gap-2 flex-wrap">
                <button type="button" onClick={handleCopy}
                  className="flex items-center gap-1.5 rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-xs font-semibold text-stone-700 hover:border-stone-400 transition-colors"
                >
                  {copied ? "✓ Copied!" : "Copy result"}
                </button>
                <button type="button" onClick={handleDownloadCard}
                  className="flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 transition-colors"
                >
                  ↓ Download card
                </button>
              </div>

              {/* Rates verified footer */}
              <div className="text-[10px] text-stone-400 border-t border-stone-100 pt-2">
                Rates last verified: {RATES_LAST_VERIFIED} · Source: FBR, Upwork Help, Fiverr Help
              </div>
            </div>
          ) : revResult ? (
            <div className="space-y-4">
              <div className="rounded-xl border-2 border-stone-900 bg-stone-900 px-5 py-4 text-white">
                <p className="text-xs text-stone-300 font-semibold uppercase tracking-wider">Required Gross (USD)</p>
                <p className="text-3xl font-bold mt-1">{formatUSD(revResult.requiredGrossUSD)}</p>
                <p className="text-xs text-stone-400 mt-1">per month / per project</p>
              </div>

              <div className="rounded-xl border border-stone-200 bg-white px-5 py-4">
                <p className="text-xs font-semibold text-stone-600 uppercase tracking-wider mb-3">Hourly Rate to Quote</p>
                <div className="grid grid-cols-3 gap-3 text-center">
                  {[{ label: "10 hr/wk", val: revResult.hourlyRateHint.h10 }, { label: "20 hr/wk", val: revResult.hourlyRateHint.h20 }, { label: "40 hr/wk", val: revResult.hourlyRateHint.h40 }].map(r => (
                    <div key={r.label} className="rounded-lg border border-stone-100 bg-stone-50 py-3">
                      <p className="text-lg font-bold text-stone-900">{formatUSD(r.val)}</p>
                      <p className="text-[10px] text-stone-500 mt-0.5">{r.label}</p>
                    </div>
                  ))}
                </div>
                <p className="text-[11px] text-stone-500 mt-2">Based on 4 weeks/month. Adjust for your actual hours.</p>
              </div>

              <div className="flex gap-2">
                <button type="button" onClick={handleCopy}
                  className="flex items-center gap-1.5 rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-xs font-semibold text-stone-700 hover:border-stone-400 transition-colors"
                >
                  {copied ? "✓ Copied!" : "Copy result"}
                </button>
              </div>

              <p className="text-[11px] text-stone-500 leading-relaxed border-t border-stone-100 pt-3">
                ⓘ {revResult.disclaimer}
              </p>
              <div className="text-[10px] text-stone-400">Rates last verified: {RATES_LAST_VERIFIED}</div>
            </div>
          ) : (
            <div className="flex h-full min-h-[180px] items-center justify-center rounded-xl border-2 border-dashed border-stone-200 text-sm text-stone-400">
              {mode === "forward" ? "Enter gross amount to see your take-home." : "Enter your target net PKR to see the required gross."}
            </div>
          )}

          {/* Affiliate tip — Payoneer */}
          {AFFILIATE_CONFIG.payoneerReferralUrl && (
            <aside className="mt-4 rounded-xl border border-stone-200 bg-stone-50 p-4 text-xs">
              <span className="rounded bg-emerald-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-800">Withdrawal Tip</span>
              <p className="mt-2 text-stone-600">Consider using Payoneer to receive Upwork/Fiverr earnings in USD and convert at competitive rates.</p>
              <a href={AFFILIATE_CONFIG.payoneerReferralUrl} target="_blank" rel="noopener noreferrer sponsored"
                className="mt-2 inline-block font-semibold text-emerald-700 hover:text-emerald-900"
              >Sign up for Payoneer →</a>
              <p className="mt-1 text-[10px] text-stone-400">{AFFILIATE_CONFIG.disclosure}</p>
            </aside>
          )}
        </div>
      </div>
    </div>
  );
}
