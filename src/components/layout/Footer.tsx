import Link from "next/link";

const TOOL_LINKS = [
  { href: "/pakistan-freelancer-take-home/", label: "Pakistan Take-Home" },
  { href: "/upwork-fee-calculator/", label: "Upwork Fees" },
  { href: "/fiverr-fee-calculator/", label: "Fiverr Fees" },
  { href: "/usd-to-pkr-calculator/", label: "Currency Converter" },
  { href: "/pakistan-freelancer-tax/", label: "Pakistan Tax" },
  { href: "/time-card-calculator/", label: "Time Card Calculator" },
  { href: "/invoice-generator/", label: "Invoice Generator" },
];

const GUIDE_LINKS = [
  { href: "/guides/", label: "All Guides" },
  { href: "/guides/freelance-invoice-template/", label: "Invoice Template Guide" },
  { href: "/guides/how-to-track-freelance-hours/", label: "Track Freelance Hours" },
  { href: "/guides/upwork-fees-explained/", label: "Upwork Fee Guide" },
  { href: "/guides/fiverr-fees-explained/", label: "Fiverr Fees Explained" },
  { href: "/guides/freelancer-currency-conversion/", label: "Currency Conversion" },
];

const LEGAL_LINKS = [
  { href: "/about/", label: "About Us" },
  { href: "/contact/", label: "Contact Us" },
  { href: "/privacy-policy/", label: "Privacy Policy" },
  { href: "/terms/", label: "Terms of Service" },
  { href: "/disclaimer/", label: "Disclaimer" },
];

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-stone-200/80 bg-white py-10 text-xs text-stone-600">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-stone-900 text-sm">
                Freelance<span className="text-emerald-700">Calc</span>.app
              </span>
              <span className="text-stone-300">•</span>
              <span className="text-stone-500 font-medium">Free Financial Utilities</span>
            </div>
            <p className="mt-1.5 max-w-xs text-[11px] text-stone-500 leading-relaxed">
              Transparent, private fee and tax calculators for remote freelancers and international contractors.
            </p>
            <div className="mt-3 flex items-center gap-3 text-stone-500">
              <a
                href="https://x.com/freelancecalc"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-stone-700 transition-colors"
                aria-label="X (Twitter)"
              >
                <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/company/freelancecalc"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-stone-700 transition-colors"
                aria-label="LinkedIn"
              >
                <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
              <a
                href="https://github.com/freelancecalc"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-stone-700 transition-colors"
                aria-label="GitHub"
              >
                <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
              </a>
            </div>
          </div>

          <div className="flex flex-wrap gap-8 sm:gap-12">
            <div>
              <p className="font-semibold text-stone-900 text-[11px] uppercase tracking-wider mb-2.5">
                Calculators
              </p>
              <ul className="space-y-1.5">
                {TOOL_LINKS.map(({ href, label }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="text-stone-600 transition-colors hover:text-stone-950"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-semibold text-stone-900 text-[11px] uppercase tracking-wider mb-2.5">
                Guides
              </p>
              <ul className="space-y-1.5">
                {GUIDE_LINKS.map(({ href, label }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="text-stone-600 transition-colors hover:text-stone-950"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-semibold text-stone-900 text-[11px] uppercase tracking-wider mb-2.5">
                Company & Legal
              </p>
              <ul className="space-y-1.5">
                {LEGAL_LINKS.map(({ href, label }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="text-stone-600 transition-colors hover:text-stone-950"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-stone-100 pt-5 text-center sm:text-left text-[11px] leading-relaxed text-stone-600">
          FreelanceCalc provides independent estimates for planning purposes only. Not affiliated with, endorsed by, or sponsored by Upwork, Fiverr, or FBR Pakistan. Official rates should always be verified on each platform.{" "}
          <Link href="/disclaimer/" className="underline hover:text-stone-900">Full Disclaimer</Link>
          {" · "}
          <Link href="/privacy-policy/" className="underline hover:text-stone-900">Privacy Policy</Link>
          {" · "}
          <Link href="/terms/" className="underline hover:text-stone-900">Terms</Link>
        </div>
      </div>
    </footer>
  );
}
