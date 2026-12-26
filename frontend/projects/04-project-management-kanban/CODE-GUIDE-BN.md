# Taskflow Kanban — Code ownership guide (বাংলা)

HTML structure → browser event → JavaScript state/validation → DOM render or API → result.

| যে অংশ বদলাবে | ফাইল / ফাংশন | পরিবর্তনের পর পরীক্ষা |
|---|---|---|
| Project/workspace data | `js/app.js: defaultProjects, switchProject, taskStorageKey, loadTasks` | Add a separate project and verify its tasks stay isolated. |
| Task model and persistence | `validTask, persistTasks, task-form submit handler` | When adding an editable field, update default value, validation, form, storage and rendering together. |
| Board/List/Calendar | `filteredTasks, taskCard, renderBoardView, renderListView, renderCalendarView` | Test all views with the same filter and task data. |
| Drag/drop and task editing | `attachDragEvents, openTaskModal and drop listeners` | Change status and reload; check keyboard editing as well as pointer interactions. |

## Important limitation
Local browser storage is not a multi-user collaborative database. The older valid records remain readable; malformed records are skipped.

## How to revisit
README অনুযায়ী project run করো, DevTools Console/Network দেখে one feature at a time পরিবর্তন করো।
Repository root থেকে `npm --prefix frontend test` চালাও। পাঁচটি local demo-তে shared storage helper-এর script path বজায় রাখো।
