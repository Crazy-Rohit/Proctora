// Data interpretation: verified generator (answers are computed from the generated table). Default export = rows for subject `datainterp`.
// Tables are plain text and travel in the row's `code` field, which the UI shows in a monospace block.
import { build, ri as ri0, pick, shuffle, fmt, isClean, gcd } from './util.mjs';

let cur;
const ri = (a, b) => ri0(cur, a, b);
const c2 = (n) => isClean(n, 2);
const pc = (v) => `${fmt(v)}%`;

const REGIONS = ['North', 'South', 'East', 'West', 'Central'];
const PRODUCTS = ['Product A', 'Product B', 'Product C', 'Product D', 'Product E'];
const COMPANIES = ['Alpha Ltd', 'Beta Corp', 'Gamma Inc', 'Delta Co', 'Omega Ltd'];
const DEPTS = ['Sales', 'Support', 'Design', 'Finance', 'Legal'];
const ITEMS = ['Rent', 'Salaries', 'Marketing', 'Travel', 'Utilities', 'Research'];
const YEARS = [2019, 2020, 2021, 2022, 2023, 2024];
const MEASURES = [
  ['units sold (in hundreds)', 'units'], ['revenue (in lakh rupees)', 'lakh'], ['visitors (in thousands)', 'thousand visitors'],
  ['tickets resolved', 'tickets'], ['orders shipped (in hundreds)', 'orders'],
];

const grid = (head, rowNames, data) => {
  const w0 = Math.max(...rowNames.map((s) => String(s).length), 6) + 2;
  const wc = head.map((h, i) => Math.max(String(h).length, ...data.map((r) => String(r[i]).length)) + 2);
  const line = (a, b) => String(a).padEnd(w0) + b.map((v, i) => String(v).padStart(wc[i])).join('');
  return [line('', head), ...rowNames.map((n, i) => line(n, data[i]))].join('\n');
};
const sample = (arr, n) => shuffle(cur, arr).slice(0, n);
const sum = (a) => a.reduce((x, y) => x + y, 0);

/** Random table: rows (categories) x year columns, values 20..180 (step 5). */
function table(nRows = 4, nCols = 5, names = REGIONS, lo = 20, hi = 180) {
  const rows = sample(names, nRows); const start = ri(0, YEARS.length - nCols); const cols = YEARS.slice(start, start + nCols);
  const data = rows.map(() => cols.map(() => ri(lo / 5, hi / 5) * 5));
  return { rows, cols, data, text: grid(cols, rows, data) };
}
const measure = () => pick(cur, MEASURES);

const T = [];
const add = (key, lvl, make) => T.push({ key, lvl, make: (r) => { cur = r; return make(r); } });

