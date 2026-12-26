# JSON Web Token Concept

## সহজ ব্যাখ্যা

JWT সাধারণত header.payload.signature। Signed payload readable, encryption নয়। Decode verification নয়; signature, allowed algorithm, exp, issuer, audience verify করতে vetted library দরকার। Short-lived tokens, rotation, revocation design ও HTTPS গুরুত্বপূর্ণ।

## Code reference

examples/jwt-inspect.js; npm run jwt

## Practice

Demo payload আলাদা করে inspect করুন। কেন sample token দিয়ে login করা যাবে না?

## Interview revision

Token valid হলেও authorization/ownership server check লাগে। এই lab কোনো JWT auth দেয় না।

নিজে output ব্যাখ্যা করতে পারলে lesson complete mark করুন।
