# Project 02 — Inventory & Stock Control API

**Level:** Beginner → Intermediate · **Stack:** Express + Mongoose

Product catalog ও stock control API। এখানে Mongoose schema, validation, timestamps, unique/compound index, `$inc`, `$set`, `$unset`, `$gte` এবং low-stock query practice করবে।

## Setup

```powershell
cd "Backend/module-3(MongoDB)/projects/02-inventory-stock-api"
npm install
copy .env.example .env
npm run seed
npm start
```

API: `http://localhost:4602`

## Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/products` | list/filter products |
| GET | `/api/products/low-stock?threshold=5` | low stock report |
| POST | `/api/products` | create product |
| PATCH | `/api/products/:id` | update product |
| PATCH | `/api/products/:id/stock` | increment/decrement stock |
| DELETE | `/api/products/:id` | delete product |

## What you learn

- Mongoose Schema, Model and validation
- Unique SKU and compound indexes
- `$inc` for stock movement; `$set` for product fields
- `find`, `findById`, `findByIdAndUpdate`, `deleteOne`
- Filtering, sorting and projection
- Why stock must never become negative

## Practice upgrades

Add supplier records, stock movement history, category-wise aggregation and role-based access. For real concurrent order processing, implement atomic conditional updates or transactions.
