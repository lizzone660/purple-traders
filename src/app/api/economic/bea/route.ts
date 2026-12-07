import { NextResponse } from "next/server";
export const dynamic = "force-dynamic";
export async function GET(req: Request) {
  const key = process.env.BEA_API_KEY;
  if (!key) return NextResponse.json({ status: "NOT_CONFIGURED", provider: "BEA", requiresSecret: "BEA_API_KEY", data: null, signalsEnabled: false }, { status: 503, headers: { "Cache-Control": "no-store" } });
  const { searchParams } = new URL(req.url);
  const dataset = searchParams.get("dataset") || "NIPA";
  const table = searchParams.get("table") || "T10101";
  const year = searchParams.get("year") || "X";
  if (!/^[A-Z0-9_ -]{2,30}$/.test(dataset) || !/^[A-Z0-9]{2,20}$/.test(table) || !/^(X|\d{4})$/.test(year)) return NextResponse.json({ status: "REJECTED", error: "Invalid BEA dataset, table or year." }, { status: 400 });
  const url = new URL("https://apps.bea.gov/api/data/");
  Object.entries({ UserID: key, method: "GetData", datasetname: dataset, TableName: table, Year: year, ResultFormat: "JSON" }).forEach(([k,v]) => url.searchParams.set(k,v));
  try {
    const response = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(15000) });
    if (!response.ok) throw new Error("BEA HTTP " + response.status);
    const payload = await response.json();
    const result = payload.BEAAPI?.Results;
    if (result?.Error) throw new Error(result.Error.APIErrorDescription || "BEA API error");
    return NextResponse.json({ status: "CONNECTED", provider: "US BEA API", dataset, table, year, receivedAt: new Date().toISOString(), data: result?.Data || [], metadata: result?.月 || null, signalsEnabled: false, note: "Official macroeconomic statistics, not real-time market prices." }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) { return NextResponse.json({ status: "DISCONNECTED", provider: "BEA", error: error instanceof Error ? error.message : "Request failed", signalsEnabled: false }, { status: 503 }); }
}