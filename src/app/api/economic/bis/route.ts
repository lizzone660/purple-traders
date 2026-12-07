import { NextResponse } from "next/server";
export const dynamic = "force-dynamic";
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const flow = searchParams.get("flow") || "WS_CBPOL"; const key = searchParams.get("key") || "Q.US";
  if (!/^[A-Z0-9_]+$/.test(flow) || !/^[A-Z0-9._-]+$/.test(key)) return NextResponse.json({ status: "REJECTED", error: "Invalid BIS dataflow or key." }, { status: 400 });
  const url = "https://stats.bis.org/api/v1/data/" + encodeURIComponent(flow) + "/" + encodeURIComponent(key) + "/all";
  try {
    const response = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(12000), headers: { Accept: "application/vnd.sdmx.data+json" } });
    if (!response.ok) throw new Error("BIS HTTP " + response.status);
    const payload = await response.json();
    return NextResponse.json({ status: "CONNECTED", provider: "BIS SDMX API v1", flow, key, receivedAt: new Date().toISOString(), data: payload, signalsEnabled: false, note: "BIS statistical series; not real-time order flow or trading prices." }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) { return NextResponse.json({ status: "DISCONNECTED", provider: "BIS", error: error instanceof Error ? error.message : "Request failed", signalsEnabled: false }, { status: 503 }); }
}