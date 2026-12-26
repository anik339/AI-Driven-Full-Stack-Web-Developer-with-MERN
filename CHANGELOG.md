# Changelog

## 26 December 2026 — MongoDB checkpoint polish

- Aligned current documentation and tracker with 580 prepared exercises, including 42 MongoDB lessons and 5 projects.
- Added backend lesson, challenge and project study checklists.
- Added explicit MongoDB query output and isolated practice database instructions.
- Expanded backend CI commands and added an interview revision guide.


## 2026-12-16 — Express.js class update and repository organization

- Preserved the supplied frontend modules, assignments, problem sets and existing projects.
- Added Express.js lessons 21–30 for middleware, Multer uploads, third-party middleware, cookies, environment variables, folder structure, REST API development and 404 handling.
- Added Express challenges 51–60 and expanded the prepared exercise index to 560 exercises.
- Added the Course Library REST API capstone with a matching Vanilla JavaScript client.
- Added Bengali start and code-tour documentation, GitHub push instructions and QA reports.
- Repaired local navigation links in the learning tracker, frontend module pages and project launcher.
- Added `.gitattributes` to keep text-file line endings consistent across operating systems.

### Validation status

Static checks passed for all 689 JavaScript files, 148 Markdown links and 2,931 local HTML references. The Node.js reference challenge suite passed 50/50. Express dependency installation timed out in the build environment, so Express HTTP challenge and integration tests remain to be run locally after `npm install`. See [QA_REPORT.md](QA_REPORT.md) and [QA_REPORT_BN.md](QA_REPORT_BN.md).
