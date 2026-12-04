// বাংলা নোট: npm scripts, dependencies এবং npm install কীভাবে কাজ করে।
// নিজে Practice: output আগে অনুমান করো, তারপর value বদলে আবার Run করো।
// Run this example with: node index.js
// package.json is a MANIFEST, not an executable JS file.
const manifest = require('./package.json');
console.log('Package name:', manifest.name);
console.log('Available scripts:', Object.keys(manifest.scripts));
// npm run start -> executes script named 'start'.
// npm install -> reads dependencies from package.json.
// npm run - lists scripts inside current folder's package.json.
