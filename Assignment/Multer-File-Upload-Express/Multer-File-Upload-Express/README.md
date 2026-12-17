# Multer File Upload — Express.js Assignment

A beginner-friendly Express.js application demonstrating **single-file** and **multiple-file uploads** with the Multer npm package.

## Assignment requirements

- Create a basic Express.js application.
- Use the Multer npm package.
- Implement single-file upload.
- Implement multiple-file upload.
- Push the project to GitHub and submit the repository link.

## Features

- `upload.single("file")` for one file.
- `upload.array("files", 5)` for up to five files.
- Multer disk storage in the `uploads/` directory.
- Unique stored filenames generated with Node.js `crypto.randomUUID()`.
- Allowed formats: JPG, JPEG, PNG, GIF, WEBP, and PDF.
- Maximum size: 5 MB per file.
- Centralized Multer error handling.
- Responsive HTML, CSS, and vanilla JavaScript interface.

## Technology

Node.js · Express.js · Multer · HTML5 · CSS3 · Vanilla JavaScript

## Folder structure

```text
Multer-File-Upload-Express/
├── public/
│   ├── css/styles.css
│   ├── js/app.js
│   └── index.html
├── src/
│   ├── config/multer.js
│   ├── middleware/upload-error-handler.js
│   ├── routes/upload.routes.js
│   ├── app.js
│   └── server.js
├── uploads/.gitkeep
├── .editorconfig
├── .gitignore
├── package.json
└── README.md
```

## Requirements

- Node.js 20.11.0 or newer
- npm

Check versions:

```bash
node --version
npm --version
```

## Install and run

Run these commands from this project directory:

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

For normal mode, run `npm start`.

Check API status at `http://localhost:3000/api/health`.

## API endpoints

| Method | Endpoint | Multer method | Form field |
|---|---|---|---|
| POST | `/api/upload/single` | `upload.single("file")` | `file` |
| POST | `/api/upload/multiple` | `upload.array("files", 5)` | `files` |
| GET | `/api/health` | — | — |

## Test using curl

Single file:

```bash
curl -X POST -F "file=@./sample.pdf" http://localhost:3000/api/upload/single
```

Multiple files:

```bash
curl -X POST -F "files=@./photo-one.png" -F "files=@./photo-two.jpg" http://localhost:3000/api/upload/multiple
```

On Windows PowerShell, use `curl.exe` if `curl` resolves to a PowerShell alias.

## Important code explained

### What is Multer?

Multer is Express middleware that processes `multipart/form-data`, the content type browsers use to send files. It makes uploaded file information available to the route handler.

### `upload.single("file")`

Accepts one file from the form field named `file`. Multer adds the uploaded file information to `request.file`.

### `upload.array("files", 5)`

Accepts multiple files from the form field named `files`, with a maximum of five. Multer adds the file information to `request.files`.

### `diskStorage()`

Configures the destination folder and stored filename. This project generates a unique filename to avoid overwriting files that share the same original name.

### `fileFilter()`

Checks the extension and MIME type against an allowlist before saving. This is an educational first validation step; MIME types can be spoofed, so production systems should also inspect file signatures.

### Upload limits and error middleware

The server enforces file-size and file-count limits. Centralized error middleware returns understandable messages for invalid file types and Multer errors.

## Manual testing checklist

1. Start the server and open the upload page.
2. Upload one supported file.
3. Upload two or more supported files.
4. Open the returned file links.
5. Try an unsupported file type.
6. Try a file larger than 5 MB.
7. Run `npm run check` to check JavaScript syntax.

## Git notes

- Uploaded files are stored locally in `uploads/`.
- `.gitignore` excludes uploaded user files and `node_modules/`.
- `uploads/.gitkeep` keeps the empty directory in Git.
- Do not commit `node_modules/`.

## Submission

Place this project inside the repository's `Assignment/` directory and push it to GitHub.

Suggested commit message:

```text
feat(assignment): add Express Multer single and multiple file uploads
```

Repository: https://github.com/anik339/AI-Driven-Full-Stack-Web-Developer-with-MERN
