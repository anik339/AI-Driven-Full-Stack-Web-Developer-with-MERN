# Frontend Project 06 — Course Library Client

[Code ownership and modification guide (বাংলা)](CODE-GUIDE-BN.md)

A responsive HTML, CSS and Vanilla JavaScript client for `Backend/module-2(Express.js)/projects/06-course-library-api`.

## Run it

1. Start the backend API first: from `Backend/`, run `npm run express:project:06`.
2. Open this folder in VS Code.
3. Start the `index.html` file with the Live Server extension.
4. The default API URL is `http://127.0.0.1:4606/api`.

The backend's `.env` should contain:

```env
CLIENT_ORIGIN=http://127.0.0.1:5500
```

If Live Server uses `http://localhost:5500` instead, set `CLIENT_ORIGIN` to that exact origin and restart the API. An origin includes scheme, host and port.

## Features

- Semantic HTML forms and accessible status messages.
- Responsive CSS Grid layout and mobile breakpoint.
- Vanilla JavaScript event handling and `fetch()` API calls.
- Create, list, search, update and delete course records.
- Multipart image upload using `FormData`.
- Cookie demonstration using `credentials: 'include'`.
- Safe DOM updates using `textContent` rather than inserting untrusted HTML.

## File responsibilities

- `index.html`: semantic page structure and form controls.
- `styles.css`: design tokens, layout, form styles, cards and responsive rules.
- `config.js`: one place for the API base URL.
- `app.js`: browser-side logic, event listeners, API requests and rendering.

## Important concepts to explain

1. `defer` loads JavaScript without blocking HTML parsing and runs after the document is parsed.
2. `FormData` serializes form controls and supports file uploads.
3. `fetch()` sends HTTP requests and returns a Promise.
4. `response.ok` checks whether the HTTP status is in the success range.
5. `credentials: 'include'` allows cookies to be sent/received for cross-origin requests when the server's CORS policy allows credentials.
6. `URLSearchParams`-style encoding (`encodeURIComponent`) protects search text in the query string.
7. `createElement()` and `textContent` build cards without treating user-provided text as HTML.
8. CSS Grid and media queries adapt the layout to smaller screens.

This frontend is a local learning client, not a hosted production application.
