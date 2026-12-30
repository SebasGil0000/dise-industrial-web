import fs from 'node:fs';
import path from 'node:path';

const rawBase = process.argv[2] || process.env.SITE_BASE || '';
const base = rawBase.replace(/\/+$/, '');

if (!base || base === '/') {
  process.exit(0);
}

const distDir = path.resolve('dist');
const escapedBase = base.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const attrPattern = new RegExp(
  `(href|src)="\\/(?!\\/|${escapedBase.slice(1)}(?:\\/|"|$))([^"]*)"`,
  'g',
);
const jsonHrefPattern = new RegExp(
  `"href":"\\/(?!\\/|${escapedBase.slice(1)}(?:\\/|"|$))([^"]*)"`,
  'g',
);

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
    } else if (entry.name.endsWith('.html')) {
      const original = fs.readFileSync(full, 'utf8');
      const updated = original
        .replace(attrPattern, `$1="${base}/$2"`)
        .replace(jsonHrefPattern, `"href":"${base}/$1"`);
      if (updated !== original) {
        fs.writeFileSync(full, updated);
      }
    }
  }
}

walk(distDir);
fs.writeFileSync(path.join(distDir, '.nojekyll'), '');
console.log(`Prefixed root-relative links in dist/ with ${base}/ and added .nojekyll`);
