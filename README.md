# PURPLE QUANTUM — Purple Quantum Autonomous Trading Intelligence & Scalping System

Repository project name remains `purple-traders`; product brand is PURPLE QUANTUM.

See [the full system specification](docs/PURPLE-QUANTUM-SYSTEM-SPEC.md) for product scope, architecture, C++/Python responsibilities, live data requirements, multi-timeframe analysis, SMC, news, risk, compounding safeguards, alerts and release gates.

# PURPLE TRADERS

Evidence-first market intelligence for **XAUUSD, ETHUSD and BTCUSD**.

## Current implementation
- Next.js 15 + React 19 + TypeScript App Router dashboard.
- Fail-closed NO TRADE state when verified data or validated setups are absent.
- Binance public REST venue snapshots for BTCUSD/ETHUSD via BTCUSDT/ETHUSDT.
- MarketAPI free-tier XAUUSD probe, deliberately marked unverified with signals disabled.
- Public/server-secret economic adapters: FRED observations and release dates, Treasury, BLS, BEA, ECB SDMX, BIS SDMX, World Bank Indicators.
- GDELT DOC 2.0 news discovery, Federal Reserve press-release RSS and Board News & Events calendar source.
- Source register: GET /api/sources.
- Engine registry and implementation status: GET /api/analysis/status.
- Requirement matrix: docs/IMPLEMENTATION-MATRIX.md.
- Free API and local library setup: docs/FREE-DATA-AND-LIBRARIES.md.
- Health endpoint: GET /api/health.

## Run
```bash
npm install
npm run dev
npm run build
```

## Optional Python analysis dependencies
```bash
python -m pip install -r requirements-analysis.txt
```
This manifest lists NumPy, Pandas, SciPy, Statsmodels, scikit-learn, TA-Lib, VectorBT, Backtrader, CCXT, PyTorch, XGBoost, LightGBM, FastAPI, WebSockets, Celery, Redis client and PostgreSQL driver. Some packages need native build tools or compatible hardware/OS. PostgreSQL/TimescaleDB and Redis are separately provisioned services; they are not embedded by pip. Lightweight Charts is already an npm dependency.

## API routes added
- `GET /api/news/gdelt?q=gold&timespan=24h`
- `GET /api/economic/worldbank?country=USA&indicator=NY.GDP.MKTP.CD`
- `GET /api/economic/ecb?flow=EXR&key=D.USD.EUR.SP00.A`
- `GET /api/economic/bis?flow=WS_CBPOL&key=Q.US`
- `GET /api/economic/fed` (official press RSS) and `GET /api/economic/fed/calendar` (official HTML calendar source)
- `GET /api/economic/fred/releases`
- `POST /api/economic/bls` with JSON `{"seriesIds":["CUSR0000SA0"],"startYear":"2020","endYear":"2026"}`
- `GET /api/economic/bea?dataset=NIPA&table=T10101&year=X`
- Existing Treasury, FRED, Binance and MarketAPI endpoints remain.

## Secrets
Configure `FRED_API_KEY` and `BEA_API_KEY` as server-side deployment secrets. BLS works with public access under lower quotas; optional `BLS_API_KEY` improves quota. Never commit real keys or use `NEXT_PUBLIC_` for secrets. See `.env.example`.

## Important limitations
This is an integration foundation, not a completed institutional trading system. The new API adapters are wired as server routes but have not yet been verified against live credentials or production provider responses. BLS/BEA response schemas, ECB/BIS SDMX dimensions and selected series must be validated for the intended datasets. Federal Reserve RSS is a press-release feed, not a complete economic calendar. FRED release dates are not a complete global calendar. GDELT is news discovery, not an authoritative economic calendar.

Crypto data is Binance venue-specific REST snapshots, not continuous WebSocket ticks or a broker-executable USD quote. XAUUSD free-tier response is delayed/unverified and cannot enable signals. Full ALFRED point-in-time ingestion, persistent database ingestion, background schedules, full technical/SMC/quant/ML algorithms, backtesting, production alerts and automatic execution are not yet implemented or verified.

## Integrity protocol
- Disconnected/stale/unverified feed => NO TRADE.
- No fabricated prices, confidence or volume.
- Unfinished candles are not confirmed.
- Historical replay cannot use future candles or future news revisions.
- OTC FX tick activity is not a consolidated global order book.
- 85 pips is a target constraint, never a promise; pip size is instrument/provider-specific.
- No automatic execution is enabled.

**Status:** API adapter code, source registry and Python dependency manifest have been committed to GitHub. Provider connectivity, Python installation, npm production build and deployment are not yet verified.
