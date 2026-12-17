# VS Code দিয়ে GitHub-এ Repository Push করার বাংলা গাইড

এই guide বর্তমান repository update করার জন্য। ZIP-এর মধ্যে `.git` history থাকে না; তাই existing GitHub repository update করলে তোমার আগের local repository folder-এর hidden `.git` folder অক্ষত রাখতে হবে।

## ১. ZIP extract ও সঠিক folder নির্বাচন

1. ZIP extract করো।
2. Extract করা folder-এর ভেতরে `README.md`, `index.html`, `frontend/`, `Backend/`, `Assignment/` আছে কি না দেখো।
3. তোমার existing local Git repository-এর root folder-এ নতুন files/folders merge করো। Existing `.git` folder delete বা replace করবে না।
4. VS Code → File → Open Folder দিয়ে সেই existing repository root folder open করো। শুধু ZIP-এর বাইরের wrapper folder open করবে না।

## ২. Remote ও branch যাচাই

VS Code → Terminal → New Terminal:

```powershell
git status
git remote -v
git branch --show-current
```

`git remote -v`-এ তোমার expected GitHub repository URL থাকতে হবে। Push-এর আগে existing repository folder-এর একটি backup রাখবে। এই ZIP-এর README-তে পূর্বের repository link `https://github.com/anik339/AI-Driven-Full-Stack-Web-Developer-with-MERN.git` রাখা হয়েছে। তোমার remote আলাদা হলে push করার আগে সেটি যাচাই করো।

**যদি remote ভুল হয়:** আগে `git remote -v` দেখে নিশ্চিত হও; তারপর প্রয়োজন হলে:

```powershell
git remote set-url origin YOUR_GITHUB_REPOSITORY_URL
```

কোনো remote না থাকলে এবং তুমি নিশ্চিতভাবে নতুন remote যুক্ত করতে চাইলে:

```powershell
git remote add origin YOUR_GITHUB_REPOSITORY_URL
```

## ৩. Push-এর আগে Backend পরীক্ষা

```powershell
cd Backend
npm install
npm run verify
npm run express:verify
npm run problems:all
npm run express:problems:all
npm run express:test
cd ..
```

যেকোনো command fail করলে error না বুঝে push করবে না। সফল `npm install`-এর পরে তৈরি হওয়া `Backend/package-lock.json` review করে commit করবে। Project 06 চালিয়ে দেখতে চাইলে:

```powershell
cd Backend
Copy-Item "module-2(Express.js)/projects/06-course-library-api/.env.example" "module-2(Express.js)/projects/06-course-library-api/.env"
npm run express:project:06
```

Frontend client `frontend/projects/06-course-library-client/` VS Code Live Server দিয়ে চালাও। `.env`-এর `CLIENT_ORIGIN` Live Server-এর exact origin-এর সঙ্গে মিলতে হবে।

## ৪. GitHub-এ কী commit হবে তা পরীক্ষা

Repository root-এ ফিরে:

```powershell
git diff --check
git status --short
git add .
git diff --cached --check
git status --short
```

Staged list মনোযোগ দিয়ে দেখো। নিচের কিছু commit হওয়া উচিত নয়:

- `.env` বা অন্য secret file
- `node_modules/`
- generated `uploads/` files
- password, API key, personal access token
- temporary logs বা local runtime data

`.env.example` এবং `uploads/.gitkeep` commit করা ঠিক আছে।

## ৫. Commit ও Push

বর্তমান branch-এর নাম আগে দেখো:

```powershell
git branch --show-current
```

তারপর:

```powershell
git commit -m "Add Express middleware lessons and Course Library API"
git push origin main
```

যদি branch-এর নাম `master` হয়, তাহলে `git push origin master` ব্যবহার করবে। অন্য branch হলে সেই branch name ব্যবহার করবে।

## ৬. VS Code Source Control দিয়ে push

Terminal-এর বদলে UI ব্যবহার করতে চাইলে:

1. বাম পাশের Source Control icon খোলো।
2. Changes list review করো।
3. `+` দিয়ে প্রয়োজনীয় file stage করো; সব file stage করার আগে `.env`/`node_modules` আছে কি না দেখো।
4. Message box-এ `Add Express middleware lessons and Course Library API` লিখো।
5. Commit চাপো।
6. `...` menu → Push অথবা Sync Changes নির্বাচন করো।

## ৭. GitHub-এ push-এর পর যাচাই

GitHub repository refresh করে দেখো:

- Root README ও `index.html`-এ updated module counts দেখা যাচ্ছে।
- `frontend/modules/`-এ Module 01–09 আছে।
- `Backend/module-1(node.js)/`-এ Node lessons, challenges ও projects আছে।
- `Backend/module-2(Express.js)/practice-code/`-এ ৩০টি lesson আছে।
- Express `problem-solving/`-এ ৬০টি challenge আছে।
- Express `projects/`-এ ৬টি project আছে।
- `frontend/projects/06-course-library-client/` এবং backend `06-course-library-api/` আছে।
- কোনো `.env`, `node_modules/` বা uploaded test file commit হয়নি।

## ৮. সমস্যা হলে

- `fatal: not a git repository`: VS Code-এ ভুল folder open করা হয়েছে; existing repository root open করো।
- `src refspec main does not match any`: branch name `git branch --show-current` দিয়ে যাচাই করো।
- `rejected / non-fast-forward`: আগে remote changes বুঝে `git pull --rebase origin main` বিবেচনা করো; conflict না বুঝে force push করবে না।
- `ENOENT package.json`: terminal ভুল folder-এ আছে; `dir package.json` চালিয়ে folder নিশ্চিত করো।

**কখনো `.git` delete, `git push --force`, বা `git reset --hard` চালাবে না—যতক্ষণ না command-এর প্রভাব পুরোপুরি বুঝছ।**
