# Project 06 — Course Library REST API

A practical Express.js 5 learning project that brings the latest class topics together: middleware, Multer multipart uploads, third-party middleware, cookies, `.env`/`dotenv`, an industry-inspired folder structure, REST CRUD routes and a correct 404 handler.

> **Learning scope:** This project uses an in-memory repository so the folder structure and HTTP flow stay easy to understand. Course records reset when the server restarts. It is not a production authentication service or a production file-storage system.

## 1. What you will learn

- Build an Express app separately from the server entry point.
- Register middleware in the correct order.
- Use `helmet`, `morgan`, `cors`, `cookie-parser`, `dotenv` and `multer`.
- Receive `multipart/form-data` and safely generate stored filenames.
- Set, read and clear an HTTP-only signed demo cookie.
- Keep routes, controllers, services, repositories, configuration and middleware separate.
- Implement RESTful `GET`, `POST`, `PATCH` and `DELETE` endpoints.
- Validate request data and return meaningful HTTP status codes.
- Handle unknown routes and unexpected errors centrally.
- Test API behavior with Node's built-in test runner and `fetch`.

## 2. Folder structure and each file's responsibility

```text
06-course-library-api/
├── .env.example                 # Safe configuration template
├── .gitignore                   # Excludes secrets, dependencies and uploaded files
├── package.json                 # Project scripts and dependencies
├── server.js                    # Starts and gracefully stops the HTTP server
├── app.test.js                  # Automated HTTP and upload tests
├── API-EXAMPLES.http             # Requests for VS Code REST Client
├── uploads/                     # Generated uploads; not committed to Git
└── src/
    ├── app.js                   # Creates Express app and registers middleware/routes
    ├── config/
    │   └── env.js                # Loads and validates environment configuration
    ├── errors/
    │   └── AppError.js           # Error class with HTTP status code
    ├── repositories/
    │   └── courseRepository.js   # Reads/writes course records (in memory)
    ├── services/
    │   └── courseService.js      # Business rules and validation
    ├── controllers/
    │   ├── courseController.js   # Converts service results to HTTP responses
    │   └── uploadController.js   # Returns uploaded file metadata
    ├── routes/
    │   ├── courseRoutes.js       # Course API URL mapping
    │   ├── uploadRoutes.js       # Multipart upload endpoint
    │   └── sessionRoutes.js      # Cookie demonstration endpoints
    └── middleware/
        ├── uploadMiddleware.js  # Multer storage, size and type rules
        ├── notFound.js           # JSON 404 fallback
        └── errorHandler.js       # Central error response handler
```

### Request flow for creating a course

```text
Browser / Postman
      ↓ POST /api/courses
app.js middleware (Helmet → CORS → Morgan → JSON parser → Cookie parser)
      ↓
courseRoutes.js
      ↓
courseController.js
      ↓
courseService.js (validation and business rules)
      ↓
courseRepository.js (in-memory data operation)
      ↓
JSON response with HTTP 201
```

### Request flow for file upload

```text
multipart/form-data (field name: file)
      ↓
POST /api/uploads
      ↓
Multer middleware (type + extension + size limit)
      ↓
uploadController.js
      ↓
201 response with a public /uploads/<generated-name> URL
```

## 3. Setup in VS Code

**Requirement:** Node.js 18+ and npm.

1. Open the repository's `Backend/` folder in VS Code.
2. Run `npm install` once from the `Backend/` terminal. The root Backend package installs the dependencies used by this module.
3. Open this project folder and copy `.env.example` to `.env`:

```powershell
Copy-Item .env.example .env
```

4. Change `COOKIE_SECRET` in `.env` to a long random local value.
5. From `Backend/`, start the project:

```powershell
npm run express:project:06
```

The API runs at `http://127.0.0.1:4606` by default. Keep the terminal open. Stop with `Ctrl + C`.

Alternatively, open this project folder directly and run `npm install` followed by `npm start`.

