import type { Metadata } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.freelancecalc.app";

export const metadata: Metadata = {
  title: "Free Invoice Generator — Create & Download PDF Invoices",
  description:
    "Create professional PDF invoices free in your browser. Custom logo, tax, discounts, partial payments, and multi-currency support. No sign-up.",
  keywords: [
    "invoice generator",
    "free invoice generator",
    "free invoice template",
    "freelance invoice generator",
    "PDF invoice creator",
    "online invoice maker",
    "freelance invoice",
    "professional invoice",
    "small business invoice",
    "consultant invoice",
  ].join(", "),
  alternates: {
    canonical: `${SITE_URL}/invoice-generator/`,
    languages: {
      en: `${SITE_URL}/invoice-generator/`,
      "x-default": `${SITE_URL}/invoice-generator/`,
    },
  },
  openGraph: {
    title: "Free Invoice Generator — Create & Download PDF Invoices",
    description:
      "Create professional PDF invoices free in your browser. Customizable branding, auto-calculated totals, partial payments, and local draft storage.",
    url: `${SITE_URL}/invoice-generator/`,
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "FreelanceCalc Free Invoice Generator",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Invoice Generator — Create & Download PDF Invoices",
    description:
      "Create and download print-ready PDF invoices free in your browser. Custom branding, tax, discounts, and multi-currency support.",
    images: ["/og-image.png"],
  },
};