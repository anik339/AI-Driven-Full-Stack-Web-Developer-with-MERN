# TaskFlow — Complete Task Manager REST API

A practical **Node.js + Express.js 5** learning project with a full REST API, beautiful responsive browser dashboard, layered backend architecture, JSON persistence, validation, central error handling, Postman Collection and automated tests.

> বাংলা Guide: [`docs/START-HERE-BN.md`](docs/START-HERE-BN.md)
>
> This is a **learning project**, not a production-ready multi-user application. No authentication or real database is included.

## Run (VS Code / PowerShell)

Requires Node.js 18+ and npm. Open **this folder** in VS Code (the folder containing `package.json`).

```powershell
npm install
npm run seed    # optional: 4 demo tasks
npm start
```

Browser dashboard → **http://localhost:4500**

API endpoint → **http://localhost:4500/api/tasks**

Stop server with `Ctrl + C`.

```powershell
npm run dev        # auto restart on code changes (Node.js built-in watch mode)
npm test           # all automated tests (requires npm install)
npm run test:unit # validation + repository tests (no Express required)
npm run check     # syntax check of all JS files
```

## What it includes

- Browser dashboard: create, edit, delete, mark complete, search, status & priority filtering, sorting, pagination
- REST endpoints: list, get one, create, partial update, delete, health and statistics
- Server-side validation: title length, valid status/priority, due date, allowed fields, pagination parameters
- File persistence: tasks saved in `data/tasks.json`, safe serialized writes for one Node process
- Centralized error handler, request IDs and basic security headers
- Automated unit & HTTP integration tests with `node:test`
- Importable Postman collection, Bengali study guide and 15 progressive exercises

## Project structure

```text
Task-Manager-REST-API/
├── server.js                     # HTTP server and startup
├── src/
│   ├── app.js                    # Express app and middleware
│   ├── routes/tasks.js           # Task HTTP endpoints
│   ├── controllers/tasks-controller.js
│   ├── repositories/task-repository.js
│   ├── middleware/error-handler.js
│   └── utils/validation.js
├── public/                       # Browser dashboard HTML, CSS, JS
├── data/                         # Local JSON persistence (ignored in git)
├── tests/                        # Unit and HTTP tests
├── scripts/                      # Seed demo data; source checks
├── docs/                         # Bengali guide + API reference
└── postman/                      # Importable Postman Collection
```

## API summary

| Method | Endpoint | Meaning |
|---|---|---|
| GET | `/api/health` | Server health |
| GET | `/api/tasks` | List/search/filter/sort/paginate |
| GET | `/api/tasks/stats` | Count per status + overdue |
| GET | `/api/tasks/:id` | Read one task |
| POST | `/api/tasks` | Create task (201) |
| PATCH | `/api/tasks/:id` | Update task fields |
| DELETE | `/api/tasks/:id` | Delete task (204) |

API field and query reference: [`docs/API-REFERENCE.md`](docs/API-REFERENCE.md).

## Portfolio checklist

- [ ] Explain each backend layer in your own words
- [ ] Create task using Postman
- [ ] Edit and delete tasks using both UI and API
- [ ] Add your own business rule and its test
- [ ] Push source to GitHub without `node_modules` or private data
- [ ] After learning MongoDB, replace repository layer with a real database

### Security/production limitations

No login/authentication, authorization, rate limiting, transactions across processes, database backups, user accounts, TLS termination, distributed locking or cloud deployment are provided. This app binds to `127.0.0.1` by default so it stays on your own machine. Do not expose it to the public internet or enter secrets into task descriptions.

Official Express docs: https://expressjs.com/en/5x/guide/routing/ and https://expressjs.com/en/5x/guide/error-handling/.
