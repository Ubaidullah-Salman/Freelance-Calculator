import type { Metadata } from "next";
import Link from "next/link";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.freelancecalc.app";

export const metadata: Metadata = {
  title: "Disclaimer — Financial, Tax & Platform Estimates",
  description:
    "Official disclaimer for FreelanceCalc. Learn about informational calculator limits, external links, affiliate disclosures, and platform independence.",
  alternates: {
    canonical: `${SITE_URL}/disclaimer/`,
    languages: {
      en: `${SITE_URL}/disclaimer/`,
      "x-default": `${SITE_URL}/disclaimer/`,
    },
  },
  openGraph: {
    title: "Disclaimer — Financial, Tax & Platform Estimates",
    description:
      "Official disclaimer for FreelanceCalc. Learn about informational calculator limits, external links, affiliate disclosures, and platform independence.",
    url: `${SITE_URL}/disclaimer/`,
    type: "website",
  },
};

export default function DisclaimerPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Disclaimer", item: `${SITE_URL}/disclaimer/` },
    ],
  };

  return (
    <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <header className="mb-8 border-b border-stone-200/80 pb-6">
        <p className="text-xs font-medium uppercase tracking-wider text-stone-500 mb-2">
          Legal &amp; Disclosures
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
          Disclaimer
        </h1>
        <p className="mt-2 text-xs text-stone-500">
          Last updated: November 2026
        </p>
      </header>

      <div className="space-y-6 text-sm leading-relaxed text-stone-700">
        <section>
          <h2 className="text-base font-bold text-stone-900 mb-2">1. General Information Only</h2>
          <p>
            All information, calculators, time card utilities, invoice templates, and guides published on{" "}
            <strong>FreelanceCalc</strong> (
            <a href="https://www.freelancecalc.app/" className="text-emerald-700 underline">
              https://www.freelancecalc.app/
            </a>
            ) are provided in good faith for general informational and educational planning purposes only. We make no representation or warranty of any kind, express or implied, regarding the accuracy, adequacy, validity, reliability, or completeness of any calculation or content on the site.
          </p>
        </section>

        <section className="rounded-xl border border-amber-200/80 bg-amber-50/50 p-5">
          <h2 className="text-base font-bold text-stone-900 mb-2">2. Not Financial, Tax, or Legal Advice</h2>
          <p className="text-stone-700">
            FreelanceCalc is not a licensed accounting firm, tax advisory service, financial institution, or law firm. Results from our Upwork, Fiverr, currency conversion, time card, invoice, and Pakistan FBR Section 154A tax calculators are estimates only. Platform fee tiers, bank telegraphic transfer (TT) exchange rates, and statutory tax regulations change periodically. Always verify active rates directly inside your platform dashboard, bank portal, or with a qualified CPA, Chartered Accountant, or tax professional before making financial or tax filing decisions.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-stone-900 mb-2">3. Platform Independence</h2>
          <p>
            FreelanceCalc is an independent utility and is not affiliated with, endorsed by, sponsored by, or officially connected with Upwork Global Inc., Fiverr International Ltd., Payoneer Inc., Wise Payments Limited, the Federal Board of Revenue (FBR) Pakistan, or the Pakistan Software Export Board (PSEB). All product names, trademarks, and registered trademarks are the property of their respective owners.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-stone-900 mb-2">4. External Links &amp; Affiliate Disclosure</h2>
          <p>
            Our website may contain links to third-party websites, official documentation, or partner services (such as Payoneer or Wise). We do not monitor or guarantee the accuracy or privacy practices of external websites. Some outbound links may be affiliate or referral links, meaning FreelanceCalc may earn a small commission if you sign up through them at no extra cost to you. Sponsored or affiliate recommendations never alter our neutral calculator math.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-stone-900 mb-2">5. Advertising &amp; Google AdSense</h2>
          <p>
            FreelanceCalc displays third-party advertisements served by Google AdSense to keep our calculators and PDF export tools 100% free without requiring user registration. Advertisements are clearly labeled and separated from calculator inputs and results. For details on advertising cookies and opt-out choices, please review our{" "}
            <Link href="/privacy-policy/" className="text-emerald-700 underline">
              Privacy Policy
            </Link>
            .
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-stone-900 mb-2">6. Contact</h2>
          <p>
            If you have any questions about this Disclaimer or spot an outdated platform fee or tax rate, please contact us at{" "}
            <a href="mailto:support@freelancecalc.app" className="text-emerald-700 underline">
              support@freelancecalc.app
            </a>{" "}
            or visit our{" "}
            <Link href="/contact/" className="text-emerald-700 underline">
              Contact Us
            </Link>{" "}
            page.
          </p>
        </section>

        <div className="mt-8 border-t border-stone-200 pt-6 flex flex-wrap gap-4 text-xs font-semibold">
          <Link href="/" className="text-emerald-700 hover:text-emerald-900 transition-colors">
            ← Return to FreelanceCalc Home
          </Link>
          <Link href="/terms/" className="text-stone-600 hover:text-stone-900 transition-colors">
            Terms &amp; Conditions
          </Link>
          <Link href="/privacy-policy/" className="text-stone-600 hover:text-stone-900 transition-colors">
            Privacy Policy
          </Link>
        </div>
      </div>
    </main>
  );
}
