import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "M&M Advisory — Automated Financial Reporting for Luxembourg",
  description:
    "M&M Advisory transforms raw PCN trial balance data into statutory Luxembourg GAAP accounts and management dashboards — in seconds, not days.",
  keywords: [
    "Luxembourg financial reporting",
    "PCN trial balance",
    "Luxembourg GAAP",
    "statutory accounts",
    "management dashboard",
    "fiduciaire",
    "RCS annual accounts",
    "M&M Advisory",
  ],
  authors: [{ name: "M&M Advisory S.à r.l." }],
  openGraph: {
    title: "M&M Advisory — Automated Financial Reporting for Luxembourg",
    description:
      "Transform raw PCN trial balance data into statutory Luxembourg GAAP accounts and management dashboards automatically.",
    url: "https://www.mm-advisory.lu",
    siteName: "M&M Advisory",
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "M&M Advisory — Automated Financial Reporting",
    description:
      "Statutory Luxembourg GAAP accounts from your trial balance — in seconds.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=DM+Sans:wght@300;400;500&family=DM+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body>{children}</body>
    </html>
  );
}
