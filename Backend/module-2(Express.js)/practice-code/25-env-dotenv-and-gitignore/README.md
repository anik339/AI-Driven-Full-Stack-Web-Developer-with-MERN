# Lesson 25 — `.gitignore`, `.env` and `dotenv`

**বাংলায় ধারণা:** Configuration ও secret source code-এর মধ্যে hard-code না করে environment variable-এ রাখা হয়। `.env` local machine-এর configuration রাখে; `.gitignore` Git-কে বলে কোন file commit করা যাবে না; `dotenv` `.env` file পড়ে `process.env`-এ value যোগ করে।

## প্রথমবার setup

এই folder-এ `.env.example` থেকে `.env` নামে copy তৈরি করো। PowerShell:

```powershell
Copy-Item .env.example .env
```

তারপর `Backend/` থেকে চালাও:

```powershell
npm run express:lesson:25
```

Open: `http://localhost:4325/config-demo`।

## তিনটি file-এর ভূমিকা

- `.env.example`: কোন variable লাগবে তার safe template; এখানে real secret থাকবে না।
- `.env`: নিজের computer-এর actual values; Git-এ commit করা যাবে না।
- `.gitignore`: `.env`, `node_modules/`, log এবং generated file commit হওয়া থেকে আটকায়।

## কোডের ব্যাখ্যা

1. `dotenv.config({ path })` `.env` file load করে। Explicit path ব্যবহার করায় command কোথা থেকে চালানো হচ্ছে তার ওপর নির্ভর করে না।
2. `process.env.APP_NAME` environment value পড়ে।
3. `||` fallback local default দেয়, যদি variable সেট না থাকে।
4. `Boolean(process.env.DATABASE_URL)` শুধু value আছে কি না দেখায়; secret নিজে response-এ প্রকাশ করে না।

## নিরাপত্তা নিয়ম

- `.env` কখনো GitHub-এ push করবে না।
- `.env.example`-এ placeholder রাখবে, real API key/password নয়।
- `.gitignore`-এ rule লিখলেও আগে থেকে tracked secret নিজে থেকে untrack হয় না। Secret commit হয়ে গেলে rotate/revoke করতে হবে।