add('di-cell-total', 'easy', () => {
  const t = table(4, 4); const [m] = measure(); const c = ri(0, t.cols.length - 1);
  const a = sum(t.data.map((r) => r[c]));
  return { title: `Total ${t.cols[c]} across regions (${m.split(' ')[0]})`, s: `The table shows ${m} by region and year. What is the total for ${t.cols[c]} across all regions?`, code: t.text, a, w: [a - 10, a + 10, a + 5, sum(t.data[0])] };
});
add('di-row-total', 'easy', () => {
  const t = table(4, 5); const [m] = measure(); const r = ri(0, 3); const a = sum(t.data[r]);
  return { title: `${t.rows[r]} total, ${t.cols[0]}-${t.cols[4]}`, s: `The table shows ${m}. What is the total for ${t.rows[r]} over all the years shown?`, code: t.text, a, w: [a - 15, a + 15, a - 5, a + 10] };
});
add('di-difference', 'easy', () => {
  const t = table(4, 5); const [m] = measure(); const i = ri(0, 3); let j = ri(0, 3); if (i === j) return null; const c = ri(0, 4);
  const a = Math.abs(t.data[i][c] - t.data[j][c]); if (!a) return null;
  return { title: `${t.rows[i]} vs ${t.rows[j]} in ${t.cols[c]}`, s: `According to the table (${m}), by how much does the figure for ${t.rows[i]} differ from ${t.rows[j]} in ${t.cols[c]}?`, code: t.text, a, w: [a + 5, a + 10, a - 5, t.data[i][c] + t.data[j][c]] };
});
add('di-highest-category', 'easy', () => {
  const t = table(4, 5); const c = ri(0, 4); const col = t.data.map((r) => r[c]); const max = Math.max(...col); if (col.filter((v) => v === max).length > 1) return null;
  const ans = t.rows[col.indexOf(max)];
  return { title: `Highest in ${t.cols[c]}`, s: `Which region has the highest value in ${t.cols[c]}?`, code: t.text, opts: [ans, ...t.rows.filter((x) => x !== ans).slice(0, 3)], correct: 0 };
});
add('di-lowest-year', 'easy', () => {
  const t = table(3, 5); const r = ri(0, 2); const row = t.data[r]; const min = Math.min(...row); if (row.filter((v) => v === min).length > 1) return null;
  const ans = String(t.cols[row.indexOf(min)]);
  return { title: `Lowest year for ${t.rows[r]}`, s: `In which year was the figure for ${t.rows[r]} the lowest?`, code: t.text, opts: [ans, ...t.cols.map(String).filter((x) => x !== ans).slice(0, 3)], correct: 0 };
});
add('di-average', 'medium', () => {
  const t = table(4, 5); const r = ri(0, 3); const s = sum(t.data[r]); if (s % 5) return null; const a = s / 5;
  return { title: `Average of ${t.rows[r]}`, s: `What is the average yearly figure for ${t.rows[r]} over the five years shown?`, code: t.text, a, w: [a + 5, a - 5, t.data[r][4], t.data[r][0]] };
});
add('di-percent-increase', 'medium', () => {
  const t = table(4, 5, REGIONS, 40, 200); const r = ri(0, 3); const a0 = ri(0, 3); const a1 = ri(a0 + 1, 4);
  const x = t.data[r][a0], y = t.data[r][a1]; const p = (y - x) * 100 / x; if (!c2(p) || p === 0) return null;
  return { title: `${t.rows[r]} growth ${t.cols[a0]} to ${t.cols[a1]}`, s: `By what percentage did the figure for ${t.rows[r]} change from ${t.cols[a0]} to ${t.cols[a1]}?`, code: t.text, a: p, f: (v) => `${fmt(Math.abs(v))}% ${v < 0 ? 'decrease' : 'increase'}`, w: [-p, (y - x) * 100 / y, Math.abs(p) + 10, Math.abs(p) - 5] };
});
add('di-share-of-total', 'medium', () => {
  const t = table(4, 4); const c = ri(0, 3); const i = ri(0, 3); const col = t.data.map((r) => r[c]); const tot = sum(col); const p = col[i] * 100 / tot; if (!c2(p)) return null;
  return { title: `Share of ${t.rows[i]} in ${t.cols[c]}`, s: `What percent of the ${t.cols[c]} total does ${t.rows[i]} account for?`, code: t.text, a: p, f: pc, w: [p + 5, p - 5, col[i] * 100 / (tot - col[i]), p * 2] };
});
add('di-ratio', 'medium', () => {
  const t = table(4, 4); const c = ri(0, 3); const i = ri(0, 3); let j = ri(0, 3); if (i === j) return null;
  const x = t.data[i][c], y = t.data[j][c]; const g = gcd(x, y); const a = `${x / g}:${y / g}`; if (x / g === y / g) return null;
  const wrong = [`${y / g}:${x / g}`, `${x / g + 1}:${y / g}`, `${x / g}:${y / g + 1}`];
  return { title: `Ratio ${t.rows[i]}:${t.rows[j]} in ${t.cols[c]}`, s: `What is the ratio of ${t.rows[i]} to ${t.rows[j]} in ${t.cols[c]}, in its simplest form?`, code: t.text, opts: [a, ...wrong], correct: 0 };
});
add('di-percent-more-than', 'hard', () => {
  const t = table(4, 4, REGIONS, 40, 200); const c = ri(0, 3); const i = ri(0, 3); let j = ri(0, 3); if (i === j) return null;
  const x = t.data[i][c], y = t.data[j][c]; if (x <= y) return null; const p = (x - y) * 100 / y; if (!c2(p)) return null;
  return { title: `${t.rows[i]} above ${t.rows[j]} in ${t.cols[c]}`, s: `In ${t.cols[c]}, the figure for ${t.rows[i]} is what percent more than that of ${t.rows[j]}?`, code: t.text, a: p, f: pc, w: [(x - y) * 100 / x, p + 10, p - 10, x * 100 / y] };
});
add('di-largest-rise-year', 'hard', () => {
  const t = table(3, 6, REGIONS, 20, 200); const r = ri(0, 2); const row = t.data[r];
  const d = row.slice(1).map((v, k) => v - row[k]); const max = Math.max(...d); if (d.filter((v) => v === max).length > 1 || max <= 0) return null;
  const k = d.indexOf(max); const ans = `${t.cols[k]} to ${t.cols[k + 1]}`;
  const opts = [ans, ...d.map((_, q) => `${t.cols[q]} to ${t.cols[q + 1]}`).filter((x) => x !== ans).slice(0, 3)];
  return { title: `Biggest jump for ${t.rows[r]}`, s: `Between which two consecutive years was the absolute rise in the figure for ${t.rows[r]} the largest?`, code: t.text, opts, correct: 0 };
});
add('di-combined-compare', 'hard', () => {
  const t = table(4, 4); const c = ri(0, 3); const [a1, a2] = sample([0, 1, 2, 3], 2); const rest = [0, 1, 2, 3].filter((x) => x !== a1 && x !== a2);
  const lhs = t.data[a1][c] + t.data[a2][c]; const rhs = sum(rest.map((x) => t.data[x][c])); const a = lhs - rhs; if (!a) return null;
  return { title: `${t.rows[a1]}+${t.rows[a2]} minus the rest, ${t.cols[c]}`, s: `In ${t.cols[c]}, the combined figure of ${t.rows[a1]} and ${t.rows[a2]} exceeds (or falls short of) the combined figure of the other two regions by how much? (Give a negative value if it falls short.)`, code: t.text, a, w: [-a, a + 10, a - 10, lhs] };
});
add('di-average-growth', 'hard', () => {
  const t = table(3, 5, REGIONS, 40, 200); const r = ri(0, 2); const row = t.data[r]; const d = (row[4] - row[0]); if (d % 4) return null; const a = d / 4;
  return { title: `Average yearly change, ${t.rows[r]}`, s: `What is the average yearly change in the figure for ${t.rows[r]} from ${t.cols[0]} to ${t.cols[4]} (final value minus first value, divided by the number of year-to-year steps)?`, code: t.text, a, w: [d / 5, -a, d, a + 5] };
});

