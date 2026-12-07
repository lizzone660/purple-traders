import { NextResponse } from "next/server";
export const dynamic = "force-dynamic";
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const country = (searchParams.get("country") || "USA").toUpperCase();
  const indicator = searchParams.get("indicator") || "NY.GDP.MKTP.CD";
  const start = searchParams.get("start") || "2015"; const end = searchParams.get("end") || String(new Date().getUTCFullYear());
  if (!/^[A-Z0-9]{2,3}$/.test(country) || !/^[A-Z0-9.]{2,32}$/.test(indicator) || !/^\d{4}$/.test(start) || !/^\d{4}$/.test(end)) return NextResponse.json({ status: "REJECTED", error: "Invalid country, indicator or year range." }, { status: 400 });
  const url = new URL("https://api.worldbank.org/v2/country/" + country + "/indicator/" + indicator);
  url.searchParams.set("format", "json"); url.searchParams.set("per_page", "100"); url.searchParams.set("date", start + ":" + end);
  try {
    const response = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(10000) });
    if (!response.ok) throw new Error("World Bank HTTP " + response.status);
    const payload = await response.json();
    return NextResponse.json({ status: "CONNECTED", provider: "World Bank Indicators", country, indicator, receivedAt: new Date().toISOString(), metadata: payload[0] || null, observations: payload[1] || [], signalsEnabled: false, note: "Low-frequency macro/development context, not a real-time market feed." }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) { return NextResponse.json({ status: "DISCONNECTED", provider: "World Bank", error: error instanceof Error ? error.message : "Request failed", observations: [], signalsEnabled: false }, { status: 503 }); }
}