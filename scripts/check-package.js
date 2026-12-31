// Checks the npm package file before it is published. A published version is
// public at once and cannot be replaced, so this stops on any file that is not
// on the list, and on content that should never be in the package.
//
// Usage: node scripts/check-package.js <package.tgz>
const { execFileSync } = require('child_process');

const EXPECTED = [
  'LICENSE',
  'LICENSE-MIT',
  'NOTICE',
  'README.md',
  'dist/fonts/OpenDyslexic-OFL.txt',
  'dist/fonts/OpenDyslexic-Regular.woff',
  'dist/fonts/OpenDyslexic-Regular.woff2',
  'dist/sienna.js',
  'package.json',
];

// npm runs these on the computer of the user who installs the package.
const INSTALL_SCRIPTS = ['preinstall', 'install', 'postinstall', 'prepare'];

const FORBIDDEN_TEXT = [
  ['a source map link', /sourceMappingURL=/],
  ['a path of a home folder', /\/(?:home|Users)\/[\w.-]+\/|[A-Z]:\\Users\\/],
];

const tarball = process.argv[2];
if (!tarball) {
  console.error('Usage: node scripts/check-package.js <package.tgz>');
  process.exit(2);
}

const tar = (...args) =>
  execFileSync('tar', args, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
const read = (file) => tar('-xzOf', tarball, `package/${file}`);

const errors = [];
const files = tar('-tzf', tarball)
  .split('\n')
  .filter(Boolean)
  .map((file) => file.replace(/^package\//, ''));

for (const file of files) {
  if (!EXPECTED.includes(file)) {
    errors.push(`Unexpected file: ${file}`);
  }
}
for (const file of EXPECTED) {
  if (!files.includes(file)) {
    errors.push(`Missing file: ${file}`);
  }
}

for (const file of EXPECTED.filter((name) => files.includes(name))) {
  if (/\.woff2?$/.test(file)) {
    continue;
  }
  const text = read(file);
  for (const [what, pattern] of FORBIDDEN_TEXT) {
    if (pattern.test(text)) {
      errors.push(`${file} contains ${what}`);
    }
  }
}

if (files.includes('package.json')) {
  const manifest = JSON.parse(read('package.json'));
  for (const script of INSTALL_SCRIPTS) {
    if (manifest.scripts?.[script]) {
      errors.push(`package.json has the install script "${script}"`);
    }
  }
  if (Object.keys(manifest.dependencies ?? {}).length > 0) {
    errors.push('package.json has runtime dependencies');
  }
}

if (errors.length > 0) {
  console.error(errors.map((error) => `ERROR: ${error}`).join('\n'));
  process.exit(1);
}
console.log(`OK: ${files.length} files, all expected\n  ${files.sort().join('\n  ')}`);
