import { NextResponse } from "next/server";
export const dynamic = "force-dynamic";
export async function GET() {
  const sourceUrl = "https://www.federalreserve.gov/newsevents.htm";
  try {
    const response = await fetch(sourceUrl, { cache: "no-store", signal: AbortSignal.timeout(12000), headers: { "User-Agent": "Mozilla/5.0 PurpleTraders economic-calendar research", Accept: "text/html" } });
    if (!response.ok) throw new Error("Federal Reserve calendar HTTP " + response.status);
    const html = await response.text();
    return NextResponse.json({ status: "SOURCE_RETRIEVED", provider: "Federal Reserve Board News & Events", sourceUrl, retrievedAt: new Date().toISOString(), contentType: "text/html", html, signalsEnabled: false, note: "Official page content is returned for downstream parsing. Calendar event times must be parsed, timezone-normalized and cross-checked before use; this is not a structured event API." }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) { return NextResponse.json({ status: "DISCONNECTED", provider: "Federal Reserve Board News & Events", sourceUrl, error: error instanceof Error ? error.message : "Request failed", signalsEnabled: false }, { status: 503 }); }
}