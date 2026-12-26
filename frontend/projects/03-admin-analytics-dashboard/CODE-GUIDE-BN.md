# Northstar Dashboard — Code ownership guide (বাংলা)

HTML structure → browser event → JavaScript state/validation → DOM render or API → result.

| যে অংশ বদলাবে | ফাইল / ফাংশন | পরিবর্তনের পর পরীক্ষা |
|---|---|---|
| Overview and periods | `js/app.js: periodData, chartPoints, drawChart` | Change a sample period and check chart labels and units together. |
| Transaction table | `getFilteredTransactions, renderTransactions, exportCSV` | Try search/status filter, pagination and empty state; report uses sample records. |
| Management pages | `renderCustomersPage, renderProductsPage, renderSettingsPage, renderPage` | Add a valid record and verify it remains after reload. |
| Data validation and persistence | `validCustomer, validProduct, readStorage, writeStorage and ../../shared/storage.js` | Use finite price/stock and valid field types; do not break existing storage keys. |

## Important limitation
No actual store, private customer database or external analytics service is connected. Edit values are local demo records.

## How to revisit
README অনুযায়ী project run করো, DevTools Console/Network দেখে one feature at a time পরিবর্তন করো।
Repository root থেকে `npm --prefix frontend test` চালাও। পাঁচটি local demo-তে shared storage helper-এর script path বজায় রাখো।
