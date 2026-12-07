import { NextResponse } from "next/server";
export const dynamic = "force-dynamic";
export async function GET() {
  const url = "https://www.federalreserve.gov/feeds/press_all.xml";
  try {
    const response = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(10000), headers: { Accept: "application/rss+xml, application/xml, text/xml" } });
    if (!response.ok) throw new Error("Federal Reserve RSS HTTP " + response.status);
    const xml = await response.text();
    return NextResponse.json({ status: "CONNECTED", provider: "Federal Reserve official RSS", receivedAt: new Date().toISOString(), contentType: "application/rss+xml", xml, signalsEnabled: false, note: "Official press-release feed. The Federal Reserve calendar is a separate schedule and must not be inferred from this RSS feed." }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) { return NextResponse.json({ status: "DISCONNECTED", provider: "Federal Reserve RSS", error: error instanceof Error ? error.message : "Request failed", signalsEnabled: false }, { status: 503 }); }
}