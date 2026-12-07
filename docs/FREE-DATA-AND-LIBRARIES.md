# Free data sources and local libraries

## Implemented server adapters
- Binance Spot public REST snapshot: `GET /api/market/crypto?symbol=BTCUSD&interval=1m` or ETHUSD. Venue-specific, REST only.
- MarketAPI XAUUSD free endpoint: `GET /api/market/xau`. Response remains unverified/delayed; signals disabled.
- FRED / ALFRED release dates: `GET /api/economic/fred/releases`. Requires server secret `FRED_API_KEY`; see official docs https://fred.stlouisfed.org/docs/api/fred/releases_dates.html.
- GDELT DOC 2.0 news: `GET /api/news/gdelt?q=gold&timespan=24h`. Public endpoint, no API key; subject to provider availability/rate limits.
- World Bank indicators: `GET /api/economic/worldbank?country=USA&indicator=NY.GDP.MKTP.CD`.
- ECB SDMX: `GET /api/economic/ecb?flow=EXR&key=D.USD.EUR.SP00.A`.
- BIS SDMX v1: `GET /api/economic/bis?flow=WS_CBPOL&key=Q.US`.
- Federal Reserve official press RSS: `GET /api/economic/fed`. This is a press-release feed, not a complete economic calendar.
- Federal Reserve Board News & Events page: `GET /api/economic/fed/calendar`. Returns official source HTML; event parsing and timezone normalization are still required.
- BLS API: `POST /api/economic/bls` with series IDs and year range; public access has quotas, optional key improves quota.
- BEA API: `GET /api/economic/bea?dataset=NIPA&table=T10101&year=X`; requires server secret `BEA_API_KEY`.
- Existing adapters: `GET /api/economic/treasury`, `GET /api/economic/fred`, `GET /api/sources`.

## Credentials / coverage
FRED/ALFRED needs a free registered API key. BEA needs a BEA UserID. BLS public API access is available with usage limits; registration improves quota. Treasury, ECB, BIS, World Bank, GDELT and Binance public market data do not require a key for the public endpoints used here. Access limits, terms, schemas and availability remain provider-controlled. The Federal Reserve RSS feed is not a replacement for a full global calendar.

## Local Python packages
Install the optional analysis service packages with:
```bash
python -m pip install -r requirements-analysis.txt
```
This manifest includes NumPy, Pandas, SciPy, Statsmodels, scikit-learn, TA-Lib, VectorBT, Backtrader, CCXT, PyTorch, XGBoost, LightGBM, FastAPI, WebSockets, Celery, Redis client and PostgreSQL driver. Some packages have native/system requirements and may not install on every host (TA-Lib and PyTorch in particular). Pin and test versions in a lock file for production.

PostgreSQL, TimescaleDB and Redis are server services/extensions, not Python packages that become operational merely by adding a dependency. TradingView Lightweight Charts is already an npm dependency in this Next.js project. CCXT and WebSockets require internet connectivity to reach exchanges/providers. Local ML and indicator calculations can run offline after installation and after market data has been downloaded.

## Not yet implemented / not claimed connected
- A parsed, normalized Federal Reserve / global economic event calendar. The Fed calendar route currently retrieves source HTML; FRED release dates are not a complete worldwide calendar.
- ALFRED vintage-aware historical event reconstruction.
- Provider schema validation, normalized SDMX CSV/JSON parsing and scheduled ingestion jobs for every source.
- Live WebSocket tick ingestion, Exness/MT5 bridge, persistent TimescaleDB, Redis workers, and all technical/SMC/quant/ML algorithms.
- Production health checks against every provider and build/deployment verification.

All adapters return `signalsEnabled: false` for macro/news data. Macro/news availability alone must never generate a BUY/SELL signal. No API key belongs in Git.
