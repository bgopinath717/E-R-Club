import fs from 'fs';
import path from 'path';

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
      copyRecursive(path.join(src, file), path.join(dest, file));
    }
  } else {
    fs.copyFileSync(src, dest);
  }
}

// Copy directories
if (fs.existsSync('assets')) copyRecursive('assets', path.join(outDir, 'assets'));
if (fs.existsSync('css')) copyRecursive('css', path.join(outDir, 'css'));
if (fs.existsSync('js')) copyRecursive('js', path.join(outDir, 'js'));
if (fs.existsSync('data')) copyRecursive('data', path.join(outDir, 'data'));

// Copy HTML and root assets
for (const file of fs.readdirSync('.')) {
  if (file.endsWith('.html') || file === '.nojekyll' || file.endsWith('.png') || file.endsWith('.jpg')) {
    fs.copyFileSync(file, path.join(outDir, file));
  }
}

console.log('Build successful! All static assets exported to public/');
