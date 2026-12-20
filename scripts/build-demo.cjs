// Copies the static site into dist/ for hosts that expect a build step.
// The template itself needs no build: open index.html directly.
const fs = require('fs');
const path = require('path');
const skip = new Set(['node_modules', 'dist', '.git', 'scripts']);
fs.rmSync('dist', { recursive: true, force: true });
fs.mkdirSync('dist');
for (const name of fs.readdirSync('.')) {
  if (skip.has(name)) continue;
  fs.cpSync(name, path.join('dist', name), { recursive: true });
}
