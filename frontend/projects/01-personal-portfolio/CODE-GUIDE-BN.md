# Personal Portfolio — Code ownership guide (বাংলা)

HTML structure → browser event → JavaScript state/validation → DOM render or API → result.

| যে অংশ বদলাবে | ফাইল / ফাংশন | পরিবর্তনের পর পরীক্ষা |
|---|---|---|
| Personal details or contact address | `index.html and js/script.js: CONTACT_EMAIL` | Keep the visible contact link and destination consistent. |
| Layout and colours | `css/style.css` | Change one design token or breakpoint; inspect keyboard focus and mobile menu. |
| Mobile navigation and dark theme | `js/script.js: menuToggle, themeToggle, sectionObserver` | Toggle twice and reload; blocked storage should not crash the UI. |
| Form validation | `js/script.js: fields and contactForm submit handler` | Add a field and its error message. Invalid input must not open the email application. |

## Important limitation
Contact form opens mailto only; it does not send email. Do not enter sensitive data for practice.

## How to revisit
README অনুযায়ী project run করো, DevTools Console/Network দেখে one feature at a time পরিবর্তন করো।
Repository root থেকে `npm --prefix frontend test` চালাও। পাঁচটি local demo-তে shared storage helper-এর script path বজায় রাখো।
