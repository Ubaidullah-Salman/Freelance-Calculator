import type { Metadata } from "next";
import Link from "next/link";

const SITE_URL = "https://www.freelancecalc.app";

export const metadata: Metadata = {
  title: "Freelancer Guides — Invoices, Time Tracking, Fees & Tax",
  description:
    "Free guides for freelancers: create professional invoices, track work hours, understand Upwork & Fiverr fees, convert currency, and calculate freelancer taxes.",
  alternates: {
    canonical: `${SITE_URL}/guides`,
    languages: {
      en: `${SITE_URL}/guides`,
      "x-default": `${SITE_URL}/guides`,
    },
  },
  openGraph: {
    title: "Freelancer Guides — Invoices, Time Tracking, Fees & Tax",
    description: "Free guides for freelancers: create professional invoices, track work hours, understand Upwork & Fiverr fees, convert currency, and calculate freelancer taxes.",
    url: `${SITE_URL}/guides`,
    type: "website",
  },
};

const GUIDES = [
  {
    href: "/guides/freelance-invoice-template",
    badge: "Invoicing",
    badgeColor: "bg-violet-50 text-violet-800 border-violet-200",
    title: "Freelance Invoice Template — Free PDF Generator (2026)",
    desc: "What every professional freelance invoice must include, how to number them, handling partial payments, and exporting clean PDFs — all free, no sign-up.",
    readTime: "9 min read",
  },
  {
    href: "/guides/how-to-track-freelance-hours",
    badge: "Time Tracking",
    badgeColor: "bg-blue-50 text-blue-800 border-blue-200",
    title: "How to Track Freelance Hours: Methods, Tools & Best Practices",
    desc: "Billable vs non-billable hours, decimal hour conversion, handling breaks and overtime, and how to send a professional timesheet with your invoice.",
    readTime: "8 min read",
  },
  {
    href: "/guides/upwork-fees-explained",
    badge: "Upwork",
    badgeColor: "bg-emerald-50 text-emerald-800 border-emerald-200",
    title: "How Much Does Upwork Take? Complete Fee Guide 2026",
    desc: "A detailed breakdown of Upwork's current 0%–15% service fee — how it's calculated, worked examples, and how to maximize your take-home pay.",
    readTime: "7 min read",
  },
  {
    href: "/guides/fiverr-fees-explained",
    badge: "Fiverr",
    badgeColor: "bg-rose-50 text-rose-800 border-rose-200",
    title: "Fiverr Fees Explained: What Fiverr Takes in 2026",
    desc: "Fiverr charges a flat 20% on all earnings including tips. Learn exactly what you keep from gig orders, extras, and custom offers — with pricing formulas.",
    readTime: "6 min read",
  },
  {
    href: "/guides/freelancer-currency-conversion",
    badge: "Currency",
    badgeColor: "bg-amber-50 text-amber-800 border-amber-200",
    title: "Freelancer Currency Conversion: Why You Get Less Than Google's Rate",
    desc: "Why your USD earnings shrink by 3–7% during conversion — and how freelancers in Pakistan, India, and Bangladesh can keep more of their money.",
    readTime: "8 min read",
  },
  {
    href: "/pakistan-freelancer-tax",
    badge: "Tax",
    badgeColor: "bg-teal-50 text-teal-800 border-teal-200",
    title: "Pakistan Freelancer Tax: FBR Section 154A Withholding Guide",
    desc: "Complete guide on 0.25% PSEB tax, 1% standard export withholding, and FBR Active Taxpayer List rules for IT freelancers.",
    readTime: "5 min read",
  },
];

