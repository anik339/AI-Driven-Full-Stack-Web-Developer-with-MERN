# REST API Development — ES6 Course Supplement

13 video topics + 3 class outlines | Node.js 22+ | Express.js (ES modules)

এটি Module 02-এর supplementary study pack, নতুন numbered module নয়। পুরোনো 30 lessons, 60 challenges ও 6 projects অপরিবর্তিত। ভিডিওর শিরোনামের ভিত্তিতে original notes; ভিডিও দেখা হয়নি। Completion নিজে practice করার পরে mark করুন।

## Study plan (ভিডিওর ক্রম)

| # | Topic | Video | Guide |
|---|---|---:|---|
| 01 | Server-side vs Client-side | 7m | [01](lessons/01-server-client.md) |
| 02 | Request Response Model | 5m | [02](lessons/02-request-response.md) |
| 03 | GET vs POST | 6m | [03](lessons/03-get-post.md) |
| 04 | Middleware Concept | 3m | [04](lessons/04-middleware.md) |
| 05 | URI Naming Best Practices | 6m | [05](lessons/05-uri.md) |
| 06 | Encryption Decryption | 3m | [06](lessons/06-encryption.md) |
| 07 | JSON Best Practices | 3m | [07](lessons/07-json.md) |
| 08 | JWT Concept | 6m | [08](lessons/08-jwt.md) |
| 09 | CSR SSR Concepts | 2m | [09](lessons/09-csr-ssr.md) |
| 10 | Benefits of SSR | 4m | [10](lessons/10-ssr-benefits.md) |
| 11 | Disadvantages of SSR | 2m | [11](lessons/11-ssr-limitations.md) |
| 12 | Benefits of CSR | 4m | [12](lessons/12-csr-benefits.md) |
| 13 | Disadvantages of CSR | 3m | [13](lessons/13-csr-limitations.md) |

**Class recordings:** [Routing, Controllers & JSON / Security & Performance / AI-powered Backend](CLASS-REVISION-BN.md).

## Run from repository root (PowerShell)

```powershell
npm --prefix "Backend" ci
cd "Backend/module-2(Express.js)/supplements/rest-api-es6"
npm test
npm run crypto
npm run jwt
npm run test:api
npm start
```

Dependencies are shared from Backend/node_modules (Express, Helmet). Do not install dependencies inside this supplement. Run npm ci in Backend only if missing/outdated; it uses the committed Backend lockfile. No MongoDB connection, no React, no new dependencies, no real API call by default. Server listens on localhost port 4709. All products reset on restart.

Open http://127.0.0.1:4709/api/products then compare http://127.0.0.1:4709/demo/ssr and http://127.0.0.1:4709/demo/csr. Use [API-EXAMPLES.http](API-EXAMPLES.http) with REST Client or Postman and use [CODE-TOUR-BN.md](CODE-TOUR-BN.md) to understand modifications.

## Optional real OpenAI practice (may cost money)

Keep the default offline mode for normal study. For a deliberate local live call only, set AI_LIVE=true, OPENAI_MODEL to an available Responses API model, and OPENAI_API_KEY securely in the running process environment. Do not paste a key into a tracked file, browser, terminal history or chat. Restart the server after configuration. Never expose this unauthenticated lab publicly; add real authentication, user quotas, spend limits and monitoring before any deployment. Do not send confidential data. The demo uses a fixed official API endpoint, excludes provider error details, has a timeout, limits text and output length, and defaults to no network calls. Provider output is untrusted and must be reviewed. Mock output is explicitly not AI-generated.

References: [Express Security](https://expressjs.com/advanced/best-practice-security/), [OWASP JWT](https://cheatsheetseries.owasp.org/cheatsheets/JSON_Web_Token_Cheat_Sheet.html), [OpenAI API reference](https://developers.openai.com/api/reference/overview), [Prompt design](https://developers.openai.com/api/docs/guides/prompt-engineering).
