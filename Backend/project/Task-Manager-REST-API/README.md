# TaskFlow — Task Manager REST API

A hands-on **Node.js + Express.js 5** project for learning REST API development with a responsive task dashboard, file-based persistence, validation, structured error responses, and automated tests.

> **Project status:** Learning and portfolio practice project. It runs locally and is **not** a production-ready, authenticated multi-user service.
>
> **Bangla setup guide:** [docs/START-HERE-BN.md](docs/START-HERE-BN.md)

## Tech Stack

- **Backend:** Node.js 18+, Express.js 5, CommonJS
- **Frontend:** HTML5, CSS3, vanilla JavaScript (served by Express)
- **Storage:** Local JSON file (`data/tasks.json`)
- **Testing:** Node.js built-in `node:test` runner
- **API testing:** Postman collection included

## Features

- Create, view, edit, delete, and complete tasks
- Responsive browser dashboard
- Search, filter by status and priority, sort, and paginate tasks
- Task priority, due dates, and task statistics
- RESTful routes and HTTP status codes
- Server-side request validation
- Centralized error handling and request IDs
- Local JSON persistence (tasks survive a normal server restart)
- Basic security-related HTTP response headers
- Automated unit tests and HTTP API tests
- Bengali practice guides and API documentation

## Project Structure

```text
Task-Manager-REST-API/
├── .env.example
├── .gitignore
├── README.md
├── package.json
├── server.js
├── src/
│   ├── app.js
│   ├── config.js
│   ├── controllers/tasks-controller.js
│   ├── routes/tasks.js
│   ├── repositories/task-repository.js
│   ├── middleware/error-handler.js
│   └── utils/
│       ├── http-error.js
│       └── validation.js
├── public/
│   ├── index.html
│   ├── styles.css
│   └── app.js
├── data/
│   └── example-tasks.json
├── postman/
│   └── TaskFlow.postman_collection.json
├── scripts/
│   ├── seed.js
│   └── check.js
├── tests/
│   ├── api.test.js
│   ├── repository.test.js
│   └── validation.test.js
└── docs/
    ├── API-REFERENCE.md
    ├── START-HERE-BN.md
    ├── POSTMAN-GUIDE-BN.md
    ├── PRACTICE-ROADMAP-BN.md
    └── COMMON-ERRORS-BN.md
```

## How to Run Locally

**Requirements:** Node.js 18+ and npm.

Open the **`Task-Manager-REST-API`** folder in VS Code (the one that contains this project's `package.json`). Then run:

```powershell
npm install
npm run seed
npm start
```

`npm run seed` is optional: it adds **four demo tasks** only when there are no existing tasks. It does not overwrite existing tasks. For development with automatic restart:

```powershell
npm run dev
```

### URLs

| Purpose | URL |
|---|---|
| Dashboard | http://localhost:4500 |
| Health check | http://localhost:4500/api/health |
| Tasks API | http://localhost:4500/api/tasks |
| Task statistics | http://localhost:4500/api/tasks/stats |

Keep the server terminal open while visiting these URLs. Stop with **Ctrl + C**.

### Optional Port Configuration

The default port is `4500`. To run on port `4600` in PowerShell:

```powershell
$env:PORT=4600
npm start
```

The included `.env.example` documents available settings. **This project does not automatically load `.env` files**; configuration is read from process environment variables.

## REST API Endpoints

| Method | Endpoint | Description | Typical status |
|---|---|---|---|
| GET | `/api/health` | Server status | 200 |
| GET | `/api/tasks` | List, search, filter, sort, paginate | 200 |
| GET | `/api/tasks/stats` | Task counts and overdue stats | 200 |
| GET | `/api/tasks/:id` | Get one task | 200 / 404 |
| POST | `/api/tasks` | Create a new task | 201 |
| PATCH | `/api/tasks/:id` | Update a task | 200 / 404 |
| DELETE | `/api/tasks/:id` | Delete a task | 204 / 404 |

### Create a Task — Example

**Request:** `POST http://localhost:4500/api/tasks`

```json
{
  "title": "Build Express REST API",
  "description": "Practice Node.js and Express.js",
  "status": "todo",
  "priority": "high",
  "dueDate": "2027-01-15"
}
```

`title` is required (3–120 characters). Allowed `status` values: `todo`, `in_progress`, `done`; allowed `priority` values: `low`, `medium`, `high`. `dueDate` accepts a valid `YYYY-MM-DD` date or `null`.

### Update a Task — Example

**Request:** `PATCH http://localhost:4500/api/tasks/<task-id>`

```json
{
  "status": "done"
}
```

### List and Filter — Example

```text
GET /api/tasks?status=todo&priority=high&search=express&page=1&limit=10&sortBy=dueDate&order=asc
```

See the complete reference: [docs/API-REFERENCE.md](docs/API-REFERENCE.md).

## Testing

Run these commands from the project folder:

```powershell
npm run check      # syntax check for JavaScript files
npm run test:unit  # validation and repository tests
npm run test:api   # HTTP API tests (Express must be installed)
npm test           # all automated tests
```

For manual tests, import `postman/TaskFlow.postman_collection.json` into Postman. Start the API server first for the included example requests. See [docs/POSTMAN-GUIDE-BN.md](docs/POSTMAN-GUIDE-BN.md).

## Try It Without Postman (PowerShell)

With the server running in another terminal:

```powershell
Invoke-RestMethod http://localhost:4500/api/health
Invoke-RestMethod http://localhost:4500/api/tasks
Invoke-RestMethod -Uri http://localhost:4500/api/tasks -Method Post -ContentType 'application/json' -Body '{"title":"My first task","priority":"high"}'
```

## What I Practice in This Project

- Node.js modules, file operations, and asynchronous JavaScript
- Express routes, middleware, controllers, and request/response handling
- API input validation and centralized error handling
- Separation of application, routes, controller, and persistence layers
- CRUD functionality and HTTP testing
- Git/GitHub project documentation

**Practice challenge:** After running the project, independently add a new field or business rule, write a test for it, and explain which files you changed.

## Limitations and Next Steps

- **No user authentication or authorization** — not safe for public use with real user information.
- **No MongoDB** — JSON storage is intended for a single local Node.js process.
- **No production deployment** — HTTPS, rate limiting, monitoring, backups, and multi-instance data handling have not been set up.
- **Next upgrade:** Integrate MongoDB + Mongoose, then add authentication and role-based authorization.
- Never commit `node_modules/`, `.env`, secrets, or runtime task data.

## Documentation

- [Bangla start guide](docs/START-HERE-BN.md)
- [API reference](docs/API-REFERENCE.md)
- [Postman guide](docs/POSTMAN-GUIDE-BN.md)
- [Learning roadmap](docs/PRACTICE-ROADMAP-BN.md)
- [Common errors](docs/COMMON-ERRORS-BN.md)

---

**Main GitHub Repository:** [AI-Driven-Full-Stack-Web-Developer-with-MERN](https://github.com/anik339/AI-Driven-Full-Stack-Web-Developer-with-MERN)

*Built for practicing Node.js and Express.js as part of a MERN learning journey.*
