# MERN Backend Learning Workspace — Node.js + Express.js

This folder contains two backend learning modules and practical API projects. Run commands from this `Backend/` directory unless a project README says otherwise.

```text
Backend/
├── package.json                    # Install dependencies and run shared scripts here
├── module-1(node.js)/               # 18 lessons, 50 challenges, 5 projects
├── module-2(Express.js)/            # 30 lessons, 60 challenges, 6 projects
├── project/Task-Manager-REST-API/   # Separate TaskFlow capstone
├── scripts/                         # Node.js module verification
└── CODE-TOUR-BN.md                  # Bengali backend code explanation
```

## First-time setup

```powershell
node -v
npm install
npm run verify
npm run express:verify
```

Node.js 18 or newer is required. `npm install` installs Express and the third-party middleware packages used by the new Express lessons/project. It also creates `Backend/package-lock.json`; keep that lockfile in Git after a successful install so future installs use a consistent dependency tree. No `.env` file or API key is required for the basic lessons.

## Module 01 — Node.js

**18 lessons · 50 problem-solving challenges · 5 practice projects**

```powershell
npm run lesson:01
npm run problems:all
npm run project:01
```

Read [Module 01 README](module-1%28node.js%29/README.md) and `module-1(node.js)/practice-code/README.md` first.

## Module 02 — Express.js

**30 lessons · 60 API challenges · 6 practical API projects**

```powershell
npm run express:lesson:01
npm run express:lesson:21
npm run express:lesson:22
npm run express:lesson:30
npm run express:problems:all
npm run express:project:06
npm run express:test
npm run express:verify
```

Project ports: 4401 Ticket Desk, 4402 Inventory Orders, 4403 Appointments, 4404 Team Task Tracker, 4405 Knowledge Desk, 4606 Course Library API.

Read [Express.js README](module-2%28Express.js%29/README.md) and [Bengali start guide](module-2%28Express.js%29/resource/00-START-HERE-BN.md).

## Course Library API — latest class topics together

`module-2(Express.js)/projects/06-course-library-api/` includes:

- Middleware order, Helmet, Morgan, CORS and cookie-parser
- Multer multipart image upload with file-size/type limits
- Signed demo cookie routes
- `.env` configuration through dotenv
- Route/controller/service/repository separation
- REST CRUD endpoints, validation, 404 and central error handling
- Automated HTTP tests

The matching vanilla JavaScript frontend is `../frontend/projects/06-course-library-client/`. Start the API with `npm run express:project:06` from this folder.

## TaskFlow capstone

`project/Task-Manager-REST-API/` is a separate Node.js + Express task manager. Follow its own README because it has its own `package.json` and scripts.

## Limitations

The Node/Express practice APIs are educational demos. Some use in-memory arrays or local JSON files; they are not MongoDB-backed production systems. The new cookie endpoints demonstrate cookie handling, not real user authentication. Never commit `.env`, secrets, `node_modules/` or generated upload data.

For a detailed Bengali explanation of the backend code layers, read [CODE-TOUR-BN.md](CODE-TOUR-BN.md).
