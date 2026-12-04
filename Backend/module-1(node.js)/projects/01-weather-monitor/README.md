# Weather Monitoring & Alerts API

**উদ্দেশ্য:** Weather stations, readings, threshold-based alerts; no external weather API or fake live-forecast claims.

## Architecture

```text
01-weather-monitor/
├── server.js             # boot server, configure port and data file
├── src/http.js           # HTTP, input limits, JSON responses, error handling, serialized file store
├── src/domain.js         # business rules (read this first)
├── data/seed.json        # starting demo data
├── public/index.html     # responsive dashboard + Fetch API
└── test/app.test.js      # integration test with temporary isolated data
```

## Run (VS Code PowerShell, from Backend folder)

```powershell
npm run project:01
```

Browser: **http://localhost:4201**

Health: `http://localhost:4201/health`
List API: `http://localhost:4201/api/stations`

## Example API request (PowerShell)

```powershell
$body = '{"stationId": "st-1", "temperature": 36.0, "humidity": 65.0}'
Invoke-RestMethod -Uri 'http://localhost:4201/api/readings' -Method Post -ContentType 'application/json' -Body $body
```

## Try testing

```powershell
node --test "module-1(node.js)/projects/01-weather-monitor/test/app.test.js"
```

## Important limitations

- Built as an **industry-inspired learning project**, not production-certified software.
- Local JSON persistence, no database cluster or multi-process locking.
- No production login, OAuth/JWT, HTTPS/TLS, CSRF protection or deployment security hardening.
- Do not expose to the public internet or store personal/financial data.
- All demo data is fictional; weather readings are manually entered, not real weather feeds.

## Practice next

1. Read `src/domain.js` line by line.
2. Add a new validation rule and test it.
3. Add an API query parameter and show its result in the browser.
4. Migrate persistence to MongoDB in a later module.
