import fs from 'node:fs';
import path from 'node:path';

const outDir = path.resolve('public');
if (fs.existsSync(outDir)) {
  fs.rmSync(outDir, { recursive: true, force: true });
}
fs.mkdirSync(outDir, { recursive: true });

function copyRecursive(src, dest) {
  const stats = fs.statSync(src);
  if (stats.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    for (const file of fs.readdirSync(src)) {
      // Skip hidden tool metadata directories/files such as .aistudio
      if (file.startsWith('.')) continue;
      copyRecursive(path.join(src, file), path.join(dest, file));
    }
  } else {
    fs.copyFileSync(src, dest);
  }
}

// Copy public frontend directories only (do NOT expose data/ JSON files statically)
if (fs.existsSync('assets')) copyRecursive('assets', path.join(outDir, 'assets'));
if (fs.existsSync('css')) copyRecursive('css', path.join(outDir, 'css'));
if (fs.existsSync('js')) {
  fs.mkdirSync(path.join(outDir, 'js'), { recursive: true });
  for (const file of fs.readdirSync('js')) {
    // Only copy active frontend scripts (skip unused legacy app.js if not referenced)
    if (file === 'app.js') continue;
    if (file.endsWith('.js')) {
      fs.copyFileSync(path.join('js', file), path.join(outDir, 'js', file));
    }
  }
}

// Copy HTML pages, SEO files, manifest, and root static assets
const allowedRootExts = new Set(['.html', '.png', '.jpg', '.jpeg', '.webp', '.svg', '.ico', '.txt', '.xml', '.webmanifest']);
for (const file of fs.readdirSync('.')) {
  const ext = path.extname(file).toLowerCase();
  if (allowedRootExts.has(ext) || file === '.nojekyll') {
    fs.copyFileSync(file, path.join(outDir, file));
  }
}

console.log('Build successful! All public static assets exported to public/');