export default function GuidesIndex() {
  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Freelancer Guides — Fees, Tax & Currency Explained",
    description:
      "Free, detailed guides for freelancers on Upwork fees, Fiverr commissions, currency conversion, and Pakistan tax.",
    url: `${SITE_URL}/guides`,
    hasPart: GUIDES.map((g) => ({
      "@type": "Article",
      name: g.title,
      description: g.desc,
      url: `${SITE_URL}${g.href}`,
    })),
  };

  const breadcrumbSchema = {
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
        name: "Guides",
        item: `${SITE_URL}/guides`,
      },
    ],
  };

  return (
    <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <nav className="mb-6 text-xs text-stone-500">
        <Link href="/" className="hover:text-stone-900">Home</Link>
        <span className="mx-2">›</span>
        <span className="text-stone-900">Guides</span>
      </nav>

      <header className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
          Freelancer Guides
        </h1>
        <p className="mt-3 text-base text-stone-600 leading-relaxed">
          Practical, plain-language guides to common freelance money and admin tasks, with worked examples and links to tools you can use alongside each topic.
        </p>
      </header>

      <section
        className="mb-10 space-y-4 rounded-xl border border-stone-200 bg-white p-5 text-sm leading-relaxed text-stone-600"
        aria-labelledby="choose-guide-heading"
      >
        <h2 id="choose-guide-heading" className="text-lg font-bold text-stone-900">
          Choose a guide for the task you are working on
        </h2>
        <div>
          <h3 className="font-semibold text-stone-900">Set a price and estimate platform deductions</h3>
          <p className="mt-1">
            Before accepting a project, check how the fee attached to that specific contract changes your expected payout. The{" "}
            <Link href="/guides/upwork-fees-explained" className="font-medium text-emerald-700 underline underline-offset-2">
              Upwork fee guide
            </Link>{" "}
            explains contract fees and worked examples; the{" "}
            <Link href="/upwork-fee-calculator" className="font-medium text-emerald-700 underline underline-offset-2">
              Upwork calculator
            </Link>{" "}
            lets you compare rates. Fiverr sellers can use the{" "}
            <Link href="/guides/fiverr-fees-explained" className="font-medium text-emerald-700 underline underline-offset-2">
              Fiverr fee guide
            </Link>{" "}
            and{" "}
            <Link href="/fiverr-fee-calculator" className="font-medium text-emerald-700 underline underline-offset-2">
              Fiverr calculator
            </Link>{" "}
            to estimate the standard seller commission on an order.
          </p>
        </div>
        <div>
          <h3 className="font-semibold text-stone-900">Track work and prepare client paperwork</h3>
          <p className="mt-1">
            Keep dates, sessions, breaks, and billable hours consistent with your agreement so you can explain what an invoice covers. Read{" "}
            <Link href="/guides/how-to-track-freelance-hours" className="font-medium text-emerald-700 underline underline-offset-2">
              how to track freelance hours
            </Link>{" "}
            and use the{" "}
            <Link href="/time-card-calculator" className="font-medium text-emerald-700 underline underline-offset-2">
              time card calculator
            </Link>{" "}
            to prepare a timesheet. For project milestones or hourly line items, see the{" "}
            <Link href="/guides/freelance-invoice-template" className="font-medium text-emerald-700 underline underline-offset-2">
              invoice template guide
            </Link>{" "}
            and create a document with the{" "}
            <Link href="/invoice-generator" className="font-medium text-emerald-700 underline underline-offset-2">
              invoice generator
            </Link>
            .
          </p>
        </div>
        <div>
          <h3 className="font-semibold text-stone-900">Estimate what reaches your account</h3>
          <p className="mt-1">
            A platform balance, a payment provider conversion, and a bank deposit can be different amounts. Our{" "}
            <Link href="/guides/freelancer-currency-conversion" className="font-medium text-emerald-700 underline underline-offset-2">
              currency conversion guide
            </Link>{" "}
            explains rate spreads and settlement rates; the{" "}
            <Link href="/usd-to-pkr-calculator" className="font-medium text-emerald-700 underline underline-offset-2">
              currency calculator
            </Link>{" "}
            uses a rate you enter to estimate a local-currency equivalent. Freelancers receiving eligible export income in Pakistan can review the{" "}
            <Link href="/pakistan-freelancer-tax" className="font-medium text-emerald-700 underline underline-offset-2">
              Pakistan tax calculator
            </Link>{" "}
            separately. These tools provide estimates, not a live quote, tax filing, or professional advice.
          </p>
        </div>
      </section>

      <div className="space-y-4">
        {GUIDES.map((g) => (
          <Link key={g.href} href={g.href} className="group block rounded-xl border border-stone-200 bg-white p-5 hover:border-stone-400 hover:shadow-md transition-all">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold mb-2 ${g.badgeColor}`}>
                  {g.badge}
                </div>
                <h2 className="text-sm font-bold text-stone-900 group-hover:text-emerald-800 transition-colors leading-snug">
                  {g.title}
                </h2>
                <p className="mt-2 text-xs text-stone-500 leading-relaxed">{g.desc}</p>
                <p className="mt-3 text-[11px] text-stone-500">{g.readTime}</p>
              </div>
              <span className="text-stone-300 group-hover:text-emerald-500 transition-colors text-lg mt-0.5">→</span>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-12 border-t border-stone-200 pt-8">
        <h2 className="text-sm font-bold text-stone-900 mb-4">Quick Calculators</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            { href: "/payout-planner", title: "Freelance Payout Planner", desc: "Estimate take-home after platform and provider fees." },
            { href: "/upwork-fee-calculator", title: "Upwork Fee Calculator", desc: "Instant take-home from any Upwork contract." },
            { href: "/fiverr-fee-calculator", title: "Fiverr Fee Calculator", desc: "Calculate net earnings after Fiverr's 20% cut." },
            { href: "/usd-to-pkr-calculator", title: "Currency Converter", desc: "USD to PKR, INR, PHP and more at your bank rate." },
            { href: "/pakistan-freelancer-tax", title: "Pakistan Tax Calculator", desc: "FBR Section 154A withholding on remittances." },
            { href: "/time-card-calculator", title: "Time Card Calculator", desc: "Record sessions, unpaid breaks, and estimated gross pay." },
            { href: "/invoice-generator", title: "Invoice Generator", desc: "Prepare a client invoice with line items and totals." },
          ].map((c) => (
            <Link key={c.href} href={c.href} className="rounded-lg border border-stone-200 bg-stone-50/70 p-3 hover:bg-white hover:border-stone-400 hover:shadow-sm transition-all group">
              <p className="text-xs font-semibold text-stone-900 group-hover:text-emerald-800">{c.title} →</p>
              <p className="text-[11px] text-stone-500 mt-0.5">{c.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
