import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "SUPR Financing Services | Debt Syndication & MSME Financing",
  description: "Specializing in CGTMSE Loans, Working Capital, Term Loans & Structured Debt Advisory across Banks, NBFCs & AIFs. Backed by 40+ years institutional leadership.",
  keywords: [
    "CGTMSE Loans",
    "MSME Finance India",
    "Debt Syndication",
    "Working Capital Term Loan",
    "SUPR Financing Services",
    "Gurugram Business Loans",
    "Stressed Asset Advisory",
    "Real Estate Project Funding"
  ],
  authors: [{ name: "SUPR Financing Services" }],
  openGraph: {
    title: "SUPR Financing Services - Arranging Debt for MSME Clients",
    description: "End-to-End Debt Syndication, CGTMSE Advisory & Corporate Capital Solutions.",
    url: "https://suprfinancing.in",
    siteName: "SUPR Financing Services",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link 
          href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Inter:wght@300;400;500;600;700&family=Manrope:wght@400;500;600;700;800&family=Cinzel:wght@600;700&display=swap" 
          rel="stylesheet" 
        />
      </head>
      <body className="min-h-screen flex flex-col font-sans bg-[#080F1E] text-[#F5F3EE] antialiased selection:bg-[#D6B46A] selection:text-[#080F1E]">
        <Header />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
