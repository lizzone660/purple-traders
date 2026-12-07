import { NextResponse } from "next/server";
export const dynamic = "force-dynamic";
const BASE = "https://data-api.binance.vision/api/v3";
const allowed = new Set(["BTCUSDT","ETHUSDT"]);
async function getJson(url:string) { const r=await fetch(url,{cache:"no-store",signal:AbortSignal.timeout(7000)}); if(!r.ok) throw new Error("Binance public market-data HTTP "+r.status); return r.json(); }
export async function GET(req:Request) {
 const {searchParams}=new URL(req.url); const symbol=(searchParams.get("symbol")||"BTCUSDT").toUpperCase(); const interval=searchParams.get("interval")||"1m";
 if(!allowed.has(symbol)) return NextResponse.json({status:"rejected",error:"Only BTCUSDT and ETHUSDT are supported."},{status:400});
 if(!["1m","5m","15m","30m","1h","4h","1d","1w"].includes(interval)) return NextResponse.json({status:"rejected",error:"Unsupported interval."},{status:400});
 try {
  const [book,ticker,klines]=await Promise.all([
   getJson(`${BASE}/ticker/bookTicker?symbol=${symbol}`),
   getJson(`${BASE}/ticker/24hr?symbol=${symbol}`),
   getJson(`${BASE}/klines?symbol=${symbol}&interval=${interval}&limit=300`)
  ]);
  const now=Date.now();
  return NextResponse.json({status:"LIVE",provider:"Binance Spot",venue:symbol.endsWith("USDT")?"Binance spot / USDT":"Binance",symbol,bid:Number(book.bidPrice),ask:Number(book.askPrice),bidSize:Number(book.bidQty),askSize:Number(book.askQty),spread:Number(book.askPrice)-Number(book.bidPrice),last:Number(ticker.lastPrice),quoteTimestamp:new Date(now).toISOString(),receivedAt:new Date(now).toISOString(),latencyMs:null,volumeSemantics:"Binance venue-specific base-asset volume",change24h:Number(ticker.priceChangePercent),candles:klines.map((k:any)=>({time:Math.floor(Number(k[0])/1000),open:Number(k[1]),high:Number(k[2]),low:Number(k[3]),close:Number(k[4]),volume:Number(k[5]),closed:now>=Number(k[6])+1,source:"Binance Spot"}))},{headers:{"Cache-Control":"no-store"}});
 } catch(e) { return NextResponse.json({status:"DISCONNECTED",provider:"Binance Spot",symbol,error:e instanceof Error?e.message:"Market data unavailable",signalsEnabled:false,checkedAt:new Date().toISOString()},{status:503,headers:{"Cache-Control":"no-store"}}); }
}
