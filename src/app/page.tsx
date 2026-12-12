import type { Metadata } from "next";
import Link from "next/link";
import { AdBanner } from "@/components/ads/AdSlot";
import { SITE_URL, buildPageMetadata } from "@/lib/site";
import { PLATFORM_FEE_RATES, PAKISTAN_TAX_RATES } from "@/data/rates";

export const metadata: Metadata = buildPageMetadata("/");

const PLATFORM_TOOLS = [
  {
    href: "/payout-planner",
    badge: "New",
    badgeColor: "bg-purple-50 text-purple-800 border-purple-200",
    fee: "Fees → Payout",
    title: "Freelance Payout Planner",
    subtitle: "Combine platform fees, withdrawal costs, and your exchange rate in one take-home estimate.",
    features: [
      "Upwork and Fiverr payout estimates",
      "Save scenarios locally or share an input link",
      "Download a CSV breakdown",
    ],
    cta: "Plan Your Payout",
    id: "tool-card-payout-planner",
  },
  {
    href: "/upwork-fee-calculator",
    badge: "Upwork",
    badgeColor: "bg-emerald-50 text-emerald-800 border-emerald-200",
    fee: "0% to 15% sliding",
    title: "Upwork Fee Calculator",
    subtitle: "Calculate your exact take-home pay on fixed-price or hourly Upwork contracts.",
    features: [
      "Per-contract fee (standard 10% or BYO 0%)",
      "Bonus & additional payment support",
      "Converts USD to your local bank currency",
    ],
    cta: "Calculate Upwork Payout",
    id: "tool-card-upwork",
  },
  {
    href: "/fiverr-fee-calculator",
    badge: "Fiverr",
    badgeColor: "bg-green-50 text-green-800 border-green-200",
    fee: "20% flat seller cut",
    title: "Fiverr Fee Calculator",
    subtitle: "See what you keep after Fiverr's standard commission across gigs and tips.",
    features: [
      "Standard 20% platform cut on orders",
      "Gig extras and buyer tips included",
      "Bank transfer and withdrawal estimates",
    ],
    cta: "Calculate Fiverr Payout",
    id: "tool-card-fiverr",
  },
  {
    href: "/usd-to-pkr-calculator",
    badge: "Currency",
    badgeColor: "bg-blue-50 text-blue-800 border-blue-200",
    fee: "9 Currencies",
    title: "Multi-Currency Converter",
    subtitle: "Convert foreign earnings with your real bank transfer rate, not inflated mid-market rates.",
    features: [
      "Supports PKR, INR, PHP, EUR, GBP, CAD, AUD",
      "Daily, weekly, monthly & yearly projections",
      "Customizable bank exchange rate",
    ],
    cta: "Convert Freelance Income",
    id: "tool-card-usd-pkr",
  },
  {
    href: "/invoice-generator",
    badge: "New",
    badgeColor: "bg-orange-50 text-orange-800 border-orange-200",
    fee: "Free / Private",
    title: "Invoice Generator",
    subtitle: "Create professional, branded PDF invoices directly in your browser. All data stays local.",
    features: [
      "Auto-save drafts to local storage",
      "Supports 6 major currencies & tax/discounts",
      "Clean, printer-friendly PDF export",
    ],
    cta: "Generate Invoice",
    id: "tool-card-invoice",
  },
  {
    href: "/time-card-calculator",
    badge: "Time Card",
    badgeColor: "bg-emerald-50 text-emerald-800 border-emerald-200",
    fee: "Hours & Overtime",
    title: "Time Card Calculator",
    subtitle: "Track work hours, breaks, and overtime. Export timesheets as PDF/CSV.",
    features: [
      "Multiple work sessions & overnight shifts",
      "Daily overtime & custom multipliers",
      "PDF & CSV timesheet export",
    ],
    cta: "Calculate Time Card",
    id: "tool-card-time-card",
  },
];

const TAX_TOOLS = [
  {
    href: "/pakistan-freelancer-tax",
    badge: "🇵🇰 Pakistan",
    badgeColor: "bg-teal-50 text-teal-800 border-teal-200",
    fee: "Tax Year 2027 • S. 154A",
    title: "Pakistan Freelancer Tax Calculator",
    subtitle: "Official export withholding tax for IT services and freelance remittances.",
    features: [
      "0.25% PSEB registered IT export rate",
      "1.00% Non-registered freelance services rate",
      "Updated for current Tax Year 2027 rules",
    ],
    cta: "Calculate Pakistan Tax",
    id: "tool-card-tax",
  },
];

