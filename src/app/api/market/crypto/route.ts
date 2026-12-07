import { NextResponse } from "next/server";
export const dynamic = "force-dynamic";
const BASE = "https://data-api.binance.vision/api/v3";
const symbols:Record<string,string> = { BTCUSD:"BTCUSDT", ETHUSD:"ETHUSDT", BTCUSDT:"BTCUSDT", ETHUSDT:"ETHUSDT" };
const allowedIntervals = new Set(["1m","5m","15m","30m","1h","4h","1d","1w"]);
async function getJson(url:string) { const r=await fetch(url,{cache:"no-store",signal:AbortSignal.timeout(7000)}); if(!r.ok) throw new Error("Binance public market-data HTTP "+r.status); return r.json(); }
export async function GET(req:Request) {
 const {searchParams}=new URL(req.url); const requested=(searchParams.get("symbol")||"BTCUSD").toUpperCase(); const symbol=symbols[requested]; const interval=searchParams.get("interval")||"1m";
 if(!symbol) return NextResponse.json({status:"REJECTED",error:"Only BTCUSD and ETHUSD are supported by this adapter."},{status:400});
 if(!allowedIntervals.has(interval)) return NextResponse.json({status:"REJECTED",error:"Unsupported interval."},{status:400});
 try {
  const [book,ticker,klines]=await Promise.all([getJson(`${BASE}/ticker/bookTicker?symbol=${symbol}`),getJson(`${BASE}/ticker/24hr?symbol=${symbol}`),getJson(`${BASE}/klines?symbol=${symbol}&interval=${interval}&limit=300`)]);
  const received=Date.now();
  return NextResponse.json({status:"VENUE_SNAPSHOT",provider:"Binance Spot",venue:"Binance Spot",requestedSymbol:requested,providerSymbol:symbol,quoteCurrency:"USDT",bid:Number(book.bidPrice),ask:Number(book.askPrice),bidSize:Number(book.bidQty),askSize:Number(book.askQty),spread:Number(book.askPrice)-Number(book.bidPrice),last:Number(ticker.lastPrice),receivedAt:new Date(received).toISOString(),providerTimestamp:null,latencyMs:null,volumeSemantics:"Binance venue-specific base-asset volume; not consolidated global volume",change24h:Number(ticker.priceChangePercent),streaming:false,candles:klines.map((k:any)=>({time:Math.floor(Number(k[0])/1000),open:Number(k[1]),high:Number(k[2]),low:Number(k[3]),close:Number(k[4]),volume:Number(k[5]),closed:received>=Number(k[6])+1,source:"Binance Spot"})),signalsEnabled:false,warning:"REST venue snapshot only; not a broker-executable USD quote or continuous tick stream."},{headers:{"Cache-Control":"no-store"}});
 } catch(e) { return NextResponse.json({status:"DISCONNECTED",provider:"Binance Spot",requestedSymbol:requested,error:e instanceof Error?e.message:"Market data unavailable",signalsEnabled:false,checkedAt:new Date().toISOString()},{status:503,headers:{"Cache-Control":"no-store"}}); }
}