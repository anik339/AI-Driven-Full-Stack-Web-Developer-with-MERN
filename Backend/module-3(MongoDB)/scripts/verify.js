// Verify MongoDB module structure and JavaScript syntax without requiring a live database.
const fs = require('node:fs'); // File system access for checking lesson files.
const path = require('node:path'); // Safe cross-platform path joining.
const { spawnSync } = require('node:child_process'); // Run Node's syntax checker.

const root = path.resolve(__dirname, '..'); // Module root directory.
const lessonRoot = path.join(root, 'practice-code'); // Lesson directory.
const problemRoot = path.join(root, 'problem-solving'); // Challenge directory.
const projectsRoot = path.join(root, 'projects'); // Standalone project directory.
const requiredProjects = 5; // Five practical MongoDB projects.
const requiredLessons = 42; // Expected lesson count including MERN integration topics.
const lessonFolders = fs.readdirSync(lessonRoot).filter((name) => /^(?!00)\d{2}-/.test(name)); // Numbered lesson folders.
const errors = []; // Collect all verification failures.

if (lessonFolders.length !== requiredLessons) errors.push(`Expected ${requiredLessons} lessons, found ${lessonFolders.length}`); // Check lesson count.

for (const folder of lessonFolders) { // Inspect every lesson folder.
  const folderPath = path.join(lessonRoot, folder); // Resolve folder path.
  for (const requiredFile of ['README.md', 'index.js']) { // Every lesson must have these files.
    if (!fs.existsSync(path.join(folderPath, requiredFile))) errors.push(`${folder} is missing ${requiredFile}`); // Report missing files.
  }
  const source = path.join(folderPath, 'index.js'); // JavaScript source file.
  if (fs.existsSync(source)) { // Only check existing source files.
    const result = spawnSync(process.execPath, ['--check', source], { encoding: 'utf8' }); // Parse without executing.
    if (result.status !== 0) errors.push(`${folder}/index.js: ${result.stderr || result.stdout}`); // Report syntax error.
  }
}

const problemFolders = fs.readdirSync(problemRoot).filter((name) => /^(?!00)\d{2}-/.test(name)); // Numbered challenges.
if (problemFolders.length !== 20) errors.push(`Expected 20 challenges, found ${problemFolders.length}`); // Check challenge count.
for (const folder of problemFolders) { // Check challenge files.
  for (const file of ['README.md', 'challenge.js', 'solution.js']) { // Required challenge artifacts.
    if (!fs.existsSync(path.join(problemRoot, folder, file))) errors.push(`${folder} is missing ${file}`); // Report missing artifact.
  }
  const solution = path.join(problemRoot, folder, 'solution.js'); // Reference solution path.
  if (fs.existsSync(solution)) { // Syntax-check solution without running database commands.
    const result = spawnSync(process.execPath, ['--check', solution], { encoding: 'utf8' }); // Parse solution.
    if (result.status !== 0) errors.push(`${folder}/solution.js: ${result.stderr || result.stdout}`); // Report syntax error.
  }
}

const projectFolders = fs.readdirSync(projectsRoot).filter((name) => /^\d{2}-/.test(name)); // Numbered practical projects.
if (projectFolders.length !== requiredProjects) errors.push(`Expected ${requiredProjects} projects, found ${projectFolders.length}`); // Check project count.
for (const folder of projectFolders) { // Inspect each standalone project.
  const projectPath = path.join(projectsRoot, folder); // Resolve project folder.
  for (const requiredFile of ['README.md', 'package.json', '.env.example', 'server.js', 'seed.js', 'API-EXAMPLES.http']) { // Common project files.
    if (!fs.existsSync(path.join(projectPath, requiredFile))) errors.push(`${folder} is missing ${requiredFile}`); // Report missing file.
  }
  try {
    JSON.parse(fs.readFileSync(path.join(projectPath, 'package.json'), 'utf8'));
  } // Ensure project manifest is valid JSON.
  catch (error) {
    errors.push(`${folder}/package.json is invalid: ${error.message}`);
  } // Report malformed manifest.
  const walk = (directory) => { // Recursively collect JavaScript source files.
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
      const fullPath = path.join(directory, entry.name); // Resolve child path.
      if (entry.isDirectory() && !["node_modules", ".git", "coverage"].includes(entry.name)) walk(fullPath); // Recurse into source folders.
      else if (entry.isFile() && entry.name.endsWith('.js')) { // Syntax-check JavaScript files.
        const result = spawnSync(process.execPath, ['--check', fullPath], { encoding: 'utf8' }); // Parse without executing DB operations.
        if (result.status !== 0) errors.push(`${path.relative(projectPath, fullPath)}: ${result.stderr || result.stdout}`); // Record syntax issue.
      }
    }
  };
  walk(projectPath); // Check all project JavaScript.
}

if (errors.length) { // Fail the verification if any issue exists.
  console.error(errors.join('\n')); // Print all problems.
  process.exitCode = 1; // Return a failure exit code.
} else {
  console.log(`MongoDB module verification passed: ${lessonFolders.length} lessons, ${problemFolders.length} challenges, ${projectFolders.length} projects.`); // Success summary.
  console.log('Note: this is a structural/syntax check; run mongosh and API tests to verify live database behavior.'); // Clarify scope.
}
