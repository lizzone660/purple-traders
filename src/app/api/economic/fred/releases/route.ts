import { NextResponse } from "next/server";
export const dynamic = "force-dynamic";
export async function GET(req: Request) {
  const key = process.env.FRED_API_KEY;
  if (!key) return NextResponse.json({ status: "NOT_CONFIGURED", provider: "FRED", requiresSecret: "FRED_API_KEY", events: [], signalsEnabled: false }, { status: 503, headers: { "Cache-Control": "no-store" } });
  const url = new URL("https://api.stlouisfed.org/fred/releases/dates");
  const { searchParams } = new URL(req.url);
  url.searchParams.set("api_key", key); url.searchParams.set("file_type", "json");
  url.searchParams.set("include_release_dates_with_no_data", "true");
  url.searchParams.set("sort_order", "asc");
  url.searchParams.set("limit", String(Math.min(1000, Math.max(1, Number(searchParams.get("limit") || 100)))));
  try {
    const response = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(10000) });
    if (!response.ok) throw new Error("FRED HTTP " + response.status);
    const data = await response.json();
    return NextResponse.json({ status: "CONNECTED", provider: "FRED", receivedAt: new Date().toISOString(), events: data.release_dates || [], signalsEnabled: false, note: "Official release dates; confirm actual publication time with the originating agency." }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) { return NextResponse.json({ status: "DISCONNECTED", provider: "FRED", error: error instanceof Error ? error.message : "Request failed", events: [], signalsEnabled: false }, { status: 503 }); }
}