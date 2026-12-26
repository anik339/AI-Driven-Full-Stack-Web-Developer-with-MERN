# Code Tour & Modification Map

| File | Why it exists | কোথায় পরিবর্তন করবেন |
|---|---|---|
| src/server.js | starts local server | port/host (keep loopback for this lab) |
| src/app.js | assembles app, common middleware and demos | route mount, error handler, rendering |
| src/routes/products.js | HTTP method + URI mapping | new endpoint |
| src/controllers/products.js | validate, call store, send response | status/response handling |
| src/services/products.js | business validation and memory store | new field, storage rules; MongoDB migration here |
| src/middleware/rate-limit.js | bounded local window counter | quota/window; production uses shared store |
| public/csr.js | fetch and DOM rendering | browser loading/error state |
| src/services/ai.js | task instructions and provider boundary | supported tasks, provider result shaping |
| examples/crypto-demo.js | AES-GCM / scrypt illustration | practice only; no secrets |
| examples/jwt-inspect.js | unverified claims inspection | conceptual only; never use as auth |
| tests/core.test.js | independent logic & simulated AI | add edge cases |
| tests/api.test.js | HTTP integration suite | add request/response checks |

## Debugging flow
1. Is server running? GET /api/health.
2. Check method, port, path, Content-Type, request body.
3. Read status and JSON message; 400 input, 404 absent, 429 quota, 502 provider.
4. Set breakpoints in controller/service; inspect data. Do not print secrets.
5. Run npm test and npm run test:api, then git diff.

## Independent practice (no copy-paste)
- Add category filter and bounded pagination to products; write tests.
- Add unique SKU field; prevent duplicate SKU with 409.
- Add a separate offline AI task and validate allowed labels.
- Create tests for malformed JSON, long text and quota reset.
- Compare SSR HTML and CSR DOM with browser JS disabled.
- Explain authentication vs authorization, 401 vs 403, token expiry vs revocation.
- Explain why this in-memory app is not suitable for multi-instance or production.

Before changing code, predict the output. Then run it and explain the result in your own words.
