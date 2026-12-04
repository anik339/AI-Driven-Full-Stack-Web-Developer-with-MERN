# Project 05 — Knowledge Base + AI Gateway Pattern

An **industry-inspired educational Express 5 API**, not production-hardened SaaS.

## Run

From `Backend/` in VS Code Terminal:

```powershell
npm install
npm run express:project:05
```

Open **http://localhost:4405** to interact with the dashboard and create records.

## API endpoints

See `API-EXAMPLES.http` (VS Code REST Client optional) or `public/app.js`.

## Architecture

- `server.js`: starts listening on port 4405 only when run.
- `src/app.js`: Express routes, business rules, JSON validation, helpful comments.
- `../_shared/core.js`: reusable validation, pagination, error middleware and small JSON store.
- `public/`: HTML/CSS/JS dashboard (the browser talks to the Express API).
- `data/db.json`: CREATED automatically on first run; persists locally. To reset demo data, stop server and delete that file.
- `app.test.js`: integration-style API tests with Node's built-in test runner.

**Limitations:** local JSON persistence is for a single-process learning demo. Production apps require database transactions, real authentication, authorization, structured logging, monitoring, secrets management and deployment security reviews.
