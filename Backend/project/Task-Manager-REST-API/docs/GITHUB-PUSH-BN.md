# GitHub Push (PowerShell)

আগের Backend ZIP-এর মধ্যে folder রাখলে: `Backend/module-2(Express.js)/projects/06-task-manager-rest-api/`.

Repository root-এ VS Code Terminal খুলে:

```powershell
git status
git add "Backend/module-2(Express.js)/projects/06-task-manager-rest-api"
git commit -m "Add complete Express Task Manager REST API project"
git pull --rebase origin main
git push origin main
```

Folder/path-এ পরিবর্তন থাকলে নিজের path অনুযায়ী বদলাবে। **Never push `node_modules`, `.env`, or personal tasks saved in `data/tasks.json`.**
