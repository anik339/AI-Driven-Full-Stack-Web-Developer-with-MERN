# Encryption & Decryption

## সহজ ব্যাখ্যা

Encryption key দিয়ে reversible; hashing one-way; encoding secrecy নয়। AES-GCM confidentiality ও authentication দেয়; unique nonce/IV দরকার। Password-এর জন্য salted password hashing, not encryption।

## Code reference

examples/crypto-demo.js; npm run crypto

## Practice

Ciphertext বদলে authenticated decrypt ব্যর্থ হয় কি না local test লিখুন।

## Interview revision

TLS transit রক্ষা করে; encryption at rest আলাদা। Key কখনো source-এ রাখবেন না।

নিজে output ব্যাখ্যা করতে পারলে lesson complete mark করুন।
