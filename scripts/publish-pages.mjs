// Publish the single offline file to the existing gh-pages branch.
// The default is a local check. Only --publish can change the remote.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, copyFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const publish = process.argv[2] === '--publish';
if (process.argv.length > (publish ? 3 : 2)) {
  throw new Error('Usage: node scripts/publish-pages.mjs [--publish]');
}
function git(cwd, ...args) {
  return execFileSync('git', args, { cwd, encoding: 'utf8' }).trim();
}
const local = (...args) => git(root, ...args);
if (local('status', '--porcelain', '--', 'src', 'tests', 'fonts', 'build.mjs', 'dist/index.html')) {
  throw new Error('Commit or set aside changes to the game and its build before checking the release.');
}
for (const script of ['build.mjs', 'tests/engine.mjs', 'tests/screens.mjs']) {
  execFileSync(process.execPath, [script], { cwd: root, stdio: 'inherit' });
}
const source = local('rev-parse', 'HEAD');
const artifact = local('hash-object', 'dist/index.html');
if (artifact !== local('rev-parse', 'HEAD:dist/index.html')) {
  throw new Error('The rebuilt HTML differs from the committed file. Review and commit the build.');
}
console.log('Verified game file', artifact);
if (!publish) {
  console.log('Local checks passed. No remote changes.');
} else {
  local('fetch', 'origin', 'refs/heads/main:refs/remotes/origin/main', 'refs/heads/gh-pages:refs/remotes/origin/gh-pages');
  if (source !== local('rev-parse', 'origin/main')) {
    throw new Error('Run from the current published main commit. Check git status and origin/main.');
  }
  const base = local('rev-parse', 'origin/gh-pages');
  if (artifact === local('rev-parse', base + ':index.html')) {
    console.log('GitHub Pages already has this build.');
  } else {
    const scratch = mkdtempSync(join(tmpdir(), 'human-network-pages-'));
    const dir = join(scratch, 'site');
    let mounted = false;
    try {
      local('worktree', 'add', '--detach', dir, base);
      mounted = true;
      copyFileSync(join(root, 'dist', 'index.html'), join(dir, 'index.html'));
      git(dir, '-c', 'core.autocrlf=false', 'add', '--', 'index.html');
      if (git(dir, 'rev-parse', ':index.html') !== artifact) throw new Error('Working tree changed the built file.');
      git(dir, 'commit', '-m', 'Publish Human Network from ' + source.slice(0, 12));
      git(dir, 'push', 'origin', 'HEAD:refs/heads/gh-pages');
      console.log('Published branch updated. Check the Pages deployment in GitHub Actions.');
    } finally {
      if (mounted) local('worktree', 'remove', '--force', dir);
      rmSync(scratch, { recursive: true, force: true });
    }
  }
}
