import type { Metadata } from "next";
import Link from "next/link";
import TaxCalculator from "@/components/calculators/TaxCalculator";
import RelatedLinks from "@/components/ui/RelatedLinks";
import FaqSection from "@/components/ui/FaqSection";
import AffiliateTip from "@/components/ui/AffiliateTip";
import WebApplicationSchema from "@/components/seo/WebApplicationSchema";
import { AdSlotRectangle } from "@/components/ads/AdSlot";
import { RATES_LAST_VERIFIED } from "@/lib/rates-config";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.freelancecalc.app";

export const metadata: Metadata = {
  title: "Pakistan Freelancer Tax Calculator (Tax Year 2027) — FBR Section 154A",
  description:
    "Estimate FBR Section 154A withholding tax on IT freelance export income: 0.25% PSEB rate, 1% non-registered, 5% creator (Sec 154B) — Tax Year 2027.",
  alternates: {
    canonical: `${SITE_URL}/pakistan-freelancer-tax/`,
    languages: {
      en: `${SITE_URL}/pakistan-freelancer-tax/`,
      "x-default": `${SITE_URL}/pakistan-freelancer-tax/`,
    },
  },
  openGraph: {
    title: "Pakistan Freelancer Tax Calculator (Tax Year 2027) — FBR Section 154A",
    description:
      "Estimate FBR Section 154A withholding tax on IT freelance export income: 0.25% PSEB rate, 1% non-registered, 5% creator (Sec 154B) — Tax Year 2027.",
    url: `${SITE_URL}/pakistan-freelancer-tax/`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pakistan Freelancer Tax Calculator — FBR Section 154A (Tax Year 2027)",
    description: "Estimate FBR Section 154A withholding tax: 0.25% PSEB, 1% non-PSEB, 2% non-filer, 5% creator (Sec 154B). Free, private.",
  },
};

const RATE_CARD = [
  {
    category: "IT & IT-enabled Services (Computer Software, BPO, Coding)",
    eligibility: "Active ATL + PSEB Registered + Sales Tax Compliant",
    rate: "0.25%",
    nature: "Final Tax Regime (Section 154A(2))",
  },
  {
    category: "IT & IT-enabled Services",
    eligibility: "Active ATL (Without PSEB registration)",
    rate: "1.00%",
    nature: "Minimum / Adjustable Tax",
  },
  {
    category: "Other Export Services (Consultancy, Marketing, Accounting)",
    eligibility: "Active ATL",
    rate: "1.00%",
    nature: "Minimum / Adjustable Tax",
  },
  {
    category: "Social Media / Content Creators ⚠️",
    eligibility: "Foreign remittances to influencers/creators",
    rate: "5.00%",
    nature: "Section 154B — Finance Bill 2026 (pending gazette verification)",
  },
  {
    category: "Export of any Services (IT or Other)",
    eligibility: "Inactive Taxpayer / Non-Filer",
    rate: "2.00%",
    nature: "Adjustable Tax (Tenth Schedule 100% surcharge)",
  },
  {
    category: "Domestic Services (Local Pakistani clients)",
    eligibility: "Active / Non-Filer",
    rate: "10% / 20%",
    nature: "Adjustable Withholding + Annual Slabs (Sec 153)",
  },
];

const TAX_FAQS = [
  {
    question: "What is the tax rate on IT export remittances in Pakistan for Tax Year 2027?",
    answer:
      "Under Section 154A of the Income Tax Ordinance, 2001 (Finance Act 2026), active filers on the Active Taxpayer List (ATL) who maintain active registration with PSEB or PBIT qualify for a 0.25% concessionary withholding tax rate upon realization of proceeds. Without PSEB registration, the rate is 1%.",
  },
  {
    question: "Is the 0.25% PSEB tax treated as a Final Tax?",
    answer:
      "Yes. Under Section 154A(2), tax deducted at source at 0.25% on export proceeds of computer software and IT-enabled services constitutes a full and final discharge of tax liability on those export revenues, provided PSEB registration is maintained and annual sales tax/income tax filings are submitted.",
  },
  {
    question: "What tax rate applies to IT exporters without PSEB registration?",
    answer:
      "Active taxpayers on the ATL who export IT services without an active PSEB registration are subject to the standard 1.00% withholding rate under Section 154A(1)(a). This deduction is treated as a minimum or adjustable tax.",
  },
  {
    question: "What is the tax rate for non-filers on foreign freelance remittances?",
    answer:
      "Under Rule 1 of the Tenth Schedule to the Income Tax Ordinance, 2001, inactive taxpayers (non-filers) face a 100% increased rate, resulting in a 2.00% withholding tax upon realization of export proceeds.",
  },
  {
    question: "What is Section 154B for social media creators?",
    answer:
      "Section 154B was introduced in the Finance Bill 2026 to impose a 5% withholding tax on foreign remittances received by social media influencers and content creators. This is separate from the IT export regime under Section 154A. The rate and final enacted form are pending official gazette verification — treat the 5% as an estimate. Consult a CA for filing.",
  },
];

