# Inventory & Order Management API

**উদ্দেশ্য:** Product catalog, stock validation, atomic order placement, receipts and restocking.

## Architecture

```text
05-inventory-store/
├── server.js             # boot server, configure port and data file
├── src/http.js           # HTTP, input limits, JSON responses, error handling, serialized file store
├── src/domain.js         # business rules (read this first)
├── data/seed.json        # starting demo data
├── public/index.html     # responsive dashboard + Fetch API
└── test/app.test.js      # integration test with temporary isolated data
```

## Run (VS Code PowerShell, from Backend folder)

```powershell
npm run project:05
```

Browser: **http://localhost:4205**

Health: `http://localhost:4205/health`
List API: `http://localhost:4205/api/products`

## Example API request (PowerShell)

```powershell
$body = '{"productId": "p-1", "quantity": 2, "customer": "Anik"}'
Invoke-RestMethod -Uri 'http://localhost:4205/api/orders' -Method Post -ContentType 'application/json' -Body $body
```

## Try testing

```powershell
node --test "module-1(node.js)/projects/05-inventory-store/test/app.test.js"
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
