import { NextResponse } from "next/server";
export const dynamic = "force-dynamic";
export async function GET() {
  return NextResponse.json({
    status: "degraded",
    service: "purple-traders",
    marketData: { state: "DISCONNECTED", signalsEnabled: false },
    timestamp: new Date().toISOString(),
    reason: "No verified market-data provider configured."
  }, { status: 200, headers: { "Cache-Control": "no-store" } });
}
