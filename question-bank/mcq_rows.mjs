// Compact authoring format for bulk multiple-choice questions (technology + aptitude).
// A source file (tech/<subjectId>_<part>.mjs, apt/...) exports default an array of ROWS:
//   [difficulty, title, statement, [optA, optB, optC, optD], correctIndex, [tags...], code?]
//   difficulty 'easy' | 'medium' | 'hard'; code = optional source snippet shown in a code block under the statement.
// toQuestions() expands rows to full question objects (marks/time by difficulty, options shuffled deterministically so the
// correct answer is spread evenly over A-D whatever the author wrote).
import { createHash } from 'node:crypto';

export const MARKS = { easy: 5, medium: 10, hard: 15 };
export const MINUTES = { easy: 2, medium: 3, hard: 4 }; // new questions take 2-4 minutes
const POSITIONAL = /\b(all|none|neither|both)\s+of\s+the\s+(above|below)\b|\bboth\s+\(?[a-d]\)?\s+and\s+\(?[a-d]\)?\b|\boption\s+\(?[a-d]\)?\b|^\(?[a-d][).:]\s/i;
const norm = (s) => String(s).toLowerCase().replace(/\s+/g, ' ').trim();

/** Returns an array of problem strings ([] = valid). */
export function validateRows(rows, label = 'rows') {
  const errs = []; const titles = new Set();
  if (!Array.isArray(rows)) return [`${label}: default export must be an array`];
  rows.forEach((r, i) => {
    const at = `${label}[${i}]${Array.isArray(r) && r[1] ? ` "${String(r[1]).slice(0, 40)}"` : ''}`;
    const bad = (m) => errs.push(`${at}: ${m}`);
    if (!Array.isArray(r) || r.length < 6 || r.length > 7) return bad('a row must be [difficulty, title, statement, options[4], correctIndex, tags[], code?]');
    const [d, title, statement, options, correct, tags, code] = r;
    if (!MARKS[d]) bad(`difficulty must be easy|medium|hard (got ${d})`);
    if (typeof title !== 'string' || title.trim().length < 3 || title.length > 64) bad('title must be 3-64 characters');
    else { const k = norm(title); if (titles.has(k)) bad('duplicate title in this file'); titles.add(k); }
    if (typeof statement !== 'string' || statement.trim().length < 12 || statement.length > 700) bad('statement must be 12-700 characters');
    if (!Array.isArray(options) || options.length !== 4) return bad('exactly 4 options are required');
    const seen = new Set();
    for (const o of options) {
      if (typeof o !== 'string' || !o.trim()) bad('empty option');
      else {
        if (o.length > 160) bad(`option too long: ${o.slice(0, 30)}…`);
        if (POSITIONAL.test(o)) bad(`option refers to other options (positions are shuffled): "${o.slice(0, 40)}"`);
        if (seen.has(norm(o))) bad(`duplicate option "${o.slice(0, 30)}"`); seen.add(norm(o));
      }
    }
    if (!Number.isInteger(correct) || correct < 0 || correct > 3) bad('correctIndex must be 0-3');
    if (!Array.isArray(tags) || tags.length < 1 || tags.length > 5 || tags.some((t) => typeof t !== 'string' || !t.trim())) bad('tags must be 1-5 non-empty strings');
    if (code !== undefined && code !== null && (typeof code !== 'string' || code.length > 1000)) bad('code must be a string of at most 1000 characters');
    if (/\b(TODO|FIXME|lorem)\b/i.test(statement)) bad('placeholder text in statement');
  });
  return errs;
}

// Deterministic PRNG from a string (so the shuffle is stable across rebuilds).
function rng(seed) {
  let h = createHash('sha256').update(seed).digest(); let i = 0;
  return () => { if (i + 4 > h.length) { h = createHash('sha256').update(h).digest(); i = 0; } const v = h.readUInt32BE(i); i += 4; return v / 0x100000000; };
}

/** Expands rows into question objects for one subject. */
export function toQuestions(rows, subjectName) {
  return rows.map(([difficulty, title, statement, options, correct, tags, code]) => {
    const rand = rng(`${subjectName}|${title}|${statement}`);
    const order = [0, 1, 2, 3];
    for (let i = 3; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
    const shuffled = order.map((k) => options[k]);
    const config = { options: shuffled, multiple: false, correct: [order.indexOf(correct)] };
    if (code) config.code = code;
    return { subject: subjectName, type: 'mcq', difficulty, title: title.trim(), statement: statement.trim(), marks: MARKS[difficulty], time_mins: MINUTES[difficulty], tags, config };
  });
}
