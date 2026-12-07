import { NextResponse } from "next/server";
export const dynamic = "force-dynamic";
export async function GET() {
 const url="https://api.fiscaldata.treasury.gov/services/api/fiscal_service/v2/accounting/od/avg_interest_rates?sort=-record_date&page[size]=10&format=json";
 try { const r=await fetch(url,{cache:"no-store",signal:AbortSignal.timeout(9000)}); if(!r.ok) throw new Error("Treasury API HTTP "+r.status); const data=await r.json(); return NextResponse.json({status:"LIVE",source:"US Treasury Fiscal Data",sourceUrl:url,retrievedAt:new Date().toISOString(),data},{headers:{"Cache-Control":"no-store"}}); }
 catch(e) { return NextResponse.json({status:"DISCONNECTED",source:"US Treasury Fiscal Data",error:e instanceof Error?e.message:"Source unavailable",signalsEnabled:false},{status:503}); }
}
