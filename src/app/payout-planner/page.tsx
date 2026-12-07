import type { Metadata } from "next";
import Link from "next/link";
import PayoutPlanner from "@/components/calculators/PayoutPlanner";
import WebApplicationSchema from "@/components/seo/WebApplicationSchema";
import RelatedLinks from "@/components/ui/RelatedLinks";

const SITE_URL = "https://www.freelancecalc.app";

export const metadata: Metadata = {
  title: "Freelance Payout Planner — Estimate Net Income After Fees",
  description:
    "Estimate Upwork or Fiverr take-home pay after platform fees, withdrawal costs, exchange rates, and optional Pakistan export withholding.",
  keywords: [
    "freelance payout planner",
    "freelance take home pay calculator",
    "upwork payout calculator",
    "fiverr payout calculator",
    "freelance net income after fees",
    "usd to pkr freelance payout",
  ],
  alternates: {
    canonical: `${SITE_URL}/payout-planner`,
  },
  openGraph: {
    title: "Freelance Payout Planner — Estimate Net Income After Fees",
    description:
      "Combine platform fees, payment costs, your exchange rate, and optional Pakistan export withholding in one private estimate.",
    url: `${SITE_URL}/payout-planner`,
    type: "website",
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "FreelanceCalc Freelance Payout Planner",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Freelance Payout Planner — Estimate Net Income After Fees",
    description:
      "Calculate your net freelance payout from gross contract value through platform fees, withdrawal costs, FX conversion, and tax.",
    images: [`${SITE_URL}/og-image.png`],
  },
};

const FAQS = [
  {
    question: "How is the final freelance payout calculated?",
    answer:
      "The planner starts with your gross contract or order amount plus any bonus or tip, subtracts the platform commission (0%–15% for Upwork or 20% for Fiverr), deducts withdrawal and provider fees, multiplies the net USD by your exchange rate, and optionally subtracts Pakistan export withholding tax (0.25% for PSEB-registered active filers, 1% for non-PSEB active filers, or higher for inactive filers).",
  },
  {
    question: "Does the Payout Planner use live exchange rates?",
    answer:
      "No. Because banks, Payoneer, Wise, and local wallets apply their own spread, the planner lets you enter the exact settlement rate shown by your payout provider so your estimate matches your bank statement.",
  },
  {
    question: "Are saved scenarios or share links stored on a server?",
    answer:
      "No. Saved scenarios are stored only in your browser's localStorage. Share links encode your form inputs directly in the URL query parameter without sending data to any server.",
  },
  {
    question: "When should I use the Payout Planner vs. individual calculators?",
    answer:
      "Use the Payout Planner when you want one end-to-end estimate combining platform fees, withdrawal charges, currency conversion, and Pakistan tax, or when you want to save scenarios and export a CSV breakdown. Use the dedicated Upwork, Fiverr, Currency, or Pakistan Tax calculators for quick single-step checks.",
  },
];

export default function PayoutPlannerPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Payout Planner",
        item: `${SITE_URL}/payout-planner`,
      },
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
      <WebApplicationSchema
        name="Freelance Payout Planner"
        description="Estimate Upwork or Fiverr take-home pay after platform fees, withdrawal costs, exchange rates, and optional Pakistan export withholding."
        url={`${SITE_URL}/payout-planner`}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <nav aria-label="Breadcrumb" className="mb-5 text-xs text-stone-600">
        <Link href="/" className="hover:text-stone-900">Home</Link>
        <span className="mx-2" aria-hidden="true">›</span>
        <span className="font-medium text-stone-900">Payout Planner</span>
      </nav>

      <header className="mb-8 max-w-3xl">
        <span className="inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
          Free • No sign-up • Runs in your browser
        </span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
          Freelance Payout Planner
        </h1>
        <p className="mt-3 text-base leading-relaxed text-stone-600">
          Follow one project’s estimate from gross earnings through{" "}
          <Link href="/upwork-fee-calculator" className="font-medium text-emerald-700 underline underline-offset-2 hover:text-emerald-800">
            Upwork
          </Link>{" "}
          or{" "}
          <Link href="/fiverr-fee-calculator" className="font-medium text-emerald-700 underline underline-offset-2 hover:text-emerald-800">
            Fiverr
          </Link>{" "}
          fees, known withdrawal costs, and your own{" "}
          <Link href="/usd-to-pkr-calculator" className="font-medium text-emerald-700 underline underline-offset-2 hover:text-emerald-800">
            exchange rate
          </Link>
          . Add an optional{" "}
          <Link href="/pakistan-freelancer-tax" className="font-medium text-emerald-700 underline underline-offset-2 hover:text-emerald-800">
            Pakistan export-withholding
          </Link>{" "}
          estimate when applicable.
        </p>
      </header>

      <PayoutPlanner />

      <section
        className="mt-12 border-t border-stone-200 pt-8 space-y-6"
        aria-labelledby="how-payout-planner-works"
      >
        <div>
          <h2 id="how-payout-planner-works" className="text-xl font-bold text-stone-900">
            How the Freelance Payout Planner Works
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-stone-600">
            Most freelancers lose track of their true take-home pay because deductions happen across multiple steps: marketplace commissions, withdrawal fees, currency conversion spreads, and local remittance withholding. This planner chains every step together so you can quote clients accurately and compare payout methods before withdrawing.
          </p>
        </div>

        <div className="rounded-xl border border-stone-200 bg-stone-50/70 p-4 sm:p-5 text-sm text-stone-700">
          <h3 className="font-semibold text-stone-900">Worked Example: $1,000 Upwork Milestone to PKR</h3>
          <ul className="mt-2 list-inside list-disc space-y-1 text-stone-600">
            <li>Gross milestone: <strong>$1,000.00</strong></li>
            <li>Upwork contract fee (10%): <strong>−$100.00</strong> → $900.00 net</li>
            <li>Provider withdrawal fee (e.g. $5): <strong>−$5.00</strong> → $895.00 before FX</li>
            <li>Converted at 280 PKR/USD: <strong>PKR 250,600</strong></li>
            <li>Pakistan FBR Section 154A (0.25% PSEB active filer): <strong>−PKR 626.50</strong> → <strong>PKR 249,973.50 final payout</strong></li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-bold text-stone-900 mb-4">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {FAQS.map((faq) => (
              <div
                key={faq.question}
                className="rounded-lg border border-stone-200 bg-white p-4"
              >
                <h3 className="text-sm font-semibold text-stone-900">{faq.question}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-stone-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <RelatedLinks
        title="Related Calculators & Guides"
        links={[
          {
            href: "/upwork-fee-calculator",
            label: "Upwork Fee Calculator",
            description: "Quick 0%–15% Upwork contract and bonus fee breakdown.",
          },
          {
            href: "/fiverr-fee-calculator",
            label: "Fiverr Fee Calculator",
            description: "Calculate Fiverr's 20% cut and withdrawal options.",
          },
          {
            href: "/pakistan-freelancer-tax",
            label: "Pakistan Freelancer Tax",
            description: "Check FBR Section 154A rates for PSEB and non-PSEB filers.",
          },
        ]}
      />
    </main>
  );
}