// ---- income / expenditure tables ----
add('di-profit-percent', 'medium', () => {
  const cs = sample(COMPANIES, 4); const exp = cs.map(() => ri(10, 60) * 10); const gain = cs.map((e) => pick(cur, [10, 20, 25, 30, 40, 50]) * e / 100); if (gain.some((g) => !Number.isInteger(g))) return null;
  const inc = exp.map((e, i) => e + gain[i]); const i = ri(0, 3); const p = gain[i] * 100 / exp[i];
  const text = grid(['Income', 'Expense'], cs, cs.map((_, k) => [inc[k], exp[k]]));
  return { title: `Profit percent of ${cs[i]}`, s: `The table shows income and expenditure (in lakh rupees) of four companies. What is the profit percentage of ${cs[i]}?`, code: text, a: p, f: pc, w: [gain[i] * 100 / inc[i], p + 10, p - 10, gain[i]] };
});
add('di-total-profit', 'medium', () => {
  const cs = sample(COMPANIES, 4); const exp = cs.map(() => ri(10, 60) * 10); const inc = exp.map((e) => e + pick(cur, [20, 40, 50, 60, 80, 100, -20, -40]));
  if (inc.some((v) => v <= 0)) return null; const a = sum(inc) - sum(exp); if (!a) return null;
  const text = grid(['Income', 'Expense'], cs, cs.map((_, k) => [inc[k], exp[k]]));
  return { title: `Overall profit or loss of four companies`, s: `The table shows income and expenditure (in lakh rupees). What is the overall profit (positive) or loss (negative) of all four companies together?`, code: text, a, w: [-a, sum(inc), a + 20, a - 20] };
});
add('di-most-profitable', 'hard', () => {
  const cs = sample(COMPANIES, 4); const exp = cs.map(() => ri(10, 50) * 10); const pcts = cs.map(() => pick(cur, [10, 20, 25, 30, 40, 50, 60]));
  const gain = exp.map((e, i) => e * pcts[i] / 100); if (gain.some((g) => !Number.isInteger(g))) return null;
  const inc = exp.map((e, i) => e + gain[i]); const max = Math.max(...pcts); if (pcts.filter((p) => p === max).length > 1) return null;
  const ans = cs[pcts.indexOf(max)]; const text = grid(['Income', 'Expense'], cs, cs.map((_, k) => [inc[k], exp[k]]));
  return { title: `Highest profit percentage among 4 firms`, s: `The table shows income and expenditure (in lakh rupees). Which company earned the highest profit percentage?`, code: text, opts: [ans, ...cs.filter((x) => x !== ans)].slice(0, 4), correct: 0 };
});

