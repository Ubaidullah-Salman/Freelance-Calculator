"use client";

import { useEffect, useState } from "react";
import InputField from "@/components/ui/InputField";
import { GLOBAL_FREELANCE_CURRENCIES, type TargetCurrencyCode } from "@/lib/currency";
import {
  FIVERR_WITHDRAWAL_OPTIONS,
  type FiverrWithdrawalMethod,
} from "@/lib/fiverr";
import {
  calculatePayoutPlan,
  type PayoutPlanInput,
  type PayoutPlatform,
  type PayoutPlanResult,
} from "@/lib/payout-planner";
import type { FilerStatus, PsebRegistration, TaxYear } from "@/lib/tax";

interface PlannerFormState {
  platform: PayoutPlatform;
  grossAmountUSD: string;
  additionalEarningsUSD: string;
  upworkFeePercent: string;
  fiverrWithdrawalMethod: FiverrWithdrawalMethod;
  additionalWithdrawalFeeUSD: string;
  targetCurrency: TargetCurrencyCode;
  exchangeRate: string;
  includePakistanTax: boolean;
  taxYear: TaxYear;
  filerStatus: FilerStatus;
  psebRegistration: PsebRegistration;
}

interface SavedScenario {
  id: string;
  name: string;
  form: PlannerFormState;
}

const STORAGE_KEY = "freelancecalc:payout-planner:v1";
const CURRENCIES = Object.values(GLOBAL_FREELANCE_CURRENCIES);
const WITHDRAWAL_METHODS = Object.entries(FIVERR_WITHDRAWAL_OPTIONS) as [
  FiverrWithdrawalMethod,
  (typeof FIVERR_WITHDRAWAL_OPTIONS)[FiverrWithdrawalMethod],
][];

const DEFAULT_FORM: PlannerFormState = {
  platform: "upwork",
  grossAmountUSD: "1000",
  additionalEarningsUSD: "0",
  upworkFeePercent: "10",
  fiverrWithdrawalMethod: "payoneer",
  additionalWithdrawalFeeUSD: "0",
  targetCurrency: "PKR",
  exchangeRate: String(GLOBAL_FREELANCE_CURRENCIES.PKR.defaultRate),
  includePakistanTax: false,
  taxYear: "2027",
  filerStatus: "active",
  psebRegistration: "registered",
};

function isPlannerFormState(value: unknown): value is PlannerFormState {
  if (!value || typeof value !== "object") return false;
  const form = value as Partial<PlannerFormState>;
  return (
    (form.platform === "upwork" || form.platform === "fiverr") &&
    typeof form.grossAmountUSD === "string" &&
    typeof form.additionalEarningsUSD === "string" &&
    typeof form.upworkFeePercent === "string" &&
    typeof form.additionalWithdrawalFeeUSD === "string" &&
    typeof form.exchangeRate === "string" &&
    CURRENCIES.some((currency) => currency.code === form.targetCurrency) &&
    WITHDRAWAL_METHODS.some(([method]) => method === form.fiverrWithdrawalMethod) &&
    typeof form.includePakistanTax === "boolean" &&
    (form.taxYear === "2026" || form.taxYear === "2027") &&
    (form.filerStatus === "active" || form.filerStatus === "inactive") &&
    (form.psebRegistration === "registered" ||
      form.psebRegistration === "not_registered")
  );
}

function isSavedScenario(value: unknown): value is SavedScenario {
  if (!value || typeof value !== "object") return false;
  const scenario = value as Partial<SavedScenario>;
  return (
    typeof scenario.id === "string" &&
    typeof scenario.name === "string" &&
    isPlannerFormState(scenario.form)
  );
}

