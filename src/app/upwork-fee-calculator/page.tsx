import type { Metadata } from "next";
import Link from "next/link";
import UpworkCalculator from "@/components/calculators/UpworkCalculator";
import RelatedLinks from "@/components/ui/RelatedLinks";
import FaqSection from "@/components/ui/FaqSection";
import AffiliateTip from "@/components/ui/AffiliateTip";
import WebApplicationSchema from "@/components/seo/WebApplicationSchema";
import { AdSlotRectangle } from "@/components/ads/AdSlot";

const SITE_URL = "https://www.freelancecalc.app";

export const metadata: Metadata = {
  title: "Upwork Fee Calculator (2026) — Calculate Exact Take-Home",
  description:
    "Calculate your Upwork take-home pay under 0%–15% fee tiers. Covers 10% standard rate, 0% Direct Contracts, and real bank payouts.",
  alternates: {
    canonical: `${SITE_URL}/upwork-fee-calculator`,
    languages: {
      en: `${SITE_URL}/upwork-fee-calculator`,
      "x-default": `${SITE_URL}/upwork-fee-calculator`,
    },
  },
  openGraph: {
    title: "Upwork Fee Calculator (2026) — Calculate Exact Take-Home",
    description:
      "Calculate your Upwork take-home pay under 0%–15% fee tiers. Covers 10% standard rate, 0% Direct Contracts, and real bank payouts.",
    url: `${SITE_URL}/upwork-fee-calculator`,
    type: "website",
  },
};

const UPWORK_FAQS = [
  {
    question: "What is the current Upwork freelancer service fee in 2026?",
    answer:
      "According to current official Upwork documentation, the freelancer service fee ranges from 0% to 15% per contract. Most standard hourly and fixed-price contracts are charged at 10%. Direct Contracts and Bring-Your-Own (BYO) client relationships are charged at 0%. The exact percentage is locked at the time you submit a proposal or accept an offer.",
  },
  {
    question: "Did Upwork discontinue the 20% to 10% to 5% sliding fee scale?",
    answer:
      "Yes. The legacy sliding scale based on lifetime billings with a single client ($500 at 20%, $10,000 at 10%, etc.) is no longer the active universal policy. Upwork transitioned to a flat per-contract model (commonly 10%).",
  },
  {
    question: "Are bonus payments subject to Upwork's platform service fee?",
    answer:
      "Yes. Any discretionary bonus or additional payment paid by your client through Upwork is treated as earnings on that contract and is subject to the same contract fee percentage.",
  },
  {
    question: "How can I convert my net Upwork USD earnings into local currency?",
    answer:
      "You can toggle the 'Convert take-home to local currency' option in the calculator. Select your destination currency (PKR, INR, PHP, EUR, GBP, CAD, AUD, BDT, NGN) and enter the telegraphic transfer (TT) buying rate provided by your receiving bank or Wise/Payoneer.",
  },
];

