# MERN Architecture Guide

## 1. Current Repository Architecture

```mermaid
flowchart TD
    A[Learning Repository] --> B[Frontend Modules]
    A --> C[Backend Modules]
    A --> D[Assignments and Projects]
    B --> E[HTML CSS Tailwind JavaScript]
    C --> F[Node.js]
    C --> G[Express.js]
    C --> H[MongoDB]
    D --> I[TaskFlow REST API]
```

The repository contains independent learning modules and projects.
It is not yet a single integrated MERN application.

## 2. Current TaskFlow Architecture

```mermaid
flowchart LR
    A[Browser Dashboard] --> B[Express REST API]
    B --> C[Routes]
    C --> D[Controllers]
    D --> E[Validation]
    E --> F[Task Repository]
    F --> G[(JSON File Storage)]
```

TaskFlow uses HTML, CSS and JavaScript on the frontend,
Node.js and Express on the backend, and JSON file persistence.

React and MongoDB are not currently used by TaskFlow.

## 3. REST API Request Flow

```mermaid
sequenceDiagram
    participant UI as Browser
    participant API as Express API
    participant C as Controller
    participant R as Repository
    participant S as JSON Storage
    UI->>API: POST /api/tasks
    API->>C: Route request
    C->>C: Validate input
    C->>R: Create task
    R->>S: Persist task
    S-->>R: Write completed
    R-->>C: Created record
    C-->>UI: HTTP 201
```

## 4. TaskFlow API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/health | Service health |
| GET | /api/tasks | List and filter |
| GET | /api/tasks/stats | Task statistics |
| GET | /api/tasks/:id | Read task |
| POST | /api/tasks | Create task |
| PATCH | /api/tasks/:id | Update task |
| DELETE | /api/tasks/:id | Delete task |

## 5. TaskFlow Data Model

```mermaid
erDiagram
    TASK {
        string id PK
        string title
        string description
        string status
        string priority
        string dueDate
        string createdAt
        string updatedAt
    }
```

- Status: todo, in_progress, done
- Priority: low, medium, high
- Storage: JSON file
- Identifier: UUID
- Due date: optional

## 6. MongoDB Learning Database

```mermaid
flowchart TD
    A[(mern_learning)] --> B[students collection]
    A --> C[products collection]
    A --> D[orders collection]
```

The MongoDB module separately covers CRUD, aggregation,
indexing, schema validation, relationships and transactions.

The diagram shows the learning collections rather than
asserting unverified relationships between documents.

### MongoDB Practical Projects

1. Student Directory API
2. Inventory and Stock Control API
3. Blog and Knowledge Base API
4. Sales Analytics and Reporting API
5. Helpdesk Ticketing and Activity API

## 7. Target MERN Architecture

```mermaid
flowchart LR
    A[React Frontend] -->|HTTP JSON| B[Express REST API]
    B --> C[Controllers]
    C --> D[Mongoose or MongoDB Driver]
    D --> E[(MongoDB Atlas)]
    B --> F[Validation and Error Handling]
```

This is the proposed future architecture, not a deployed
or currently verified integration.

## 8. Security and Reliability

- Keep credentials in environment variables.
- Never commit database passwords or connection strings.
- Validate incoming API requests.
- Use appropriate HTTP response codes.
- Apply authentication before exposing private user data.
- Test database integration before deployment.

## Related Documentation

- [Setup Guide](SETUP-GUIDE.md)
- [Project Structure](PROJECT-STRUCTURE.md)
- [TaskFlow API Reference](../Backend/project/Task-Manager-REST-API/docs/API-REFERENCE.md)
