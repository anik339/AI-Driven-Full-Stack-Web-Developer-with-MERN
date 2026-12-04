# MERN Backend Learning Workspace — Node.js + Express.js

The original previously generated `module-1(node.js)` is preserved. New `module-2(Express.js)` has been added.

```text
Backend/
├── package.json           <- RUN npm HERE
├── module-1(node.js)/     <- 18 lessons, 50 problems, 5 Node projects
├── module-2(Express.js)/  <- 20 lessons, 50 problems, 5 Express API projects
│   ├── practice-code/
│   ├── problem-solving/
│   ├── projects/
│   └── resource/
└── scripts/
```

## First-time setup (VS Code)

Extract ZIP, open the **inner Backend folder** where `package.json` is located. In a terminal:

```powershell
dir package.json
node -v
npm install
npm run express:lesson:01
```

Open http://localhost:4301, then Ctrl+C to stop.

## Node.js Module 1 (original commands kept)

```powershell
npm run lesson:01
npm run problems:all
npm run project:01
```

## Express Module 2 (new separate commands)

```powershell
npm run express:lesson:01
npm run express:problems:all
npm run express:problems:outputs
npm run express:project:01
npm run express:test
npm run express:verify
```

Project ports: 4401 Ticket Desk, 4402 Inventory Orders, 4403 Appointments, 4404 Task Tracker, 4405 Knowledge Desk.

**Important:** `npm install` is required to install Express 5; this ZIP does not include `node_modules`. Node.js >= 18 required. No API key needed for the offline demos.

**Learning warning:** `50 passed` refers to provided solutions, not completion of learner `challenge.js`.

**Security note:** The 5 APIs are industry-inspired teaching demos using single-process JSON files. They lack real authentication, database transactions and production hardening.
