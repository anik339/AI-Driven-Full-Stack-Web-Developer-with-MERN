# Setup: Create the MongoDB Learning Dataset

এই setup একবার চালালে পরের lesson-গুলোর `students`, `products`, এবং `orders` collection তৈরি হবে।

## Run from `Backend/`

```powershell
mongosh "mongodb://127.0.0.1:27017/mern_learning" --file "module-3(MongoDB)/practice-code/00-setup-sample-data/index.js"
```

Atlas ব্যবহার করলে local URI-এর জায়গায় নিজের Atlas connection string বসাবে। Password কখনো GitHub-এ commit করবে না।

**সতর্কতা:** script-টি `mern_learning` database-এর তিনটি practice collection-এর আগের data reset করে। অন্য database-এ চালাবে না।

## Dataset

- `students`: name, email, age, city, department, active, createdAt
- `products`: sku, name, category, description, price, stock, status, createdAt
- `orders`: orderNo, customerName, productSku, quantity, total, status, createdAt

প্রতিটি lesson-এর code এই sample dataset ব্যবহার করে; তাই প্রতিবার নতুন করে data লিখতে হবে না।
