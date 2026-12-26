# Launchpad Job Portal — Code ownership guide (বাংলা)

HTML structure → browser event → JavaScript state/validation → DOM render or API → result.

| যে অংশ বদলাবে | ফাইল / ফাংশন | পরিবর্তনের পর পরীক্ষা |
|---|---|---|
| Jobs and filters | `js/app.js: seedJobs, getFilteredJobs, renderJobs` | Add a sample job with a unique ID and all referenced fields. Test location/type/keyword and no results. |
| Saved listings | `toggleSave, saveSaved, readStorage` | Save/un-save and reload; invalid/removed IDs must be ignored. |
| Application form | `openJob, openApply, validate, apply-form submit handler` | Check invalid email and valid demo input. Store only job metadata, not applicant contact details or resume. |
| Employer workspace | `renderEmployerWorkspace, employer-job-form submit handler, validEmployerJob` | Create/delete a local sample listing and verify filters support the new record. |

## Important limitation
No employers receive applications or uploaded files. Existing browser storage is not erased automatically; clear older records manually if they contain personal details.

## How to revisit
README অনুযায়ী project run করো, DevTools Console/Network দেখে one feature at a time পরিবর্তন করো।
Repository root থেকে `npm --prefix frontend test` চালাও। পাঁচটি local demo-তে shared storage helper-এর script path বজায় রাখো।
