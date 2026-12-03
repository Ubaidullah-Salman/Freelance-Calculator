import type { Metadata } from "next";
import Link from "next/link";
import UsdPkrCalculator from "@/components/calculators/UsdPkrCalculator";
import RelatedLinks from "@/components/ui/RelatedLinks";
import FaqSection from "@/components/ui/FaqSection";
import AffiliateTip from "@/components/ui/AffiliateTip";
import WebApplicationSchema from "@/components/seo/WebApplicationSchema";
import { AdSlotRectangle } from "@/components/ads/AdSlot";

const SITE_URL = "https://www.freelancecalc.app";

export const metadata: Metadata = {
  title: "Freelance Currency Converter — Real Bank Rates (USD/PKR)",
  description:
    "Convert USD earnings to PKR, INR, PHP, and EUR with actual bank buying rates. Includes weekly and annual payout projections.",
  alternates: {
    canonical: `${SITE_URL}/usd-to-pkr-calculator`,
    languages: {
      en: `${SITE_URL}/usd-to-pkr-calculator`,
      "x-default": `${SITE_URL}/usd-to-pkr-calculator`,
    },
  },
  openGraph: {
    title: "Freelance Currency Converter — Real Bank Rates (USD/PKR)",
    description:
      "Convert USD earnings to PKR, INR, PHP, and EUR with actual bank buying rates. Includes weekly and annual payout projections.",
    url: `${SITE_URL}/usd-to-pkr-calculator`,
    type: "website",
  },
};

const CURRENCY_FAQS = [
  {
    question: "How do I calculate net freelance earnings in my local currency?",
    answer:
      "Multiply the USD amount you enter by your receiving bank or payment provider's exchange rate in target-currency units per USD. This calculator does not deduct platform fees, withdrawal charges, or tax; subtract any known deductions from your USD balance first when you want to estimate a net deposit.",
  },
  {
    question: "Which global freelance currencies are supported?",
    answer:
      "The converter supports PKR (Pakistani Rupee), INR (Indian Rupee), PHP (Philippine Peso), EUR (Euro), GBP (British Pound), CAD (Canadian Dollar), AUD (Australian Dollar), BDT (Bangladeshi Taka), and NGN (Nigerian Naira).",
  },
  {
    question: "Why does my receiving bank's exchange rate differ from Google or Wise?",
    answer:
      "Search engines show the interbank mid-market rate. Commercial retail banks apply a foreign exchange margin (spread) when converting incoming USD remittance proceeds into local currency accounts.",
  },
];

