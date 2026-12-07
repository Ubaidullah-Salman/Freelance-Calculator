import type { Metadata } from "next";
import Link from "next/link";
import PayoutPlanner from "@/components/calculators/PayoutPlanner";

const SITE_URL = "https://www.freelancecalc.app";

export const metadata: Metadata = {
  title: "Freelance Payout Planner — Estimate Net Income After Fees",
  description:
    "Estimate Upwork or Fiverr take-home pay after platform fees, withdrawal costs, exchange rates, and optional Pakistan export withholding.",
  alternates: {
    canonical: `${SITE_URL}/payout-planner`,
  },
  openGraph: {
    title: "Freelance Payout Planner — Estimate Net Income After Fees",
    description:
      "Combine platform fees, payment costs, your exchange rate, and optional Pakistan export withholding in one private estimate.",
    url: `${SITE_URL}/payout-planner`,
    type: "website",
  },
};

export default function PayoutPlannerPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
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
          Follow one project’s estimate from gross earnings through platform fees, known withdrawal costs, and your own exchange rate. Add an optional Pakistan export-withholding estimate when applicable.
        </p>
      </header>

      <PayoutPlanner />
    </main>
  );
}
