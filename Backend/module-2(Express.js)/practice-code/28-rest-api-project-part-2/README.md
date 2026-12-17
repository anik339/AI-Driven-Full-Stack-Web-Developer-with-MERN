# Lesson 28 — Create an Express REST API (Part 2)

এই ধাপে Part 1-এর API-কে CRUD API-তে উন্নত করা হয়েছে। CRUD মানে Create, Read, Update, Delete।

## চালানো

```powershell
npm run express:lesson:28
```

Base URL: `http://localhost:4328`

## Endpoints

| Method | Endpoint | কাজ | সাধারণ status |
|---|---|---|---|
| GET | `/api/books` | সব book | 200 |
| GET | `/api/books/:id` | একটি book | 200 / 404 |
| POST | `/api/books` | book তৈরি | 201 / 400 |
| PATCH | `/api/books/:id` | কিছু field update | 200 / 400 / 404 |
| DELETE | `/api/books/:id` | book delete | 200 / 404 |

## গুরুত্বপূর্ণ code explanation

- `findBook` route middleware ID validate করে এবং book-টি `req.book`-এ রাখে।
- `next()` সফল হলে মূল route handler চলে।
- `PATCH`-এ allowlist ব্যবহার করা হয়েছে, যাতে client অজানা field পরিবর্তন করতে না পারে।
- `splice()` array থেকে record সরায়।
- `201` মানে নতুন resource তৈরি হয়েছে; `404` মানে resource পাওয়া যায়নি।

## নিজে practice

- `PUT` route যোগ করে সম্পূর্ণ resource replacement implement করো।
- `GET /api/books?search=express` দিয়ে filtering যোগ করো।
- invalid ID, missing ID এবং invalid body test করো।

**সীমাবদ্ধতা:** এটি memory-based demo। Production API-তে database, centralized error handling, authentication, rate limit ও automated tests দরকার।