// ---- pie-chart style (percentage shares) ----
function pie() {
  const items = sample(ITEMS, 5); let rest = 100; const shares = items.map((_, i) => { if (i === 4) return rest; const v = ri(2, 9) * 5; rest -= v; return v; }); if (shares[4] < 5) return null;
  return { items, shares };
}
const pieText = (p, total) => grid(['Share (%)'], p.items, p.shares.map((s) => [s])) + `\nTotal budget: ₹${total} lakh`;
add('di-pie-amount', 'easy', () => {
  const p = pie(); if (!p) return null; const total = pick(cur, [200, 400, 500, 800, 1000, 1200, 2000]); const i = ri(0, 4); const a = total * p.shares[i] / 100; if (!c2(a)) return null;
  return { title: `Budget for ${p.items[i]} (${p.shares[i]}% of ${total})`, s: `The table shows how a budget is split. How much (in lakh rupees) is spent on ${p.items[i]}?`, code: pieText(p, total), a, w: [a * 2, a / 2, total / p.shares[i], a + 20] };
});
add('di-pie-two-items', 'medium', () => {
  const p = pie(); if (!p) return null; const total = pick(cur, [200, 400, 500, 800, 1000, 1200, 2000]); const [i, j] = sample([0, 1, 2, 3, 4], 2); const a = total * (p.shares[i] + p.shares[j]) / 100; if (!c2(a)) return null;
  return { title: `${p.items[i]} plus ${p.items[j]} spend of ₹${total}L`, s: `The table shows how a budget is split. What is the combined spend (in lakh rupees) on ${p.items[i]} and ${p.items[j]}?`, code: pieText(p, total), a, w: [a + 20, a - 20, total * p.shares[i] / 100, total - a] };
});
add('di-pie-difference', 'medium', () => {
  const p = pie(); if (!p) return null; const total = pick(cur, [400, 500, 800, 1000, 1200, 2000]); const [i, j] = sample([0, 1, 2, 3, 4], 2); const a = Math.abs(total * (p.shares[i] - p.shares[j]) / 100); if (!a || !c2(a)) return null;
  return { title: `${p.items[i]} vs ${p.items[j]} spend gap`, s: `The table shows how a budget is split. By how much (in lakh rupees) does the spend on ${p.items[i]} differ from that on ${p.items[j]}?`, code: pieText(p, total), a, w: [a + 10, a * 2, a / 2, total * (p.shares[i] + p.shares[j]) / 100] };
});
add('di-pie-central-angle', 'hard', () => {
  const p = pie(); if (!p) return null; const total = pick(cur, [200, 500, 1000]); const i = ri(0, 4); const a = p.shares[i] * 3.6; if (!isClean(a, 1)) return null;
  return { title: `Pie angle for ${p.items[i]} (${p.shares[i]}%)`, s: `The table shows a budget split that is drawn as a pie chart. What is the central angle (in degrees) of the sector for ${p.items[i]}?`, code: pieText(p, total), a, f: (v) => `${fmt(v, 1)}°`, w: [p.shares[i] * 3, p.shares[i] * 4, p.shares[i] * 3.6 + 18, p.shares[i] * 1.8] };
});
add('di-pie-reduce', 'hard', () => {
  const p = pie(); if (!p) return null; const total = pick(cur, [400, 500, 800, 1000, 2000]); const i = ri(0, 4); const cut = pick(cur, [10, 20, 25, 50]); const a = total * p.shares[i] / 100 * (1 - cut / 100); if (!c2(a)) return null;
  return { title: `${p.items[i]} cut by ${cut}%`, s: `The table shows how a budget is split. If the spend on ${p.items[i]} is reduced by ${cut}%, what is the new spend (in lakh rupees) on it?`, code: pieText(p, total), a, w: [total * p.shares[i] / 100, total * p.shares[i] / 100 * (1 + cut / 100), a - 10, total * (1 - cut / 100)] };
});

