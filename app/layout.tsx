import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

export const metadata: Metadata = {
  title: "Axiom Flow — Stop Losing $17K a Month to Missed Calls and Routing Waste",
  description:
    "We plug the 3 revenue leaks killing HVAC businesses: missed calls, routing waste, and unpaid invoices. 4-tech shops recover $17K–$23K/month. Book a free audit call.",
  openGraph: {
    title: "Axiom Flow — HVAC Revenue Recovery",
    description:
      "Stop losing $17,000/month to missed calls, routing waste, and unpaid invoices. Book your free audit call.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
