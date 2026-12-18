import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "PURPLE QUANTUM | Autonomous Trading Intelligence", description: "Evidence-first AI trading intelligence and scalping monitor for XAUUSD, ETHUSD and BTCUSD." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