// ---- two-measure tables (enrolment / pass) ----
add('di-pass-percent', 'medium', () => {
  const ds = sample(DEPTS, 4); const app = ds.map(() => ri(4, 20) * 10); const pass = app.map((a) => a * pick(cur, [50, 60, 70, 75, 80, 90]) / 100); if (pass.some((x) => !Number.isInteger(x))) return null;
  const i = ri(0, 3); const p = pass[i] * 100 / app[i]; const text = grid(['Appeared', 'Passed'], ds, ds.map((_, k) => [app[k], pass[k]]));
  return { title: `Pass percent in ${ds[i]}`, s: `The table shows the number of employees who appeared for and passed a certification, by team. What percent of ${ds[i]} passed?`, code: text, a: p, f: pc, w: [100 - p, p + 10, p - 10, pass[i] * 100 / (app[i] + pass[i])] };
});
add('di-overall-pass', 'hard', () => {
  const ds = sample(DEPTS, 4); const app = ds.map(() => ri(4, 20) * 10); const pass = app.map((a) => a * pick(cur, [50, 60, 70, 75, 80, 90]) / 100); if (pass.some((x) => !Number.isInteger(x))) return null;
  const p = sum(pass) * 100 / sum(app); if (!c2(p)) return null; const text = grid(['Appeared', 'Passed'], ds, ds.map((_, k) => [app[k], pass[k]]));
  return { title: `Overall pass rate across four teams`, s: `The table shows the number of employees who appeared for and passed a certification, by team. What is the overall pass percentage across all four teams?`, code: text, a: p, f: pc, w: [sum(pass.map((x, k) => x * 100 / app[k])) / 4 + 2, p + 5, p - 5, 100 - p] };
});
add('di-ratio-columns', 'medium', () => {
  const ds = sample(DEPTS, 4); const a1 = ds.map(() => ri(2, 12) * 10); const b1 = ds.map(() => ri(2, 12) * 10); const i = ri(0, 3); const g = gcd(a1[i], b1[i]);
  if (a1[i] === b1[i]) return null; const text = grid(['Male', 'Female'], ds, ds.map((_, k) => [a1[k], b1[k]]));
  const ans = `${a1[i] / g}:${b1[i] / g}`;
  return { title: `Male to female ratio in ${ds[i]}`, s: `The table shows the number of male and female employees in each team. What is the ratio of male to female employees in ${ds[i]}, in its simplest form?`, code: text, opts: [ans, `${b1[i] / g}:${a1[i] / g}`, `${a1[i] / g + 1}:${b1[i] / g}`, `${a1[i] / g}:${b1[i] / g + 1}`], correct: 0 };
});
add('di-female-share', 'medium', () => {
  const ds = sample(DEPTS, 4); const m = ds.map(() => ri(2, 12) * 10); const f = ds.map(() => ri(2, 12) * 10); const i = ri(0, 3); const p = f[i] * 100 / (m[i] + f[i]); if (!c2(p)) return null;
  const text = grid(['Male', 'Female'], ds, ds.map((_, k) => [m[k], f[k]]));
  return { title: `Female share in ${ds[i]}`, s: `The table shows the number of male and female employees in each team. What percent of ${ds[i]}'s employees are female?`, code: text, a: p, f: pc, w: [m[i] * 100 / (m[i] + f[i]), f[i] * 100 / m[i], p + 5, p - 5] };
});

