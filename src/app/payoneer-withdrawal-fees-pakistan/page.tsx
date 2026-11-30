import type { Metadata } from "next";
import Link from "next/link";
import RelatedLinks from "@/components/ui/RelatedLinks";
import FaqSection from "@/components/ui/FaqSection";
import { AdSlotRectangle } from "@/components/ads/AdSlot";
import { RATES_LAST_VERIFIED } from "@/lib/rates-config";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.freelancecalc.app";

export const metadata: Metadata = {
  title: "Payoneer Withdrawal Fees Pakistan 2026 — USD to PKR Bank Transfer Guide",
  description:
    "Understand Payoneer withdrawal fees for Pakistani freelancers: USD to local bank account costs, FBR Section 154A withholding, and how to maximise your PKR take-home.",
  alternates: { canonical: `${SITE_URL}/payoneer-withdrawal-fees-pakistan/` },
  openGraph: {
    title: "Payoneer Withdrawal Fees Pakistan 2026 — Complete Guide",
    description: "Payoneer USD to PKR bank transfer fees, FBR withholding tax, and tips to maximise take-home for Pakistani freelancers.",
    url: `${SITE_URL}/payoneer-withdrawal-fees-pakistan/`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Payoneer Withdrawal Fees Pakistan — USD to PKR Guide (2026)",
    description: "Payoneer to Pakistani bank: fees, FBR 154A tax, and take-home maximisation tips.",
  },
};

