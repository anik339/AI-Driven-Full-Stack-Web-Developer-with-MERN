# Stockroom — Inventory Management Client

A responsive, original inventory dashboard built with HTML, CSS and vanilla JavaScript. It uses the repository's existing Express / MongoDB / Mongoose Inventory Stock API. No React, no external CDN and no new npm dependencies.

## Project location

From the repository root: `frontend/projects/07-inventory-stock-client/`.

Backend: [Inventory Stock API](../../../Backend/module-3%28MongoDB%29/projects/02-inventory-stock-api/README.md).

## Run locally (Windows PowerShell)

Use Node.js 22.18.0 or newer. Open the **github-original** repository root in VS Code. Start the MongoDB service if necessary. In Terminal 1:

```powershell
cd "Backend/module-3(MongoDB)/projects/02-inventory-stock-api"
npm ci
if (!(Test-Path ".env")) { Copy-Item ".env.example" ".env" }
npm start
```

Check that the backend is listening on port 4602. Do not overwrite an existing .env. If this is a fresh practice database and you want sample products, stop the server with Ctrl+C, run `npm run seed`, then `npm start`. The seed script **deletes existing products in its configured database**. Never seed a real or shared database.

In Terminal 2, starting from the repository root:

```powershell
cd "frontend/projects/07-inventory-stock-client"
npm test
npm start
```

Open **http://127.0.0.1:5507**. Do not use Live Server or double-click index.html for API features: the included local server forwards same-origin requests to port 4602. Stop each terminal with Ctrl+C when finished.

The local proxy uses Node's built-in HTTP module, binds only to loopback and serves allowlisted files. No production hosting or authentication is provided. To change ports, set `CLIENT_PORT` or `INVENTORY_API_PORT` in the client terminal before starting; backend port must match.

## What it supports

- Dashboard: product count, stock units, active low-stock count and price × stock.
- Product creation and editing (SKU is immutable under the existing API).
- Separate atomic add/remove stock operation; server prevents negative stock.
- Deletion with explicit confirmation; alternatively deactivate via Edit.
- Search, category/status filters, sort and filtered CSV export.
- Loading, connection failure, validation and conflict feedback.
- Responsive table with a scrollable container on small screens.

**Scope:** the backend list endpoint returns at most 100 products. The dashboard and filters cover only those returned records, not a complete database-wide report. This remains an educational local application, not a production inventory system.

## File map

| File | Responsibility |
|---|---|
| index.html | Semantic markup, dashboard, filters, forms and dialogs |
| styles.css | Responsive layout, components, focus and status states |
| js/api.js | Fetch/network layer, API errors and timeouts |
| js/ui.js | Filtering, sorting, summaries, safe table rendering and CSV |
| js/app.js | Client state, events, dialogs and API integration |
| server.js | Local static server and same-origin API proxy |
| tests/client.test.js | Node unit tests and mock HTTP proxy integration |

## Request flow

Browser → js/app.js → js/api.js → local Node proxy (5507) → Express API (4602) → Mongoose model → MongoDB → JSON response → UI update.

| Action | Method | Endpoint |
|---|---|---|
| List | GET | /api/products |
| Create | POST | /api/products |
| Edit | PATCH | /api/products/:id |
| Stock adjustment | PATCH | /api/products/:id/stock |
| Delete | DELETE | /api/products/:id |

The backend rejects duplicate SKU with HTTP 409 and insufficient stock with HTTP 409. The frontend displays the message instead of changing inventory optimistically. The frontend renders data as text to avoid HTML injection. The existing API is responsible for data validation and atomic updates.

## Testing

`npm test` runs pure helper tests plus HTTP proxy tests against a mock upstream, without a live database. It does not establish that every browser interaction or real MongoDB query passes. Run the following manual checklist with the local backend connected:

1. Check the initial product list and totals.
2. Add one temporary product (unique SKU, stock 2).
3. Update its name and price.
4. Add 3 stock (expected 5), then remove 2 (expected 3).
5. Attempt to remove 100 units (expected 409 and unchanged stock).
6. Filter by category, search SKU, sort by price, export CSV.
7. Deactivate and reactivate the temporary product.
8. Delete only that temporary product; check it disappears.
9. Stop the backend and refresh; verify offline message. Restart it and refresh.
10. Check mobile, tablet and desktop screens, keyboard navigation and dialogs.

## Interview practice

- Explain why stock changes use a separate PATCH endpoint and an atomic conditional increment.
- Explain the difference between local form validation, Mongoose validation and the database update condition.
- Modify one filter or summary without changing the API.
- Use DevTools Network to inspect a 409 response and its message.
- Discuss what would change for production: pagination, authentication, authorization, request limits, audit logging, error monitoring and deployment.

No real user accounts or production security features are claimed. CSS is handwritten so it runs offline; adapting selected components to Tailwind is an optional exercise.
