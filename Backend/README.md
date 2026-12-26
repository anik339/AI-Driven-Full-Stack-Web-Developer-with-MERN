# MERN Backend Learning Workspace

**Node.js | Express.js | MongoDB | Mongoose**

This directory contains my structured backend development learning materials, practical exercises, coding challenges, and API development projects.

The goal is to understand backend concepts, write maintainable code, develop REST APIs, work with databases, and gradually build complete MERN applications.

---

## Backend Learning Modules

| Module | Technology | Lessons | Challenges | Projects |
|---|---|---:|---:|---:|
| Module 01 | Node.js | 18 | 50 | 5 |
| Module 02 | Express.js | 30 | 60 | 6 |
| Module 03 | MongoDB | 42 | 20 | 5 |
| **Total** | | **90** | **130** | **16** |

*These are the learning materials available in the repository, not a claim that every lesson or challenge has been independently completed.*

---

## Repository Structure

```text
Backend/
│
├── module-1(node.js)/
│   ├── practice-code/
│   ├── problem-solving/
│   ├── projects/
│   └── README.md
│
├── module-2(Express.js)/
│   ├── practice-code/
│   ├── problem-solving/
│   ├── projects/
│   ├── resource/
│   └── README.md
│
├── module-3(MongoDB)/
│   ├── practice-code/
│   ├── problem-solving/
│   ├── projects/
│   ├── scripts/
│   ├── package.json
│   ├── .env.example
│   └── README.md
│
├── project/
│   └── Task-Manager-REST-API/
│
├── scripts/
├── package.json
├── package-lock.json
├── README.md
└── CODE-TOUR-BN.md
```

---

## Module 01 — Node.js

**18 Lessons | 50 Problem-Solving Challenges | 5 Projects**

### Topics Covered

- Node.js Introduction and Runtime Architecture
- V8 Engine and Event Loop
- Global Objects and Modules
- CommonJS Modules
- File System
- HTTP Module
- URL and Path Modules
- Callbacks and Promises
- Async/Await
- EventEmitter
- npm and Package Management
- Environment Variables
- Error Handling
- Debugging

### Practice and Projects

The module includes 50 coding challenges and five practical projects.

### Run Commands

Run these commands from the `Backend/` directory:

```powershell
npm run lesson:01
npm run problems:all
npm run project:01
```

**Module location:** `module-1(node.js)/`

---

## Module 02 — Express.js

**30 Lessons | 60 Problem-Solving Challenges | 6 Projects**

### Topics Covered

- Express.js Fundamentals
- Server Setup
- Routing and HTTP Methods
- Request and Response Objects
- URL Parameters and Query Strings
- Middleware
- Custom Middleware
- Request Body Validation
- Controllers and Routers
- REST API Development
- CORS
- Static Files
- Error Handling
- Security Fundamentals
- Helmet and Morgan
- Cookie Handling
- Multer and File Upload
- Environment Variables
- API Testing

### Practice and Projects

This module includes 60 Express.js coding challenges and six practical API projects.

### Run Commands

```powershell
npm run express:lesson:01
npm run express:lesson:21
npm run express:lesson:22
npm run express:lesson:30

npm run express:problems:all
npm run express:verify
npm run express:test
npm run express:project:06
```

### Course Library API

The sixth Express.js project demonstrates:

- Middleware architecture
- Helmet and Morgan
- CORS and cookie-parser
- Multer image uploads
- Environment configuration
- Route, Controller, Service and Repository separation
- REST CRUD endpoints
- Validation and centralized error handling
- Automated HTTP testing

**Module location:** `module-2(Express.js)/`

**Frontend connection:** `../frontend/projects/06-course-library-client/`

---

## Module 03 — MongoDB

**42 Lessons | 20 Query Challenges | 5 Projects**

This module covers MongoDB fundamentals and practical database integration with Node.js and Express.js.

### Topics Covered

**MongoDB Fundamentals**

- Introduction to MongoDB
- MongoDB Community Server
- MongoDB Shell (mongosh)
- MongoDB Compass
- MongoDB Atlas
- Database and Collection Management

**CRUD Operations**

- Insert Documents
- Read Documents
- Update Documents
- Delete Documents
- Query Operators
- Projection
- Sorting
- Skip and Limit
- Pagination

**Advanced MongoDB**

- Aggregation Pipeline
- `$match`
- `$group`
- `$lookup`
- `$facet`
- `$addFields`
- Aggregation Expressions
- Indexing and Query Performance
- Data Modeling
- Embedding vs Referencing
- Schema Validation
- Transactions
- Backup and Restore

**Node.js and Mongoose Integration**

- Official MongoDB Node.js Driver
- Mongoose Installation
- Schema and Model
- Mongoose CRUD
- MongoDB and Express REST API Integration

### MongoDB Setup

Run these commands from the `Backend/` directory:

