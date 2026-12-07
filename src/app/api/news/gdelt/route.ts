import { NextResponse } from "next/server";
export const dynamic = "force-dynamic";
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const query = searchParams.get("q") || '(gold OR XAUUSD OR Federal Reserve OR inflation OR US dollar)';
  const url = new URL("https://api.gdeltproject.org/api/v2/doc/doc");
  url.searchParams.set("query", query); url.searchParams.set("mode", "ArtList"); url.searchParams.set("format", "json");
  url.searchParams.set("maxrecords", String(Math.min(50, Math.max(1, Number(searchParams.get("limit") || 25)))));
  url.searchParams.set("sort", "DateDesc"); url.searchParams.set("timespan", searchParams.get("timespan") || "24h");
  try {
    const response = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(12000), headers: { "User-Agent": "PurpleTraders/1.0 news research" } });
    if (!response.ok) throw new Error("GDELT HTTP " + response.status);
    const payload = await response.json();
    return NextResponse.json({ status: "CONNECTED", provider: "GDELT DOC 2.0", query, receivedAt: new Date().toISOString(), articles: payload.articles || [], signalsEnabled: false, note: "News discovery only. Headlines are not verified economic releases; deduplicate and validate timestamps before sentiment use." }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) { return NextResponse.json({ status: "DISCONNECTED", provider: "GDELT DOC 2.0", error: error instanceof Error ? error.message : "Request failed", articles: [], signalsEnabled: false }, { status: 503 }); }
}