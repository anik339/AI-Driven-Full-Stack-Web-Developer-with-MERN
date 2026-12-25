# Unified Development Setup Guide

## 1. Prerequisites

Install the following software:

- Git
- Node.js 20.11.0 or newer
- npm
- Visual Studio Code
- MongoDB Community Server (for MongoDB exercises)
- MongoDB Shell (mongosh)

Verify installation:

```powershell
git --version
node --version
npm --version
mongosh --version
```

## 2. Clone the Repository

```powershell
git clone https://github.com/anik339/AI-Driven-Full-Stack-Web-Developer-with-MERN.git
cd AI-Driven-Full-Stack-Web-Developer-with-MERN
```

## 3. Frontend Modules

Frontend learning modules are located in:

`frontend/modules/`

Most HTML, CSS and JavaScript practice lessons can be opened directly through their HTML files in a browser.

Open the relevant module README before starting an exercise.

## 4. Backend Setup

Open PowerShell in the repository root:

```powershell
cd Backend
npm install
```

Run the main verification commands:

```powershell
npm test
npm run verify
npm run problems:all
```

## 5. Node.js Learning Module

```powershell
cd "Backend\module-1(node.js)"
npm install
npm test
npm run verify
npm run problems:all
```

## 6. Express.js Learning Module

```powershell
cd "Backend\module-2(Express.js)"
npm install
npm run verify
npm test
npm run problems:all
```

## 7. MongoDB Learning Module

```powershell
cd "Backend\module-3(MongoDB)"
npm install
```

Ensure MongoDB is running locally before executing database exercises.

```powershell
npm run verify
npm run problems
npm run seed
```

The seed command requires mongosh and a running local MongoDB server.

## 8. Multer Assignment

Navigate to:

`Assignment/Multer-File-Upload-Express/Multer-File-Upload-Express`

Then run:

```powershell
npm install
npm run check
npm run dev
```

## 9. Important Notes

- Install dependencies in the relevant project directory.
- Do not install dependencies inside node_modules.
- Do not commit .env files or credentials.
- Check the individual README before running a project.
- Some exercises require MongoDB or other local services.
- Commands may differ between individual projects.

## 10. Git Verification

```powershell
git status
git diff --check
```