```powershell
cd "module-3(MongoDB)"
npm install
```

Create your environment file:

```powershell
copy .env.example .env
```

Configure your own MongoDB connection string inside `.env`.

Example:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/mern_learning
PORT=4500
```

Do not commit real database credentials or passwords to GitHub.

### Prepare Sample Data

From the `Backend/` directory:

```powershell
mongosh "mongodb://127.0.0.1:27017/mern_learning" --file "module-3(MongoDB)/practice-code/00-setup-sample-data/index.js"
```

### Run MongoDB Lessons

From `Backend/module-3(MongoDB)/`:

```powershell
npm run lesson:40
npm run lesson:41
npm run api
```

### Run Problem-Solving Challenges

```powershell
npm run problems
```

The module contains 20 MongoDB query challenges.

Try solving each challenge using the starter file before checking its reference solution.

### Run MongoDB Projects

Run these commands from the `Backend/module-3(MongoDB)/` directory. Before starting a project, follow its own README for dependency installation, environment setup and sample data.

```powershell
npm run project:01
npm run project:02
npm run project:03
npm run project:04
npm run project:05
```

### Five MongoDB Projects

| # | Project | Main Concepts |
|---|---|---|
| 01 | Student Directory API | Native Driver, CRUD, ObjectId, Pagination |
| 02 | Inventory & Stock Control API | Mongoose, Validation, Indexes |
| 03 | Blog & Knowledge Base API | Embedded Documents, Search, Aggregation |
| 04 | Sales Analytics & Reporting API | References, Lookup, Group, Facet |
| 05 | Helpdesk Ticketing & Activity API | Populate, Audit Logs, Transactions |

**Module location:** `module-3(MongoDB)/`

---

## Backend Capstone Project — TaskFlow

TaskFlow is a practical Task Manager REST API built using Node.js and Express.js.

### Key Features

- Create Tasks
- Read Tasks
- Update Tasks
- Delete Tasks
- Task Completion Management
- Search and Filtering
- Sorting and Pagination
- Task Statistics
- Input Validation
- Centralized Error Handling
- REST API Structure

**Project location:** `project/Task-Manager-REST-API/`

Follow the individual project README for installation and execution instructions.

---

## Development Environment

### Requirements

- Node.js 18 or newer
- npm
- Visual Studio Code
- Git
- MongoDB Community Server or MongoDB Atlas
- MongoDB Shell (mongosh)
- Postman

### Verify Installed Tools

```powershell
node --version
npm --version
git --version
mongosh --version
```

### Install Backend Dependencies

Run from the `Backend/` directory:

```powershell
npm install
```

Individual modules and projects may have their own dependencies. Check their respective `package.json` and README files before running them.

---

## Testing and Verification

Run the available Node.js verification commands from the `Backend/` directory:

```powershell
npm run verify
npm run express:verify
npm run express:test
```

For MongoDB, enter its module directory:

```powershell
cd "module-3(MongoDB)"

npm run verify
npm run problems
```

These checks verify the available scripts, project structures, and supported tests. A successful structural verification does not guarantee that every database query or API has been tested against a live database.

Always test your projects with your own local MongoDB server or Atlas connection.

---

## Important Development Practices

1. Understand the purpose of each file before modifying it.
2. Use meaningful variable and function names.
3. Keep code readable and organized.
4. Separate routes, controllers, and business logic where appropriate.
5. Validate incoming API data.
6. Handle errors properly.
7. Protect database credentials.
8. Test API endpoints before considering them complete.
9. Use Git to track changes.
10. Document important project decisions.

### Security Reminder

- Never upload `.env` files containing real credentials.
- Never expose database passwords.
- Never commit `node_modules/`.
- Validate user input before database operations.
- Use appropriate database permissions.
- Follow secure API development practices.

---

## Learning Documentation

| Resource | Description |
|---|---|
| `README.md` | Backend workspace guide |
| `CODE-TOUR-BN.md` | Bengali backend code explanation |
| Module READMEs | Individual learning guides |
| Practice-code READMEs | Lesson explanations |
| Problem-solving READMEs | Challenge instructions |
| Project READMEs | Project setup and documentation |

---

## Next Learning Goals

After strengthening the backend fundamentals, the next learning stages will be:

1. React.js Fundamentals
2. Advanced React and Hooks
3. React Router and State Management
4. Full MERN Stack Integration
5. Authentication and Authorization
6. Testing and API Security
7. Deployment and CI/CD
8. Professional Full-Stack Projects

---

**Learning Principle:** Understand the code, practice independently, build projects, test everything, and improve continuously.

**Learn • Practice • Build • Debug • Improve**

## REST API Development — ES6 Supplement

13 video topics and three class guides: [Open the supplementary study plan](module-2%28Express.js%29/supplements/rest-api-es6/README.md).
