# REST API Reference

Base URL: `http://localhost:4500` (or configured `PORT`). Content-Type for write requests: `application/json`.

| Method | Path | Success status | Purpose |
|---|---|---:|---|
| GET | `/api/health` | 200 | Check if server responds |
| GET | `/api/tasks` | 200 | List tasks, filter, sort, paginate |
| GET | `/api/tasks/stats` | 200 | Get total, status and overdue statistics |
| GET | `/api/tasks/:id` | 200 / 404 | Read one task |
| POST | `/api/tasks` | 201 | Create task |
| PATCH | `/api/tasks/:id` | 200 / 404 | Edit fields or mark completed |
| DELETE | `/api/tasks/:id` | 204 / 404 | Delete one task (empty response body) |

## Create a task

```http
POST /api/tasks
Content-Type: application/json

{
  "title": "Build Node.js API",
  "description": "Practice Express controllers and middleware",
  "status": "todo",
  "priority": "high",
  "dueDate": "2027-01-15"
}
```

`title` is required (3–120 chars). `description` is optional (max 1000 chars). Status: `todo`, `in_progress`, `done`. Priority: `low`, `medium`, `high`. `dueDate` is a valid `YYYY-MM-DD` date or `null`.

Success (HTTP 201):

```json
{
  "data": {
    "id": "generated-uuid",
    "title": "Build Node.js API",
    "description": "Practice Express controllers and middleware",
    "status": "todo",
    "priority": "high",
    "dueDate": "2027-01-15",
    "createdAt": "generated-ISO-timestamp",
    "updatedAt": "generated-ISO-timestamp"
  },
  "message": "Task created successfully."
}
```

## Update task

```http
PATCH /api/tasks/<id>
Content-Type: application/json

{"status":"done"}
```

## List & filter

```text
/api/tasks?status=todo&priority=high&search=express&page=1&limit=10&sortBy=dueDate&order=asc
```

Allowed `sortBy`: `createdAt`, `updatedAt`, `dueDate`, `title`, `priority`. Allowed `order`: `asc`, `desc`. `page` >= 1, `limit` 1–100. `search` max 100 characters. Response is `{ "data": [...], "meta": { "total", "page", "limit", "pageCount", "hasNext", "hasPrevious" } }`.

## Errors

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "title is required.",
    "requestId": "generated-uuid"
  }
}
```

Server-side error details are not exposed in production API output. Do not store secrets in tasks, because this local learning API has no authentication.

## Useful PowerShell commands

```powershell
Invoke-RestMethod http://localhost:4500/api/health
Invoke-RestMethod http://localhost:4500/api/tasks
Invoke-RestMethod -Uri http://localhost:4500/api/tasks -Method Post -ContentType 'application/json' -Body '{"title":"My first task","priority":"high"}'
```
