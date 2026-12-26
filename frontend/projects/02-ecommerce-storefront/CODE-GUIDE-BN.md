# NOVA E-commerce — Code ownership guide (বাংলা)

HTML structure → browser event → JavaScript state/validation → DOM render or API → result.

| যে অংশ বদলাবে | ফাইল / ফাংশন | পরিবর্তনের পর পরীক্ষা |
|---|---|---|
| Products or categories | `js/app.js: products, getVisibleProducts, updateFilterButtons` | Add a product using a unique ID; extend navigation/category filters if needed. |
| Prices, quantities and totals | `js/app.js: addToCart, changeQuantity, getCartTotal, renderCart` | Check quantity changes, maximum 99 and empty cart, then reload. |
| Wishlist and persistence | `js/app.js: toggleWishlist, saveStorage and ../../shared/storage.js: normalizeCart, normalizeWishlist` | Remove an old product; stale IDs and invalid quantities must be ignored. |
| Checkout UI | `index.html and js/app.js: openCheckout, validateField and submit handler` | Add a validated demo field. Do not represent demo checkout as payment. |

## Important limitation
This is browser-only demo data; a real inventory, checkout, authentication or payment workflow requires a backend.

## How to revisit
README অনুযায়ী project run করো, DevTools Console/Network দেখে one feature at a time পরিবর্তন করো।
Repository root থেকে `npm --prefix frontend test` চালাও। পাঁচটি local demo-তে shared storage helper-এর script path বজায় রাখো।
