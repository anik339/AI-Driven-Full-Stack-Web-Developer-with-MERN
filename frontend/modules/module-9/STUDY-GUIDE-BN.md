# Module 09 — বাংলা Study Guide
## Git, GitHub, JavaScript ও Object-Oriented Programming

এই মডিউলে ২২টি Practice Lesson এবং CodeTrack নামে একটি সম্পূর্ণ Project রয়েছে। প্রথম ১৩টি Lesson Git ও GitHub নিয়ে; পরের ৯টি JavaScript Object Model এবং OOP নিয়ে।

---

## Part A: Git ও GitHub (Lesson 01–13)

### 1. Git and Version Control Fundamentals
- **Version Control:** কোডের পরিবর্তনের ইতিহাস সংরক্ষণ ও প্রয়োজনে আগের অবস্থায় ফেরার ব্যবস্থা।
- **Git:** Distributed Version Control System।
- **GitHub:** Git repository host করা ও team collaboration-এর platform।
- **Working directory:** যেখানে ফাইল edit করো।
- **Staging area:** পরবর্তী commit-এ কোন পরিবর্তন যাবে তা বাছাই করার জায়গা।
- **Repository:** Git-এর commit history ও metadata।
- **Remote:** GitHub-এর মতো অন্য server-এ থাকা repository।

### 2. Install and Configure Git
```bash
git --version
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
git config --global --list
```
নাম ও email commit author metadata-তে ব্যবহৃত হয়। Public repository-তে personal email প্রকাশ না করতে চাইলে GitHub-এর noreply email ব্যবহার করতে পারো।

### 3. Create a Local Repository
```bash
mkdir git-practice-lab
cd git-practice-lab
git init
git status
```
`git init` নতুন repository তৈরি করে। আগে থেকেই Git repository থাকা মূল course folder-এ আবার `git init` চালাবে না।

### 4. Staging and Commits
```bash
git status
git add README.md
git diff --cached
git commit -m "docs: add project overview"
```
`git add` পরিবর্তন stage করে; `git commit` staged snapshot history-তে সংরক্ষণ করে। Commit করার আগে staged diff দেখে নাও।

### 5. Inspect History and Diff
```bash
git status
git log --oneline --graph --decorate
git show HEAD
git diff
git diff --cached
```
`git diff` unstaged পরিবর্তন দেখায়; `git diff --cached` staged পরিবর্তন দেখায়।

### 6. Undo Changes Safely
```bash
git restore --staged <file>
git restore <file>
git revert <commit-hash>
```
- `git restore --staged` ফাইল unstage করে, working copy-র edit রাখে।
- `git restore <file>` unstaged edit ফেলে দেয়—শুধু নিশ্চিত হলে চালাবে।
- `git revert` আগের commit উল্টাতে নতুন commit তৈরি করে; shared history-তে সাধারণত নিরাপদ।
- `git commit --amend` সর্বশেষ commit বদলায়; shared commit-এ team agreement ছাড়া ব্যবহার করবে না।
- `git reset --hard` ও force-push মূল repository-তে অনুশীলন করবে না।

### 7. .gitignore and Repository Hygiene
```gitignore
node_modules/
.env
.env.*
!.env.example
dist/
coverage/
.DS_Store
```
`.gitignore` untracked file উপেক্ষা করে। কোনো secret আগে commit হয়ে গেলে শুধু `.gitignore` যোগ করলেই history থেকে secret মুছে যায় না—সংশ্লিষ্ট credential rotate করতে হবে।

### 8. Branches and Merging
```bash
git switch -c feature/my-change
git add .
git commit -m "feat: add my change"
git switch main
git merge feature/my-change
git log --oneline --graph --all
```
Feature branch-এ আলাদা কাজ করে পরে main-এ merge করো। Branch নাম কাজের উদ্দেশ্য বোঝায় এমন হওয়া ভালো।

### 9. Resolve Merge Conflicts
- `<<<<<<<`, `=======`, `>>>>>>>` conflict marker।
- দুই দিকের প্রয়োজনীয় পরিবর্তন বুঝে final content তৈরি করো।
- Marker মুছে save করো।
```bash
git status
git add <resolved-file>
git commit
```
Merge চলাকালীন বাতিল করতে হলে `git merge --abort` ব্যবহার করা যায়, যদি Git merge state-এ থাকে।

### 10. GitHub Repositories and Clone
```bash
git clone https://github.com/OWNER/REPOSITORY.git
git remote -v
```
Clone repository history-সহ local copy তৈরি করে এবং সাধারণত `origin` remote সেট করে। Main course repository-র জন্য অকারণে দ্বিতীয় remote তৈরি করবে না।

### 11. Push, Pull and Fetch
```bash
git fetch origin
git log --oneline --decorate --all
git pull --ff-only
git push -u origin feature/my-change
```
- `fetch`: remote update আনে, কিন্তু নিজে থেকে current branch merge করে না।
- `pull`: fetch করে তারপর integrate করে।
- `push`: local commit remote-এ পাঠায়।
- `--ff-only`: fast-forward সম্ভব না হলে pull থামায়; অপ্রত্যাশিত merge commit এড়াতে সাহায্য করে।

