# MongoDB Problem-Solving — 20 Challenges

প্রতিটি challenge-এ task, starter `challenge.js`, reference `solution.js`, এবং বাংলা নির্দেশনা আছে।

| # | Challenge | Task |
|---:|---|---|
| 01 | [Find All Students](01-find-all-students/) | Return all documents from the students collection. |
| 02 | [Find Active Students](02-find-active-students/) | Find only students whose active field is true. |
| 03 | [Age Range](03-age-range/) | Find students whose age is from 21 through 24, inclusive. |
| 04 | [City Filter](04-city-filter/) | Find students who live in Dhaka or Khulna. |
| 05 | [And Condition](05-and-condition/) | Find active CSE students. |
| 06 | [Or Condition](06-or-condition/) | Find students from Dhaka or students older than 24. |
| 07 | [Regex Prefix](07-regex-prefix/) | Find names starting with 'na', case-insensitively. |
| 08 | [Projection Fields](08-projection-fields/) | Return only name, email and department; hide _id. |
| 09 | [Sort By Age](09-sort-by-age/) | Sort students by age descending, then _id ascending. |
| 10 | [Pagination](10-pagination/) | Return page 2 when page size is 3. |
| 11 | [Count By Department](11-count-by-department/) | Count all CSE students. |
| 12 | [Update Stock](12-update-stock/) | Increase KB-101 product stock by 4. |
| 13 | [Low Stock Products](13-low-stock-products/) | Find products with stock less than 10. |
| 14 | [Delete Demo Record](14-delete-demo-record/) | Delete inactive records from the disposable challenge_demo collection. |
| 15 | [Group Departments](15-group-departments/) | Group students by department and count each group. |
| 16 | [Revenue By Status](16-revenue-by-status/) | Calculate total, average and maximum order value by status. |
| 17 | [Lookup Product](17-lookup-product/) | Join orders with products using productSku and sku. |
| 18 | [Add Stock Value](18-add-stock-value/) | Add stockValue = price multiplied by stock. |
| 19 | [Create Email Index](19-create-email-index/) | Create an index on student email. |
| 20 | [Facet Product Report](20-facet-product-report/) | Return first 3 products and category counts in one facet. |

## Run

প্রথমে sample data setup করো। নিচের command **MongoDB module root** থেকে চালাও। এটি আলাদা local practice database-এর sample collections reset করে; নিজের data বা production database-এ চালাবে না।

```powershell
mongosh "mongodb://127.0.0.1:27017/mern_challenge_lab" --file "practice-code/00-setup-sample-data/index.js"
$env:MONGODB_URI = "mongodb://127.0.0.1:27017/mern_challenge_lab"
npm run problems
Remove-Item Env:MONGODB_URI
```

Query results are printed explicitly. The runner checks command exit codes, not independent correctness. Seed again before repeating the full set because challenge 12 changes stock.

**Learning rule:** `solution.js` আগে খুলবে না। Challenge নিজে লিখে চালাও, তারপর reference answer দিয়ে compare করো।
