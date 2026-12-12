// Validates the bulk multiple-choice subjects (tech/ and apt/): row format, uniqueness across the whole bank, answer-position spread
// and per-subject / overall size. Run by `npm run validate`.
import { readdirSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import { validateRows } from './mcq_rows.mjs';
import { subjects, questions } from './questions.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const MIN_TOTAL = 5000; const MIN_PER_SUBJECT = 150;
let failed = false;
const fail = (m) => { console.error(`FAIL ${m}`); failed = true; };

// 1) every source file passes the row validator on its own
for (const dir of ['tech', 'apt']) {
  for (const f of readdirSync(path.join(here, dir)).filter((n) => /\.mjs$/.test(n) && !n.startsWith('_') && n !== 'util.mjs').sort()) {
    const rows = (await import(pathToFileURL(path.join(here, dir, f)).href)).default;
    for (const e of validateRows(rows, `${dir}/${f}`)) fail(e);
  }
}

// 2) bank-wide checks on the expanded questions
const LEGACY = new Set(['dsa', 'sql', 'nosql', 'ui', 'aiml', 'mlflow', 'cloud']); // the original 7 subjects are validated by their own scripts
const bulk = questions.filter((q) => !LEGACY.has(q.subject_id));
const groupOf = new Map(subjects.map((s) => [s.id, s.group]));
const per = new Map(); const pos = [0, 0, 0, 0]; const stems = new Map();
for (const q of bulk) {
  if (!['easy', 'medium', 'hard'].includes(q.difficulty)) fail(`${q.id}: bad difficulty`);
  if (q.config.correct.length !== 1) fail(`${q.id}: needs exactly one correct option`);
  pos[q.config.correct[0]]++;
  const k = `${q.statement.toLowerCase().replace(/\s+/g, ' ')}|${(q.config.code || '').toLowerCase().replace(/\s+/g, ' ')}`;
  if (stems.has(k)) fail(`${q.id}: same question as ${stems.get(k)}`); stems.set(k, q.id);
  const e = per.get(q.subject_id) || { easy: 0, medium: 0, hard: 0 }; e[q.difficulty]++; per.set(q.subject_id, e);
}
for (const s of subjects) if (!s.group) fail(`subject ${s.id} has no group`);
console.log('subject'.padEnd(12), 'group'.padEnd(11), 'easy medium hard total');
let total = 0;
for (const [id, e] of per) {
  const t = e.easy + e.medium + e.hard; total += t;
  console.log(id.padEnd(12), String(groupOf.get(id)).padEnd(11), String(e.easy).padStart(4), String(e.medium).padStart(6), String(e.hard).padStart(4), String(t).padStart(5));
  if (t < MIN_PER_SUBJECT) fail(`${id}: only ${t} questions (minimum ${MIN_PER_SUBJECT})`);
  if (!e.easy || !e.medium || !e.hard) fail(`${id}: needs at least one question of every difficulty`);
}
const share = pos.map((n) => n / bulk.length);
console.log(`bulk MCQs: ${total} | correct-option position A-D: ${share.map((x) => `${(x * 100).toFixed(0)}%`).join(' ')} | whole bank: ${questions.length}`);
if (share.some((x) => x < 0.2 || x > 0.3)) fail('answer positions are not spread evenly (expected 20-30% each)');
if (questions.length < MIN_TOTAL) fail(`bank has ${questions.length} questions, expected at least ${MIN_TOTAL}`);
console.log(failed ? 'BULK VALIDATION FAILED' : 'OK: bulk question validation passed');
process.exit(failed ? 1 : 0);
