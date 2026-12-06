// Guard: brand-coloured literals must not creep back into the stylesheets (they would not follow the organisation's theme).
// Run: `npm run check:theme`. Fails if a blue-brand-family hex / rgba literal is found outside src/theme/base.css and the :root token block.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { hexToHsl, rgbToHsl } from '../src/theme/color.js';

const SRC = path.join(path.dirname(fileURLToPath(import.meta.url)), '../src');
const files = [];
(function walk(d) {
  for (const f of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, f.name);
    if (f.isDirectory()) { if (!['node_modules', 'bank', 'theme'].includes(f.name)) walk(p); } else if (f.name.endsWith('.css')) files.push(p);
  }
}(SRC));

const isBrand = ({ h, s }) => h >= 194 && h <= 207 && s >= 14 && s <= 75;
const ACCENT = new Set(['#0bd37a', '#089a58', '#0bef91', '#20d892', '#06361f', '#073526', '#06402a']);
const problems = [];
for (const file of files) {
  const text = fs.readFileSync(file, 'utf8').replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' '));
  text.split(/\r?\n/).forEach((line, i) => {
    if (/^\s*--(navy|navy-deep|blue|sky|green|green-dark|ink|muted|line|surface)\s*:/.test(line)) return; // the named token defaults
    const scrub = line.replace(/var\(--[\w-]+\s*,\s*#[0-9a-fA-F]{3,8}\)/g, ''); // fallbacks inside var() are fine
    for (const m of scrub.matchAll(/#([0-9a-fA-F]{6})\b/g)) {
      const hex = `#${m[1].toLowerCase()}`;
      if (ACCENT.has(hex) || isBrand(hexToHsl(hex))) problems.push(`${path.relative(SRC, file)}:${i + 1}  ${hex}  -> use var(--...) (add a row to src/theme/baseColors.js if it is a new tint)`);
    }
    for (const m of scrub.matchAll(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*[\d.]+\s*)?\)/g)) {
      const rgb = [+m[1], +m[2], +m[3]];
      if (rgb.join(',') === '11,211,122' || isBrand(rgbToHsl(rgb))) problems.push(`${path.relative(SRC, file)}:${i + 1}  ${m[0]}  -> use rgba(var(--rgb-${rgb.join('-')}), alpha)`);
    }
  });
}
if (problems.length) { console.error(`${problems.length} hard-coded brand colour(s):\n${problems.slice(0, 40).join('\n')}`); process.exit(1); }
console.log(`check:theme OK - no hard-coded brand colours in ${files.length} stylesheets`);
