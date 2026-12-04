// বাংলা নোট: Node built-in modules install না করেও require করা যায়।
// নিজে Practice: output আগে অনুমান করো, তারপর value বদলে আবার Run করো।
// path joins file paths in a cross-platform way.
const path = require('node:path');
// os provides system information.
const os = require('node:os');
// EventEmitter provides custom events.
const { EventEmitter } = require('node:events');
const location = path.join(__dirname, 'data', 'hello.txt');
console.log('Joined path:', location);
console.log('Operating system:', os.platform());
// URL parses address and query safely.
const url = new URL('https://example.com/products?page=2');
console.log('Page:', url.searchParams.get('page'));
const events = new EventEmitter();
events.on('order', (id) => console.log('Order received:', id));
events.emit('order', 101);
