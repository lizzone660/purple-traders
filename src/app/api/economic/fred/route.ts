import { NextResponse } from "next/server";
export const dynamic = "force-dynamic";
export async function GET(req:Request) {
 const key=process.env.FRED_API_KEY;
 if(!key) return NextResponse.json({status:"NOT_CONFIGURED",source:"FRED/ALFRED",requiredSecret:"FRED_API_KEY",signalsEnabled:false},{status:503});
 const {searchParams}=new URL(req.url); const series=searchParams.get("series_id")||"DGS10";
 if(!/^[A-Z0-9_]{1,30}$/.test(series)) return NextResponse.json({error:"Invalid series_id"},{status:400});
 const url=new URL("https://api.stlouisfed.org/fred/series/observations"); url.searchParams.set("series_id",series); url.searchParams.set("api_key",key); url.searchParams.set("file_type","json"); url.searchParams.set("sort_order","desc"); url.searchParams.set("limit","100");
 try { const r=await fetch(url,{cache:"no-store",signal:AbortSignal.timeout(9000)}); if(!r.ok) throw new Error("FRED API HTTP "+r.status); const data=await r.json(); return NextResponse.json({status:"LIVE",source:"FRED",series,retrievedAt:new Date().toISOString(),observations:data.observations},{headers:{"Cache-Control":"no-store"}}); }
 catch(e) { return NextResponse.json({status:"DISCONNECTED",source:"FRED",error:e instanceof Error?e.message:"Source unavailable",signalsEnabled:false},{status:503}); }
}
