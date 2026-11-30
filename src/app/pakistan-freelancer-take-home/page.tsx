import type { Metadata } from "next";
import Link from "next/link";
import TakeHomeCalculator from "@/components/calculators/TakeHomeCalculator";
import RelatedLinks from "@/components/ui/RelatedLinks";
import FaqSection from "@/components/ui/FaqSection";
import { AdSlotRectangle } from "@/components/ads/AdSlot";
import { RATES_LAST_VERIFIED } from "@/lib/rates-config";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.freelancecalc.app";

export const metadata: Metadata = {
  title: "Pakistan Freelancer Take-Home Calculator — Upwork, Fiverr, Payoneer to PKR",
  description:
    "Estimate your net PKR after Upwork/Fiverr fees, Payoneer or bank withdrawal, FX conversion, and FBR Section 154A withholding tax. Forward and reverse modes.",
  alternates: {
    canonical: `${SITE_URL}/pakistan-freelancer-take-home/`,
    languages: {
      en: `${SITE_URL}/pakistan-freelancer-take-home/`,
      "x-default": `${SITE_URL}/pakistan-freelancer-take-home/`,
    },
  },
  openGraph: {
    title: "Pakistan Freelancer Take-Home Calculator — Upwork, Fiverr, Payoneer to PKR",
    description:
      "Full chain: Gross USD → platform fee → withdrawal → FX rate → FBR tax → Net PKR. Forward & reverse modes. Free, private, no sign-up.",
    url: `${SITE_URL}/pakistan-freelancer-take-home/`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pakistan Freelancer Take-Home Calculator — Net PKR from Upwork & Fiverr",
    description:
      "Chain calculator: Upwork/Fiverr fee → Payoneer/bank → FX → FBR Section 154A tax → Net PKR. Free, private.",
  },
};

const FAQS = [
  {
    question: "How is the Pakistan take-home calculated from Upwork earnings?",
    answer:
      "The chain deducts Upwork's service fee (0–15% per contract) from your gross, then subtracts any withdrawal fee (Payoneer is free, bank wire is $3), converts the remainder to PKR at your bank rate, and finally applies FBR Section 154A withholding tax (0.25% if PSEB-registered, 1% otherwise for active filers).",
  },
  {
    question: "What is the FBR Section 154A withholding tax rate for Pakistani freelancers?",
    answer:
      "Active filers with PSEB/PBIT registration pay 0.25% (Final Tax — no further liability). Active filers without PSEB pay 1% (Minimum/Adjustable Tax). Non-filers pay 2% under the Tenth Schedule. Social media creators may fall under Section 154B at 5% — pending official gazette confirmation.",
  },
  {
    question: "What does the Reverse mode do?",
    answer:
      "Enter the net PKR you want in your bank account; the calculator back-solves through the full fee and tax chain to tell you the gross USD you must invoice. It also suggests hourly rates for 10, 20, and 40 hours per week.",
  },
  {
    question: "Should I use the mid-market rate or my bank rate?",
    answer:
      "Use your bank's TT (telegraphic transfer) buying rate — the rate your bank actually credits to your PKR account. This is typically 1–3% lower than the mid-market rate. The calculator defaults to an illustrative rate; always replace it with your bank's actual rate.",
  },
  {
    question: "Does Fiverr take 20% from tips?",
    answer:
      "Yes. Fiverr's official policy states the 20% seller service fee applies to the base order amount, order extras, and tips. The take-home calculator applies this correctly.",
  },
  {
    question: "What are the PSEB registration requirements for the 0.25% rate?",
    answer:
      "To qualify: (1) register with Pakistan Software Export Board (PSEB) or PBIT, (2) be on FBR's Active Taxpayer List (ATL), (3) have sales tax returns filed and up to date, and (4) receive proceeds through a banking channel. The 0.25% rate is extended to Tax Year 2029 under Section 154A(2).",
  },
];

const SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Pakistan Freelancer Take-Home Calculator",
  url: `${SITE_URL}/pakistan-freelancer-take-home/`,
  applicationCategory: "FinanceApplication",
  operatingSystem: "Web",
  description: "Chained calculator: Gross USD → Upwork/Fiverr fee → Payoneer/bank → FX → FBR 154A tax → Net PKR. Forward & reverse modes.",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

export default function PakistanTakeHomePage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      {/* JSON-LD */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }} />

      {/* Hero */}
      <div className="mb-8">
        <div className="flex flex-wrap gap-2 mb-3">
          <span className="inline-block rounded-md border border-teal-200 bg-teal-50 px-2.5 py-0.5 text-[11px] font-semibold text-teal-800">🇵🇰 Pakistan</span>
          <span className="inline-block rounded-md border border-stone-200 bg-stone-50 px-2.5 py-0.5 text-[11px] font-semibold text-stone-600">FBR Section 154A · 154B</span>
          <span className="inline-block rounded-md border border-stone-200 bg-stone-50 px-2.5 py-0.5 text-[11px] font-semibold text-stone-600">Tax Year 2027</span>
          <span className="inline-block rounded-md border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700">Rates verified {RATES_LAST_VERIFIED}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-stone-900 leading-snug">
          Pakistan Freelancer Take-Home Calculator
        </h1>
        <p className="mt-2 text-base text-stone-600 max-w-2xl leading-relaxed">
          Estimate your net PKR from Upwork or Fiverr earnings — chains platform fee, Payoneer or bank withdrawal, your bank&apos;s FX rate, and FBR withholding tax in one flow. <strong>Forward</strong> (Gross USD → Net PKR) and <strong>Reverse</strong> (I need PKR X → Quote USD).
        </p>
        <p className="mt-2 text-xs text-stone-500">These are <strong>estimates</strong> for planning. Consult a CA for official filings.</p>
      </div>

      {/* Calculator */}
      <section className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm mb-10">
        <TakeHomeCalculator />
      </section>

      {/* Ad */}
      <section className="mb-10" aria-label="Advertisement">
        <div className="text-center text-xs text-stone-500 mb-1">Advertisement</div>
        <AdSlotRectangle slotName="takehome-mid" />
      </section>

      {/* How it works */}
      <section className="mb-10 rounded-xl border border-stone-200 bg-white p-6">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-stone-600 mb-4">How the Chain Works</h2>
        <ol className="space-y-3">
          {[
            { n: 1, t: "Gross USD", d: "What you invoice the client on Upwork or Fiverr (plus any bonus)." },
            { n: 2, t: "Platform Fee", d: "Upwork deducts 0–15% per contract (commonly 10%). Fiverr takes 20% flat on orders, extras, and tips." },
            { n: 3, t: "Withdrawal Fee", d: "Payoneer: typically free from Upwork/Fiverr. Bank wire from Fiverr: $3 flat. Enter a custom fee for other methods." },
            { n: 4, t: "FX Conversion", d: "Your bank converts USD to PKR at their TT buying rate — enter your bank's actual rate, not the mid-market rate." },
            { n: 5, t: "FBR Withholding Tax", d: "Bank deducts Section 154A tax on realization: 0.25% (PSEB IT exporters), 1% (non-PSEB active filers), or 2% (non-filers)." },
          ].map(s => (
            <li key={s.n} className="flex gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-stone-900 text-[11px] font-bold text-white">{s.n}</span>
              <div>
                <p className="text-sm font-semibold text-stone-900">{s.t}</p>
                <p className="text-xs text-stone-600 mt-0.5">{s.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Rate card */}
      <section className="mb-10 rounded-xl border border-stone-200 bg-white overflow-hidden">
        <div className="px-5 py-3 border-b border-stone-200 bg-stone-50">
          <h2 className="text-sm font-semibold text-stone-700">FBR Withholding Tax Rate Card — Tax Year 2027</h2>
          <p className="text-[11px] text-stone-500 mt-0.5">Section 154A, Income Tax Ordinance 2001 · Rates verified {RATES_LAST_VERIFIED}</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-stone-100 bg-stone-50/50">
                <th className="text-left px-5 py-2.5 text-stone-500 font-medium">Category</th>
                <th className="text-left px-5 py-2.5 text-stone-500 font-medium">Eligibility</th>
                <th className="text-right px-5 py-2.5 text-stone-500 font-medium">Rate</th>
                <th className="text-left px-5 py-2.5 text-stone-500 font-medium">Regime</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-50">
              <tr><td className="px-5 py-3 font-medium text-stone-900">IT/ITES Export</td><td className="px-5 py-3 text-stone-600">Active ATL + PSEB registered + returns filed</td><td className="px-5 py-3 text-right font-bold text-emerald-700">0.25%</td><td className="px-5 py-3 text-stone-600">Final Tax (Sec 154A(2))</td></tr>
              <tr><td className="px-5 py-3 font-medium text-stone-900">IT/ITES Export</td><td className="px-5 py-3 text-stone-600">Active ATL — no PSEB registration</td><td className="px-5 py-3 text-right font-bold text-stone-900">1.00%</td><td className="px-5 py-3 text-stone-600">Minimum/Adjustable</td></tr>
              <tr><td className="px-5 py-3 font-medium text-stone-900">Other Export Services</td><td className="px-5 py-3 text-stone-600">Active ATL (consultancy, marketing etc.)</td><td className="px-5 py-3 text-right font-bold text-stone-900">1.00%</td><td className="px-5 py-3 text-stone-600">Minimum/Adjustable</td></tr>
              <tr><td className="px-5 py-3 font-medium text-stone-900">Social Media Creator <span className="text-amber-600">⚠️</span></td><td className="px-5 py-3 text-stone-600">Foreign remittances to content creators</td><td className="px-5 py-3 text-right font-bold text-amber-700">5.00%</td><td className="px-5 py-3 text-stone-600">Sec 154B — pending verification</td></tr>
              <tr><td className="px-5 py-3 font-medium text-stone-900">Any Export — Non-Filer</td><td className="px-5 py-3 text-stone-600">Not on ATL</td><td className="px-5 py-3 text-right font-bold text-red-700">2.00%</td><td className="px-5 py-3 text-stone-600">Tenth Schedule (100% surcharge)</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* FAQ */}
      <FaqSection items={FAQS} />

      {/* Related links */}
      <RelatedLinks
        title="Related calculators"
        links={[
          { href: "/upwork-fee-calculator/", label: "Upwork Fee Calculator", description: "Estimate take-home after Upwork's 0–15% fee" },
          { href: "/fiverr-fee-calculator/", label: "Fiverr Fee Calculator", description: "Estimate take-home after Fiverr's 20% cut" },
          { href: "/usd-to-pkr-calculator/", label: "USD to PKR Converter", description: "Convert earnings at your bank rate" },
          { href: "/pakistan-freelancer-tax/", label: "Pakistan Tax Calculator", description: "FBR Section 154A withholding rates" },
          { href: "/upwork-to-payoneer-pkr/", label: "Upwork → Payoneer → PKR", description: "Pre-set chain for Upwork + Payoneer users" },
          { href: "/fiverr-to-bank-pkr/", label: "Fiverr → Bank → PKR", description: "Pre-set chain for Fiverr bank wire users" },
        ]}
      />
      <div className="mt-6 text-xs text-stone-500 border-t border-stone-100 pt-4">
        Sources: <Link href="https://www.fbr.gov.pk/withholding-taxes-rate-card/174298/174301" target="_blank" rel="noopener noreferrer" className="underline hover:text-stone-700">FBR Rate Card Tax Year 2027</Link> · <Link href="https://support.upwork.com/hc/en-us/articles/211062538" target="_blank" rel="noopener noreferrer" className="underline hover:text-stone-700">Upwork Service Fees</Link> · <Link href="https://help.fiverr.com/hc/en-us/articles/360010776317" target="_blank" rel="noopener noreferrer" className="underline hover:text-stone-700">Fiverr Service Fees</Link>
      </div>
    </main>
  );
}
