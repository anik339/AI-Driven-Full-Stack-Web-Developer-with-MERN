# Module 07 — JavaScript DOM & Events: বাংলা Study Guide

এই গাইডটি Module 07-এর ১১টি practice lesson এবং ৫টি project বোঝার জন্য। প্রতিটি lesson-এর `README.md` আগে পড়বে, তারপর `index.html` Live Server দিয়ে চালিয়ে `script.js` অনুসরণ করবে।

## ১. DOM কী?

DOM (Document Object Model) হলো browser-এর তৈরি HTML document-এর object-based representation। JavaScript `document` ব্যবহার করে HTML element খুঁজে, পড়তে এবং পরিবর্তন করতে পারে।

```js
const heading = document.querySelector("#main-heading");
heading.textContent = "Updated heading";
```

- `document`: বর্তমান page-এর DOM document।
- `querySelector()`: CSS selector দিয়ে প্রথম matching element ফেরত দেয়।
- `textContent`: element-এর text পড়া বা নিরাপদে পরিবর্তন করা যায়।

## ২. Element নির্বাচন

| Method | কী ফেরত দেয় | কখন ব্যবহার করবে |
|---|---|---|
| `getElementById("id")` | একটি element বা `null` | নির্দিষ্ট unique ID |
| `querySelector("selector")` | প্রথম matching element বা `null` | CSS selector দিয়ে একটি element |
| `querySelectorAll("selector")` | static `NodeList` | সব matching element |

**মনে রাখবে:** selector ভুল হলে `querySelector()` `null` দিতে পারে। তাই element-এর method call করার আগে HTML-এ selector আছে কি না নিশ্চিত হও।

## ৩. Text পরিবর্তন: `textContent` বনাম `innerText`

- `textContent` DOM-এর text নেয়; hidden element-এর text-ও অন্তর্ভুক্ত হতে পারে।
- `innerText` rendered/visible text-এর সঙ্গে সম্পর্কিত এবং layout/style বিবেচনা করে।
- User-provided text বসানোর সময় `textContent` নিরাপদ default।
- `innerHTML` HTML parse করে; untrusted user input সরাসরি এতে বসালে XSS ঝুঁকি তৈরি হতে পারে।

## ৪. Attributes ও properties

```js
link.getAttribute("href");
link.setAttribute("title", "Helpful title");
input.disabled = true;
```

- `getAttribute()` attribute-এর string value পড়ে।
- `setAttribute()` attribute যোগ বা update করে।
- কিছু built-in property, যেমন `input.disabled`, সরাসরি ব্যবহার করা যায়।
- `dataset` দিয়ে `data-*` attribute পড়া যায়: `button.dataset.action`।

## ৫. `classList` ও inline style

- `classList.add("active")`: class যোগ করে।
- `classList.remove("active")`: class সরায়।
- `classList.toggle("active")`: থাকলে সরায়, না থাকলে যোগ করে।
- `classList.contains("active")`: boolean ফেরত দেয়।
- `element.style.backgroundColor`: inline style সেট করে। CSS property-এর hyphenated নাম JavaScript-এ camelCase হয়।
- Style reset করতে সংশ্লিষ্ট inline property-তে `""` দেওয়া যায়।

সাধারণ design state-এর জন্য CSS class ব্যবহার করাই ভালো; `style` property ছোট demonstration বা dynamic value-এর জন্য সুবিধাজনক।

## ৬. Element তৈরি, যোগ ও সরানো

```js
const item = document.createElement("li");
item.textContent = "Learn DOM";
list.append(item);
item.remove();
```

- `createElement()` নতুন detached element তৈরি করে।
- `append()` parent-এর শেষে এক বা একাধিক node যোগ করে।
- `replaceChildren()` parent-এর child content প্রতিস্থাপন/খালি করতে পারে।
- `remove()` element-কে DOM থেকে সরায়।
- `parent.removeChild(child)` parent-এর মাধ্যমে নির্দিষ্ট child সরায়।

নতুন element-এ user input বসানোর সময় `textContent` ব্যবহার করো; `innerHTML` দিয়ে string concatenate কোরো না।

## ৭. Browser events

সাধারণ event:
- Mouse: `click`, `dblclick`, `mouseenter`, `mouseleave`
- Keyboard: `keydown`, `keyup`
- Form: `submit`, `input`, `change`
- Window: `resize`, `load`

```js
button.addEventListener("click", (event) => {
  console.log(event.type);
});
```

