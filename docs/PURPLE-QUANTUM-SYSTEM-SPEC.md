# PURPLE QUANTUM — Product & Engineering Specification

**Full product name:** Purple Quantum Autonomous Trading Intelligence & Scalping System (PQ-ATISS)  
**Repository:** `lizzone660/purple-traders`  
**Working branch:** `feat/purple-quantum-intelligence`  
**Product type:** Bot-first trading intelligence website (not a social or education app)  
**Instruments only:** XAUUSD, ETHUSD, BTCUSD  
**Decision policy:** BUY / SELL / NO TRADE; fail closed when data or validation is missing.

## 1. Product purpose

Purple Quantum is a continuously monitoring, evidence-first market-analysis bot with a web terminal. It ingests verified market data, builds synchronized multi-timeframe views, runs independent analysis engines, validates risk and execution conditions, and publishes explainable signals. It is an analysis and alerting system first. Broker execution remains disabled until separately authorized, tested, and risk-approved.

“Quantum” is a product name and may describe quantum-inspired quantitative research. It must not claim access to quantum hardware, quantum advantage, institutional order flow, or predictive certainty unless independently demonstrated.

## 2. Instruments and symbol mapping

- XAUUSD: gold spot/CFD feed from a named broker or licensed provider. No crypto venue may be used as a substitute.
- BTCUSD: BTCUSDT can be a Binance venue proxy only when explicitly labelled as such; it is not a universal executable BTCUSD quote.
- ETHUSD: ETHUSDT can be a Binance venue proxy only when explicitly labelled as such; it is not a universal executable ETHUSD quote.

Every quote/candle must include provider, venue, native symbol, timestamp, receive time, timezone, price precision, quote currency, and freshness state. Store provider symbol mapping and contract metadata per account/broker. Never blend venue-specific volume or order-book data into a claim about the entire OTC FX market.

## 3. Data layer

### Live market data
- Bid, ask, mid, spread, tick/quote updates, OHLC candles, tick or venue volume with its definition.
- Historical candles for M1, M5, M15, M30, H1, H4, D1 and W1.
- Volatility, gaps, sessions, feed latency, heartbeat, reconnect state, sequence gaps and stale-feed detection.
- Separate exchange streaming for BTC/ETH and a verified broker/provider stream for XAUUSD.
- WebSocket streams for live ingestion; REST for snapshots, reconciliation and historical backfill.
- Clock synchronization and UTC timestamps.

### Data integrity
- Reject malformed, crossed, stale, future-dated or out-of-order quotes.
- Never treat an unfinished candle as confirmed.
- On disconnect, stale data, unknown contract mapping or excessive spread: set signal state to NO TRADE.
- Persist raw source events and normalized records; do not overwrite source history.
- Backtests use point-in-time data and point-in-time news only. No look-ahead or revised future data.

## 4. Analysis engines

