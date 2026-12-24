# Project 03 — Blog & Knowledge Base API

**Level:** Intermediate · **Stack:** Express + Mongoose + embedded documents

এই project-এ Blog Post, tags, text search, embedded comments এবং aggregation practice করবে। ছোট comment list post-এর ভেতরে embed করা হয়েছে, যাতে post পড়ার সময় comments একসঙ্গে পাওয়া যায়।

## Setup

```powershell
cd "Backend/module-3(MongoDB)/projects/03-blog-knowledge-base"
npm install
copy .env.example .env
npm run seed
npm start
```

API: `http://localhost:4603`

## Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/posts` | list posts |
| GET | `/api/posts/search?q=mongodb` | full-text search |
| GET | `/api/posts/:id` | one post |
| POST | `/api/posts` | create post |
| POST | `/api/posts/:id/comments` | add embedded comment |
| GET | `/api/reports/tags` | tag usage aggregation |

## MongoDB concepts

- Embedded subdocuments and arrays
- `$push` and `$each`
- Text index and `$text`
- `$unwind`, `$group`, `$sort`
- Mongoose schema validation and timestamps

## Practice upgrades

Add author references, draft/published status, update/delete comments, pagination and a category filter. For large comment histories, compare embedding with a separate comments collection.
