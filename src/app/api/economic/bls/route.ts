import { NextResponse } from "next/server";
export const dynamic = "force-dynamic";
export async function POST(req: Request) {
  let body: { seriesIds?: string[]; startYear?: string; endYear?: string };
  try { body = await req.json(); } catch { return NextResponse.json({ status: "REJECTED", error: "Expected JSON request body." }, { status: 400 }); }
  const seriesIds = (body.seriesIds || ["CUSR0000SA0", "LNS14000000"]).slice(0, 20);
  const startYear = body.startYear || String(new Date().getUTCFullYear() - 5);
  const endYear = body.endYear || String(new Date().getUTCFullYear());
  if (!seriesIds.length || seriesIds.some(id => !/^[A-Z0-9]{2,30}$/.test(id)) || !/^\d{4}$/.test(startYear) || !/^\d{4}$/.test(endYear) || Number(startYear) > Number(endYear)) return NextResponse.json({ status: "REJECTED", error: "Invalid BLS series IDs or year range." }, { status: 400 });
  const key = process.env.BLS_API_KEY;
  try {
    const response = await fetch("https://api.bls.gov/publicAPI/v2/timeseries/data/", { method: "POST", cache: "no-store", signal: AbortSignal.timeout(15000), headers: { "Content-Type": "application/json" }, body: JSON.stringify({ seriesid: seriesIds, startyear: startYear, endyear: endYear, ...(key ? { registrationkey: key } : {}) }) });
    if (!response.ok) throw new Error("BLS HTTP " + response.status);
    const payload = await response.json();
    return NextResponse.json({ status: payload.status === "REQUEST_SUCCEEDED" ? "CONNECTED" : "PROVIDER_ERROR", provider: "US BLS Public API v2", receivedAt: new Date().toISOString(), data: payload.Results?.series || [], messages: payload.message || [], signalsEnabled: false, note: "BLS public API quotas apply; registration key is optional for basic access and improves quota." }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) { return NextResponse.json({ status: "DISCONNECTED", provider: "BLS", error: error instanceof Error ? error.message : "Request failed", signalsEnabled: false }, { status: 503 }); }
}