function toCalculationInput(form: PlannerFormState): PayoutPlanInput {
  const grossAmountUSD = Number(form.grossAmountUSD);
  const additionalEarningsUSD = form.additionalEarningsUSD.trim()
    ? Number(form.additionalEarningsUSD)
    : 0;
  const additionalWithdrawalFeeUSD = form.additionalWithdrawalFeeUSD.trim()
    ? Number(form.additionalWithdrawalFeeUSD)
    : 0;
  const upworkFeePercent = Number(form.upworkFeePercent);
  const exchangeRate = Number(form.exchangeRate);

  if (!form.grossAmountUSD.trim()) {
    throw new Error("Enter a gross project or order amount.");
  }
  if (form.platform === "upwork" && !form.upworkFeePercent.trim()) {
    throw new Error("Enter the Upwork fee rate shown for your contract.");
  }
  if (!form.exchangeRate.trim()) {
    throw new Error("Enter your payout provider’s exchange rate.");
  }

  return {
    platform: form.platform,
    grossAmountUSD,
    additionalEarningsUSD,
    upworkFeePercent,
    fiverrWithdrawalMethod: form.fiverrWithdrawalMethod,
    additionalWithdrawalFeeUSD,
    targetCurrency: form.targetCurrency,
    exchangeRate,
    includePakistanTax: form.includePakistanTax,
    taxYear: form.taxYear,
    filerStatus: form.filerStatus,
    psebRegistration: form.psebRegistration,
  };
}

