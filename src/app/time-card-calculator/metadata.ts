import type { Metadata } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.freelancecalc.app";

export const metadata: Metadata = {
  title: "Free Time Card Calculator — Work Hours, Breaks & Overtime",
  description:
    "Calculate work hours, unpaid breaks, and overtime free. Export professional PDF or CSV timesheets for clients. 100% private in your browser.",
  keywords: [
    "time card calculator",
    "free time card calculator",
    "timesheet calculator",
    "work hours calculator",
    "weekly time card calculator",
    "biweekly time card calculator",
    "time card calculator with breaks",
    "time card calculator with lunch",
    "overtime calculator",
    "freelancer timesheet generator",
    "timesheet PDF export",
  ].join(", "),
  alternates: {
    canonical: `${SITE_URL}/time-card-calculator/`,
    languages: {
      en: `${SITE_URL}/time-card-calculator/`,
      "x-default": `${SITE_URL}/time-card-calculator/`,
    },
  },
  openGraph: {
    title: "Free Time Card Calculator — Work Hours, Breaks & Overtime",
    description:
      "Calculate weekly or biweekly work hours, unpaid breaks, and overtime. Download a free PDF or CSV timesheet with no sign-up required.",
    url: `${SITE_URL}/time-card-calculator/`,
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "FreelanceCalc Free Time Card Calculator",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Time Card Calculator — Work Hours, Breaks & Overtime",
    description:
      "Track work sessions, unpaid breaks, and overtime. Export clean PDF and CSV timesheets free in your browser.",
    images: ["/og-image.png"],
  },
};