// ---- product / price tables ----
add('di-revenue-sum', 'medium', () => {
  const ps = sample(PRODUCTS, 4); const price = ps.map(() => ri(2, 20) * 5); const qty = ps.map(() => ri(2, 20) * 10); const a = sum(price.map((p, i) => p * qty[i]));
  const text = grid(['Price (₹)', 'Units'], ps, ps.map((_, k) => [price[k], qty[k]]));
  return { title: `Total revenue across four products`, s: `The table gives the unit price and the number of units sold for four products. What is the total revenue (in ₹)?`, code: text, a, w: [sum(price) * sum(qty) / 4, a + 100, a - 100, sum(qty)] };
});
add('di-best-seller', 'medium', () => {
  const ps = sample(PRODUCTS, 4); const price = ps.map(() => ri(2, 20) * 5); const qty = ps.map(() => ri(2, 20) * 10); const rev = price.map((p, i) => p * qty[i]); const max = Math.max(...rev); if (rev.filter((v) => v === max).length > 1) return null;
  const ans = ps[rev.indexOf(max)]; const text = grid(['Price (₹)', 'Units'], ps, ps.map((_, k) => [price[k], qty[k]]));
  return { title: `Product with the largest revenue`, s: `The table gives the unit price and units sold. Which product earned the highest revenue?`, code: text, opts: [ans, ...ps.filter((x) => x !== ans)].slice(0, 4), correct: 0 };
});
add('di-average-price', 'hard', () => {
  const ps = sample(PRODUCTS, 3); const price = ps.map(() => ri(2, 20) * 5); const qty = ps.map(() => ri(2, 10) * 10); const rev = sum(price.map((p, i) => p * qty[i])); const a = rev / sum(qty); if (!c2(a)) return null;
  const text = grid(['Price (₹)', 'Units'], ps, ps.map((_, k) => [price[k], qty[k]]));
  return { title: `Weighted average price of 3 products`, s: `The table gives the unit price and units sold. What is the average selling price per unit across all units sold (in ₹)?`, code: text, a, f: (v) => `₹${fmt(v)}`, w: [sum(price) / 3, a + 5, a - 5, rev / 3] };
});
add('di-cumulative', 'hard', () => {
  const t = table(3, 5, REGIONS, 20, 100); const r = ri(0, 2); const n = ri(2, 4); const a = sum(t.data[r].slice(0, n)); const [m] = measure();
  return { title: `${t.rows[r]} cumulative to ${t.cols[n - 1]}`, s: `The table shows ${m}. What is the cumulative figure for ${t.rows[r]} from ${t.cols[0]} up to and including ${t.cols[n - 1]}?`, code: t.text, a, w: [a - t.data[r][0], a + t.data[r][n], a - t.data[r][n - 1], sum(t.data[r])] };
});

export default build(T, 250, 'di-v1', 'data-interpretation');
