# Frontend Code Tour — বাংলা ব্যাখ্যা

এই guide-টি frontend-এর nine learning modules কীভাবে একে অপরের সঙ্গে যুক্ত তা বোঝায়। প্রতিটি module-এর নিজস্ব code, README, project ও resource folder আছে।

## HTML — page-এর structure

HTML browser-কে বলে page-এ কী কী content আছে। `header`, `nav`, `main`, `section`, `article`, `form` ও `footer` semantic structure দেয়। Heading hierarchy, label, button type, input type এবং image `alt` text ঠিক রাখলে page accessible ও maintainable হয়।

কোনো form পড়ার সময় দেখবে: `form` কোথায় submit হয়, প্রতিটি `label` কোন input-এর সঙ্গে যুক্ত, input-এর `name` কী, এবং `required`/`type` validation কী করছে।

## CSS — presentation ও layout

CSS selector দিয়ে element নির্বাচন করে, cascade/specificity দিয়ে কোন rule কার্যকর হবে ঠিক করে। Box model-এ content, padding, border ও margin থাকে। Flexbox এক-দিকের layout, Grid row/column-ভিত্তিক layout, এবং positioning নির্দিষ্ট অবস্থান নির্ধারণ করে।

Responsive design-এ fixed width এড়িয়ে flexible units, `max-width`, Grid/Flex wrapping এবং media query ব্যবহার করা হয়। Mobile-first পদ্ধতিতে ছোট screen-এর layout আগে, বড় screen-এর enhancement পরে লেখা হয়।

## Tailwind CSS — utility-first styling

Tailwind-এ utility class সরাসরি HTML class attribute-এ style প্রকাশ করে। `p-4`, `grid`, `flex`, `text-lg`, `md:grid-cols-2`-এর মতো class spacing, layout, typography ও breakpoint নিয়ন্ত্রণ করে। একই component-এর class দীর্ঘ হলে reusable component/pattern তৈরি করো। এই repository-র Tailwind lesson যে version ব্যবহার করে সেই version-এর documentation অনুসরণ করবে।

## JavaScript Fundamentals — behavior ও data

- `const`/`let` variable binding তৈরি করে।
- Primitive types: string, number, boolean, null, undefined, bigint, symbol।
- Object ও array structured data রাখে।
- Operator calculation ও comparison করে।
- `if/else`, `switch`, loop condition অনুযায়ী code চালায়।
- Function reusable logic-কে নাম দেয়; parameter input, return output।

প্রতিটি JS code পড়ার সময় input, variable change, function call order এবং return value খুঁজে বের করো।

## DOM ও Events — browser page-কে পরিবর্তন

DOM হলো HTML document-এর object representation। `querySelector()` element খুঁজে, `textContent` text বদলায়, `classList` class নিয়ন্ত্রণ করে, `createElement()` নতুন element বানায়। Event listener click, submit, input ইত্যাদির প্রতিক্রিয়া দেয়। Form submit করলে প্রয়োজনমতো `event.preventDefault()` দিয়ে browser-এর default navigation থামিয়ে JavaScript logic চালানো যায়।

Untrusted user input-কে `innerHTML`-এ বসাবে না; সাধারণ text-এর জন্য `textContent` নিরাপদ পছন্দ।

## Asynchronous JavaScript — অপেক্ষা করা কাজ

Promise ভবিষ্যতের success/failure বোঝায়। `.then()`/`.catch()` chain বা `async`/`await` দিয়ে asynchronous operation লেখা যায়। `fetch()` HTTP request পাঠায়, কিন্তু `fetch()` network error ছাড়া HTTP 404/500-তে Promise reject করে না; তাই `response.ok` পরীক্ষা করতে হয়। Error handling-এর জন্য `try/catch` ব্যবহার করো।

## Git, GitHub ও OOP

Git local version history রাখে: `status`, `add`, `commit`, `branch`, `merge`, `pull`, `push`। GitHub remote collaboration ও code review-এর জায়গা। Commit message ছোট ও কাজ-নির্দিষ্ট হওয়া উচিত।

OOP-এ object state ও behavior একসঙ্গে রাখে। Class/constructor object তৈরি করে; inheritance reuse দেয়, composition অনেক সময় coupling কমায়; encapsulation internal state নিয়ন্ত্রণ করে। সব সমস্যায় class দরকার হয় না—data ও function সহজ হলে সেটিই রাখবে।

## Frontend project-এ code flow

একটি interactive page সাধারণত এভাবে চলে:

```text
HTML element
   ↓
User event (click / submit / input)
   ↓
JavaScript event listener
   ↓
Read input and validate
   ↓
Update state / call function / fetch API
   ↓
Render result into DOM
```

## Course projects ও assignments

- `Assignment/`-এ HTML, CSS, Tailwind, responsive design ও JavaScript assignments আছে।
- `frontend/projects/01`–`05` হলো browser-side portfolio/demo projects। Checkout/payment বা job application-এর মতো feature demonstration, real external service নয়।
- `frontend/projects/06-course-library-client/` হলো backend-connected practice client; এটি চালাতে Express API-ও চালু থাকতে হবে।

## Code explain করার নিজস্ব নিয়ম

প্রতিটি file-এর জন্য নিজের নোটে পাঁচটি বিষয় লিখবে: (1) file-এর দায়িত্ব, (2) input কোথা থেকে আসে, (3) কোন function/event কাজ শুরু করে, (4) output কোথায় যায়, (5) invalid input বা error হলে কী হয়। এই পাঁচটি বিষয় বুঝতে পারলে শুধু syntax মুখস্থ না করেও code ব্যাখ্যা করা যায়।
