import { NextResponse } from "next/server";
export const dynamic = "force-dynamic";
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const flow = searchParams.get("flow") || "EXR"; const key = searchParams.get("key") || "D.USD.EUR.SP00.A";
  if (!/^[A-Z0-9_]+$/.test(flow) || !/^[A-Z0-9._-]+$/.test(key)) return NextResponse.json({ status: "REJECTED", error: "Invalid ECB dataflow or series key." }, { status: 400 });
  const url = new URL("https://data-api.ecb.europa.eu/service/data/" + flow + "/" + key);
  url.searchParams.set("format", "csvdata"); url.searchParams.set("lastNObservations", searchParams.get("last") || "30");
  try {
    const response = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(12000), headers: { Accept: "text/csv" } });
    if (!response.ok) throw new Error("ECB HTTP " + response.status);
    const csv = await response.text();
    return new NextResponse(JSON.stringify({ status: "CONNECTED", provider: "ECB Data Portal SDMX", flow, key, receivedAt: new Date().toISOString(), contentType: "text/csv", csv, signalsEnabled: false, note: "Statistical observations, not live executable quotes." }), { headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });
  } catch (error) { return NextResponse.json({ status: "DISCONNECTED", provider: "ECB", error: error instanceof Error ? error.message : "Request failed", signalsEnabled: false }, { status: 503 }); }
}