export default function PakistanTaxPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
      <WebApplicationSchema
        name="Pakistan Freelancer Tax Calculator"
        description="Estimate official FBR Section 154A withholding tax on IT and service export remittances for Tax Year 2027 / Finance Act 2026."
        url={`${SITE_URL}/pakistan-freelancer-tax/`}
      />

      {/* Header */}
      <header className="mb-6">
        <div className="flex flex-wrap items-center gap-2 mb-2">
          <span className="rounded-md border border-teal-200 bg-teal-50 px-2 py-0.5 text-xs font-semibold text-teal-800">
            🇵🇰 Pakistan • FBR Section 154A
          </span>
          <span className="text-xs text-stone-500 font-medium">
            Tax Year 2027 · Rates verified {RATES_LAST_VERIFIED}
          </span>
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
          Pakistan Freelancer Tax Calculator
        </h1>
        <p className="mt-1.5 text-sm text-stone-600 sm:text-base leading-relaxed">
          Estimate export withholding tax on foreign IT services and freelance remittances credited to Pakistani bank accounts. For the full chain (platform fee + FX + tax), use the{" "}
          <Link href="/pakistan-freelancer-take-home/" className="text-emerald-700 font-semibold hover:text-emerald-800">
            Take-Home Calculator →
          </Link>
        </p>
      </header>

      {/* Main Calculator */}
      <div className="rounded-lg border border-stone-200 bg-white p-5 sm:p-7">
        <TaxCalculator />
      </div>

      {/* Helpful Resource / Affiliate Callout */}
      <div className="mt-6">
        <AffiliateTip platform="tax" />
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
          How export withholding tax works in Pakistan
        </h2>
        <div className="mt-3 space-y-4 text-sm leading-relaxed text-stone-600">
          <p>
            Under Section 154A of the Income Tax Ordinance, 2001, authorized dealers (banks) realize foreign exchange proceeds from the export of computer software or IT-enabled services and deduct tax at source at the time of realization.
          </p>

          <div className="rounded-md border border-stone-200 bg-stone-50/70 p-3.5 text-xs text-stone-700">
            <p className="font-medium text-stone-900">Estimated example (IT Exporter with PSEB):</p>
            <p className="mt-1">
              For an active filer receiving <strong>$2,000 USD</strong> in IT export proceeds at <strong>PKR 283</strong> per USD (example rate — enter your bank rate):
            </p>
            <ul className="mt-2 list-inside list-disc space-y-1 text-stone-600">
              <li>Gross proceeds realized: $2,000 × 283 = <strong>PKR 566,000</strong></li>
              <li>Withholding tax rate (Section 154A(2)): <strong>0.25%</strong></li>
              <li>Tax deducted at source by bank: PKR 566,000 × 0.25% = <strong>PKR 1,415</strong></li>
              <li>Net proceeds credited to account: <strong>PKR 564,585</strong></li>
              <li>Tax nature: <strong>Final Tax Regime</strong> (no further income tax liability on this export revenue).</li>
            </ul>
            <p className="mt-2.5 text-[11px] text-stone-500">
              These are <em>estimates</em> for planning only. Actual amounts depend on your bank rate, compliance status, and filing position.
            </p>
          </div>

          <div className="rounded-md border border-amber-200 bg-amber-50/70 p-3 text-xs text-amber-800">
            <p className="font-medium">Section 154B — Social Media / Content Creators (⚠️ Pending Verification)</p>
            <p className="mt-1">The Finance Bill 2026 proposed a 5% withholding tax on foreign remittances received by social media influencers and content creators under Section 154B. This is separate from the IT export exemptions under Section 154A. The enacted form of Section 154B is pending official gazette confirmation — treat the 5% rate as an estimate. Consult a chartered accountant before filing.</p>
          </div>

          <div className="rounded-md border border-stone-200 bg-stone-50/50 p-3 text-xs text-stone-600">
            <p className="font-medium text-stone-800">
              Final Tax vs. Adjustable Tax:
            </p>
            <p className="mt-1 text-stone-500">
              For IT/ITES exporters who maintain active PSEB registration and timely file income tax and sales tax returns, the <strong>0.25% deduction</strong> is treated as a <em>final tax</em> under Section 154A(2). For other categories or non-filers, deductions may serve as minimum or adjustable tax against annual tax returns.
            </p>
          </div>

          <p className="text-xs text-stone-500">
            Official government source:{" "}
            <a
              href="https://www.fbr.gov.pk/withholding-taxes-rate-card/174298/174301"
              target="_blank"
              rel="noopener noreferrer"
              className="text-stone-800 underline underline-offset-2 hover:text-[#385842]"
            >
              FBR Withholding Tax Rate Cards (Tax Year 2027)
            </a>
            . Always consult an authorized chartered accountant (ICAP) or tax consultant for your annual tax declarations.
          </p>
        </div>
      </section>

      {/* Official Rate Card Reference Table */}
      <section
        className="mt-8 border-t border-stone-200 pt-6"
        aria-labelledby="rate-card-table-heading"
      >
        <h2
          id="rate-card-table-heading"
          className="text-xs font-medium uppercase tracking-wider text-stone-600"
        >
          FBR Section 154A & 154B Withholding Tax Rate Card — Tax Year 2027
        </h2>

        <div className="mt-3 overflow-x-auto rounded-md border border-stone-200 bg-white">
          <table
            className="w-full text-left text-xs"
            aria-label="FBR Section 154A Withholding Tax Rates"
          >
            <thead>
              <tr className="border-b border-stone-200 bg-stone-50/80">
                <th className="px-3.5 py-2.5 font-medium text-stone-700">Income Category</th>
                <th className="px-3.5 py-2.5 font-medium text-stone-700">Eligibility & Status</th>
                <th className="px-3.5 py-2.5 font-medium text-stone-700">Rate</th>
                <th className="px-3.5 py-2.5 font-medium text-stone-700">Regime</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {RATE_CARD.map((row, idx) => (
                <tr key={idx} className="hover:bg-stone-50/40">
                  <td className="px-3.5 py-2.5 font-medium text-stone-800">{row.category}</td>
                  <td className="px-3.5 py-2.5 text-stone-600">{row.eligibility}</td>
                  <td className="px-3.5 py-2.5 font-mono font-semibold text-stone-900">{row.rate}</td>
                  <td className="px-3.5 py-2.5 text-stone-500 text-[11px]">{row.nature}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* In-depth Guide Callout Banner */}
        <div className="mt-6 rounded-xl border border-teal-200 bg-teal-50/70 p-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <p className="text-xs font-bold text-teal-950">
                See your full take-home including platform fee and FX conversion
              </p>
              <p className="mt-0.5 text-xs text-teal-800">
                Chain: Upwork/Fiverr fee → Payoneer → bank FX rate → FBR tax → Net PKR.
              </p>
            </div>
            <Link
              href="/pakistan-freelancer-take-home/"
              className="inline-flex items-center gap-1.5 rounded-lg bg-teal-700 px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs hover:bg-teal-800 transition-colors shrink-0"
            >
              Take-Home Calculator →
            </Link>
          </div>
        </div>
      </section>

      {/* FAQs Section with FAQPage Schema */}
      <FaqSection items={TAX_FAQS} />

      {/* Related Calculators */}
      <RelatedLinks
        links={[
          {
            href: "/pakistan-freelancer-take-home/",
            label: "Full Take-Home Calculator",
            description: "Chain: platform fee + Payoneer + FX + FBR tax → Net PKR",
          },
          {
            href: "/usd-to-pkr-calculator/",
            label: "Currency Converter",
            description: "Convert USD freelance earnings to global currencies",
          },
          {
            href: "/upwork-fee-calculator/",
            label: "Upwork Fees",
            description: "Estimate what you keep after Upwork's 0%–15% fee",
          },
          {
            href: "/fiverr-fee-calculator/",
            label: "Fiverr Fees",
            description: "Estimate what you keep after Fiverr's standard 20% commission",
          },
          {
            href: "/guides/freelancer-currency-conversion/",
            label: "Currency Conversion Guide",
            description: "How currency conversion affects your final local bank deposit",
          },
        ]}
      />
    </main>
  );
}
