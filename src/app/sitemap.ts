import type { MetadataRoute } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.freelancecalc.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const contentUpdated = new Date("2026-11-30T00:00:00Z");
  const legalUpdated = new Date("2026-11-30T00:00:00Z");

  return [
    {
      url: `${SITE_URL}/`,
      lastModified: contentUpdated,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/pakistan-freelancer-take-home/`,
      lastModified: contentUpdated,
      changeFrequency: "weekly",
      priority: 0.98,
    },
    {
      url: `${SITE_URL}/upwork-to-payoneer-pkr/`,
      lastModified: contentUpdated,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/fiverr-to-bank-pkr/`,
      lastModified: contentUpdated,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/payoneer-withdrawal-fees-pakistan/`,
      lastModified: contentUpdated,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/invoice-generator/`,
      lastModified: contentUpdated,
      changeFrequency: "weekly",
      priority: 0.75,
    },
    {
      url: `${SITE_URL}/time-card-calculator/`,
      lastModified: contentUpdated,
      changeFrequency: "weekly",
      priority: 0.75,
    },
    {
      url: `${SITE_URL}/upwork-fee-calculator/`,
      lastModified: contentUpdated,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/fiverr-fee-calculator/`,
      lastModified: contentUpdated,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/usd-to-pkr-calculator/`,
      lastModified: contentUpdated,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/pakistan-freelancer-tax/`,
      lastModified: contentUpdated,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/guides/`,
      lastModified: contentUpdated,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/guides/freelance-invoice-template/`,
      lastModified: contentUpdated,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/guides/how-to-track-freelance-hours/`,
      lastModified: contentUpdated,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/guides/upwork-fees-explained/`,
      lastModified: contentUpdated,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/guides/fiverr-fees-explained/`,
      lastModified: contentUpdated,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/guides/freelancer-currency-conversion/`,
      lastModified: contentUpdated,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/about/`,
      lastModified: legalUpdated,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: `${SITE_URL}/contact/`,
      lastModified: legalUpdated,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: `${SITE_URL}/privacy-policy/`,
      lastModified: legalUpdated,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/terms/`,
      lastModified: legalUpdated,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/disclaimer/`,
      lastModified: legalUpdated,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
