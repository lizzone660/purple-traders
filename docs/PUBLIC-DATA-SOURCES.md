# PURPLE TRADERS — Public data source register

This register distinguishes open endpoints, free-key services and plan-gated feeds. "Public" does not mean unlimited, tick-level, redistributable or suitable for execution.

| Source | Use | Access | Important limitation |
|---|---|---|---|
| Binance Spot | BTC/ETH venue bid/ask, trades, order book and OHLC | No API key for public market endpoints | Venue-specific USDT pairs, not global crypto composite |
| MarketAPI free | Delayed XAUUSD quote discovery | No key on documented free endpoint | Delayed; not an execution-grade feed |
| Twelve Data | XAU/USD, commodities, FX and crypto REST/WebSocket | API key and plan entitlements | Streaming and quotas depend on plan |
| CoinGecko | Aggregated crypto prices and history | Demo/free key | Not broker bid/ask; WebSocket plan-dependent |
| FRED/ALFRED | US macro, releases and point-in-time vintages | API key | Store vintage/release time to prevent look-ahead |
| BLS | CPI, PPI, jobs and unemployment | Public API, limits apply | Preserve original release timestamps |
| BEA | GDP, PCE, national accounts | Registered UserID | Not an intraday feed |
| US Treasury Fiscal Data | Treasury rates and macro series | No key for public endpoints | Dataset frequency varies |
| ECB Data Portal | Euro-area rates and statistics | Public API | Statistical rather than executable price stream |
| BIS | Global FX/OTC statistics | Public statistics | Not live dealer order flow |
| Official central-bank feeds | Policy statements and speeches | Public pages/RSS where offered | Per-source ingestion, timestamps and deduplication required |
| FRED release calendar | US release schedule | Public page | Not a complete global economic calendar |

## Implemented in this repository

- `GET /api/market/crypto?symbol=BTCUSDT&interval=1m`: Binance public REST snapshot and candles for BTC/ETH.
- `GET /api/market/xau`: fetches MarketAPI free-tier response for XAUUSD, but deliberately marks the payload unverified and disables signals.
- `GET /api/economic/treasury`: fetches recent US Treasury average interest-rate observations.
- `GET /api/economic/fred?series_id=DGS10`: FRED integration; requires server secret `FRED_API_KEY`.
- `GET /api/sources`: source registry and configuration status.

## Not yet connected

Twelve Data, CoinGecko, BLS, BEA, ECB, BIS and central-bank feeds are documented as integration candidates but are not represented as live connections. Configure credentials only in server-side deployment secrets. Never put keys in browser bundles or commit them.

## Signal gating

- Binance crypto prices are Binance-venue prices. Do not label them Exness executable prices.
- XAUUSD free-tier data is delayed and its schema/semantics are not yet validated.
- Macro observations are not equivalent to a timestamped global economic calendar.
- No signal can be enabled until each provider's symbol, timestamps, freshness, quote semantics, licensing and failover behavior have been validated.
