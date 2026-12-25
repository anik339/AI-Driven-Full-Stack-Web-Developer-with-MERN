# Module 09 — Repair and Verification Report

## Scope
This report covers only the contents of `frontend/modules/module-9`. No other module is included in this package.

## Repairs applied
- Converted Markdown headings and list items that had been placed inside HTML paragraph tags in Git/GitHub Lessons 01–13 into semantic HTML headings and ordered/unordered lists.
- Fixed Lesson 20 so the `OrderSummary.calculate()` return value is stored and displayed; the previous example attempted to read `subtotal`, `tax`, and `total` from the calculator object itself.
- Replaced the Lesson 21 slug-only demonstration with a real static factory method, `Course.fromJSON()`, including input validation and an instance check.
- Strengthened CodeTrack task validation for IDs, title, description length, priority, status, calendar dates, and timestamps.
- Made task updates atomic: all changed values are validated before any property is modified.
- Strengthened project/task backup validation, including application name, schema version, duplicate project IDs/names, malformed task data, and a 2 MB import limit. Invalid imports are validated before the current in-memory projects are replaced.
- Delayed object-URL revocation after backup download and added a file-size/extension guard to the import UI.
- Added a complete Bengali Study Guide and links to it from the module README and dashboards.
- Expanded the CodeTrack testing checklist.

## Verification performed in this workspace
- 22 practice lesson folders found.
- 13 Git/GitHub lesson HTML pages checked for Markdown syntax incorrectly left inside paragraph tags: none remain.
- All local `href`, `src`, and stylesheet/script references in HTML files resolve to existing paths.
- All 18 JavaScript files pass `node --check`.
- `npm test`: 16 tests passed, 0 failed.
- `npm run check`: passed.
- No common UTF-8 mojibake markers were found in HTML, Markdown, JavaScript, CSS, or JSON files.

## Manual browser checks still recommended
Open the module and CodeTrack with VS Code Live Server and test the UI at desktop and mobile widths. In particular, manually verify theme switching, file download/import, keyboard navigation, and responsive layout in the target browser.

## Safety
The Git command exercises are for a separate disposable practice repository. Do not run destructive Git commands in the main course repository.
