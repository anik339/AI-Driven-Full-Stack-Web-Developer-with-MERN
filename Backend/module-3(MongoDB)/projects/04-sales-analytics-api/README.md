# Project 04 — Sales Analytics & Reporting API

**Level:** Intermediate → Advanced · **Stack:** Express + Mongoose + aggregation pipeline

Customers, products ও orders collection থেকে sales dashboard report তৈরি করবে। এখানে `$lookup`, `$unwind`, `$group`, `$sum`, `$avg`, `$max`, `$min`, `$facet`, `$project`, `$sort` ব্যবহার করা হয়েছে।

## Setup

```powershell
cd "Backend/module-3(MongoDB)/projects/04-sales-analytics-api"
npm install
copy .env.example .env
npm run seed
npm start
```

API: `http://localhost:4604`

## Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/reports/overview` | `$facet`-based dashboard |
| GET | `/api/reports/sales-by-category` | `$lookup` + `$group` |
| GET | `/api/orders` | list orders with customer/product details |

## Concepts

- Referencing documents with ObjectId
- `$lookup` to join collections
- `$unwind` to flatten joined arrays
- `$group` with sum, average, max and min
- `$facet` to run independent reports in one aggregation
- `$project` to shape output

## Practice upgrades

Add date-range filters, monthly revenue chart data, top customers, refund handling and indexes on `createdAt`, `status`, `customerId`, and `productId`.
