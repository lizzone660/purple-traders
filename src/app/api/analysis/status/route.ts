import { NextResponse } from "next/server";
import { ENGINE_MODULES, ENGINE_PROTOCOL } from "@/lib/analysis/engine-registry";
export const dynamic = "force-dynamic";
export async function GET() {
 const counts = ENGINE_MODULES.reduce<Record<string,number>>((a,m)=>{a[m.state]=(a[m.state]||0)+1;return a;},{});
 return NextResponse.json({project:"PURPLE TRADERS",overall:"FOUNDATION_IN_PROGRESS",signalMode:"NO_TRADE_ONLY",protocol:ENGINE_PROTOCOL,counts,modules:ENGINE_MODULES,checkedAt:new Date().toISOString(),note:"Implementation register only; not a claim of live connectivity or trading performance."},{headers:{"Cache-Control":"no-store"}});
}