## 4. API endpoints

| Method | Endpoint | Purpose | Success status |
|---|---|---|---:|
| GET | `/api/health` | API health check | 200 |
| GET | `/api/courses` | List all courses | 200 |
| GET | `/api/courses?search=express` | Search courses | 200 |
| GET | `/api/courses/:id` | Read one course | 200 |
| POST | `/api/courses` | Create a course | 201 |
| PATCH | `/api/courses/:id` | Update selected fields | 200 |
| DELETE | `/api/courses/:id` | Delete a course | 200 |
| POST | `/api/uploads` | Upload one image | 201 |
| POST | `/api/session/demo` | Set a signed demo cookie | 200 |
| GET | `/api/session` | Read the demo cookie | 200 |
| DELETE | `/api/session` | Clear the demo cookie | 200 |

### Create course request

`POST http://127.0.0.1:4606/api/courses`

```json
{
  "title": "JavaScript Essentials",
  "instructor": "Sam Learner",
  "level": "Beginner",
  "description": "A practical JavaScript course."
}
```

Allowed levels: `Beginner`, `Intermediate`, `Advanced`.

### Upload request

- Method: `POST`
- URL: `http://127.0.0.1:4606/api/uploads`
- Body type: `form-data`
- Field name: `file`
- Field type: `File`
- Allowed extensions/MIME types: JPG/JPEG, PNG, WEBP
- Default maximum file size: 3 MB (configurable up to 10 MB)

Do not manually set the `Content-Type` header for browser `FormData`; the browser generates the multipart boundary.

## 5. Frontend client

The matching vanilla JavaScript frontend is in:

`frontend/projects/06-course-library-client/`

Open that folder with VS Code Live Server. The default allowed frontend origin is `http://127.0.0.1:5500`. If your Live Server uses another origin, update `CLIENT_ORIGIN` in this project's `.env` and restart the API.

## 6. Run automated tests

From `Backend/`:

```powershell
npm run express:test
npm run express:verify
```

The test suite checks health, course CRUD, validation, 404 handling, signed cookies, valid multipart upload and unsupported file types. Tests use a temporary upload directory and remove it afterwards.

## 7. How to explain this project in your own words

- **`server.js`:** starts listening. It does not contain route logic.
- **`app.js`:** assembles the app. Middleware order is visible in one place.
- **Route:** connects an HTTP method and URL to a controller.
- **Controller:** handles HTTP details such as `req`, `res` and status codes.
- **Service:** contains validation and business rules, so they can be reused without HTTP.
- **Repository:** hides the storage implementation. Later, a MongoDB repository can replace this in-memory version.
- **Middleware:** runs between request arrival and response completion. Multer handles multipart file parsing; cookie-parser reads cookies; Morgan logs requests; Helmet adds security headers; CORS controls browser cross-origin access.
- **404 middleware:** runs after valid routes, when no route matched.
- **Error handler:** receives errors forwarded by Express and returns a consistent JSON response.

## 8. Important limitations and security notes

- This is an educational project. Course records live in memory and reset after restart; no MongoDB is connected.
- The cookie endpoint is only a signed-cookie demonstration. It does not authenticate a person or protect private data.
- The upload filter checks the declared MIME type and file extension. These can be spoofed; production systems should inspect file signatures, scan files, enforce access controls and consider cloud storage.
- The uploaded images are publicly served by this demo. Do not upload private documents.
- CORS is not authentication. Only the configured frontend origin is allowed by this sample.
- For production, add a real database, authentication/authorization, rate limiting, logging/monitoring, HTTPS, backups, deployment configuration and security review.

## 9. Further practice

1. Add a `category` field to courses with validation and tests.
2. Add pagination to `GET /api/courses`.
3. Replace the in-memory repository with MongoDB + Mongoose after studying those topics.
4. Add role-based access only after implementing and understanding authentication.
