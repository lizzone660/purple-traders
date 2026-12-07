import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "PURPLE TRADERS | Market Intelligence", description: "Evidence-first market intelligence for XAUUSD, ETHUSD and BTCUSD." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
