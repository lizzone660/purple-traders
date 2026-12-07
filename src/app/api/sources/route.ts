import { NextResponse } from "next/server";
import { PUBLIC_SOURCES } from "@/lib/public-sources";
export const dynamic = "force-dynamic";
export async function GET() {
 return NextResponse.json({project:"PURPLE TRADERS",status:"PARTIAL_INTEGRATION",sources:PUBLIC_SOURCES.map(s=>({...s,credentialsRequired:s.access!=="public-no-key",configured:s.access==="public-no-key" ? "NOT_APPLICABLE" : Boolean(process.env[s.id.toUpperCase().replace(/-/g,"_")+"_API_KEY"]||process.env[s.id.toUpperCase().replace(/-/g,"_")+"_API_TOKEN"]),connectionState:"NOT_CHECKED"})),security:"Provider credentials must remain server-side.",note:"Configured credentials and successful live connectivity are separate checks. This registry never implies a live connection."},{headers:{"Cache-Control":"no-store"}});
}