// Helpers for the aptitude generators. Everything is deterministic (seeded) so question ids/titles stay stable across rebuilds.
import { createHash } from 'node:crypto';

export function makeRng(seed) {
  let h = createHash('sha256').update(String(seed)).digest(); let i = 0;
  return () => { if (i + 4 > h.length) { h = createHash('sha256').update(h).digest(); i = 0; } const v = h.readUInt32BE(i); i += 4; return v / 0x100000000; };
}
export const ri = (r, a, b) => a + Math.floor(r() * (b - a + 1));
export const pick = (r, arr) => arr[Math.floor(r() * arr.length)];
export const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
export const lcm = (a, b) => (a / gcd(a, b)) * b;
export const shuffle = (r, arr) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/** Trims floating noise: 12.5 -> "12.5", 3 -> "3", 1/3 -> "0.33". */
export function fmt(n, dp = 2) {
  const v = Math.round((n + Number.EPSILON) * 10 ** dp) / 10 ** dp;
  return Object.is(v, -0) ? '0' : String(v);
}
export const isClean = (n, dp = 2) => Math.abs(n * 10 ** dp - Math.round(n * 10 ** dp)) < 1e-6;
export const frac = (n, d) => { const g = gcd(n, d); return d / g === 1 ? String(n / g) : `${n / g}/${d / g}`; };

/**
 * Builds [options, correctIndex]: the correct answer plus three distinct wrong candidates (first distinct ones win; padded with
 * +/- steps when the candidates are not enough). `f` formats a value for display.
 */
export function options(r, correct, wrongs, f = fmt, step = 1) {
  const show = f(correct); const out = [show]; const seen = new Set([show]);
  for (const w of wrongs) { const s = f(w); if (!seen.has(s) && Number.isFinite(w)) { seen.add(s); out.push(s); } if (out.length === 4) break; }
  let k = 1;
  while (out.length < 4 && k < 40) { for (const sgn of [1, -1]) { const s = f(correct + sgn * k * step); if (!seen.has(s) && out.length < 4) { seen.add(s); out.push(s); } } k++; }
  return [out, 0];
}

/** Drives a list of templates round-robin until `target` unique rows exist. Template: { key, lvl, make(r) -> {s, a, w, f?, step?, title, tags?, code?, lvl?} | {s, opts:[...], correct:0, title} } */
export function build(templates, target, seed, topicTag) {
  const rows = []; const stems = new Set(); const titles = new Set(); const perTemplate = new Map(templates.map((t) => [t, 0]));
  let guard = 0;
  while (rows.length < target && guard < target * 60) {
    for (const t of templates) {
      if (rows.length >= target) break;
      guard++;
      const r = makeRng(`${seed}|${t.key}|${perTemplate.get(t)}|${guard}`);
      let q;
      try { q = t.make(r); } catch (e) { if (process.env.APT_DEBUG) console.error(t.key, e.message); continue; }
      if (!q) continue;
      const stem = q.s + '|' + (q.code || '');
      if (stems.has(stem)) continue;
      let title = (q.title || t.key).slice(0, 60);
      if (titles.has(title.toLowerCase())) { let n = 2; while (titles.has(`${title} (${n})`.toLowerCase())) n++; title = `${title} (${n})`; if (title.length > 64) continue; }
      let optionsArr; let correct;
      if (q.opts) { optionsArr = q.opts; correct = q.correct ?? 0; } else { [optionsArr, correct] = options(r, q.a, q.w, q.f || fmt, q.step || 1); }
      if (optionsArr.length !== 4 || optionsArr.some((o) => typeof o !== 'string' || !o) || new Set(optionsArr.map((o) => o.toLowerCase())).size !== 4) continue;
      stems.add(stem); titles.add(title.toLowerCase()); perTemplate.set(t, perTemplate.get(t) + 1);
      const row = [q.lvl || t.lvl, title, q.s, optionsArr, correct, q.tags || [topicTag, t.key]];
      if (q.code) row.push(q.code);
      rows.push(row);
    }
  }
  return rows;
}
