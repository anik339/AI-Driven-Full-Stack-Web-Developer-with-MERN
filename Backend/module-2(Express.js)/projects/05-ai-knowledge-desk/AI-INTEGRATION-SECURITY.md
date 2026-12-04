# AI API pattern — important

Screenshot mentions **Calling AI API from Frontend**. Never embed a secret API key in frontend/browser code.

The browser sends a question to `/api/assistant/ask`. Express validates it and can call your server-side provider.

- By default, the project runs with **keyword retrieval** only (not generative AI). It works offline.
- To connect a provider, set `AI_PROVIDER_URL` to a trusted **HTTPS** endpoint and `AI_PROVIDER_KEY` to your server-side secret.
- Provider request body is `{question,context}`; adapt it to your provider's API contract in `src/app.js`.
- Do not commit `.env` or private keys. `.gitignore` excludes `.env`.
- A real deployment needs provider-specific output validation, auth, cost limits, logging/redaction, egress controls and abuse protections.
