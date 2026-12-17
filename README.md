# AI-Driven Full-Stack Web Developer with MERN

**Anik Chandra Dey**  
Computer Science & Engineering Student | Aspiring Full-Stack Developer  
American International University-Bangladesh (AIUB)

**Learn • Practice • Build • Improve**

[![GitHub](https://img.shields.io/badge/GitHub-anik339-181717?logo=github&logoColor=white)](https://github.com/anik339)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?logo=express&logoColor=white)

## About This Repository

This repository documents my hands-on journey from **HTML, CSS, and JavaScript** to **Node.js, Express.js**, and eventually complete **MERN stack applications**.

It brings together organized lessons, commented practice code, problem-solving challenges, assignments, frontend portfolio demos, backend APIs, and practical projects. My goal is to understand the concepts, write code independently, fix bugs, and build useful applications.

> **Progress note:** “Covered” means learning materials and examples are organized for that topic. It does not automatically mean I have mastered every concept or independently completed every exercise.

## Technology Stack

| Area | Technologies and tools |
|---|---|
| Frontend | HTML5, CSS3, Tailwind CSS, Responsive Design |
| Programming | JavaScript (ES6+), DOM, Events, OOP, Promises, Async/Await |
| Backend | Node.js, Express.js, REST APIs |
| API development | Routing, Middleware, Validation, Error Handling, HTTP Methods |
| Testing and debugging | Postman, Browser DevTools, Node.js Tests |
| Workflow | VS Code, Git, GitHub, npm, AI-assisted Development |
| Next to learn | MongoDB, Mongoose, Authentication, React.js, Full MERN Integration |

## Frontend Learning Modules

The frontend learning archive contains **9 organized modules**.

| Module | Topic | Materials |
|:---:|---|:---:|
| 01 | HTML Fundamentals | ✅ Covered |
| 02 | CSS Fundamentals | ✅ Covered |
| 03 | Tailwind CSS | ✅ Covered |
| 04 | Responsive Web Design, AI Tools & GitHub Collaboration | ✅ Covered |
| 05 | Claude Code Setup & AI-Assisted Workflow | ✅ Covered |
| 06 | Foundation of JavaScript | ✅ Covered |
| 07 | Important JavaScript Concepts, DOM & Events | ✅ Covered |
| 08 | Asynchronous JavaScript | ✅ Covered |
| 09 | Git, GitHub, JavaScript & OOP | ✅ Covered |

- [Frontend Modules](./frontend/modules/)
- [Frontend Learning Resources](./frontend/modules/LEARNING_RESOURCES_INDEX.md)
- [Frontend Guide](./frontend/README.md)
- [Frontend Problem-Solving Hub](./Problem-Solving/)

### Featured Frontend Projects

These projects focus on **HTML, CSS, and Vanilla JavaScript**. Some use sample data or browser storage rather than a backend.

| # | Project | Source |
|:---:|---|---|
| 01 | Personal Portfolio | [View code](./frontend/projects/01-personal-portfolio/) |
| 02 | E-commerce Storefront | [View code](./frontend/projects/02-ecommerce-storefront/) |
| 03 | Admin Analytics Dashboard | [View code](./frontend/projects/03-admin-analytics-dashboard/) |
| 04 | Project Management / Kanban Board | [View code](./frontend/projects/04-project-management-kanban/) |
| 05 | Job & Internship Portal | [View code](./frontend/projects/05-job-internship-portal/) |

**Important:** These frontend projects are learning demos, not deployed full-stack production apps. Features such as checkout and job applications are demonstrations, not real payment or submission systems.

## Backend Learning Modules

### Module 01 — Node.js

**18 lessons | 50 problem-solving exercises | 5 practice projects**

**Key topics:**

- Node.js introduction, runtime, architecture, and event loop
- Global objects and built-in/custom modules
- File System and JSON file handling
- HTTP server creation and manual routing
- URL parsing and query strings
- Sync/async code, callbacks, promises, async/await
- Environment variables, npm, `package.json`, and debugging

**Folder:** [Backend/module-1(node.js)](./Backend/module-1%28node.js%29/)

Practice projects: Weather Monitor, Notes Knowledge Base, Team Kanban, Booking Scheduler, and Inventory Store.

### Module 02 — Express.js

**30 lessons | 60 API challenges | 6 practice projects**

**Key topics:**

- Express installation and basic servers
- Postman and API testing
- Static/dynamic routing, URL parameters, and query strings
- Request/response objects, HTTP methods, and status codes
- HTML/JSON responses and Nodemon
- Middleware and Express Router
- Multer multipart file uploads and third-party middleware (Morgan, CORS, Helmet)
- Cookies, `.env`, `.gitignore`, and `dotenv`
- Industry-inspired folder structure, REST API CRUD, undefined routes and 404 handling
- Validation, centralized error handling, and API security basics
- Node.js event loop, libuv, V8, and AI API integration concepts

**Folder:** [Backend/module-2(Express.js)](./Backend/module-2%28Express.js%29/)

Practice projects: Helpdesk Tickets, Inventory & Orders, Appointment Booking, Team Task Tracker, AI Knowledge Desk (demo), and Course Library API.

> The backend modules provide practice material. Production-grade databases, multi-user authentication, deployment, and security hardening are separate learning stages.

### New Express Project — Course Library API

A practical project that combines the latest class topics: middleware, Multer file uploads, third-party middleware, signed cookies, dotenv configuration, standard folder structure, REST CRUD, validation, 404 handling and automated tests.

- [Backend API source and full code explanation](./Backend/module-2%28Express.js%29/projects/06-course-library-api/)
- [Matching HTML/CSS/JavaScript frontend client](./frontend/projects/06-course-library-client/)

The API uses an in-memory repository for learning; it is not MongoDB-backed or production authentication.

## Featured Backend Project — TaskFlow

### Task Manager REST API (Node.js + Express.js)

TaskFlow is a practical backend capstone with a responsive browser dashboard and a REST API.

**Main features:**

- Create, view, edit, and delete tasks
- Mark tasks as completed
- Search, filter, sort, and paginate tasks
- Task status, priority, due dates, and statistics
- Server-side validation and HTTP status codes
- Express middleware and centralized error handling
- JSON-file data persistence for local development
- Postman collection, API docs, and automated test files

**API endpoints:**

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/api/health` | Server health |
| `GET` | `/api/tasks` | List/search/filter tasks |
| `GET` | `/api/tasks/stats` | Task statistics |
| `GET` | `/api/tasks/:id` | View a task |
| `POST` | `/api/tasks` | Create a task |
| `PATCH` | `/api/tasks/:id` | Update a task |
| `DELETE` | `/api/tasks/:id` | Delete a task |

**Project location in my local folder:** `Backend/project/Task-Manager-REST-API/`

**Dashboard (when running locally):** `http://localhost:4500`

**Current scope:** This project uses local JSON storage, **not MongoDB**. Full HTTP test results and independent implementation still need to be verified locally.

## Study Guides

- [Start Here — Bengali repository guide](./START-HERE-BN.md)
- [Frontend Code Tour — Bengali](./FRONTEND-CODE-TOUR-BN.md)
- [Backend Code Tour — Bengali](./Backend/CODE-TOUR-BN.md)
- [GitHub Push Guide — Bengali](./GITHUB_PUSH_GUIDE_BN.md)
- [Changelog](./CHANGELOG.md)
- [QA Report — English](./QA_REPORT.md)
- [QA Report — বাংলা](./QA_REPORT_BN.md)

## Problem-Solving Practice

| Area | Organized challenges |
|---|---:|
| Frontend Modules 01–09 | 450 |
| Node.js | 50 |
| Express.js | 60 |
| **Total available exercises** | **560** |

This is the number of **prepared exercises**, not a claim that I personally solved all 560 without help.

- [Combined 560-exercise index](./PRACTICE-INDEX.md)
- [Frontend Problem Solving](./Problem-Solving/)
- Node.js: `Backend/module-1(node.js)/problem-solving/`
- Express.js: `Backend/module-2(Express.js)/problem-solving/`
- [Assignments](./Assignment/)
- [Additional Frontend Projects](./Frontend-Projects/)

## Repository Structure

```text
AI-Driven-Full-Stack-Web-Developer-with-MERN/
├── frontend/
│   ├── modules/                  # Frontend Modules 01–09
│   └── projects/                 # 5 frontend demos + 1 API-connected client
├── Backend/
│   ├── package.json
│   ├── module-1(node.js)/
│   │   ├── practice-code/
│   │   ├── problem-solving/
│   │   ├── projects/
│   │   └── resource/
│   ├── module-2(Express.js)/
│   │   ├── practice-code/
│   │   ├── problem-solving/
│   │   ├── projects/
│   │   └── resource/
│   └── project/
│       └── Task-Manager-REST-API/ # Standalone TaskFlow capstone
├── Problem-Solving/              # Frontend exercises
├── Assignment/
├── Frontend-Projects/
├── Ostad_Learning_Tracker/
├── index.html
├── .gitignore
└── README.md                      # This file (repository root)
```

> This structure combines the original frontend archive and the later backend/project packages. Confirm the `Backend` and `Task-Manager-REST-API` folders have been pushed before treating those paths as available on GitHub.

## How to Run the Code

### Requirements

- [Node.js](https://nodejs.org/) 18 or newer and npm
- VS Code, Git, and a browser
- Live Server extension for frontend demos
- Postman (optional)

### Frontend

Open any `frontend/projects/.../index.html` using VS Code **Live Server**. Use Chrome DevTools for Console and Network debugging.

### Node.js

Open a terminal in the **`Backend`** folder (the one containing its own `package.json`):

```powershell
cd "D:\AI-Driven-Full-Stack-Web-Developer-with-MERN\Backend"
npm run lesson:01
npm run problems:all
```

### Express.js

From the same `Backend` folder:

```powershell
npm install
npm run express:lesson:01
# New class topics: npm run express:lesson:21 ... express:lesson:30
# Integrated new-topic project: npm run express:project:06
```

Stop any active server with `Ctrl + C`, then run:

```powershell
npm run express:problems:all
npm run express:problems:outputs
npm run express:test
npm run express:verify
```

### Course Library — New Express Class Project

From `Backend/` run `npm run express:project:06`. For the matching browser client, open `frontend/projects/06-course-library-client/index.html` with Live Server. The API defaults to `http://127.0.0.1:4606`; if Live Server uses a different origin, update `CLIENT_ORIGIN` in the project `.env`. See the project README for setup and tests.

### TaskFlow — Task Manager

Open the directory that contains TaskFlow's **own `package.json`**:

```powershell
cd "D:\AI-Driven-Full-Stack-Web-Developer-with-MERN\Backend\project\Task-Manager-REST-API"
npm install
npm run seed
npm start
```

Open `http://localhost:4500` in your browser. To check the test suite:

```powershell
npm test
```

**Common error: `ENOENT ... package.json`.** This means the terminal is in the wrong folder. Run `Get-Location` and `dir package.json` before starting npm scripts.

## Learning Roadmap

### Materials already organized

- [x] HTML5 and CSS3
- [x] Tailwind CSS and responsive design
- [x] JavaScript fundamentals, DOM, events, async programming, and OOP
- [x] Git, GitHub, and AI-assisted coding workflow
- [x] Node.js — 18 learning topics
- [x] Express.js — 30 learning topics
- [x] TaskFlow capstone source code

### Practical milestones and next modules

- [ ] Independently rebuild TaskFlow and Course Library features and confirm their HTTP tests
- [ ] MongoDB and Mongoose
- [ ] Authentication and authorization (password hashing, JWT, protected routes)
- [ ] React.js (components, hooks, routing, state)
- [ ] Connect React with the Node.js/Express REST API
- [ ] Build and deploy a complete MERN application
- [ ] Improve testing, accessibility, performance, and security

## Project Status and Limitations

- Having solution files is not proof of independent problem-solving mastery.
- Frontend demo projects are not connected to production backend services.
- TaskFlow stores data in local JSON files and is intended for learning.
- Automated and manual tests should be run locally before claiming deployment readiness.
- Never commit `node_modules/`, `.env`, API keys, secrets, or private user data.

## Contact

**Anik Chandra Dey**  
CSE Student, American International University-Bangladesh  
GitHub: [github.com/anik339](https://github.com/anik339)

---

**Learn one concept. Solve one problem. Build one project. Repeat.**
