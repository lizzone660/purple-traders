# PURPLE TRADERS

Evidence-first market intelligence for **XAUUSD, ETHUSD and BTCUSD**.

## Current implementation
- Next.js 15 + React + TypeScript responsive dashboard.
- Asset selector limited to XAUUSD, ETHUSD and BTCUSD.
- Timeframes M1, M5, M15, M30, H1, H4, D1 and W1.
- Disconnected-feed state, safe NO TRADE fallback and quote validation.
- Server health endpoint: `/api/health`.
- Server-side secrets template: `.env.example`.

## Run
```bash
npm install
npm run dev
npm run build
```

## Production requirements
1. Select and license a market-data provider supporting all three instruments and required intervals.
2. Add credentials as server-side deployment secrets only.
3. Build provider adapters, WebSocket ingestion, historical candle storage, reconnect/backoff, heartbeat, latency and stale-feed guards.
4. Verify symbol mapping, bid/ask, timestamps, volume semantics, session calendars and pip/tick specifications.
5. Implement and test structure, SMC/liquidity, technical, price-action, MTF, microstructure, regime, news, correlation and quantitative engines.
6. Validate decision models with walk-forward/out-of-sample backtests and paper trading before enabling alerts.
7. Add persistent storage, model versioning, monitoring and alert deduplication.

## Integrity protocol
- Disconnected/stale feed => NO TRADE.
- No future information in backtests; unfinished candles are not confirmed.
- OTC FX tick activity is not a consolidated global order book.
- 85 pips is a target constraint, never a promise; pip size is instrument/provider-specific.
- No automatic execution is enabled.

**Status:** initial frontend and data-integrity foundation only. No verified live market-data provider is connected yet.
