# Project 01 — Student Directory API (MongoDB Native Driver)

**Level:** Beginner · **Stack:** Express + official MongoDB Node.js Driver

এই project-এ Mongoose ছাড়াই native `MongoClient` দিয়ে database connection, collection access, CRUD, filter, projection, sorting ও pagination শিখবে।

## Setup

```powershell
cd "Backend/module-3(MongoDB)/projects/01-student-directory-api"
npm install
copy .env.example .env
```

`.env`-এ নিজের `MONGODB_URI` বসাও। তারপর:

```powershell
npm run seed
npm start
```

API: `http://localhost:4601`

## Endpoints

| Method | Endpoint | কাজ |
|---|---|---|
| GET | `/api/students` | list, filter, pagination |
| GET | `/api/students/:id` | single student |
| POST | `/api/students` | create |
| PATCH | `/api/students/:id` | partial update |
| DELETE | `/api/students/:id` | delete |

Query example: `/api/students?department=CSE&page=1&limit=5&sort=age`

## Learning outcomes

- `MongoClient`, `client.db()`, `db.collection()`
- `insertOne`, `find`, `findOne`, `updateOne`, `deleteOne`
- `ObjectId` conversion and invalid ID handling
- Projection, sort, skip, limit, countDocuments
- `async/await` and `finally` cleanup

## Practice upgrades

1. Add a `city` filter.
2. Add `GET /api/students/stats` using `countDocuments`.
3. Prevent duplicate email using a unique index.
4. Add input validation and tests.

This is a learning API. Add authentication, rate limiting, robust validation and monitoring before production use.
