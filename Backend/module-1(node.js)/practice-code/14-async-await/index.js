// বাংলা নোট: await asynchronous ফলাফল অপেক্ষা করে, try/catch দিয়ে error সামলানো যায়।
// নিজে Practice: output আগে অনুমান করো, তারপর value বদলে আবার Run করো।
const fs = require('node:fs/promises');
const path = require('node:path');
async function loadSettings() {
  try {
    // await pauses this async function until reading finishes.
    const raw = await fs.readFile(path.join(__dirname, 'settings.json'), 'utf8');
    const settings = JSON.parse(raw);
    console.log('App:', settings.app, '| darkMode:', settings.darkMode);
  } catch (err) {
    // Errors from readFile or JSON.parse both arrive here.
    console.error('Could not load settings:', err.message);
  }
}
loadSettings();