const FEATURED_GUIDES = [
  {
    href: "/guides/upwork-fees-explained",
    badge: "Upwork Guide",
    badgeColor: "bg-emerald-50 text-emerald-800 border-emerald-200",
    title: "How Much Does Upwork Take? Complete Fee Guide (2026)",
    desc: "A detailed breakdown of Upwork's 0%–15% service fee, Direct Contracts (0%), bonuses, and worked payout examples.",
    readTime: "7 min read",
  },
  {
    href: "/guides/fiverr-fees-explained",
    badge: "Fiverr Guide",
    badgeColor: "bg-blue-50 text-blue-800 border-blue-200",
    title: "Fiverr Fees Explained: What Fiverr Takes from Earnings",
    desc: "Fiverr charges a flat 20% on all earnings including gig extras and tips. Learn formulas to reverse-calculate your pricing.",
    readTime: "6 min read",
  },
  {
    href: "/guides/freelancer-currency-conversion",
    badge: "Currency Guide",
    badgeColor: "bg-amber-50 text-amber-800 border-amber-200",
    title: "Currency Conversion: Why You Get Less Than Google Rates",
    desc: "Why USD earnings shrink 3%–7% during bank conversion and how freelancers keep more of their international payments.",
    readTime: "8 min read",
  },
];

