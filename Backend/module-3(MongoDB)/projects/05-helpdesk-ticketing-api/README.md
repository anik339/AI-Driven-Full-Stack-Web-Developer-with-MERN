# Project 05 — Helpdesk Ticketing & Activity API

**Level:** Advanced · **Stack:** Express + Mongoose + referenced documents + transactions

এই final project-এ একটি small support-ticket backend তৈরি করবে। Customer, Ticket ও Activity আলাদা collection-এ থাকবে। Ticket-এর সঙ্গে Customer reference থাকবে; ticket create ও activity log write এক transaction-এ হবে।

## Setup

```powershell
cd "Backend/module-3(MongoDB)/projects/05-helpdesk-ticketing-api"
npm install
copy .env.example .env
npm run seed
npm start
```

API: `http://localhost:4605`

**Transaction requirement:** MongoDB multi-document transaction চালাতে replica set বা sharded cluster প্রয়োজন। MongoDB Atlas cluster ব্যবহার করতে পারো, অথবা local MongoDB-কে single-node replica set হিসেবে configure করতে হবে। Standalone `mongod`-এ create-ticket transaction কাজ করবে না।

## Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/customers` | list customers |
| GET | `/api/tickets` | list tickets with customer |
| GET | `/api/tickets/:id` | ticket details and activity |
| POST | `/api/tickets` | create ticket + activity in transaction |
| PATCH | `/api/tickets/:id/status` | update ticket status + activity in transaction |

## MongoDB concepts

- Referencing with ObjectId and Mongoose `populate`
- Separate collections for customers, tickets and activity history
- Compound indexes for status/date and customer/date
- `startSession()` and `withTransaction()`
- Atomic consistency across multiple writes
- Enum validation, timestamps and safe field allowlisting

## Practice upgrades

1. Add agent assignment and priority filters.
2. Add comments as a separate collection.
3. Add pagination and SLA aggregation reports.
4. Add authentication and role-based authorization.
5. Write integration tests using a replica-set test database.

This project is a learning reference, not a production-ready support system. Add auth, rate limiting, audit policy, observability and backups before deployment.
