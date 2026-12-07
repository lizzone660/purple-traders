import { NextResponse } from "next/server";
import { PUBLIC_SOURCES } from "@/lib/public-sources";
export const dynamic = "force-dynamic";
export async function GET() {
 return NextResponse.json({project:"PURPLE TRADERS",status:"PARTIAL_INTEGRATION",sources:PUBLIC_SOURCES.map(s=>({...s,configured:s.id==="binance"||s.id==="marketapi" ? true : Boolean(process.env[s.id.toUpperCase()+"_API_KEY"]||process.env[s.id.toUpperCase()+"_API_TOKEN"]),liveConnection:"NOT_CHECKED"})),security:"Provider credentials must remain server-side.",note:"Listed public sources have different coverage, latency, licensing and API requirements. Listing does not imply a live connection."},{headers:{"Cache-Control":"no-store"}});
}