`addEventListener()` event ঘটলে callback চালায়। Form submit-এ `event.preventDefault()` browser-এর default submit/navigation থামায়; এরপর JavaScript নিজে validation বা UI update করতে পারে।

## ৮. Event object: `target` ও `currentTarget`

- `event.target`: event কোথা থেকে শুরু হয়েছে—সাধারণত সবচেয়ে ভেতরের clicked element।
- `event.currentTarget`: যে element-এ listener বসানো হয়েছে।
- `event.type`: event-এর নাম।
- `event.preventDefault()`: browser-এর default action বন্ধ করে।
- `event.stopPropagation()`: event-এর পরবর্তী propagation বন্ধ করে।

## ৯. Capturing, target ও bubbling

একটি সাধারণ click event তিনটি পর্যায় পেরোয়:

1. **Capturing:** event ancestor থেকে target-এর দিকে নামে।
2. **Target:** event মূল target-এ পৌঁছায়।
3. **Bubbling:** event target থেকে ancestor-এর দিকে ওঠে।

`addEventListener("click", handler, true)` capturing listener যোগ করে। তৃতীয় argument `true` না দিলে default হলো bubbling phase।

`stopPropagation()` propagation থামায়; এটি একই element-এর অন্য listener বন্ধ করার জন্য নয়। একই element-এর listener থামাতে `stopImmediatePropagation()` আলাদা API।

## ১০. Event delegation

প্রতিটি child button-এ আলাদা listener না বসিয়ে parent-এ একটি listener বসানো যায়। event bubble হয়ে parent-এ পৌঁছালে `event.target.closest(...)` দিয়ে সংশ্লিষ্ট child খুঁজে নেওয়া হয়।

এটি dynamic list, task board ও cart-এর মতো UI-তে কার্যকর। `closest()` পাওয়া element-টি সত্যিই expected container-এর ভেতরে আছে কি না যাচাই করো।

## ১১. পাঁচটি project কী শেখায়?

| Project | মূল ধারণা |
|---|---|
| DOM Profile Card Editor | Form submit, validation, text update, attributes |
| Interactive Task Board | State, rendering, event delegation, `localStorage` |
| DOM Event Playground | Mouse/keyboard/form events, event object |
| Dynamic Product Cart | DOM creation, arrays, cart totals, delegated events |
| Smart Signup Form Validator | Reusable validation, accessible error messages |

## ১২. Debugging checklist

1. Browser DevTools → Console-এ error আছে কি না দেখো।
2. `querySelector()`-এর selector HTML-এর ID/class-এর সঙ্গে মেলে কি না দেখো।
3. Script HTML element তৈরি হওয়ার পরে চলে কি না নিশ্চিত করো; এই module-এর page-গুলোতে script সাধারণত body-এর শেষে রাখা হয়েছে।
4. Event listener-এর callback-এ `event` parameter প্রয়োজন কি না দেখো।
5. Form submit-এ default reload থামানো দরকার কি না দেখো।
6. User input `textContent` দিয়ে বসানো হয়েছে কি না দেখো।
7. `localStorage`-এ save/load-এর সময় JSON parse error handle করা হয়েছে কি না দেখো।

## ১৩. নিজে পরীক্ষা করার কাজ

- Lesson 02: `querySelectorAll()` দিয়ে `.topic` element-এর সংখ্যা দেখাও।
- Lesson 05: নতুন `contains()` button যোগ করো।
- Lesson 07–09: একটি list item তৈরি, append এবং remove করো।
- Lesson 11: `target` ও `currentTarget`-এর পার্থক্য console-এ দেখাও।
- Lesson 13: capture listener-এ `true` সরিয়ে event order কীভাবে বদলায় দেখো।
- Project 02: task filter-এ নতুন `completed` filter যোগ করো।

## ১৪. এক মিনিটের Revision

- DOM = HTML page-এর object representation।
- `querySelector` = প্রথম match; `querySelectorAll` = সব match-এর static NodeList।
- `textContent` = নিরাপদ text update।
- `classList` = CSS class নিয়ন্ত্রণ।
- `createElement` → `append` = নতুন UI তৈরি।
- `addEventListener` = event handle।
- `target` = event-এর origin; `currentTarget` = listener-এর element।
- Capturing = বাইরে থেকে ভেতরে; bubbling = ভেতর থেকে বাইরে।
- Event delegation = parent-এ listener, child action শনাক্ত।
