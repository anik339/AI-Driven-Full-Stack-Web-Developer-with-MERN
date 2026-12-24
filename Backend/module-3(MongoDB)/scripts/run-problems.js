// Run all MongoDB reference challenges against the configured database.
const { spawnSync } = require('node:child_process'); // Spawn mongosh for each solution.
const fs = require('node:fs'); // List challenge folders.
const path = require('node:path'); // Build portable file paths.

const root = path.resolve(__dirname, '..'); // Module root.
const problemRoot = path.join(root, 'problem-solving'); // Challenges directory.
const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/mern_learning'; // Local default or Atlas URI.
const folders = fs.readdirSync(problemRoot).filter((name) => /^\d{2}-/.test(name)).sort(); // Sort challenges numerically.
let failed = 0; // Count failed command executions.

for (const folder of folders) { // Run each reference solution in order.
  const file = path.join(problemRoot, folder, 'solution.js'); // Resolve solution file.
  console.log(`\n--- ${folder} ---`); // Print challenge heading.
  const result = spawnSync('mongosh', [uri, '--file', file], { stdio: 'inherit' }); // Execute against selected database.
  if (result.error || result.status !== 0) failed += 1; // Count missing shell or failed command.
}

console.log(`\nCompleted ${folders.length} challenge runs; command failures: ${failed}.`); // Final summary.
if (failed) process.exitCode = 1; // Return non-zero when a run failed.
