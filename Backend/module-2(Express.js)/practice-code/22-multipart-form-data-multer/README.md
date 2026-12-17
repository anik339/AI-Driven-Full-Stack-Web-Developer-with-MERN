# Lesson 22 — Multipart Form Data (File Upload) with Multer

**বাংলায় ধারণা:** JSON body সাধারণ text/data পাঠায়। কিন্তু file পাঠানোর জন্য browser সাধারণত `multipart/form-data` ব্যবহার করে। Express নিজে uploaded file parse করে না; Multer এই কাজটি করে এবং file-কে memory বা disk-এ রাখে।

## চালানো

```powershell
npm run express:lesson:22
```

Server: `http://localhost:4322`। Postman-এ `POST /api/upload` নির্বাচন করে Body → form-data → key `file` → type `File` করো।

## Request format

- Method: `POST`
- URL: `http://localhost:4322/api/upload`
- Body: `form-data`
- Key: `file` (type অবশ্যই File)
- Allowed: `.jpg`, `.png`, `.webp`; maximum 2 MB; one file per request.

## কোডের গুরুত্বপূর্ণ অংশ

1. `fs.mkdirSync(..., { recursive: true })` upload folder না থাকলে তৈরি করে।
2. `multer.diskStorage()` বলে দেয় file কোথায় এবং কী নামে save হবে।
3. `randomUUID()` দিয়ে server-side unique filename তৈরি হয়। User-এর original filename সরাসরি disk path হিসেবে ব্যবহার করা হয় না।
4. `fileFilter` MIME type এবং extension-এর basic মিল পরীক্ষা করে।
5. `limits` file size এবং file count নিয়ন্ত্রণ করে।
6. `upload.single('file')` request-এর `file` field process করে।
7. `req.file`-এ uploaded file-এর metadata পাওয়া যায়।
8. `/uploads` route দিয়ে শুধু upload directory-এর file serve করা হয়।

## নিরাপত্তা ও বাস্তব সীমাবদ্ধতা

- MIME type ও extension spoof করা যায়; production-এ file signature/magic bytes পরীক্ষা, malware scanning, access control এবং storage policy দরকার।
- Public upload URL মানে যে কেউ file দেখতে পারে—private documents এভাবে serve করবে না।
- Production-এ cloud object storage (যেমন S3-compatible storage) এবং retention policy বিবেচনা করো।
- `.gitignore`-এ generated upload file ignore করা হয়েছে; source code-এর সঙ্গে user uploads commit করবে না।
