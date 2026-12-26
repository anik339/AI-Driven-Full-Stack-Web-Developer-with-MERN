# Three class recordings — Revision

## Class 1: ES6 routing, controllers & JSON

Request → middleware → router → controller → service → response.
CommonJS require/module.exports-এর পরিবর্তে ES module import/export। package.json-এ type: module; relative imports-এ file extension দিন। Model/service data rules বহন করে; controller status/response ঠিক করে; middleware common checks করে। Error handling এক জায়গায়। JSON body সীমা, allowlist fields, consistent error contract ও proper status codes।
Practice: POST /api/products → 201; GET by ID → 200; PATCH price → 200; DELETE → 204; invalid price → 400; missing ID → 404। Controller-এ server listen বা DB connection নয়।

## Class 2: Security & performance

- DoS = service unavailable করার চেষ্টা; distributed হলে DDoS. Protection: upstream traffic filtering, request/body limits, per-user/IP quotas, timeouts, monitoring. কোনো real service-এ load/attack test করবেন না।
- Rate limit: fixed window demo in middleware; 429 + Retry-After. One process, no protection from distributed traffic; real systems need shared counters/edge controls. Trusted proxy config only for known intermediaries.
- Cookies: server Set-Cookie sends; browser follows scope settings. HttpOnly blocks JavaScript reading, Secure restricts HTTPS, SameSite can reduce cross-site sending. These do not replace authentication, CSRF controls, HTTPS or XSS defenses. Cookie hijacking means stolen session credentials; protect with short lifetime, rotation, revocation, secure flags and safe logging.
- CDN: static/public asset edge caching, reduce latency/origin demand; never cache secret/user-specific responses publicly.
- Load balancing: reverse proxy sends requests to healthy instances. Stateless services/shared storage and health checks; local limiter/state does not sync between instances.
- Exercise: draw CDN → reverse proxy/load balancer → Express replicas → shared store/DB. Explain which layer handles static files, security controls, business logic and database.
- Latency vs throughput, cache hit vs miss, vertical vs horizontal scaling. Measure p95 latency/error rate with controlled local testing before optimizing.

## Class 3: Building AI-powered backend

Browser → own backend → validate task + size → rate limit → server-side provider fetch → parse output → JSON response. Keep key out of source and browser. Live requests may cost money. Offline demo returns deterministic output; not a model.
- Summarizer: compress ideas without inventing facts.
- Classifier: fixed labels; validate output against allowed values before downstream actions.
- Product description: instruct not to invent product properties.
- Prompt design: fixed server instructions separate from user input; role/goal, constraints, expected output. Untrusted input can contain prompt injection; never grant model direct access to secrets or privileged operations.
- Handle 429, unavailable provider, malformed output, timeout, quota. No arbitrary provider URLs, no automatic infinite retries. For production add auth, user-level budget, monitoring, provider quota and output validation.
- Practice: test offline first; compare input/output; simulated provider tests use no real key/network.