function formatCurrency(amount: number, currency: string): string {
  return new Intl.NumberFormat("en", {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(amount);
}

function escapeCsv(value: string | number): string {
  const text = String(value);
  return `"${text.replaceAll('"', '""')}"`;
}

function getBreakdownRows(result: PayoutPlanResult) {
  const platformLabel = result.platform === "upwork" ? "Upwork" : "Fiverr";
  return [
    ["Platform", platformLabel, ""],
    ["Gross project/order amount", result.grossAmountUSD, "USD"],
    ["Additional bonus/extras/tip", result.additionalEarningsUSD, "USD"],
    ["Total gross", result.totalGrossUSD, "USD"],
    [`${platformLabel} fee (${result.platformFeePercent}%)`, -result.platformFeeUSD, "USD"],
    ["After platform fee", result.afterPlatformFeeUSD, "USD"],
    ["Platform withdrawal fee", -result.platformWithdrawalFeeUSD, "USD"],
    ["Additional provider / transfer fees", -result.additionalWithdrawalFeeUSD, "USD"],
    ["Total withdrawal/provider fees", -result.totalWithdrawalFeeUSD, "USD"],
    ["Estimated net before conversion", result.netUSD, "USD"],
    ["User-entered exchange rate", result.exchangeRate, `${result.targetCurrency}/USD`],
    ["Estimated payout before tax", result.beforeTaxLocal, result.targetCurrency],
    [
      `Estimated Pakistan withholding (${result.withholdingPercent}%)`,
      -result.withholdingLocal,
      result.withholdingLocal ? result.targetCurrency : "",
    ],
    ["Estimated final payout", result.finalPayoutLocal, result.targetCurrency],
  ];
}

export default function PayoutPlanner() {
  const [form, setForm] = useState<PlannerFormState>(DEFAULT_FORM);
  const [savedScenarios, setSavedScenarios] = useState<SavedScenario[]>([]);
  const [scenarioName, setScenarioName] = useState("My payout plan");
  const [shareUrl, setShareUrl] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed: unknown = JSON.parse(saved);
          if (Array.isArray(parsed)) {
            const validScenarios = parsed.filter(isSavedScenario);
            setSavedScenarios(validScenarios);
            if (validScenarios.length !== parsed.length) {
              setError("Some saved scenarios were ignored because their data is invalid.");
            }
          } else {
            setError("Saved scenarios could not be read because their data is invalid.");
          }
        }
      } catch {
        setError("Saved scenarios could not be loaded from this browser.");
      }

      const sharedScenario = new URLSearchParams(window.location.search).get("scenario");
      if (sharedScenario) {
        try {
          const sharedForm: unknown = JSON.parse(window.atob(sharedScenario));
          if (!isPlannerFormState(sharedForm)) {
            throw new Error("Invalid shared scenario");
          }
          setForm(sharedForm);
          setMessage("Shared scenario loaded. Review the inputs before using the estimate.");
        } catch {
          setError("This share link contains an invalid or unsupported payout scenario.");
        }
      }
    });

    return () => window.cancelAnimationFrame(frameId);
  }, []);

  let result: PayoutPlanResult | null = null;
  let calculationError = "";
  try {
    result = calculatePayoutPlan(toCalculationInput(form));
  } catch (cause) {
    calculationError =
      cause instanceof Error ? cause.message : "The payout estimate could not be calculated.";
  }

  function updateForm<Key extends keyof PlannerFormState>(
    key: Key,
    value: PlannerFormState[Key]
  ) {
    setForm((current) => ({ ...current, [key]: value }));
    setMessage("");
    setError("");
    setShareUrl("");
  }

  function saveScenario() {
    if (!result) {
      setError("Fix the input values before saving this scenario.");
      return;
    }
    const name = scenarioName.trim();
    if (!name) {
      setError("Give this scenario a name before saving.");
      return;
    }

    const scenario: SavedScenario = {
      id: `${Date.now()}`,
      name,
      form,
    };
    const updated = [
      scenario,
      ...savedScenarios.filter((saved) => saved.name !== name),
    ].slice(0, 10);

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      setSavedScenarios(updated);
      setMessage(`“${name}” saved in this browser.`);
      setError("");
    } catch {
      setError("Could not save this scenario. Check browser storage availability.");
    }
  }

  function loadScenario(scenario: SavedScenario) {
    setForm(scenario.form);
    setScenarioName(scenario.name);
    setShareUrl("");
    setError("");
    setMessage(`“${scenario.name}” loaded.`);
  }

  function deleteScenario(id: string) {
    const updated = savedScenarios.filter((scenario) => scenario.id !== id);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      setSavedScenarios(updated);
      setMessage("Saved scenario deleted from this browser.");
      setError("");
    } catch {
      setError("Could not delete the saved scenario from browser storage.");
    }
  }

  async function shareScenario() {
    const url = new URL(window.location.href);
    url.searchParams.set("scenario", window.btoa(JSON.stringify(form)));
    const nextShareUrl = url.toString();
    setShareUrl(nextShareUrl);
    try {
      await navigator.clipboard.writeText(nextShareUrl);
      setMessage("Share link copied. It contains the scenario inputs shown above.");
      setError("");
    } catch {
      setMessage("Copy the share link below. The link contains your scenario inputs.");
    }
  }

  function downloadBreakdown() {
    if (!result) {
      setError("Fix the input values before downloading a breakdown.");
      return;
    }
    try {
      const csv = [
        ["Item", "Amount", "Currency"].map(escapeCsv).join(","),
        ...getBreakdownRows(result).map((row) => row.map(escapeCsv).join(",")),
      ].join("\r\n");
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
      const objectUrl = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = objectUrl;
      anchor.download = "freelance-payout-breakdown.csv";
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      URL.revokeObjectURL(objectUrl);
      setError("");
      setMessage("CSV payout breakdown downloaded.");
    } catch {
      setError("The breakdown could not be downloaded in this browser.");
    }
  }

  const localCurrencyName =
    GLOBAL_FREELANCE_CURRENCIES[form.targetCurrency].name;

  return (
    <div className="space-y-8">
      <section className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-6 rounded-xl border border-stone-200 bg-white p-5 sm:p-7">
          <div>
            <h2 className="text-lg font-semibold text-stone-900">Payout inputs</h2>
            <p className="mt-1 text-sm text-stone-600">
              Estimate one contract or order from gross amount to a local-currency payout.
            </p>
          </div>

          <fieldset>
            <legend className="mb-2 text-sm font-medium text-stone-800">Platform</legend>
            <div className="grid grid-cols-2 gap-2">
              {(["upwork", "fiverr"] as const).map((platform) => (
                <label
                  key={platform}
                  className={`flex cursor-pointer items-center gap-2 rounded-lg border p-3 text-sm font-medium capitalize ${
                    form.platform === platform
                      ? "border-emerald-700 bg-emerald-50 text-emerald-900"
                      : "border-stone-200 text-stone-700"
                  }`}
                >
                  <input
                    type="radio"
                    name="payout-platform"
                    value={platform}
                    checked={form.platform === platform}
                    onChange={() => updateForm("platform", platform)}
                  />
                  {platform}
                </label>
              ))}
            </div>
          </fieldset>

          <InputField
            id="payout-gross"
            label={form.platform === "upwork" ? "Contract / milestone amount" : "Base order amount"}
            type="number"
            min="0"
            step="0.01"
            prefix="$"
            value={form.grossAmountUSD}
            onChange={(event) => updateForm("grossAmountUSD", event.target.value)}
            helpText="Enter the gross amount before platform deductions."
          />

          <InputField
            id="payout-additional"
            label={form.platform === "upwork" ? "Bonus or additional pay (optional)" : "Extras and tips (optional)"}
            type="number"
            min="0"
            step="0.01"
            prefix="$"
            value={form.additionalEarningsUSD}
            onChange={(event) =>
              updateForm("additionalEarningsUSD", event.target.value)
            }
            helpText="These amounts are included in the platform fee estimate."
          />

          {form.platform === "upwork" ? (
            <InputField
              id="payout-upwork-fee"
              label="Upwork contract fee rate"
              type="number"
              min="0"
              max="15"
              step="0.1"
              suffix="%"
              value={form.upworkFeePercent}
              onChange={(event) =>
                updateForm("upworkFeePercent", event.target.value)
              }
              helpText="Use the rate displayed for this specific contract (0%–15%)."
            />
          ) : (
            <div>
              <label
                htmlFor="payout-fiverr-withdrawal"
                className="mb-1.5 block text-sm font-medium text-stone-800"
              >
                Fiverr withdrawal method
              </label>
              <select
                id="payout-fiverr-withdrawal"
                value={form.fiverrWithdrawalMethod}
                onChange={(event) =>
                  updateForm(
                    "fiverrWithdrawalMethod",
                    event.target.value as FiverrWithdrawalMethod
                  )
                }
                className="w-full rounded-md border border-stone-300 bg-white px-3 py-2.5 text-sm text-stone-900 focus:border-emerald-700 focus:outline-none focus:ring-1 focus:ring-emerald-700"
              >
                {WITHDRAWAL_METHODS.map(([method, option]) => (
                  <option key={method} value={method}>
                    {option.label} — {option.fee ? `$${option.fee} Fiverr fee` : "no Fiverr fee"}
                  </option>
                ))}
              </select>
              <p className="mt-1 text-xs text-stone-500">
                {FIVERR_WITHDRAWAL_OPTIONS[form.fiverrWithdrawalMethod].feeNote}
              </p>
            </div>
          )}

          <InputField
            id="payout-extra-fee"
            label="Other withdrawal / provider fees (optional)"
            type="number"
            min="0"
            step="0.01"
            prefix="$"
            value={form.additionalWithdrawalFeeUSD}
            onChange={(event) =>
              updateForm("additionalWithdrawalFeeUSD", event.target.value)
            }
            helpText={
              form.platform === "fiverr"
                ? "Add any separate Payoneer, PayPal, or bank charge not included above."
                : "Enter a known payment-provider or transfer fee. No fee is assumed."
            }
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="payout-currency"
                className="mb-1.5 block text-sm font-medium text-stone-800"
              >
                Payout currency
              </label>
              <select
                id="payout-currency"
                value={form.targetCurrency}
                onChange={(event) => {
                  const targetCurrency = event.target.value as TargetCurrencyCode;
                  updateForm("targetCurrency", targetCurrency);
                  updateForm(
                    "exchangeRate",
                    String(GLOBAL_FREELANCE_CURRENCIES[targetCurrency].defaultRate)
                  );
                }}
                className="w-full rounded-md border border-stone-300 bg-white px-3 py-2.5 text-sm text-stone-900 focus:border-emerald-700 focus:outline-none focus:ring-1 focus:ring-emerald-700"
              >
                {CURRENCIES.map((currency) => (
                  <option key={currency.code} value={currency.code}>
                    {currency.code} — {currency.name}
                  </option>
                ))}
              </select>
            </div>
            <InputField
              id="payout-rate"
              label={`Your rate (${form.targetCurrency} per USD)`}
              type="number"
              min="0.0001"
              step="any"
              value={form.exchangeRate}
              onChange={(event) => updateForm("exchangeRate", event.target.value)}
              helpText="Use a provider quote or statement; this is not live FX data."
            />
          </div>

          <fieldset className="space-y-3 rounded-lg border border-stone-200 bg-stone-50/60 p-4">
            <legend className="px-1 text-sm font-semibold text-stone-900">
              Pakistan export withholding (optional)
            </legend>
            <label className="flex items-start gap-2 text-sm text-stone-700">
              <input
                type="checkbox"
                checked={form.includePakistanTax}
                disabled={form.targetCurrency !== "PKR"}
                onChange={(event) =>
                  updateForm("includePakistanTax", event.target.checked)
                }
                className="mt-1 accent-emerald-700"
              />
              <span>
                Estimate withholding for eligible export proceeds in PKR
                {form.targetCurrency !== "PKR" && (
                  <span className="block text-xs text-stone-500">
                    Select PKR to enable this estimate.
                  </span>
                )}
              </span>
            </label>
            {form.includePakistanTax && form.targetCurrency === "PKR" && (
              <div className="grid gap-3 sm:grid-cols-3">
                <label className="text-xs font-medium text-stone-700">
                  Tax year
                  <select
                    value={form.taxYear}
                    onChange={(event) =>
                      updateForm("taxYear", event.target.value as TaxYear)
                    }
                    className="mt-1 block w-full rounded-md border border-stone-300 bg-white px-2.5 py-2 text-sm"
                  >
                    <option value="2027">2027</option>
                    <option value="2026">2026</option>
                  </select>
                </label>
                <label className="text-xs font-medium text-stone-700">
                  ATL status
                  <select
                    value={form.filerStatus}
                    onChange={(event) =>
                      updateForm("filerStatus", event.target.value as FilerStatus)
                    }
                    className="mt-1 block w-full rounded-md border border-stone-300 bg-white px-2.5 py-2 text-sm"
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </label>
                <label className="text-xs font-medium text-stone-700">
                  PSEB registration
                  <select
                    value={form.psebRegistration}
                    onChange={(event) =>
                      updateForm(
                        "psebRegistration",
                        event.target.value as PsebRegistration
                      )
                    }
                    className="mt-1 block w-full rounded-md border border-stone-300 bg-white px-2.5 py-2 text-sm"
                  >
                    <option value="registered">Registered</option>
                    <option value="not_registered">Not registered</option>
                  </select>
                </label>
              </div>
            )}
          </fieldset>
        </div>

        <aside className="h-fit space-y-5 rounded-xl border border-emerald-200 bg-emerald-50/60 p-5 sm:p-7 lg:sticky lg:top-24">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-900">
              Estimated final payout
            </p>
            {result && !calculationError ? (
              <>
                <p className="mt-1 text-3xl font-bold tabular-nums text-stone-900 sm:text-4xl">
                  {formatCurrency(result.finalPayoutLocal, form.targetCurrency)}
                </p>
                <p className="mt-1 text-sm text-stone-600">
                  About {formatCurrency(result.netUSD, "USD")} before conversion
                </p>
              </>
            ) : (
              <p className="mt-2 text-sm text-rose-700" role="alert">
                {calculationError}
              </p>
            )}
          </div>

          {result && !calculationError && (
            <dl className="space-y-2 border-t border-emerald-200 pt-4 text-sm">
              <BreakdownRow label="Gross earnings" value={formatCurrency(result.totalGrossUSD, "USD")} />
              <BreakdownRow label={`Platform fee (${result.platformFeePercent}%)`} value={`−${formatCurrency(result.platformFeeUSD, "USD")}`} />
              {result.platformWithdrawalFeeUSD > 0 && (
                <BreakdownRow label="Platform withdrawal fee" value={`−${formatCurrency(result.platformWithdrawalFeeUSD, "USD")}`} />
              )}
              {result.additionalWithdrawalFeeUSD > 0 && (
                <BreakdownRow label="Other provider / transfer fees" value={`−${formatCurrency(result.additionalWithdrawalFeeUSD, "USD")}`} />
              )}
              <BreakdownRow label="Total withdrawal / provider fees" value={`−${formatCurrency(result.totalWithdrawalFeeUSD, "USD")}`} />
              <BreakdownRow label="Estimated net before conversion" value={formatCurrency(result.netUSD, "USD")} />
              <BreakdownRow label={`Before withholding (${form.targetCurrency})`} value={formatCurrency(result.beforeTaxLocal, form.targetCurrency)} />
              {form.includePakistanTax && form.targetCurrency === "PKR" && (
                <BreakdownRow label={`Estimated withholding (${result.withholdingPercent}%)`} value={`−${formatCurrency(result.withholdingLocal, "PKR")}`} />
              )}
              <BreakdownRow
                label="Final estimated payout"
                value={formatCurrency(result.finalPayoutLocal, form.targetCurrency)}
                emphasized
              />
            </dl>
          )}

          <p className="text-xs leading-relaxed text-stone-600">
            FX rate is user-entered and may not match your settlement rate. Provider charges and taxes not selected above are excluded. Pakistan withholding is an illustrative export estimate, not tax advice.
          </p>

          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            <button
              type="button"
              onClick={downloadBreakdown}
              disabled={!result || Boolean(calculationError)}
              className="rounded-lg bg-stone-900 px-3 py-2.5 text-sm font-semibold text-white hover:bg-stone-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Download CSV
            </button>
            <button
              type="button"
              onClick={shareScenario}
              className="rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-sm font-semibold text-stone-800 hover:bg-stone-50"
            >
              Copy share link
            </button>
          </div>
          {shareUrl && (
            <div>
              <label htmlFor="payout-share-url" className="text-xs font-medium text-stone-700">
                Share link (includes these input values)
              </label>
              <input
                id="payout-share-url"
                readOnly
                value={shareUrl}
                onFocus={(event) => event.currentTarget.select()}
                className="mt-1 w-full rounded border border-stone-300 bg-white px-2 py-1.5 text-xs text-stone-700"
              />
            </div>
          )}
        </aside>
      </section>

      <section className="rounded-xl border border-stone-200 bg-white p-5 sm:p-6">
        <h2 className="text-lg font-semibold text-stone-900">Save this scenario in this browser</h2>
        <p className="mt-1 text-sm text-stone-600">
          Saved scenarios stay on this device only; there is no account or cloud sync.
        </p>
        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
          <label className="sr-only" htmlFor="payout-scenario-name">Scenario name</label>
          <input
            id="payout-scenario-name"
            value={scenarioName}
            onChange={(event) => setScenarioName(event.target.value)}
            maxLength={60}
            className="min-w-0 flex-1 rounded-md border border-stone-300 px-3 py-2 text-sm"
            placeholder="Scenario name"
          />
          <button
            type="button"
            onClick={saveScenario}
            disabled={!result || Boolean(calculationError)}
            className="rounded-lg bg-emerald-800 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-900 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Save scenario
          </button>
        </div>
        {savedScenarios.length > 0 && (
          <ul className="mt-4 divide-y divide-stone-100">
            {savedScenarios.map((scenario) => (
              <li key={scenario.id} className="flex items-center justify-between gap-3 py-2">
                <span className="truncate text-sm text-stone-800">{scenario.name}</span>
                <div className="flex shrink-0 gap-2">
                  <button
                    type="button"
                    onClick={() => loadScenario(scenario)}
                    className="min-h-[40px] sm:min-h-0 px-2 py-1 text-sm font-medium text-emerald-800 underline underline-offset-2 cursor-pointer"
                  >
                    Load
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteScenario(scenario.id)}
                    className="min-h-[40px] sm:min-h-0 px-2 py-1 text-sm font-medium text-rose-700 underline underline-offset-2 cursor-pointer"
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <div aria-live="polite" className="text-sm">
        {error && <p role="alert" className="text-rose-700">{error}</p>}
        {!error && message && <p className="text-emerald-800">{message}</p>}
      </div>

      <section className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-950">
        <h2 className="font-semibold">About this estimate</h2>
        <p className="mt-1">
          This planner combines published platform fee assumptions with values you enter. It does not fetch live exchange rates, inspect your platform account, or include deductions you have not entered. The optional Pakistan estimate applies the selected export-withholding assumptions to the converted payout; confirm eligibility and current rules with the relevant official source or a qualified tax professional.
        </p>
        <p className="mt-2 text-xs">
          Currency selected: {localCurrencyName}. Do not share a scenario link if you do not want its input amounts disclosed to the recipient.
        </p>
      </section>
    </div>
  );
}

function BreakdownRow({
  label,
  value,
  emphasized = false,
}: {
  label: string;
  value: string;
  emphasized?: boolean;
}) {
  return (
    <div className="flex items-start justify-between gap-3">
      <dt className={emphasized ? "font-semibold text-stone-900" : "text-stone-600"}>
        {label}
      </dt>
      <dd className={emphasized ? "font-bold tabular-nums text-stone-900" : "text-right tabular-nums text-stone-800"}>
        {value}
      </dd>
    </div>
  );
}