1. Market structure: HH/HL/LH/LL, swing points, BOS, CHoCH, MSS, internal/external structure, trend, range, expansion/contraction, support/resistance and failed breaks.
2. Liquidity/SMC: BSL/SSL, equal highs/lows, pools, sweeps, inducement, internal/external liquidity, FVG/IFVG, OB, breaker/mitigation/rejection blocks, premium/discount, equilibrium, displacement, imbalances, liquidity voids, previous day/week and session highs/lows. No FVG or order block is an entry by itself; score context, displacement, freshness, location and reaction.
3. Technical indicators: SMA, EMA, WMA, VWMA, RSI, MACD, stochastic, CCI, ROC, ATR, Bollinger Bands, Keltner, ADX/DMI, Aroon, OBV, MFI, CMF, VWAP, Parabolic SAR, Supertrend, Ichimoku, Z-score, standard deviation, regression slope, pivots, Fibonacci and Donchian; plus EMA 9/20/50/100/200 and divergence/crossover/squeeze/deviation features. Group correlated indicators so one underlying signal is not counted many times.
4. Price action: engulfing, pin bars, hammer, shooting star, stars, doji, inside/outside bars, tweezer patterns, soldiers/crows, marubozu, wick rejection, breakout/retest, failed breakout, momentum and exhaustion. Confirm using closed candles and volatility-normalized body/wick/location.
5. Multi-timeframe: W1>D1>H4>H1>M30>M15>M5>M1. Higher timeframe context governs; lower-timeframe conflict reduces confidence or blocks the setup.
6. Microstructure: venue-specific bid/ask pressure, quote changes, spread, available liquidity, execution cost and slippage. Do not claim a consolidated global order book.
7. Regime/quant: trend/range, volatility regimes, liquidity conditions, statistical analogues, Bayesian updating, anomaly/change-point detection, return distributions, Monte Carlo, time-series models and out-of-sample validation.
8. Intermarket: XAUUSD vs USD strength, real yields and relevant rates; BTC/ETH cross-asset relationships and risk sentiment. Correlations are time-varying, not fixed laws.
9. News/fundamentals: timestamped source, event/release time, importance, actual/forecast/previous, revisions, currency/asset relevance, central-bank statements, rates, CPI/PPI, employment/NFP, GDP, PMI, retail sales, yields, geopolitical developments and speeches. Include a high-impact event policy/blackout.
10. AI/ML: specialist trend, pattern, liquidity, momentum, volatility, news, regime, prediction, risk and decision models. Version every model; train offline; validate out of sample; monitor drift; support rollback. No unvalidated live self-training.

## 5. Decision pipeline

Market Context → Setup Discovery → Confirmation → Probability & Risk → Decision.

Each decision must store:
- Symbol, venue/provider, source timestamps and immutable input snapshot.
- Timeframes and candle-close state.
- Detected evidence and invalidation conditions.
- Model/strategy versions and calibrated probability.
- Bid/ask, spread, estimated fees, slippage and execution constraints.
- Entry, stop, target, risk amount and target feasibility.
- Final state and reason: BUY, SELL or NO TRADE.

Confidence is a calibrated empirical probability, not a decorative score. If there is no validated setup, show NO TRADE and do not fabricate a percentage.

## 6. 85-pip target policy

The +85-pip rule is not universal across XAUUSD, BTCUSD and ETHUSD. Pip/tick size and contract units must be defined from the actual broker or exchange instrument specification. For each symbol, calculate target distance in native price units and report the equivalent pip convention only when explicitly configured. Evaluate target-before-stop probability, volatility, structure, fees, spread, slippage and expected holding time. If the target is not feasible under validated assumptions, return NO TRADE. A target is not a promise.

## 7. Position sizing and compounding

Use equity-based risk sizing as the primary method:
`risk_cash = equity * risk_fraction`
`quantity = risk_cash / (stop_distance_in_price * contract_value_per_price_unit + estimated_costs)`

Apply symbol-specific contract size, tick value, lot step, minimum/maximum quantity, leverage and margin rules. Round down to the permitted lot/quantity step. Enforce maximum risk per trade, total portfolio risk, daily loss, drawdown, correlated exposure, open-position limits and kill switch.

Requested compounding idea: increase sizing after each 15% equity-growth milestone. The phrase “add two lots” is ambiguous and must not be interpreted as +2.00 standard lots automatically. A fixed +2.00 lot increase can multiply exposure dramatically and may exceed account margin. Implement milestone-based recalculation only as a configurable policy, default OFF, with a hard risk-per-trade ceiling and explicit user confirmation. Clarify whether “two lots” means 2.00 lots, 0.02 lots, or two minimum lot increments. Never increase size merely because equity rose if the risk budget or drawdown rules would be breached. For crypto, use exchange quantity units rather than FX lots.

## 8. C++ / Python / TypeScript architecture

### C++ core (latency-sensitive, deterministic)
- Stream decoder/normalizer and timestamp/sequence validation.
- Candle aggregation and market-state cache.
- Deterministic feature primitives where profiling justifies native code.
- Risk guard and quantity/contract arithmetic.
- High-performance event bus adapters.
- Unit tests, fuzz tests, sanitizers and reproducible builds.

