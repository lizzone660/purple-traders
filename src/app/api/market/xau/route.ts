import { NextResponse } from "next/server";
export const dynamic = "force-dynamic";
export async function GET() {
 const url="https://api.marketapi.app/v1/free/prices/latest?symbols=XAUUSD";
 try {
  const r=await fetch(url,{cache:"no-store",signal:AbortSignal.timeout(7000)});
  if(!r.ok) throw new Error("MarketAPI free endpoint returned HTTP "+r.status);
  const payload=await r.json();
  return NextResponse.json({status:"SOURCE_RESPONSE_UNVERIFIED",provider:"MarketAPI free tier",symbol:"XAUUSD",data:payload,receivedAt:new Date().toISOString(),signalsEnabled:false,warning:"Free-tier prices are delayed and response schema/quote semantics must be validated before signal use."},{headers:{"Cache-Control":"no-store"}});
 } catch(e) {
  return NextResponse.json({status:"DISCONNECTED",provider:"MarketAPI free tier",symbol:"XAUUSD",signalsEnabled:false,error:e instanceof Error?e.message:"Gold data unavailable",checkedAt:new Date().toISOString()},{status:503,headers:{"Cache-Control":"no-store"}});
 }
}
