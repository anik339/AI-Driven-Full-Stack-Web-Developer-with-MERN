# Lesson 27 — Create an Express REST API (Part 1)

এই ধাপে project-এর foundation তৈরি হচ্ছে: Express app, JSON parser, sample data এবং প্রথম `GET`/`POST` endpoint।

## চালানো

```powershell
npm run express:lesson:27
```

Base URL: `http://localhost:4327`

## API

| Method | Endpoint | কাজ |
|---|---|---|
| GET | `/api/books` | সব book দেখা |
| POST | `/api/books` | নতুন book তৈরি |

POST JSON example:

```json
{
  "title": "Clean Code Notes",
  "author": "A. Student"
}
```

## কোডের flow

1. `express()` application তৈরি করে।
2. `express.json()` JSON request body-কে `req.body`-তে parse করে।
3. `books` array demo data রাখে।
4. GET route array response করে।
5. POST route input trim ও basic validation করে।
6. সফল creation-এ `201 Created` status পাঠায়।

**সীমাবদ্ধতা:** data memory-তে থাকে; server restart করলে নতুন book হারিয়ে যাবে। পরের parts-এ CRUD, route validation এবং error handling দেখানো হবে।
