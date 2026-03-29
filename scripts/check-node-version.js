#!/usr/bin/env node

const required = { major: 20, minor: 19, patch: 0 };

function parse(v) {
  const clean = v.replace(/^v/, '');
  const parts = clean.split('.').map((n) => Number(n));
  return { major: parts[0] || 0, minor: parts[1] || 0, patch: parts[2] || 0 };
}

function isAtLeast(current, min) {
  if (current.major !== min.major) {
    return current.major > min.major;
  }
  if (current.minor !== min.minor) {
    return current.minor > min.minor;
  }
  return current.patch >= min.patch;
}

const current = parse(process.version);

if (!isAtLeast(current, required)) {
  console.error(
    [
      'Node version not supported for this workspace.',
      `Current: ${process.version}`,
      'Required: >= v20.19.0',
      'Fix options:',
      '  1) nvm install 20.19.0 && nvm use 20.19.0',
      '  2) brew install node@20 && brew link --overwrite node@20',
    ].join('\n')
  );
  process.exit(1);
}

console.log(`Node version OK: ${process.version}`);
