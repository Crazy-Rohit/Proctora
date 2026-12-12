// Usage: node validate_rows.mjs tech/python_1.mjs tech/python_2.mjs ...   (cross-file duplicate titles are reported too)
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import { validateRows } from './mcq_rows.mjs';

const files = process.argv.slice(2);
if (!files.length) { console.error('give one or more source files'); process.exit(2); }
let all = []; let problems = 0; const titles = new Map(); const stems = new Map();
const norm = (s) => String(s).toLowerCase().replace(/\s+/g, ' ').trim();
const count = { easy: 0, medium: 0, hard: 0 }; const pos = [0, 0, 0, 0];
for (const f of files) {
  let rows;
  try { rows = (await import(pathToFileURL(path.resolve(f)).href)).default; } catch (e) { console.error(`${f}: cannot load: ${e.message}`); problems++; continue; }
  const errs = validateRows(rows, path.basename(f));
  errs.slice(0, 40).forEach((e) => console.error(e)); if (errs.length > 40) console.error(`... ${errs.length - 40} more in ${f}`);
  problems += errs.length;
  rows.forEach((r) => {
    if (!Array.isArray(r)) return;
    const t = norm(r[1]); if (titles.has(t) && titles.get(t) !== f) { console.error(`${f}: title "${r[1]}" also used in ${titles.get(t)}`); problems++; } titles.set(t, f);
    const s = norm(r[2]) + '|' + (r[6] ? norm(r[6]) : ''); if (stems.has(s)) { console.error(`${f}: same statement as "${stems.get(s)}"`); problems++; } stems.set(s, r[1]);
    if (count[r[0]] !== undefined) count[r[0]]++; if (Number.isInteger(r[4])) pos[r[4]]++;
  });
  all = all.concat(rows);
}
console.log(`${all.length} questions | easy ${count.easy} medium ${count.medium} hard ${count.hard} | ${problems ? problems + ' PROBLEM(S)' : 'OK'}`);
process.exit(problems ? 1 : 0);
