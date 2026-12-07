# PURPLE TRADERS

Evidence-first market intelligence for **XAUUSD, ETHUSD and BTCUSD**.

## Current implementation
- Next.js 15 + React 19 + TypeScript App Router dashboard.
- Asset selector limited to XAUUSD, ETHUSD and BTCUSD; eight requested timeframes are represented in the UI.
- Fail-closed NO TRADE state when verified data or validated setups are absent.
- Binance public REST venue snapshot adapter for BTCUSD/ETHUSD via BTCUSDT/ETHUSDT, including bid/ask, spread, 24h venue metrics and OHLC snapshots.
- MarketAPI free-tier XAUUSD probe, deliberately marked unverified with signals disabled.
- FRED adapter requiring server-side FRED_API_KEY and US Treasury public rates adapter.
- Source register: GET /api/sources.
- Engine registry and implementation status: GET /api/analysis/status.
- Requirement-to-module and acceptance matrix: docs/IMPLEMENTATION-MATRIX.md.
- Health endpoint: GET /api/health.

## Run
```bash
npm install
npm run dev
npm run build
```

## Important current limitations
This repository is a foundation, not a completed institutional trading system. Binance integration is REST polling/snapshot data, not continuous WebSocket ticks or an Exness executable quote. BTCUSD/ETHUSD dashboard symbols are mapped to Binance USDT venue pairs; quote currency is explicitly identified. XAUUSD free-tier response is delayed/unverified and cannot enable signals. FRED requires a key. The global economic calendar, Twelve Data/CoinGecko/BLS/BEA/ECB/BIS parsers, persistent database, Redis, workers, full technical/SMC/quant/ML engines, backtesting, production alerts and automatic execution are not yet implemented or verified.

## Production requirements
1. Choose and license suitable market-data feeds for all three instruments; verify symbol mapping, timestamps, bid/ask semantics, supported intervals and redistribution rights.
2. Configure credentials as server-side deployment secrets only. Never commit keys or expose them in frontend bundles.
3. Implement WebSocket ingestion, reconnect/backoff, heartbeat, stale-feed and clock-skew guards.
4. Add PostgreSQL/TimescaleDB, Redis, background workers and immutable market snapshots.
5. Implement and unit-test all registered analysis engines before connecting them to the decision engine.
6. Build point-in-time economic/news ingestion and prevent future-data leakage in replay/backtests.
7. Validate confidence with walk-forward and out-of-sample testing; paper trade before enabling alerts.
8. Add monitoring, signal deduplication, cooldowns and browser audio/notification permissions.

## Integrity protocol
- Disconnected/stale/unverified feed => NO TRADE.
- No fabricated prices, confidence or volume.
- Unfinished candles are not confirmed.
- Historical replay cannot use future candles or future news revisions.
- OTC FX tick activity is not a consolidated global order book.
- 85 pips is a target constraint, never a promise; pip size is instrument/provider-specific.
- No automatic execution is enabled.

**Status:** dashboard and initial data/integrity foundation are in the repository. Full analysis and production live feeds are still in progress; no production build or deployment is claimed as verified.