### 12. Pull Requests and Code Review
1. Updated `main` থেকে feature branch তৈরি করো।
2. ছোট, focused commit করো।
3. Branch push করে Pull Request খোলো।
4. Problem, solution এবং tests লিখে দাও।
5. Files changed review করো।
6. Review feedback address করে follow-up commit push করো।
7. Approved হলে team-এর agreed strategy-তে merge করো।

### 13. Issues, Projects, Releases and GitHub Pages
- **Issues:** Bug, task বা feature request track করে।
- **Projects:** কাজের status ও planning board।
- **Releases:** নির্দিষ্ট version-এর packaged milestone।
- **GitHub Pages:** static website publish করে।
- Publish করার আগে `index.html`, branch/folder selection এবং relative links যাচাই করো।

---

## Part B: JavaScript Object Model ও OOP (Lesson 14–22)

### 14. Objects and this
Object হলো key-value property-র collection। Method-এর ভিতরে `this` সাধারণত নির্ধারিত হয় function কীভাবে call করা হয়েছে তার ওপর।
```js
const user = {
  name: "Anik",
  introduce() {
    return `Hello, ${this.name}`;
  }
};
console.log(user.introduce());
```

### 15. Constructor Functions and Prototypes
Constructor function `new` দিয়ে instance তৈরি করে। Prototype-এ method রাখলে একই method instance-গুলোর মধ্যে share হয়।
```js
function Course(name) {
  this.name = name;
}
Course.prototype.describe = function () {
  return this.name;
};
const course = new Course("JavaScript");
```

### 16. ES6 Classes and Constructors
`class` হলো JavaScript-এর prototype-based object model-এর ওপর তৈরি syntax। `constructor()` instance initialize করে; class method prototype-এ থাকে।

### 17. Encapsulation and Private Fields
`#field` class-এর বাইরে থেকে সরাসরি access করা যায় না। Getter, setter ও method দিয়ে state নিয়ন্ত্রিতভাবে expose করা হয়।

### 18. Inheritance and super
`extends` child class তৈরি করে; `super()` parent constructor call করে। Parent method ব্যবহার করতে `super.method()` লেখা যায়।

### 19. Polymorphism and Overriding
একই method name ভিন্ন class-এ ভিন্ন আচরণ করতে পারে। Common interface ধরে code লিখলে নির্দিষ্ট class-এর implementation আলাদা রাখা যায়।

### 20. Abstraction and Composition
Abstraction জটিল implementation আড়াল করে ছোট public API দেয়। Composition ছোট object-কে একত্র করে বড় আচরণ তৈরি করে।

### 21. Static Methods and Factory Methods
Static method class-এর ওপর call হয়, instance-এর ওপর নয়। Factory method validation করে বা নিয়ম মেনে নতুন instance তৈরি করে।
```js
class Course {
  constructor(name) { this.name = name; }
  static fromJSON(data) {
    if (!data || typeof data.name !== "string") {
      throw new TypeError("A course name is required.");
    }
    return new Course(data.name);
  }
}
```

### 22. OOP Design and Refactoring
একটি class-এর দায়িত্ব সীমিত রাখো। Model data ও rules সামলাবে, Repository persistence সামলাবে, Service use-case সামলাবে, UI controller browser interaction সামলাবে। অপ্রয়োজনীয় inheritance-এর বদলে composition বিবেচনা করো।

---

## Final Project: CodeTrack

CodeTrack একটি local project/task manager। এতে project ও task create, edit, delete, status change, search, filter, sort, summary, localStorage এবং JSON backup রয়েছে।

### Architecture
- `js/models/task.js` — Task state, validation ও serialization।
- `js/models/project.js` — Project এবং task collection।
- `js/services/storage-repository.js` — localStorage boundary।
- `js/services/project-service.js` — project/task business rules।
- `js/app.js` — DOM, event handling ও rendering।

### Run and test
1. VS Code-এ repository খুলে `project/index.html` Live Server দিয়ে চালাও।
2. Project তৈরি করো এবং task add/edit/delete করো।
3. Status, search, filters, sorting ও theme পরীক্ষা করো।
4. Export JSON করে backup তৈরি করো; পরে import করো।
5. Node.js থাকলে project folder-এ:
```bash
npm test
npm run check
```

### নিরাপত্তা ও সতর্কতা
- Git practice সবসময় আলাদা disposable repository-তে করো।
- Password, token, private key বা real `.env` commit করবে না।
- CodeTrack browser-এর localStorage-এ data রাখে; এটি cloud sync বা multi-user application নয়।
- JSON import-এর আগে backup format যাচাই করো।

## Completion Checklist
- [ ] ১৩টি Git/GitHub lesson-এর command আলাদা practice repository-তে করেছি।
- [ ] ৯টি JavaScript/OOP example চালিয়ে বুঝেছি।
- [ ] CodeTrack-এর task/project features পরীক্ষা করেছি।
- [ ] JSON export/import পরীক্ষা করেছি।
- [ ] `npm test` ও `npm run check` চালিয়েছি।
- [ ] Feature branch, commit, push এবং Pull Request workflow অনুশীলন করেছি।
