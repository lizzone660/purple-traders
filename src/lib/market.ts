export const INSTRUMENTS = ["XAUUSD", "ETHUSD", "BTCUSD"] as const;
export type Instrument = typeof INSTRUMENTS[number];
export const TIMEFRAMES = ["M1","M5","M15","M30","H1","H4","D1","W1"] as const;
export type Timeframe = typeof TIMEFRAMES[number];
export type FeedState = "DISCONNECTED" | "CONNECTING" | "LIVE" | "STALE";
export type Quote = { symbol: Instrument; bid: number; ask: number; timestamp: string; source: string };
export type Candle = { time: number; open: number; high: number; low: number; close: number; volume?: number };
export type Signal = { id: string; symbol: Instrument; side: "BUY"|"SELL"|"NO TRADE"; confidence: number|null; entry: number|null; stopLoss: number|null; takeProfit: number|null; reason: string; createdAt: string; valid: boolean };
export const initialFeedState: FeedState = "DISCONNECTED";
export function isQuoteFresh(timestamp: string, maxAgeMs = 5000, now = Date.now()) {
  const t = Date.parse(timestamp);
  return Number.isFinite(t) && now - t >= 0 && now - t <= maxAgeMs;
}
export function validateQuote(q: Quote): boolean {
  return INSTRUMENTS.includes(q.symbol) && Number.isFinite(q.bid) && Number.isFinite(q.ask) && q.bid > 0 && q.ask >= q.bid && Boolean(q.source) && Number.isFinite(Date.parse(q.timestamp));
}
export function spread(q: Quote): number { return q.ask - q.bid; }
export function safeSignal(symbol: Instrument, reason = "No verified live feed or validated setup."): Signal {
  return { id: "none", symbol, side: "NO TRADE", confidence: null, entry: null, stopLoss: null, takeProfit: null, reason, createdAt: new Date().toISOString(), valid: false };
}
export const ANALYSIS_MODULES = ["Market structure","Liquidity & SMC","40+ technical indicators","Price action","Multi-timeframe alignment","Microstructure","Volatility regime","News intelligence","Intermarket correlation","Quantitative models","Machine learning","Decision engine","85-pip feasibility","Risk management","Backtesting & validation","Chart intelligence","Alerts & monitoring","Data integrity"] as const;
