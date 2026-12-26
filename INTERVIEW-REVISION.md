# Interview and revision guide — through MongoDB

This is a learning repository, not a claim of production readiness. Use Node.js 22.18.0 or newer for the current setup. React and real authentication/authorization are later topics.

## Study sequence

1. Open the module README, then read the relevant lesson README and source.
2. Run the example, predict the output, and change one input.
3. Solve the starter challenge independently before comparing the reference solution.
4. Explain what happens from request to database and response. Reproduce one bug and test the correction.

## Portfolio projects to demonstrate

| Project | What to explain |
|---|---|
| [Admin Analytics Dashboard](frontend/projects/03-admin-analytics-dashboard/) | Responsive layout, DOM and visual data |
| [Course Library client](frontend/projects/06-course-library-client/) + [API](Backend/module-2%28Express.js%29/projects/06-course-library-api/) | Fetch, REST, validation, middleware, controller/service/repository, uploads |
| [Inventory Stock API](Backend/module-3%28MongoDB%29/projects/02-inventory-stock-api/) | CRUD, indexes, atomic conditional stock update, validation |
| [Sales Analytics API](Backend/module-3%28MongoDB%29/projects/04-sales-analytics-api/) | References, populate, lookup, group, facet |
| [Helpdesk Ticketing API](Backend/module-3%28MongoDB%29/projects/05-helpdesk-ticketing-api/) | Transactions, audit history, replica set |

## One optional next project improvement (no React required)

Extend the existing Inventory Stock API with a vanilla HTML/CSS/JavaScript client rather than creating another unrelated REST API. Add filtering, a stock-adjustment form, loading/empty/error states and a short demo. Explain the atomic update and test an insufficient-stock request. Do not claim this improvement is implemented until you build and test it.

## Debugging checklist

- Start with the project README and .env.example; never commit .env.
- Confirm the terminal is in the correct project directory. Use npm ci where a lockfile is available.
- Use browser DevTools Network, console and API-EXAMPLES.http or Postman.
- Reproduce the error with a minimal request; inspect the API status and server logs.
- Read the route, controller/service (if present), model and database query.
- Make one change, rerun the failing case, then check a success case.
- Review git diff before committing.

## Local verification record (reported by learner, 25 December 2026)

MongoDB module structural verification: 42 lessons, 20 challenges, 5 projects. Five API read smoke tests passed; Student Directory CRUD, Inventory stock/integrity checks, blog search/comments/aggregation, Sales references/aggregation, and Helpdesk create/status transactions were reported passing. Six npm audits reported zero issues at that time. The earlier 20 reference-query executions had no command failures, but their returned results were not validated. The updated challenge instructions use an isolated sample database and explicit output.

This is a record of the reported local tests, not a fresh CI run or an independent security certification. Earlier dated QA reports remain historical. GitHub Pages serves static content only; run the backend locally or deploy it separately when you reach deployment.
