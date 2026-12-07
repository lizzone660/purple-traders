# PURPLE TRADERS — Implementation matrix

This register distinguishes code present, partial implementation, credentials configured, verified live connectivity and validated trading performance. These states must never be conflated.

## Repository audit
- Next.js 15 / React 19 / TypeScript App Router scaffold is consistent.
- Dashboard and fail-closed NO TRADE state exist.
- Binance REST snapshots/candles exist for BTC/ETH venue pairs. This is not continuous WebSocket tick streaming.
- XAUUSD MarketAPI free-tier probe is unverified and signals remain disabled.
- FRED needs FRED_API_KEY; US Treasury public rates adapter exists.
- No verified database, Redis, worker, global economic calendar, WebSocket ingestion, trained ML model, full technical/SMC algorithms, backtest engine, production alert worker or automatic execution is present.

## Requirements to owning modules
| Requirement | Module | State | Acceptance/connection needed |
|---|---|---|---|
| Bid/ask, ticks, OHLC, spread, volume, latency, disconnect | Market data | Partial | Verified licensed streams for all 3 symbols; heartbeat, freshness, timestamps, sequence/gap and volume semantics |
| M1-W1 history, patterns, S/R reactions, sweeps, failed breaks, regimes | Historical | Locked | Timescale/Postgres archive, deterministic replay and immutable snapshots |
| Calendar, central banks, rates, CPI/PPI, NFP, jobs, GDP, PMI, retail, yields, USD, geopolitics, speeches | Fundamentals/news | Partial | Global calendar and official parsers; event/release timestamps, actual/forecast/previous, importance, source and revisions |
| HH/HL/LH/LL, BOS/CHoCH/MSS, swings, trends, ranges, failed breaks | Structure | Planned | Closed-candle algorithms and unit tests |
| BSL/SSL, EQH/EQL, sweeps, inducement, FVG/IFVG, OB families, premium/discount, sessions | SMC/liquidity | Planned | Context, displacement, freshness, location and reaction scoring |
| 40+ indicators and confluence | Indicators | Planned | Tested calculations; correlated evidence grouped |
| Candle and price-action patterns | Price action | Planned | Closed-candle tests and ATR/body/wick context |
| W1 to M1 alignment | MTF | Planned | Synchronized candles for all timeframes |
| Bid/ask pressure, quote changes, spread, liquidity, slippage | Microstructure | Planned | Venue-specific ticks/quotes; OTC caveat |
| Trend/range/volatility/news/liquidity regimes | Regime | Planned | Out-of-sample regime validation |
| News impact, hawkish/dovish, USD sentiment and blackout | News AI | Locked | Timestamped news/calendar provider |
| XAU/USD/yields/DXY and BTC/ETH correlations | Intermarket | Locked | Time-aligned external series |
| Analogs, Bayesian, Monte Carlo, anomaly and time-series | Quant | Planned | Leakage-controlled research dataset and OOS validation |
| Specialist AI models | ML | Locked | Versioned training, validation, deployment and rollback |
| BUY/SELL/NO TRADE and calibrated confidence | Decision | Locked | Evidence trace and hard risk gates |
| 85-pip target-before-stop probability | Target | Planned | Broker-specific pip/tick mapping, cost model and path simulation |
| Portfolio and daily risk controls | Risk | Planned | Account settings, position state and hard limits |
| Walk-forward/OOS/cost-aware backtesting | Backtest | Locked | Point-in-time data and reproducible reports |
| Chart annotations and explanations | Chart | Partial UI | Live chart, event overlays and invalidation history |
| 24/5 monitoring, voice, beep, browser notifications | Alerts | Planned | Worker, signal IDs, cooldown and delivery tests |

## Server-side secrets
Use deployment secrets only; never commit keys or expose them to browser JavaScript:
MARKET_DATA_PROVIDER, MARKET_DATA_API_KEY, MARKET_DATA_WEBSOCKET_URL, NEWS_API_KEY, FRED_API_KEY, BEA_API_KEY, TWELVEDATA_API_KEY, COINGECKO_API_KEY, DATABASE_URL, REDIS_URL.

## Mandatory release gates
1. Verify each symbol's provider, timestamp semantics, executable bid/ask where claimed, timeframe coverage and redistribution rights.
2. Disconnect, stale quote, malformed candle, future timestamp, clock skew or missing mapping disables signals.
3. Unclosed candles are not confirmed; replay cannot see future candles or future news revisions.
4. Do not claim consolidated OTC FX order book or global volume.
5. Store immutable signal input snapshot, source timestamps, model versions, feature evidence, entry/SL/TP, risk result and invalidation reason.
6. Confidence must be calibrated out-of-sample; never display invented percentages.
7. 85 pips is a conditional instrument-specific target, not a guaranteed return.
8. Backtest and paper-trading acceptance precedes audio alerts or execution.

## Status API
GET /api/analysis/status returns the engine registry and state counts. It does not claim every engine is operational.