const FAQS = [
  {
    question: "What does Payoneer charge to withdraw to a Pakistani bank account?",
    answer:
      "Payoneer charges a fee for local bank transfers, typically a percentage of the amount plus a minimum fixed fee. The exact rate depends on your Payoneer account tier, the currency, and destination bank. Log into your Payoneer account under Fees & Rates for the current applicable rate. As of late 2026, USD-to-PKR withdrawals via Payoneer typically involve a 1–2% conversion margin over the mid-market rate. Fees are subject to change — always verify in your account settings before withdrawing.",
  },
  {
    question: "Is receiving Upwork or Fiverr earnings in Payoneer free?",
    answer:
      "Yes. Upwork and Fiverr are Payoneer marketplace partners, so receiving marketplace earnings into your Payoneer account incurs no Payoneer receiving fee. The fee only applies when you transfer from Payoneer to your local bank account.",
  },
  {
    question: "Should I convert USD to PKR through Payoneer or through my bank directly?",
    answer:
      "Compare the total PKR you receive in each scenario. Banks applying their TT buying rate may offer a comparable or better rate than Payoneer on larger amounts. For smaller transfers, Payoneer's minimum fee can eat into your take-home. Use the FreelanceCalc.app take-home calculator to estimate both scenarios side-by-side.",
  },
  {
    question: "What FBR tax applies when my bank credits PKR from a Payoneer transfer?",
    answer:
      "Your bank deducts Section 154A withholding tax on the PKR amount at the moment of credit. The rate is 0.25% for PSEB-registered IT exporters on ATL (Final Tax), 1% for active ATL filers without PSEB, and 2% for non-filers. This applies regardless of whether the USD came from Payoneer, a direct bank wire, or any other channel.",
  },
  {
    question: "How can I reduce Payoneer withdrawal costs in Pakistan?",
    answer:
      "1. Batch withdrawals to minimise the per-transaction fixed fee. 2. Maintain a USD balance in Payoneer and time your PKR conversion when rates are favourable. 3. Register with PSEB to get the 0.25% FBR rate instead of 1%. 4. Stay on the ATL to avoid the Tenth Schedule 2% non-filer rate. 5. Compare Payoneer's rate against your bank's TT rate before each withdrawal.",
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

export default function PayoneerWithdrawalFeesPakistanPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }} />

      <div className="mb-8">
        <div className="flex flex-wrap gap-2 mb-3">
          <span className="inline-block rounded-md border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-blue-800">Payoneer</span>
          <span className="inline-block rounded-md border border-teal-200 bg-teal-50 px-2.5 py-0.5 text-[11px] font-semibold text-teal-800">🇵🇰 Pakistan</span>
          <span className="inline-block rounded-md border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700">Info verified {RATES_LAST_VERIFIED}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-stone-900 leading-snug">
          Payoneer Withdrawal Fees — Pakistan Freelancer Guide (2026)
        </h1>
        <p className="mt-2 text-base text-stone-600 max-w-2xl leading-relaxed">
          Everything a Pakistani freelancer needs to know about moving Payoneer USD earnings to a local bank account: fees, FBR Section 154A withholding tax, and practical tips to keep more of your take-home pay.
        </p>
      </div>

      {/* Key fact boxes */}
      <section className="mb-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: "Receiving from Upwork/Fiverr", value: "Free", note: "Marketplace partner arrangement", color: "bg-emerald-50 border-emerald-200 text-emerald-900" },
          { label: "Payoneer → Pakistani bank", value: "~1–2%", note: "Conversion margin; verify in-app", color: "bg-amber-50 border-amber-200 text-amber-900" },
          { label: "FBR withholding on credit", value: "0.25–2%", note: "Section 154A, depends on ATL + PSEB", color: "bg-blue-50 border-blue-200 text-blue-900" },
        ].map(box => (
          <div key={box.label} className={`rounded-xl border p-5 ${box.color}`}>
            <p className="text-xs font-semibold uppercase tracking-wider opacity-70">{box.label}</p>
            <p className="text-3xl font-bold mt-1">{box.value}</p>
            <p className="text-xs mt-1 opacity-70">{box.note}</p>
          </div>
        ))}
      </section>

      <section className="mb-10" aria-label="Advertisement">
        <div className="text-center text-xs text-stone-500 mb-1">Advertisement</div>
        <AdSlotRectangle slotName="payoneer-fees-mid" />
      </section>

      {/* Guide content */}
      <article className="mb-10 space-y-6 text-sm text-stone-700 leading-relaxed">
        <h2 className="text-base font-semibold text-stone-900">How Payoneer Works for Pakistani Freelancers</h2>
        <p>
          Payoneer is the most popular USD wallet service among Pakistani freelancers on Upwork and Fiverr, primarily because marketplace earnings arrive fee-free. Your Payoneer USD balance holds your earnings until you decide to transfer to your Pakistani bank account. This lets you time your PKR conversion rather than converting immediately.
        </p>
        <p>
          When you initiate a local bank transfer, Payoneer converts your USD to PKR at a rate that includes a margin over the mid-market rate. The PKR arrives in your nominated bank account, at which point your bank deducts FBR Section 154A withholding tax on the full PKR credit. This is a government-mandated bank-level deduction.
        </p>
        <h2 className="text-base font-semibold text-stone-900">Actual Fee Structure (verify in your account)</h2>
        <p>
          Payoneer&apos;s fee schedule changes periodically and varies by account tier and transaction volume. The two cost components are: (1) a currency conversion margin applied when converting USD to PKR, and (2) any local transfer fee. As a rough planning estimate, budget 1–2% for the full USD-to-PKR journey through Payoneer. For exact current rates, navigate to <strong>Settings → Fees &amp; Rates</strong> in your Payoneer account dashboard — fees shown there are specific to your account.
        </p>
        <p className="text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded px-3 py-2">
          ⚠️ FreelanceCalc.app does not have access to Payoneer&apos;s internal fee system. The figures above are illustrative. Always confirm in your Payoneer account before initiating a large transfer.
        </p>
      </article>

      <FaqSection items={FAQS} />

      <RelatedLinks
        title="Calculators and tools"
        links={[
          { href: "/pakistan-freelancer-take-home/", label: "Pakistan Take-Home Calculator", description: "Full chain with FBR tax included" },
          { href: "/upwork-to-payoneer-pkr/", label: "Upwork → Payoneer → PKR", description: "Pre-set chain for Upwork + Payoneer users" },
          { href: "/fiverr-to-bank-pkr/", label: "Fiverr → Bank → PKR", description: "Pre-set chain for Fiverr bank wire users" },
          { href: "/pakistan-freelancer-tax/", label: "FBR Tax Calculator", description: "FBR Section 154A withholding rates" },
          { href: "/usd-to-pkr-calculator/", label: "USD to PKR Converter", description: "Convert USD at your bank rate" },
        ]}
      />
      <div className="mt-6 text-xs text-stone-500 border-t border-stone-100 pt-4">
        Sources: <Link href="https://www.payoneer.com/fees/" target="_blank" rel="noopener noreferrer" className="underline hover:text-stone-700">Payoneer Fees Page</Link> · <Link href="https://www.fbr.gov.pk/withholding-taxes-rate-card/174298/174301" target="_blank" rel="noopener noreferrer" className="underline hover:text-stone-700">FBR Rate Card TY 2027</Link>
      </div>
    </main>
  );
}
