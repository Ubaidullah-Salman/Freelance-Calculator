"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const CALCULATOR_LINKS = [
  {
    href: "/payout-planner",
    label: "Payout Planner",
    tag: "End-to-End",
    icon: (
      <svg className="h-4 w-4 text-purple-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 7h18M5 3v4m14-4v4M5 11h4m-4 4h4m-4 4h4m5-8h5m-5 4h5m-5 4h5" />
      </svg>
    ),
  },
  {
    href: "/upwork-fee-calculator",
    label: "Upwork",
    tag: "0%–15%",
    icon: (
      <svg className="h-4 w-4 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33" />
      </svg>
    ),
  },
  {
    href: "/fiverr-fee-calculator",
    label: "Fiverr",
    tag: "20% Flat",
    icon: (
      <svg className="h-4 w-4 text-green-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
        <circle cx="12" cy="12" r="9" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
  {
    href: "/usd-to-pkr-calculator",
    label: "Currency",
    tag: "Global",
    icon: (
      <svg className="h-4 w-4 text-blue-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
      </svg>
    ),
  },
  {
    href: "/pakistan-freelancer-tax",
    label: "Pakistan Tax",
    tag: "FBR 154A",
    icon: (
      <svg className="h-4 w-4 text-teal-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
];

const PRIMARY_NAV_LINKS = [
  {
    href: "/time-card-calculator",
    label: "Time Card",
    tag: "Track",
    icon: (
      <svg className="h-4 w-4 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    href: "/invoice-generator",
    label: "Invoices",
    tag: "Free",
    icon: (
      <svg className="h-4 w-4 text-orange-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    href: "/guides",
    label: "Guides",
    tag: "Learn",
    icon: (
      <svg className="h-4 w-4 text-purple-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
  },
];

const NAV_LINKS = [...CALCULATOR_LINKS, ...PRIMARY_NAV_LINKS];

export default function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [calculatorsOpen, setCalculatorsOpen] = useState(false);
  const dropdownRef = useRef<HTMLLIElement>(null);

  const isCalculatorActive = CALCULATOR_LINKS.some((item) => pathname === item.href);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setCalculatorsOpen(false);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setCalculatorsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/80 bg-white/95 backdrop-blur-md transition-all">
      <nav
        className="mx-auto flex max-w-5xl items-center justify-between px-4 py-2.5 sm:px-6"
        aria-label="Main navigation"
      >
        {/* Brand Logo */}
        <Link
          href="/"
          className="group flex items-center gap-2.5"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-stone-900 text-white shadow-xs transition-transform group-hover:scale-105">
            <svg
              aria-hidden="true"
              className="h-4.5 w-4.5 text-emerald-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.2}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect width="18" height="18" x="3" y="3" rx="3" />
              <line x1="8" x2="16" y1="8" y2="8" />
              <line x1="12" x2="16" y1="12" y2="12" />
              <line x1="8" x2="8.01" y1="12" y2="12" />
              <line x1="8" x2="8.01" y1="16" y2="16" />
              <line x1="12" x2="12.01" y1="16" y2="16" />
              <line x1="16" x2="16.01" y1="16" y2="16" />
            </svg>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-base font-bold tracking-tight text-stone-900">
              Freelance<span className="text-emerald-700">Calc</span>
            </span>
            <span className="rounded bg-stone-100 px-1.5 py-0.5 text-[10px] font-semibold text-stone-600 border border-stone-200/60">
              .app
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-1 lg:flex">
          <ul className="flex items-center gap-1 rounded-full bg-stone-100/80 p-1 border border-stone-200/60">
            <li ref={dropdownRef} className="relative">
              <button
                type="button"
                onClick={() => setCalculatorsOpen((open) => !open)}
                aria-expanded={calculatorsOpen}
                aria-haspopup="menu"
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                  isCalculatorActive
                    ? "bg-white text-stone-900 shadow-xs border border-stone-200/80 font-semibold"
                    : "text-stone-600 hover:text-stone-950 hover:bg-white/60"
                }`}
              >
                <span>Calculators</span>
                <svg
                  className={`h-3.5 w-3.5 transition-transform ${calculatorsOpen ? "rotate-180" : ""}`}
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>

              {calculatorsOpen && (
                <div
                  role="menu"
                  aria-label="Freelance calculators"
                  className="absolute left-0 top-full mt-2 w-64 rounded-xl border border-stone-200 bg-white p-1.5 shadow-lg z-50"
                >
                  {CALCULATOR_LINKS.map(({ href, label, tag, icon }) => {
                    const isActive = pathname === href;
                    return (
                      <Link
                        key={href}
                        href={href}
                        role="menuitem"
                        onClick={() => setCalculatorsOpen(false)}
                        className={`flex items-center justify-between rounded-lg px-3 py-2 text-xs transition-colors ${
                          isActive
                            ? "bg-emerald-50 text-emerald-900 font-semibold"
                            : "text-stone-700 hover:bg-stone-50 hover:text-stone-950"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          {icon}
                          <span>{label}</span>
                        </span>
                        <span className="rounded bg-stone-100 px-1.5 py-0.5 text-[10px] font-medium text-stone-600">
                          {tag}
                        </span>
                      </Link>
                    );
                  })}
                </div>
              )}
            </li>

            {PRIMARY_NAV_LINKS.map(({ href, label }) => {
              const isActive = pathname === href;
              return (
                <li key={href}>
                  <Link
                    href={href}
                    className={`inline-flex items-center rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
                      isActive
                        ? "bg-white text-stone-900 shadow-xs border border-stone-200/80 font-semibold"
                        : "text-stone-600 hover:text-stone-950 hover:bg-white/60"
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Intelligent Live Status Indicator */}
        <div className="hidden items-center gap-2 lg:flex">
          <div className="flex items-center gap-1.5 rounded-full border border-emerald-200/80 bg-emerald-50/70 px-2.5 py-1 text-[11px] font-medium text-emerald-800">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
            </span>
            <span>2026 Rules Active</span>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100 transition-colors focus:outline-none"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-stone-200 bg-white/95 px-4 pt-3 pb-4 lg:hidden shadow-lg backdrop-blur-md animate-in fade-in duration-150">
          <div className="mb-2 flex items-center justify-between px-1 text-[11px] font-medium text-stone-500 uppercase tracking-wider">
            <span>Tools &amp; Guides</span>
            <span className="text-emerald-700 font-semibold">100% Free</span>
          </div>
          <ul className="space-y-1.5">
            {NAV_LINKS.map(({ href, label, tag, icon }) => {
              const isActive = pathname === href;
              return (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm transition-all ${
                      isActive
                        ? "bg-stone-900 text-white font-medium shadow-xs"
                        : "bg-stone-50/80 text-stone-800 hover:bg-stone-100 border border-stone-100"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className={isActive ? "text-emerald-400" : ""}>{icon}</span>
                      <span className="font-medium">{label}</span>
                    </div>
                    <span
                      className={`text-[11px] font-semibold px-2 py-0.5 rounded ${
                        isActive
                          ? "bg-white/20 text-white"
                          : "bg-stone-200/70 text-stone-600"
                      }`}
                    >
                      {tag}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-3 pt-3 border-t border-stone-100">
            <p className="mb-2 px-1 text-[11px] font-medium text-stone-500 uppercase tracking-wider">Company & Legal</p>
            <ul className="space-y-1">
              {[
                { href: "/about", label: "About Us" },
                { href: "/contact", label: "Contact Us" },
                { href: "/privacy-policy", label: "Privacy Policy" },
                { href: "/terms", label: "Terms of Service" },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-3 py-2 text-sm text-stone-700 hover:text-stone-950 hover:bg-stone-50/80 rounded-lg transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-3 pt-3 border-t border-stone-100 flex items-center justify-between text-xs text-stone-500 px-1">
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
              <span>Live Fee Rules</span>
            </span>
            <span>No sign-up required</span>
          </div>
        </div>
      )}
    </header>
  );
}
