# Course Library Client — Code ownership guide (বাংলা)

HTML structure → browser event → JavaScript state/validation → DOM render or API → result.

| যে অংশ বদলাবে | ফাইল / ফাংশন | পরিবর্তনের পর পরীক্ষা |
|---|---|---|
| API location | `config.js: API_BASE_URL` | Change only the API origin/path when changing local backend address. |
| HTTP transport | `app.js: requestJson` | Check 204, HTTP errors, invalid JSON, timeout and cancellation. Keep server-side authorization/validation in Backend phase. |
| Search/render | `loadCourses, createCourseCard, courseImageUrl` | A slow old search must never overwrite the newest result; textContent protects plain text; images must be within API /uploads/. |
| Create/update/upload/delete | `createCourse, updateCourseLevel, uploadCourseImage, deleteCourse` | Avoid duplicate requests; create/upload are mutually disabled while pending. Upload format and size are checked before sending. |
| Cookie demonstration | `setDemoCookie, checkDemoCookie, clearDemoCookie` | Use actual matching origin/CORS configuration in Backend phase. |

## Important limitation
No live service is implied by mocked DOM tests. The existing Express Course Library API must run for live operation.

## How to revisit
README অনুযায়ী project run করো, DevTools Console/Network দেখে one feature at a time পরিবর্তন করো।
Repository root থেকে `npm --prefix frontend test` চালাও। পাঁচটি local demo-তে shared storage helper-এর script path বজায় রাখো।
