// Cross-platform cleanup for Vite cache / node_modules (Windows, Linux, macOS).
// Usage:
//   node scripts/clean.mjs          -> removes node_modules/.vite (Vite dep cache)
//   node scripts/clean.mjs --all    -> removes node_modules entirely
//
// On Windows a file can stay locked (EPERM/EBUSY, e.g. antivirus or a stale
// esbuild.exe): we retry, then rename the folder aside and remove it again.
import { rmSync, renameSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const all = process.argv.includes('--all');

function forceRm(target) {
  if (!existsSync(target)) return;
  try {
    rmSync(target, { recursive: true, force: true, maxRetries: 2, retryDelay: 100 });
    return;
  } catch {
    // locked: rename aside (works on Windows even with open handles), then retry
  }
  const trash = `${target}.trash-${Date.now()}`;
  try {
    renameSync(target, trash);
    rmSync(trash, { recursive: true, force: true, maxRetries: 2, retryDelay: 100 });
    console.log('removed', path.relative(root, target), '(via rename-aside)');
  } catch {
    console.warn(`could not fully remove ${path.relative(root, target)} (file locked) — left as ${path.basename(trash)}, delete it manually when free`);
  }
}

const targets = all
  ? [path.join(root, 'node_modules')]
  : [path.join(root, 'node_modules', '.vite')];

for (const t of targets) {
  forceRm(t);
  if (!existsSync(t)) console.log('removed', path.relative(root, t) || '.');
}
