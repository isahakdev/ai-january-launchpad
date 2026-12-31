import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "AI January Launchpad — Deadline Countdown & Migration Planner | এআই জানুয়ারি লঞ্চপ্যাড",
  description: "January 2027 AI model deadlines, price changes and shutdowns with a migration planner, plus 31 December 2026 AI stories with sources. English and Bengali.",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body>{children}</body></html>);
}
