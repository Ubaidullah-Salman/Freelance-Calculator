import type { Metadata } from "next";
import Link from "next/link";
import TakeHomeCalculator from "@/components/calculators/TakeHomeCalculator";
import RelatedLinks from "@/components/ui/RelatedLinks";
import FaqSection from "@/components/ui/FaqSection";
import { AdSlotRectangle } from "@/components/ads/AdSlot";
import { RATES_LAST_VERIFIED } from "@/lib/rates-config";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.freelancecalc.app";

export const metadata: Metadata = {
  title: "Upwork to Payoneer to PKR Calculator — Pakistan Freelancer Payout",
  description:
    "Calculate your exact PKR from Upwork earnings: Upwork fee (0–15%) → Payoneer → your bank FX rate → FBR Section 154A withholding tax → Net PKR.",
  alternates: { canonical: `${SITE_URL}/upwork-to-payoneer-pkr/` },
  openGraph: {
    title: "Upwork to Payoneer to PKR Calculator — Net PKR for Pakistani Freelancers",
    description: "Full chain: Upwork fee → Payoneer → FX → FBR 154A → Net PKR. Free estimate tool.",
    url: `${SITE_URL}/upwork-to-payoneer-pkr/`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Upwork to Payoneer to PKR Calculator",
    description: "Upwork fee → Payoneer withdrawal → FX → FBR Section 154A tax → Net PKR. For Pakistani freelancers.",
  },
};

const FAQS = [
  {
    question: "Does Payoneer charge a fee to receive Upwork payments in Pakistan?",
    answer:
      "Receiving Upwork earnings into a Payoneer account is typically free — Upwork and Payoneer have a marketplace partner arrangement. However, Payoneer may apply a currency conversion fee if you convert USD to PKR through Payoneer itself. Withdrawing from Payoneer to your Pakistani bank account may also incur fees; check your Payoneer account settings for the current rate.",
  },
  {
    question: "What is Upwork's service fee for Pakistani freelancers?",
    answer:
      "Upwork's service fee ranges from 0% to 15% per contract, set at contract start. BYO (Bring Your Own) and Direct Contracts are 0%. Standard marketplace contracts are commonly 10%. Check your specific contract — the rate is shown when you submit a proposal.",
  },
  {
    question: "What FBR tax applies to Upwork earnings received through Payoneer in Pakistan?",
    answer:
      "Section 154A of the Income Tax Ordinance 2001: 0.25% for PSEB-registered IT exporters on ATL (Final Tax, TY 2029 extension), 1% for active ATL filers without PSEB, 2% for non-filers under the Tenth Schedule. The bank deducts this when crediting your PKR account.",
  },
  {
    question: "Should I use Payoneer or direct bank wire to receive Upwork earnings?",
    answer:
      "Payoneer is generally preferred because it holds funds in USD, lets you batch before converting, and there is no Upwork withdrawal fee. Direct bank wire from Upwork may have additional fees. Compare the PKR you receive in each scenario — this calculator helps you estimate both.",
  },
  {
    question: "How do I enter my bank exchange rate?",
    answer:
      "Use the TT (telegraphic transfer) buying rate your bank provides for USD→PKR, not the open-market or mid-market rate. Banks typically apply a margin. Ask your bank or check your last remittance credit advice to find the actual rate.",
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

export default function UpworkToPayoneerPkrPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }} />

      <div className="mb-8">
        <div className="flex flex-wrap gap-2 mb-3">
          <span className="inline-block rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800">Upwork</span>
          <span className="inline-block rounded-md border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-blue-800">Payoneer</span>
          <span className="inline-block rounded-md border border-teal-200 bg-teal-50 px-2.5 py-0.5 text-[11px] font-semibold text-teal-800">🇵🇰 PKR</span>
          <span className="inline-block rounded-md border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700">Rates verified {RATES_LAST_VERIFIED}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-stone-900 leading-snug">
          Upwork to Payoneer to PKR Calculator
        </h1>
        <p className="mt-2 text-base text-stone-600 max-w-2xl leading-relaxed">
          Estimate what lands in your Pakistani bank account after Upwork&apos;s service fee, Payoneer withdrawal, your bank&apos;s exchange rate, and FBR Section 154A withholding tax. The calculator below is pre-set for Upwork + Payoneer — adjust as needed.
        </p>
        <p className="mt-2 text-xs text-stone-500">These are <strong>estimates</strong> for planning. Verify with your bank and CA.</p>
      </div>

      <section className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm mb-10">
        <TakeHomeCalculator
          defaultPlatform="upwork"
          defaultPlatformFeePercent={10}
          defaultWithdrawalMethod="payoneer"
          defaultTaxCategory="it_export_pseb"
        />
      </section>

      <section className="mb-10" aria-label="Advertisement">
        <div className="text-center text-xs text-stone-500 mb-1">Advertisement</div>
        <AdSlotRectangle slotName="upwork-payoneer-mid" />
      </section>

      <section className="mb-8 rounded-xl border border-stone-200 bg-white p-6">
        <h2 className="text-sm font-semibold text-stone-700 mb-3">The Upwork → Payoneer → PKR Flow</h2>
        <p className="text-sm text-stone-600 leading-relaxed">
          When a client pays you on Upwork, Upwork deducts its service fee (0–15%, shown at contract start) and holds the remaining amount in your Upwork balance. You then withdraw to Payoneer — this step is typically free due to the Upwork-Payoneer partnership. Your Payoneer USD balance can then be transferred to your Pakistani bank account, where your bank applies its TT buying rate to convert USD to PKR. At the moment of credit, your bank deducts FBR Section 154A withholding tax on the PKR equivalent.
        </p>
        <p className="mt-2 text-sm text-stone-600 leading-relaxed">
          Maintaining PSEB registration and ATL status is the most impactful way to maximise take-home — moving from 1% to 0.25% withholding on a \$5,000/month income saves approximately ₨10,000–12,000 per month at current exchange rates.
        </p>
      </section>

      <FaqSection items={FAQS} />

      <RelatedLinks
        title="Related calculators"
        links={[
          { href: "/pakistan-freelancer-take-home/", label: "Full Take-Home Calculator", description: "Full chain: platform fee + Payoneer + FX + FBR tax" },
          { href: "/fiverr-to-bank-pkr/", label: "Fiverr → Bank → PKR", description: "Pre-set for Fiverr + bank wire" },
          { href: "/upwork-fee-calculator/", label: "Upwork Fee Calculator", description: "Quick Upwork fee-only calculation" },
          { href: "/pakistan-freelancer-tax/", label: "FBR Tax Calculator", description: "Standalone FBR Section 154A calculator" },
          { href: "/payoneer-withdrawal-fees-pakistan/", label: "Payoneer Withdrawal Fees Pakistan", description: "Guide to Payoneer fees and PKR withdrawal" },
        ]}
      />
      <div className="mt-6 text-xs text-stone-500 border-t border-stone-100 pt-4">
        Sources: <Link href="https://support.upwork.com/hc/en-us/articles/211062538" target="_blank" rel="noopener noreferrer" className="underline hover:text-stone-700">Upwork Service Fees</Link> · <Link href="https://www.fbr.gov.pk/withholding-taxes-rate-card/174298/174301" target="_blank" rel="noopener noreferrer" className="underline hover:text-stone-700">FBR Rate Card TY 2027</Link>
      </div>
    </main>
  );
}
