// Usage: node length_bias.mjs tech/backend_1.mjs tech/backend_2.mjs ...   [--list]
// Reports how often the CORRECT option is the strictly longest one (test-takers can exploit that). Aim: at most ~35% per subject
// (random chance is about 25-30%). --list prints the rows (file[index] "title") where the correct option is the strictly longest.
import { pathToFileURL } from 'node:url';
import path from 'node:path';
const files = process.argv.slice(2).filter((a) => !a.startsWith('--')); const list = process.argv.includes('--list');
let n = 0; let longest = 0; let ratioSum = 0;
for (const f of files) {
  const rows = (await import(pathToFileURL(path.resolve(f)).href)).default;
  rows.forEach((r, i) => {
    const len = r[3].map((o) => o.length); const c = len[r[4]]; const mx = Math.max(...len);
    n++; ratioSum += c / (len.reduce((a, b) => a + b, 0) / 4);
    if (c === mx && len.filter((x) => x === mx).length === 1) { longest++; if (list) console.log(`${path.basename(f)}[${i}] "${r[1]}"  correct=${c} chars, longest wrong=${Math.max(...len.filter((_, k) => k !== r[4]))}`); }
  });
}
console.log(`${n} questions | correct option is the strictly longest in ${longest} (${(100 * longest / n).toFixed(0)}%) | mean length of correct / mean option length = ${(ratioSum / n).toFixed(2)}`);