export default function HomePage() {
  const homeJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "FreelanceCalc",
        description:
          "Simple, transparent take-home pay calculators for freelancers on Upwork, Fiverr, and global clients.",
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "FreelanceCalc",
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/icon-512.png`,
        },
      },
    ],
  };

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />

      {/* Hero Section */}
      <section className="mb-10 text-center sm:text-left">
        <div className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white px-3 py-1 text-xs font-medium text-stone-700 shadow-xs">
          <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
          <span>100% Free • Updated 2026 Platform Rules</span>
        </div>

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
          Know your real freelance earnings.
        </h1>
        <p className="mt-2.5 max-w-2xl text-base text-stone-600 sm:text-lg leading-relaxed">
          See exactly how much hits your bank account after platform commissions, withdrawal fees, exchange rates, and taxes. <Link href="/guides" className="text-emerald-700 font-semibold hover:text-emerald-800 transition-colors">Browse all guides</Link> to learn the complete breakdown for each platform.
        </p>

        {/* Feature Badges */}
        <div className="mt-5 flex flex-wrap items-center justify-center sm:justify-start gap-2.5 text-xs text-stone-700 font-medium">
          <span className="inline-flex items-center gap-1.5 rounded-md bg-stone-100 px-2.5 py-1">
            ✓ Upwork 0%–15% Rules
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-md bg-stone-100 px-2.5 py-1">
            ✓ Fiverr 20% Breakdown
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-md bg-stone-100 px-2.5 py-1">
            ✓ 9 Global Currencies
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-md bg-stone-100 px-2.5 py-1">
            ✓ Zero Sign-Up Required
          </span>
        </div>
      </section>

      {/* Main Platform Calculators */}
      <section className="mb-12" aria-labelledby="platform-tools-heading">
        <div className="mb-4 flex items-center justify-between border-b border-stone-200/80 pb-2.5">
          <h2
            id="platform-tools-heading"
            className="text-sm font-semibold uppercase tracking-wider text-stone-600"
          >
            Platform Calculators
          </h2>
          <span className="text-xs text-stone-500">Instant results</span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PLATFORM_TOOLS.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              id={tool.id}
              className="group flex flex-col justify-between rounded-xl border border-stone-200/90 bg-white p-5 shadow-xs transition-all hover:border-stone-400 hover:shadow-md"
            >
              <div>
                {/* Header tags */}
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded-md border px-2 py-0.5 text-xs font-semibold ${tool.badgeColor}`}
                  >
                    {tool.badge}
                  </span>
                  <span className="text-[11px] font-medium text-stone-500">
                    {tool.fee}
                  </span>
                </div>

                {/* Title & Short Subtitle */}
                <h3 className="mt-3 text-lg font-semibold text-stone-900 group-hover:text-emerald-800 transition-colors">
                  {tool.title}
                </h3>
                <p className="mt-1 text-xs text-stone-600 leading-relaxed">
                  {tool.subtitle}
                </p>

                {/* Scannable Micro-bullets */}
                <ul className="mt-3 space-y-1.5 border-t border-stone-100 pt-3 text-xs text-stone-700">
                  {tool.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-emerald-600 font-bold">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <div className="mt-5 pt-3 border-t border-stone-100">
                <span className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-stone-50 py-2 text-xs font-semibold text-stone-900 group-hover:bg-stone-900 group-hover:text-white transition-all">
                  <span>{tool.cta}</span>
                  <span className="transition-transform group-hover:translate-x-0.5">→</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Regional Tax Section */}
      <section className="mb-12" aria-labelledby="tax-tools-heading">
        <div className="mb-4 flex items-center justify-between border-b border-stone-200/80 pb-2.5">
          <h2
            id="tax-tools-heading"
            className="text-sm font-semibold uppercase tracking-wider text-stone-600"
          >
            Regional Tax Calculators
          </h2>
          <span className="text-xs text-stone-500">Official FBR Rules</span>
        </div>

        <div className="grid gap-4 sm:grid-cols-1">
          {TAX_TOOLS.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              id={tool.id}
              className="group flex flex-col sm:flex-row sm:items-center justify-between rounded-xl border border-stone-200/90 bg-white p-5 shadow-xs transition-all hover:border-stone-400 hover:shadow-md gap-4"
            >
              <div className="max-w-xl">
                <div className="flex items-center gap-2">
                  <span
                    className={`rounded-md border px-2 py-0.5 text-xs font-semibold ${tool.badgeColor}`}
                  >
                    {tool.badge}
                  </span>
                  <span className="text-xs font-medium text-stone-500">
                    {tool.fee}
                  </span>
                </div>
                <h3 className="mt-2 text-lg font-semibold text-stone-900 group-hover:text-teal-800 transition-colors">
                  {tool.title}
                </h3>
                <p className="mt-1 text-xs text-stone-600 leading-relaxed">
                  {tool.subtitle}
                </p>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-stone-700">
                  {tool.features.map((feature, i) => (
                    <span key={i} className="flex items-center gap-1">
                      <span className="text-teal-600 font-bold">✓</span>
                      <span>{feature}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="sm:self-center shrink-0">
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-stone-50 px-4 py-2.5 text-xs font-semibold text-stone-900 group-hover:bg-stone-900 group-hover:text-white transition-all">
                  <span>{tool.cta}</span>
                  <span className="transition-transform group-hover:translate-x-0.5">→</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Guides Section */}
      <section className="mb-12" aria-labelledby="featured-guides-heading">
        <div className="mb-4 flex items-center justify-between border-b border-stone-200/80 pb-2.5">
          <h2
            id="featured-guides-heading"
            className="text-sm font-semibold uppercase tracking-wider text-stone-600"
          >
            In-Depth Freelancer Guides
          </h2>
          <Link
            href="/guides"
            className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 transition-colors"
          >
            View all guides →
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {FEATURED_GUIDES.map((guide) => (
            <Link
              key={guide.href}
              href={guide.href}
              className="group flex flex-col justify-between rounded-xl border border-stone-200/90 bg-white p-4.5 shadow-xs transition-all hover:border-stone-400 hover:shadow-md"
            >
              <div>
                <span
                  className={`inline-block rounded-md border px-2 py-0.5 text-[10px] font-semibold mb-2.5 ${guide.badgeColor}`}
                >
                  {guide.badge}
                </span>
                <h3 className="text-sm font-semibold text-stone-900 group-hover:text-emerald-800 transition-colors leading-snug">
                  {guide.title}
                </h3>
                <p className="mt-2 text-xs text-stone-600 leading-relaxed">
                  {guide.desc}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-stone-100 pt-3 text-[11px] text-stone-500">
                <span>{guide.readTime}</span>
                <span className="font-semibold text-stone-900 group-hover:text-emerald-700 transition-colors flex items-center gap-1">
                  Read Guide <span>→</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* AdSense Leaderboard */}
      <AdBanner slotName="1234567890" className="mb-8" />

      {/* Verified Methodology & Rate Schedule Table */}
      <section className="rounded-xl border border-stone-200 bg-white p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-stone-100 pb-4">
          <div>
            <h2 className="text-base font-bold text-stone-900">
              Verified Platform Fee &amp; Tax Schedules
            </h2>
            <p className="text-xs text-stone-600 mt-0.5">
              Single source of truth methodology audited against official platform documentation.
            </p>
          </div>
          <span className="text-[11px] font-medium text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full self-start sm:self-auto">
            Audited for 2026/2027
          </span>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="border-b border-stone-200 bg-stone-50/70">
                <th className="py-2.5 px-3 font-semibold text-stone-900">Platform / Law</th>
                <th className="py-2.5 px-3 font-semibold text-stone-900">Rule &amp; Tier</th>
                <th className="py-2.5 px-3 font-semibold text-stone-900">Effective Rate</th>
                <th className="py-2.5 px-3 font-semibold text-stone-900">Official Source</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 text-stone-700">
              {PLATFORM_FEE_RATES.map((r) => (
                <tr key={r.id} className="hover:bg-stone-50/50">
                  <td className="py-2.5 px-3 font-medium text-stone-900">{r.platform}</td>
                  <td className="py-2.5 px-3">{r.name}</td>
                  <td className="py-2.5 px-3 font-bold text-stone-900">{r.rateDisplay}</td>
                  <td className="py-2.5 px-3">
                    <a
                      href={r.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-700 hover:underline"
                    >
                      {r.sourceName} ↗
                    </a>
                  </td>
                </tr>
              ))}
              {PAKISTAN_TAX_RATES.slice(0, 2).map((t) => (
                <tr key={t.id} className="hover:bg-stone-50/50">
                  <td className="py-2.5 px-3 font-medium text-stone-900">FBR Section 154A</td>
                  <td className="py-2.5 px-3">{t.status}</td>
                  <td className="py-2.5 px-3 font-bold text-teal-800">{t.rateDisplay}</td>
                  <td className="py-2.5 px-3">
                    <a
                      href={t.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-teal-700 hover:underline"
                    >
                      {t.sourceName} ↗
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