export default function UsdPkrPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
      <WebApplicationSchema
        name="Freelance Multi-Currency Converter"
        description="Convert USD client payments into global local currencies (PKR, INR, PHP, EUR, GBP, CAD, AUD, BDT, NGN) with custom bank exchange rates."
        url={`${SITE_URL}/usd-to-pkr-calculator`}
      />

      {/* Header */}
      <header className="mb-6">
        <div className="flex flex-wrap items-center gap-2 mb-2">
          <span className="rounded-md border border-blue-200 bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-800">
            Multi-Currency • 9 Countries
          </span>
          <span className="text-xs text-stone-500 font-medium">
            PKR, INR, PHP, EUR, GBP, CAD, AUD, BDT, NGN
          </span>
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
          Freelance Currency Converter
        </h1>
        <p className="mt-1.5 text-sm text-stone-600 sm:text-base leading-relaxed">
          Convert your foreign USD earnings using your actual bank or payment provider transfer rate.
        </p>
      </header>

      {/* Main Calculator */}
      <div className="rounded-lg border border-stone-200 bg-white p-5 sm:p-7">
        <UsdPkrCalculator />
      </div>

      {/* Helpful Resource / Affiliate Callout */}
      <div className="mt-6">
        <AffiliateTip platform="currency" />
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
          How freelance currency conversion works
        </h2>
        <div className="mt-3 space-y-4 text-sm leading-relaxed text-stone-600">
          <p>
            When international clients pay you in USD through Upwork, Fiverr, or direct bank transfer, the amount you actually receive in your local bank account depends on your provider&apos;s telegraphic transfer (TT) buying rate and forex spreads.
          </p>

          <div className="rounded-md border border-stone-200 bg-stone-50/70 p-3.5 text-xs text-stone-700">
            <p className="font-medium text-stone-900">Supported global freelance currencies:</p>
            <ul className="mt-2 grid grid-cols-2 gap-1.5 sm:grid-cols-3 text-stone-600">
              <li>🇵🇰 <strong>PKR</strong> — Pakistani Rupee</li>
              <li>🇮🇳 <strong>INR</strong> — Indian Rupee</li>
              <li>🇵🇭 <strong>PHP</strong> — Philippine Peso</li>
              <li>🇪🇺 <strong>EUR</strong> — Euro</li>
              <li>🇬🇧 <strong>GBP</strong> — British Pound</li>
              <li>🇨🇦 <strong>CAD</strong> — Canadian Dollar</li>
              <li>🇦🇺 <strong>AUD</strong> — Australian Dollar</li>
              <li>🇧🇩 <strong>BDT</strong> — Bangladeshi Taka</li>
              <li>🇳🇬 <strong>NGN</strong> — Nigerian Naira</li>
            </ul>
          </div>

          <p className="text-xs text-stone-500">
            Exchange rates fluctuate continually. Enter your provider&apos;s settlement rate for a more relevant local-currency estimate.
          </p>

          {/* In-depth Guide Callout Banner */}
          <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-amber-950">
                  Why do you get less than Google&apos;s exchange rate?
                </p>
                <p className="mt-0.5 text-xs text-amber-800">
                  Understand mid-market vs. bank buying rates, forex spreads (3%–7%), and how to keep more of your earnings.
                </p>
              </div>
              <Link
                href="/guides/freelancer-currency-conversion"
                className="inline-flex items-center gap-1.5 rounded-lg bg-amber-700 px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs hover:bg-amber-800 transition-colors shrink-0"
              >
                Read Currency Guide →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <article
        className="mt-10 space-y-5 border-t border-stone-200 pt-8 text-sm leading-relaxed text-stone-600"
        aria-labelledby="currency-planning-heading"
      >
        <h2
          id="currency-planning-heading"
          className="text-xl font-bold text-stone-900"
        >
          How to estimate freelance income in your local currency
        </h2>
        <section>
          <h3 className="font-semibold text-stone-900">
            Start with the amount that will actually be converted
          </h3>
          <p className="mt-1.5">
            The basic calculation is USD amount × exchange rate = estimated local-currency value. If your client pays through a marketplace, begin with the amount left after its service fee rather than the contract’s headline price. If a withdrawal provider charges a separate fee, subtract that fee from the USD balance before entering the amount. This converter multiplies the number you enter by the rate you provide; it does not look up live exchange data or separately calculate platform commissions, provider fees, or tax withholding.
          </p>
        </section>
        <section>
          <h3 className="font-semibold text-stone-900">
            Use the rate for your own payout route
          </h3>
          <p className="mt-1.5">
            Search engines commonly display a mid-market reference rate, while the rate applied to a real transfer can differ. Check the transaction preview or recent statement from the bank, wallet, or payment provider that will receive your funds. Enter the number of units of the selected currency paid for one US dollar—for example, a quoted rate of 278.50 means each USD is estimated to convert to 278.50 PKR. Compare equivalent quotes and note whether a provider shows a separate fee or has already included its margin in the rate.
          </p>
          <p className="mt-1.5">
            Select the destination currency first, then replace the suggested rate with the value shown by your provider. Default rates are examples for convenience, not live quotes or a promise of the amount a bank will pay. Confirm the currency direction before calculating: entering USD per local unit instead of local units per USD reverses the intended conversion.
          </p>
        </section>
        <section>
          <h3 className="font-semibold text-stone-900">
            Treat projections as planning estimates
          </h3>
          <p className="mt-1.5">
            Choose daily, weekly, or monthly to match the way you track earnings. For a daily amount, the monthly projection assumes 22 working days; for a weekly amount, it uses an average of 4.33 weeks per month. The annual figure multiplies that monthly estimate by 12. These standardized assumptions make recurring income easier to compare, but they do not model unpaid holidays, irregular client invoices, changing exchange rates, or the exact dates a payment clears. Use actual statements for bookkeeping and replace the example rate with a current quote whenever you plan a transfer.
          </p>
        </section>
        <section>
          <h3 className="font-semibold text-stone-900">
            Keep a simple payout record
          </h3>
          <p className="mt-1.5">
            Record the invoice amount, platform or transfer fees, conversion rate, date received, and final bank deposit for each payout. Reviewing several transactions helps you distinguish a rate change from a fee and choose a payment route using its total cost, not just its advertised exchange rate. If you work across several platforms, calculate each net USD balance separately before combining your monthly estimate. Freelancers receiving foreign income in Pakistan can also use our{" "}
            <Link
              href="/pakistan-freelancer-tax"
              className="font-semibold text-emerald-700 underline underline-offset-2 hover:text-emerald-800"
            >
              Pakistan freelancer tax calculator
            </Link>{" "}
            to estimate withholding separately. For a deeper explanation of spreads and settlement rates, see the{" "}
            <Link
              href="/guides/freelancer-currency-conversion"
              className="font-semibold text-emerald-700 underline underline-offset-2 hover:text-emerald-800"
            >
              freelancer currency conversion guide
            </Link>
            .
          </p>
        </section>
      </article>

      {/* FAQs Section with FAQPage Schema */}
      <FaqSection items={CURRENCY_FAQS} />

      {/* Related Calculators */}
      <RelatedLinks
        links={[
          {
            href: "/upwork-fee-calculator",
            label: "Upwork Fees",
            description: "Calculate what you keep after Upwork's 0%–15% fee",
          },
          {
            href: "/fiverr-fee-calculator",
            label: "Fiverr Fees",
            description: "Calculate net payout after Fiverr's standard 20% commission",
          },
          {
            href: "/pakistan-freelancer-tax",
            label: "Pakistan Tax",
            description: "Calculate export withholding tax under FBR Section 154A",
          },
          {
            href: "/guides/freelancer-currency-conversion",
            label: "Currency Conversion Guide",
            description: "Why you get less than Google's exchange rate and how to keep more earnings",
          },
        ]}
      />
    </main>
  );
}