C++ must not bypass Python risk policy or human-approved deployment gates. Use a versioned, typed interface (gRPC/Protobuf or a carefully versioned shared-memory/IPC contract).

### Python intelligence and research
- FastAPI service and asynchronous workers.
- NumPy/Pandas/SciPy/Statsmodels for analytics.
- TA-Lib or tested native indicator implementations.
- PyTorch, XGBoost and LightGBM for trained models.
- Backtesting, walk-forward validation, Monte Carlo and calibration.
- News parsing, NLP classification and point-in-time event store.
- Model registry, experiment tracking, drift monitoring and rollback.

### Web terminal
- Next.js/React/TypeScript.
- TradingView Lightweight Charts with custom SMC overlays.
- WebSocket client for live updates.
- PostgreSQL/TimescaleDB for market and event history.
- Redis for ephemeral state/queues, Celery or equivalent workers.
- Server-side secrets only; never expose provider keys in browser code.

## 9. Chart and dashboard

- Live chart for each of the three instruments.
- Timeframes M1/M5/M15/M30/H1/H4/D1/W1.
- Overlay BOS/CHoCH/MSS, swing levels, FVG, OB, liquidity pools/sweeps, session highs/lows, entry/SL/TP and invalidation.
- Each overlay shows timeframe, creation time, status, source candle and confidence/evidence.
- Scanner, AI monitor, news panel, market regime, risk panel, target feasibility, signal history, engine health and data-source health.
- Mobile-responsive dark UI using purple, neon green and gold.
- Accessibility: audio controls, mute, alert cooldown, visual alternatives and clear connection status.

## 10. Continuous monitoring and alerts

- Event-driven monitoring, not an unbounded busy loop.
- Per-symbol and per-timeframe subscriptions.
- Deduplicated signal IDs and state transitions.
- BUY NOW / SELL NOW voice and beep only after a validated signal and risk gate.
- Repeated voice/beep alerts require explicit user opt-in, configurable repetition and cooldown; stop when acknowledged, invalidated, expired or feed becomes stale.
- Browser background audio is subject to browser autoplay and device power restrictions; a website cannot guarantee audio when closed or suspended. Use an independently deployed notification service/PWA push where supported, with user permission.
- Alert payload includes symbol, side, timestamp, source, entry, stop, target, risk and reason.

## 11. Release gates

1. Verify licensed live data for each instrument and all required timeframes.
2. Verify quote freshness, source timestamps, reconnect and gap recovery.
3. Unit-test indicators, structure, SMC, contract mapping and lot sizing.
4. Test point-in-time news and no-look-ahead backtests.
5. Run cost-aware historical backtests and walk-forward tests.
6. Run paper trading through multiple market regimes.
7. Validate probability calibration and risk kill switches.
8. Test alert deduplication, mute, acknowledgement and feed-loss behavior.
9. Security review, secrets scan, dependency audit and deployment health checks.
10. Enable any broker execution only in a separate phase after explicit authorization and independent safeguards.

## 12. Current repository status (audited 2026-12-18)

Existing repository already has a Next.js 15 / React 19 / TypeScript foundation, a dashboard shell, instrument/timeframe selectors, fail-closed NO TRADE logic, a Binance REST snapshot foundation for BTC/ETH venue proxies, an unverified XAUUSD probe, several public/server-side economic/news adapters, a source registry, engine status endpoint and Python dependency manifest.

Not yet verified/complete: production live WebSocket ingestion for all symbols, licensed XAUUSD live bid/ask, synchronized historical archive, complete SMC/indicator/quant/ML engines, point-in-time global calendar, persistent production database/worker, backtesting, calibrated signal probabilities, compounding policy, audio/voice alerts, production build and deployment.

**Never label a module LIVE until a real provider response has been received, validated and monitored.**
