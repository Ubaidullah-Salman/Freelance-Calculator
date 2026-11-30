import type { Metadata } from "next";
import Link from "next/link";
import TakeHomeCalculator from "@/components/calculators/TakeHomeCalculator";
import RelatedLinks from "@/components/ui/RelatedLinks";
import FaqSection from "@/components/ui/FaqSection";
import { AdSlotRectangle } from "@/components/ads/AdSlot";
import { RATES_LAST_VERIFIED } from "@/lib/rates-config";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.freelancecalc.app";

export const metadata: Metadata = {
  title: "Fiverr to Bank PKR Calculator — Pakistan Freelancer Net Earnings",
  description:
    "Estimate your net PKR from Fiverr: 20% Fiverr commission → bank wire ($3) → your FX rate → FBR Section 154A tax → Net PKR. Free, private, no sign-up.",
  alternates: { canonical: `${SITE_URL}/fiverr-to-bank-pkr/` },
  openGraph: {
    title: "Fiverr to Bank PKR Calculator — Net PKR for Pakistani Freelancers",
    description: "Fiverr 20% fee → $3 bank wire → FX rate → FBR 154A → Net PKR. For Pakistani freelancers.",
    url: `${SITE_URL}/fiverr-to-bank-pkr/`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Fiverr to Bank PKR Calculator — Pakistan Freelancer Earnings",
    description: "Fiverr 20% commission → bank wire → FX → FBR Section 154A → Net PKR. Free estimate.",
  },
};

const FAQS = [
  {
    question: "How much does Fiverr take from Pakistani freelancers?",
    answer:
      "Fiverr charges a flat 20% seller service fee on the total order amount including the base price, extras, and tips. If your client pays $100, Fiverr keeps $20 and you receive $80 (before withdrawal and tax).",
  },
  {
    question: "What is the cheapest way to withdraw Fiverr earnings to a Pakistani bank?",
    answer:
      "Withdrawing via Payoneer has no Fiverr withdrawal fee. Direct bank wire from Fiverr costs $3 per withdrawal. For small orders, batching withdrawals reduces the per-dollar impact of the flat $3 fee. Payoneer may apply its own spread when converting USD to PKR.",
  },
  {
    question: "Does Fiverr take 20% from buyer tips?",
    answer:
      "Yes. Fiverr's official policy explicitly states the 20% seller service fee applies to the base order, order extras, and tips. This calculator applies the fee to the total amount including tips.",
  },
  {
    question: "What FBR tax rate applies to Fiverr earnings in Pakistan?",
    answer:
      "Section 154A: 0.25% for PSEB-registered IT exporters on ATL (Final Tax), 1% for active ATL filers without PSEB, 2% for non-filers. Fiverr gig income typically qualifies as IT/ITES or other export services depending on your work category.",
  },
  {
    question: "Can I get the 0.25% PSEB rate on Fiverr income?",
    answer:
      "Yes, if your Fiverr services qualify as IT/IT-enabled services (software development, digital marketing, graphic design, etc.), you are on the ATL, and you have active PSEB or PBIT registration. The rate is applied by your bank when crediting PKR to your account.",
  },
];

const SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map(f => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

export default function FiverrToBankPkrPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }} />

      <div className="mb-8">
        <div className="flex flex-wrap gap-2 mb-3">
          <span className="inline-block rounded-md border border-green-200 bg-green-50 px-2.5 py-0.5 text-[11px] font-semibold text-green-800">Fiverr</span>
          <span className="inline-block rounded-md border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-blue-800">Bank Wire</span>
          <span className="inline-block rounded-md border border-teal-200 bg-teal-50 px-2.5 py-0.5 text-[11px] font-semibold text-teal-800">🇵🇰 PKR</span>
          <span className="inline-block rounded-md border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700">Rates verified {RATES_LAST_VERIFIED}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-stone-900 leading-snug">
          Fiverr to Bank PKR Calculator — Pakistan
        </h1>
        <p className="mt-2 text-base text-stone-600 max-w-2xl leading-relaxed">
          Estimate what lands in your Pakistani bank account from Fiverr orders after the 20% Fiverr commission, bank wire fee ($3), your bank&apos;s FX rate, and FBR withholding tax. Pre-set for Fiverr + bank wire below.
        </p>
        <p className="mt-2 text-xs text-stone-500">These are <strong>estimates</strong> for planning. Verify with your bank and CA.</p>
      </div>

      <section className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm mb-10">
        <TakeHomeCalculator
          defaultPlatform="fiverr"
          defaultPlatformFeePercent={20}
          defaultWithdrawalMethod="bank_transfer"
          defaultTaxCategory="it_export_pseb"
        />
      </section>

      <section className="mb-10" aria-label="Advertisement">
        <div className="text-center text-xs text-stone-500 mb-1">Advertisement</div>
        <AdSlotRectangle slotName="fiverr-bank-mid" />
      </section>

      <section className="mb-8 rounded-xl border border-stone-200 bg-white p-6">
        <h2 className="text-sm font-semibold text-stone-700 mb-3">Understanding Your Fiverr Payout Chain</h2>
        <p className="text-sm text-stone-600 leading-relaxed">
          Fiverr&apos;s flat 20% commission is the largest single deduction — on a $500 order, $100 goes to Fiverr and $400 enters your Fiverr Revenue balance. Direct bank wire costs $3 flat per withdrawal regardless of amount, so batching larger withdrawals reduces the per-dollar cost. Your bank applies its TT buying rate to convert USD to PKR, and at the moment of credit, deducts FBR Section 154A withholding tax.
        </p>
        <p className="mt-2 text-sm text-stone-600 leading-relaxed">
          An alternative is to withdraw to Payoneer first (no Fiverr fee) and then transfer to your bank separately. The Fiverr → Payoneer → Bank route may give you more flexibility on timing your PKR conversion.
        </p>
      </section>

      <FaqSection items={FAQS} />

      <RelatedLinks
        title="Related calculators"
        links={[
          { href: "/pakistan-freelancer-take-home/", label: "Full Take-Home Calculator", description: "Full chain: platform fee + Payoneer + FX + FBR tax" },
          { href: "/upwork-to-payoneer-pkr/", label: "Upwork → Payoneer → PKR", description: "Pre-set chain for Upwork + Payoneer" },
          { href: "/fiverr-fee-calculator/", label: "Fiverr Fee Calculator", description: "Quick Fiverr fee-only calculation" },
          { href: "/pakistan-freelancer-tax/", label: "FBR Tax Calculator", description: "Standalone FBR Section 154A calculator" },
          { href: "/usd-to-pkr-calculator/", label: "USD to PKR Converter", description: "Convert earnings at your bank rate" },
        ]}
      />
      <div className="mt-6 text-xs text-stone-500 border-t border-stone-100 pt-4">
        Sources: <Link href="https://help.fiverr.com/hc/en-us/articles/360010776317" target="_blank" rel="noopener noreferrer" className="underline hover:text-stone-700">Fiverr Service Fees</Link> · <Link href="https://www.fbr.gov.pk/withholding-taxes-rate-card/174298/174301" target="_blank" rel="noopener noreferrer" className="underline hover:text-stone-700">FBR Rate Card TY 2027</Link>
      </div>
    </main>
  );
}
