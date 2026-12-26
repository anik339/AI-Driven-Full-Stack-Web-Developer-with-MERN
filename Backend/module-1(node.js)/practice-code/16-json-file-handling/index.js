// বাংলা নোট: JSON.parse, JSON.stringify, async fs read/write, validation।
// নিজে Practice: output আগে অনুমান করো, তারপর value বদলে আবার Run করো।
const fs = require('node:fs/promises');
const path = require('node:path');
const file = path.join(__dirname, 'people.json');
async function main() {
  // Parse JSON text into a JavaScript array.
  const people = JSON.parse(await fs.readFile(file, 'utf8'));
  // Ensure expected data format before changing it.
  if (!Array.isArray(people)) throw new Error('Expected a JSON array');
  const updated = [...people, {id: people.length + 1, name: 'New Student'}];
  // Write to a separate output file so original sample is preserved.
  const output = path.join(__dirname, 'people-output.json');
  await fs.writeFile(output, JSON.stringify(updated, null, 2) + '\n');
  console.log('Wrote', updated.length, 'people to people-output.json');
}
main().catch (console.error);