export default function UpworkPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
      <WebApplicationSchema
        name="Upwork Fee Calculator"
        description="Calculate net freelance earnings after Upwork's 0% to 15% per-contract service fees, bonus deductions, and local currency conversion."
        url={`${SITE_URL}/upwork-fee-calculator`}
      />

      {/* Header */}
      <header className="mb-6">
        <div className="flex flex-wrap items-center gap-2 mb-2">
          <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-800">
            Upwork • 2026 Rules
          </span>
          <span className="text-xs text-stone-500 font-medium">
            0% to 15% per contract (10% standard)
          </span>
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
          Upwork Fee Calculator
        </h1>
        <p className="mt-1.5 text-sm text-stone-600 sm:text-base leading-relaxed">
          Calculate your exact take-home payout after Upwork platform fees, contract bonuses, and local currency conversion.
        </p>
      </header>

      {/* Main Calculator */}
      <div className="rounded-lg border border-stone-200 bg-white p-5 sm:p-7">
        <UpworkCalculator />
      </div>

      {/* Helpful Resource / Affiliate Callout */}
      <div className="mt-6">
        <AffiliateTip platform="upwork" />
      </div>

      {/* AdSense Rectangle */}
      <section className="my-8" aria-label="Advertisement">
        <div className="text-center text-xs text-stone-500 mb-1">Advertisement</div>
        <AdSlotRectangle slotName="0987654321" />
      </section>

      {/* How it works */}
      <section
        className="mt-10 border-t border-stone-200 pt-8"
        aria-labelledby="how-it-works-heading"
      >
        <h2
          id="how-it-works-heading"
          className="text-base font-semibold text-stone-900"
        >
          How current Upwork fees work
        </h2>
        <div className="mt-3 space-y-4 text-sm leading-relaxed text-stone-600">
          <p>
            Unlike the legacy lifetime-billing model (which scaled from 20% down to 5%), current Upwork contracts carry an individual fee locked between <strong>0% and 15%</strong>.
          </p>

          <div className="rounded-md border border-stone-200 bg-stone-50/70 p-3.5 text-xs text-stone-700">
            <p className="font-medium text-stone-900">Worked example:</p>
            <p className="mt-1">
              For a <strong>$500</strong> milestone with a <strong>$50</strong> bonus at the standard <strong>10%</strong> rate:
            </p>
            <ul className="mt-2 list-inside list-disc space-y-1 text-stone-600">
              <li>Gross billed: $500 + $50 = <strong>$550.00</strong></li>
              <li>Upwork fee (10%): −$55.00</li>
              <li>You keep: <strong>$495.00 (90.0%)</strong></li>
            </ul>
            <p className="mt-2.5 font-mono text-[11px] text-stone-500">
              Formula: Net Take-Home = (Project Amount + Bonus) × (1 − Fee Rate)
            </p>
          </div>

          {/* Quick Fee Reference Table */}
          <div className="rounded-xl border border-stone-200 bg-white p-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-stone-700 mb-2.5">
              Quick Upwork Fee Breakdown Table (10% vs 0% BYO)
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="border-b border-stone-200 bg-stone-50/70 text-stone-700">
                    <th className="py-2 px-2.5 font-semibold">Gross Billed</th>
                    <th className="py-2 px-2.5 font-semibold">Standard Fee (10%)</th>
                    <th className="py-2 px-2.5 font-semibold">You Keep (10%)</th>
                    <th className="py-2 px-2.5 font-semibold">Direct Contract (0%)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 text-stone-600">
                  {[
                    ["$50", "−$5.00", "$45.00", "$50.00"],
                    ["$100", "−$10.00", "$90.00", "$100.00"],
                    ["$250", "−$25.00", "$225.00", "$250.00"],
                    ["$500", "−$50.00", "$450.00", "$500.00"],
                    ["$1,000", "−$100.00", "$900.00", "$1,000.00"],
                    ["$2,500", "−$250.00", "$2,250.00", "$2,500.00"],
                    ["$5,000", "−$500.00", "$4,500.00", "$5,000.00"],
                  ].map(([gross, fee, keep, direct], i) => (
                    <tr key={i} className="hover:bg-stone-50/50">
                      <td className="py-2 px-2.5 font-medium text-stone-900">{gross}</td>
                      <td className="py-2 px-2.5 text-rose-600 font-medium">{fee}</td>
                      <td className="py-2 px-2.5 text-emerald-700 font-bold">{keep}</td>
                      <td className="py-2 px-2.5 text-stone-800">{direct}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <p className="text-xs text-stone-500">
            Official source: Sourced from{" "}
            <a
              href="https://support.upwork.com/hc/en-us/articles/211062538-Freelancer-Service-Fees"
              target="_blank"
              rel="noopener noreferrer"
              className="text-stone-800 underline underline-offset-2 hover:text-[#385842]"
            >
              Upwork Help Center — Freelancer Service Fees
            </a>
            . Always review the locked fee displayed on your active proposal or offer before submitting work.
          </p>

          {/* In-depth Guide Callout Banner */}
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-emerald-950">
                  Want to learn how to reduce your Upwork fees?
                </p>
                <p className="mt-0.5 text-xs text-emerald-800">
                  Read our full guide on Direct Contracts (0% fee), bonus fees, and how Upwork fees are calculated in 2026.
                </p>
              </div>
              <Link
                href="/guides/upwork-fees-explained"
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs hover:bg-emerald-800 transition-colors shrink-0"
              >
                Read Upwork Guide →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section
        className="mt-10 border-t border-stone-200 pt-8"
        aria-labelledby="estimate-payout-heading"
      >
        <h2
          id="estimate-payout-heading"
          className="text-xl font-bold text-stone-900"
        >
          How to estimate an Upwork contract payout
        </h2>
        <div className="mt-3 space-y-4 text-sm leading-relaxed text-stone-600">
          <p>
            Use the service-fee percentage shown for your own contract rather than assuming every project has the same rate. Choose a preset for a quick comparison or enter the contract rate as a custom value. Enter the contract or milestone amount in USD; turn on the optional bonus field only when you want to include additional pay in the estimate.
          </p>
          <div className="rounded-lg border border-stone-200 bg-white p-4">
            <h3 className="font-semibold text-stone-900">Worked example: contract amount plus bonus</h3>
            <p className="mt-1">
              Suppose a contract pays <strong>$1,200</strong> and includes a <strong>$75</strong> bonus, and the fee displayed for that contract is <strong>10%</strong>. The calculator adds the amounts, calculates the fee, and subtracts it from gross:
            </p>
            <ul className="mt-2 list-inside list-disc space-y-1">
              <li>Gross for this estimate: $1,200 + $75 = <strong>$1,275</strong></li>
              <li>Estimated service fee: $1,275 × 10% = <strong>$127.50</strong></li>
              <li>Estimated net before other deductions: $1,275 − $127.50 = <strong>$1,147.50</strong></li>
            </ul>
          </div>
          <p>
            This is a planning estimate, not a statement of your Upwork account balance. It does not include taxes, withdrawal charges, refunds, or any separate client-side fees. If you enable local-currency conversion, enter the rate offered by your receiving bank or payment provider; the result multiplies the estimated net USD amount by that rate and does not fetch a live quote. Always verify the fee and payout details displayed in your account before pricing a project. For a fuller explanation of contract types and fee examples, read the{" "}
            <Link
              href="/guides/upwork-fees-explained"
              className="font-semibold text-emerald-700 underline underline-offset-2 hover:text-emerald-800"
            >
              Upwork fees guide
            </Link>
            .
          </p>
        </div>
      </section>

      {/* FAQs Section with FAQPage Schema */}
      <FaqSection items={UPWORK_FAQS} />

      {/* Related Calculators */}
      <RelatedLinks
        links={[
          {
            href: "/fiverr-fee-calculator",
            label: "Fiverr Fees",
            description: "Calculate what you keep after Fiverr's 20% flat commission",
          },
          {
            href: "/usd-to-pkr-calculator",
            label: "Currency Converter",
            description: "Convert net USD earnings into local currencies (PKR, INR, PHP, EUR, GBP)",
          },
          {
            href: "/pakistan-freelancer-tax",
            label: "Pakistan Tax",
            description: "Calculate export withholding tax under FBR Section 154A",
          },
          {
            href: "/guides/upwork-fees-explained",
            label: "Upwork Fees Explained",
            description: "Complete guide to Upwork's current 0%–15% fee structure",
          },
        ]}
      />
    </main>
  );
}
