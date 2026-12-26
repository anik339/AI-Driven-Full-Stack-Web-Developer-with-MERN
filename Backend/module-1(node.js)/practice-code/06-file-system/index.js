// বাংলা নোট: fs/promises দিয়ে file তৈরি, পড়া, আপডেট ও delete; path নিরাপদে নির্ধারণ।
// নিজে Practice: output আগে অনুমান করো, তারপর value বদলে আবার Run করো।
// fs/promises allows async file operations using await.
const fs = require('node:fs/promises');
const path = require('node:path');
const run = async () => {
  // Use __dirname so script runs from ANY terminal folder.
  const file = path.join(__dirname, 'practice-note.txt');
  // Create/overwrite the file.
  await fs.writeFile(file, 'Hello Node.js\n', 'utf8');
  // Read its text.
  console.log('Created:', (await fs.readFile(file, 'utf8')).trim());
  // Append text without deleting existing content.
  await fs.appendFile(file, 'Second line\n', 'utf8');
  console.log('After append:', (await fs.readFile(file, 'utf8')).trim());
  // Clean up only the exact file created by this practice.
  await fs.unlink(file);
  console.log('Practice file removed safely.');
};
run().catch (console.error);
