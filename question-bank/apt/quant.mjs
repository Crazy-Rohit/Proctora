// Quantitative aptitude: verified generator (every answer is computed, not typed). Default export = rows for subject `quant`.
import { build, ri as ri0, pick, gcd, lcm, fmt, isClean, frac } from './util.mjs';

let cur; // the rng of the template currently running, so templates can call ri(a, b) directly
const ri = (a, b) => ri0(cur, a, b);

const c2 = (n) => isClean(n, 2);
const inr = (v) => `₹${(Number.isInteger(Math.round(v * 100) / 100) ? Math.round(v * 100) / 100 : Number(v.toFixed(2))).toLocaleString('en-IN', { minimumFractionDigits: Number.isInteger(Math.round(v * 100) / 100) ? 0 : 2, maximumFractionDigits: 2 })}`;
const pc = (v) => `${fmt(v)}%`;
const days = (v) => `${fmt(v)} days`;
const hrs = (v) => `${fmt(v)} hours`;
const C = (n, k) => { let x = 1n; for (let i = 0n; i < BigInt(k); i++) x = (x * (BigInt(n) - i)) / (i + 1n); return Number(x); };
const fact = (n) => (n <= 1 ? 1 : n * fact(n - 1));
const modpow = (a, e, m) => { let r = 1n, b = BigInt(a) % BigInt(m), x = BigInt(e); const M = BigInt(m); while (x > 0n) { if (x & 1n) r = (r * b) % M; b = (b * b) % M; x >>= 1n; } return Number(r); };

const T = [];
const add = (key, lvl, make) => T.push({ key, lvl, make: (r) => { cur = r; return make(r); } });

add('percent-of', 'easy', (r) => {
  const p = pick(r, [5, 10, 12, 15, 20, 25, 30, 35, 40, 45, 60, 75, 80, 120, 150]); const n = ri(2, 100) * 20; const a = p * n / 100; if (!c2(a)) return null;
  return { title: `${p}% of ${n}`, s: `What is ${p}% of ${n}?`, a, w: [p * n / 10, n / p, a * 2, a / 2, p + n / 100] };
});
add('what-percent', 'easy', (r) => {
  const b = ri(2, 40) * 20; const p = pick(r, [5, 10, 12.5, 15, 20, 25, 30, 35, 40, 45, 50, 60, 75]); const a = b * p / 100; if (!Number.isInteger(a)) return null;
  return { title: `${a} as a percent of ${b}`, s: `${a} is what percent of ${b}?`, a: p, f: pc, w: [100 * b / a, p / 2, p + 10, 100 - p, p * 2] };
});
add('percent-increase', 'easy', (r) => {
  const x = ri(2, 40) * 50; const p = pick(r, [10, 12, 15, 20, 25, 30, 40, 50]); const y = x * (1 + p / 100); if (!Number.isInteger(y)) return null;
  return { title: `Price rise ${inr(x)} to ${inr(y)}`, s: `A price rises from ${inr(x)} to ${inr(y)}. What is the percentage increase?`, a: p, f: pc, w: [100 * (y - x) / y, p + 5, p - 5, y - x] };
});
add('increase-then-decrease', 'medium', (r) => {
  const p = pick(r, [10, 15, 20, 25, 30, 40, 50]); const net = -p * p / 100;
  const f = (v) => (v === 0 ? 'No change' : `${fmt(Math.abs(v))}% ${v < 0 ? 'decrease' : 'increase'}`);
  return { title: `Up ${p}% then down ${p}%`, s: `A price is increased by ${p}% and then decreased by ${p}%. What is the net change in the price?`, a: net, f, w: [0, p * p / 100, -p / 2, -p] };
});
add('successive-discounts', 'medium', (r) => {
  const d1 = pick(r, [10, 12, 15, 20, 25, 30, 40]); const d2 = pick(r, [5, 10, 15, 20, 25, 30]); if (d1 === d2) return null; const n = d1 + d2 - d1 * d2 / 100;
  return { title: `Successive discounts ${d1}% and ${d2}%`, s: `A shopkeeper offers successive discounts of ${d1}% and ${d2}% on an article. What is the single equivalent discount?`, a: n, f: pc, w: [d1 + d2, d1 + d2 + d1 * d2 / 100, Math.abs(d1 - d2), (d1 + d2) / 2] };
});
add('profit-selling-price', 'easy', (r) => {
  const cp = ri(5, 100) * 20; const pr = pick(r, [5, 10, 12, 15, 20, 25, 30, 40]); const sp = cp * (1 + pr / 100); if (!c2(sp)) return null;
  return { title: `Profit ${pr}% on ${inr(cp)}`, s: `An article bought for ${inr(cp)} is sold at a profit of ${pr}%. What is the selling price?`, a: sp, f: inr, w: [cp * (1 - pr / 100), cp + pr, cp * pr / 100, sp + cp * pr / 100] };
});
add('cost-from-selling', 'medium', (r) => {
  const cp = ri(5, 100) * 20; const pr = pick(r, [10, 20, 25, 12.5, 15, 30, 40]); const sp = cp * (1 + pr / 100); if (!Number.isInteger(sp)) return null;
  return { title: `Cost price when sold at ${inr(sp)}`, s: `By selling an article for ${inr(sp)}, a trader earns a profit of ${pr}%. What was the cost price?`, a: cp, f: inr, w: [sp * (1 - pr / 100), sp - pr, sp * (1 + pr / 100), sp - sp * pr / 100 * 0.5] };
});
add('loss-percent', 'medium', (r) => {
  const cp = ri(5, 100) * 20; const l = pick(r, [5, 10, 15, 20, 25, 30]); const sp = cp * (1 - l / 100); if (!Number.isInteger(sp)) return null;
  return { title: `Loss on ${inr(cp)} sold at ${inr(sp)}`, s: `A trader buys an item for ${inr(cp)} and sells it for ${inr(sp)}. What is the loss percentage?`, a: l, f: pc, w: [100 * (cp - sp) / sp, l + 5, l - 2.5, l * 2] };
});
add('markup-discount', 'hard', (r) => {
  const m = pick(r, [20, 25, 30, 40, 50, 60]); const d = pick(r, [10, 15, 20, 25, 30]); const v = (1 + m / 100) * (1 - d / 100) * 100 - 100; if (!isClean(v, 1)) return null;
  const f = (x) => (x >= 0 ? `${fmt(x)}% profit` : `${fmt(-x)}% loss`);
  return { title: `Markup ${m}% and discount ${d}%`, s: `A shopkeeper marks an article ${m}% above its cost price and then allows a discount of ${d}% on the marked price. What is his profit or loss percent?`, a: v, f, w: [m - d, -(m - d), m + d, v + 5] };
});
add('simple-interest', 'easy', (r) => {
  const P = ri(2, 40) * 500; const R = pick(r, [4, 5, 6, 8, 10, 12]); const t = ri(2, 5); const si = P * R * t / 100;
  return { title: `SI on ${inr(P)} at ${R}% for ${t} years`, s: `Find the simple interest on ${inr(P)} at ${R}% per annum for ${t} years.`, a: si, f: inr, w: [P * R * t / 1000, P * R / 100, si + P, P * ((1 + R / 100) ** t - 1)] };
});
add('si-rate', 'medium', (r) => {
  const P = ri(2, 40) * 500; const R = pick(r, [4, 5, 6, 7, 8, 10, 12]); const t = ri(2, 6); const A = P + P * R * t / 100;
  return { title: `SI rate: ${inr(P)} to ${inr(A)} in ${t} years`, s: `A sum of ${inr(P)} amounts to ${inr(A)} in ${t} years at simple interest. What is the rate percent per annum?`, a: R, f: pc, w: [R * t, R / t, R + 2, 100 * A / (P * t)] };
});
add('compound-interest-2y', 'medium', (r) => {
  const P = pick(r, [2000, 4000, 5000, 8000, 10000, 12500, 16000, 20000, 25000]); const R = pick(r, [4, 5, 8, 10, 12, 15, 20]); const ci = P * ((1 + R / 100) ** 2 - 1); if (!c2(ci)) return null;
  return { title: `CI on ${inr(P)} at ${R}% for 2 years`, s: `Find the compound interest on ${inr(P)} at ${R}% per annum for 2 years, compounded annually.`, a: ci, f: inr, w: [P * R * 2 / 100, P * (1 + R / 100) ** 2, P * ((1 + R / 100) ** 3 - 1), P * R / 100] };
});
add('ci-minus-si', 'hard', (r) => {
  const P = ri(2, 60) * 500; const R = pick(r, [4, 5, 8, 10, 12, 15, 20]); const d = P * (R / 100) ** 2; if (!c2(d)) return null;
  return { title: `CI minus SI, ${inr(P)} at ${R}%`, s: `What is the difference between the compound interest and the simple interest on ${inr(P)} at ${R}% per annum for 2 years?`, a: d, f: inr, w: [P * R / 100, P * R * R / 1000, d * 2, d / 2] };
});
add('ratio-share', 'easy', (r) => {
  const a = ri(1, 5), b = ri(2, 7), c = ri(1, 6); const s = a + b + c; const X = s * ri(20, 200); const share = X * b / s;
  return { title: `Share in ratio ${a}:${b}:${c}`, s: `${inr(X)} is divided among A, B and C in the ratio ${a}:${b}:${c}. What is B's share?`, a: share, f: inr, w: [X * a / s, X * c / s, X * b / (a + b), X / 3] };
});
add('ratio-chain', 'medium', (r) => {
  const a = ri(1, 7), b = ri(2, 9), c = ri(1, 8), d = ri(2, 9); const x = a * c, y = b * c, z = b * d; const g = gcd(gcd(x, y), z); const R = (p, q, s) => `${p}:${q}:${s}`;
  const correct = R(x / g, y / g, z / g); const wr = [R(a * d, b * d, b * c), R(a, b + c, d), R(a * c, b * d, b * c), R(a, b, d)];
  const set = new Set([correct]); const w = wr.filter((o) => !set.has(o) && set.add(o)); if (w.length < 3) return null;
  return { title: `Ratio chain ${a}:${b} and ${c}:${d}`, s: `If A:B = ${a}:${b} and B:C = ${c}:${d}, what is A:B:C?`, opts: [correct, ...w.slice(0, 3)], correct: 0 };
});
add('partnership', 'medium', (r) => {
  const x = ri(2, 20) * 1000, y = ri(2, 20) * 1000, m = ri(3, 11); const total = ri(5, 60) * 1000; const share = total * y * m / (x * 12 + y * m); if (!c2(share) || x === y) return null;
  return { title: `Partners ${inr(x)} and ${inr(y)}`, s: `A invests ${inr(x)} for the whole year and B invests ${inr(y)} for ${m} months. They share a profit of ${inr(total)} in proportion to investment multiplied by time. What is B's share?`, a: share, f: inr, w: [total * y / (x + y), total * x * 12 / (x * 12 + y * m), total / 2, share * 1.1] };
});
add('average-add', 'easy', (r) => {
  const n = ri(4, 9), A = ri(10, 60), N = ri(10, 90); const v = (n * A + N) / (n + 1); if (!c2(v)) return null;
  return { title: `Average of ${n} numbers is ${A}`, s: `The average of ${n} numbers is ${A}. A new number ${N} is added to the list. What is the new average?`, a: v, w: [(A + N) / 2, A + N / (n + 1), A + 1, (n * A - N) / (n - 1)] };
});
add('average-replace', 'medium', (r) => {
  const n = ri(5, 12), A = ri(20, 70), o = ri(10, 60), nw = ri(10, 90); if (o === nw) return null; const v = A + (nw - o) / n; if (!c2(v)) return null;
  return { title: `Replace ${o} by ${nw} in an average of ${A}`, s: `The average of ${n} numbers is ${A}. If the number ${o} is replaced by ${nw}, what is the new average?`, a: v, w: [A + (nw - o), A - (nw - o) / n, (A + nw) / 2, A + (nw - o) / (n + 1)] };
});
add('weighted-average', 'medium', (r) => {
  const n1 = ri(10, 40), n2 = ri(10, 40), m1 = ri(40, 90), m2 = ri(40, 90); if (m1 === m2 || n1 === n2) return null; const v = (n1 * m1 + n2 * m2) / (n1 + n2); if (!c2(v)) return null;
  return { title: `Class average ${n1} and ${n2} students`, s: `In a class, ${n1} students have an average score of ${m1} and ${n2} students have an average score of ${m2}. What is the average score of the whole class?`, a: v, w: [(m1 + m2) / 2, (n1 * m1 + n2 * m2) / (n1 + n2) + 2, m1 + m2 - v, Math.max(m1, m2) - 1] };
});
add('ages-ratio', 'medium', (r) => {
  const a = ri(2, 6), b = a + ri(1, 4), m = ri(3, 12), n = ri(2, 10); const sum = (a + b) * m; const older = b * m + n;
  return { title: `Ages ${a}:${b}, sum ${sum}`, s: `The present ages of two brothers are in the ratio ${a}:${b} and the sum of their ages is ${sum} years. What will be the age of the elder brother after ${n} years?`, a: older, w: [b * m, a * m + n, older + n, older - n] };
});
add('work-together', 'easy', (r) => {
  const x = pick(r, [6, 8, 10, 12, 15, 20, 24, 30]), y = pick(r, [6, 8, 10, 12, 15, 20, 24, 30, 40]); if (x === y) return null; const v = x * y / (x + y); if (!c2(v)) return null;
  return { title: `A in ${x} days, B in ${y} days`, s: `A can complete a job in ${x} days and B can complete it in ${y} days. In how many days will they finish it working together?`, a: v, f: days, w: [(x + y) / 2, x + y, Math.abs(x - y), v + 2] };
});
add('work-leaves', 'hard', (r) => {
  const x = pick(r, [10, 12, 15, 20, 24, 30]), y = pick(r, [12, 15, 20, 24, 30, 40, 60]); const t = ri(2, 5); const rem = 1 - t * (1 / x + 1 / y); if (rem <= 0 || x === y) return null; const v = rem * y; if (!c2(v)) return null;
  return { title: `A leaves after ${t} days`, s: `A can do a job in ${x} days and B in ${y} days. They work together for ${t} days and then A leaves. In how many more days will B finish the remaining work?`, a: v, f: days, w: [rem * x, y - t, (1 - t / x) * y, v + t] };
});
add('pipes', 'medium', (r) => {
  const x = pick(r, [6, 8, 10, 12, 15, 20]), y = pick(r, [10, 12, 15, 20, 30]), z = pick(r, [20, 24, 30, 40, 60]); const rate = 1 / x + 1 / y - 1 / z; if (rate <= 0 || x === y) return null; const v = 1 / rate; if (!c2(v)) return null;
  return { title: `Pipes ${x}h, ${y}h and leak ${z}h`, s: `Two pipes can fill a tank in ${x} hours and ${y} hours. A leak at the bottom can empty the full tank in ${z} hours. If all three are open, how long will it take to fill the empty tank?`, a: v, f: hrs, w: [x * y / (x + y), 1 / (1 / x + 1 / y + 1 / z), v + 1, (x + y - z) / 2] };
});
add('men-days', 'easy', (r) => {
  const M = ri(2, 20), D = ri(3, 30), M2 = ri(2, 30); if (M === M2) return null; const v = M * D / M2; if (!c2(v)) return null;
  return { title: `${M} men in ${D} days`, s: `${M} men can complete a piece of work in ${D} days. In how many days can ${M2} men complete the same work?`, a: v, f: days, w: [D * M2 / M, D + (M2 - M), D - (M2 - M), M * M2 / D] };
});
add('average-speed', 'medium', (r) => {
  const a = ri(2, 12) * 10, b = ri(2, 12) * 10; if (a === b) return null; const v = 2 * a * b / (a + b); if (!c2(v)) return null;
  return { title: `Round trip at ${a} and ${b} km/h`, s: `A car travels from P to Q at ${a} km/h and returns along the same route at ${b} km/h. What is its average speed for the whole journey?`, a: v, f: (x) => `${fmt(x)} km/h`, w: [(a + b) / 2, Math.sqrt(a * b), (a + b) / 2 + 2, Math.abs(a - b)] };
});
add('kmh-to-ms', 'easy', (r) => {
  const v = ri(2, 20) * 9; const m = v * 5 / 18;
  return { title: `${v} km/h in m/s`, s: `Convert ${v} km/h into metres per second.`, a: m, f: (x) => `${fmt(x)} m/s`, w: [v * 18 / 5, v / 3.6 + 2, v / 36, v * 3.6 / 2] };
});
add('train-pole', 'medium', (r) => {
  const v = ri(3, 20) * 9; const t = ri(4, 20); const L = v * 5 / 18 * t; if (!Number.isInteger(L)) return null;
  return { title: `Train ${L} m crosses a pole`, s: `A ${L} m long train crosses a pole in ${t} seconds. What is the speed of the train?`, a: v, f: (x) => `${fmt(x)} km/h`, w: [L / t, v * 5 / 18, v * 1.2, L * 18 / (5 * t) + 9] };
});
add('trains-opposite', 'hard', (r) => {
  const L1 = ri(4, 20) * 25, L2 = ri(4, 20) * 25, v1 = ri(3, 12) * 9, v2 = ri(3, 12) * 9; const t = (L1 + L2) / ((v1 + v2) * 5 / 18); if (!c2(t)) return null;
  return { title: `Trains ${L1} m and ${L2} m cross`, s: `Two trains of length ${L1} m and ${L2} m run in opposite directions at ${v1} km/h and ${v2} km/h. How long do they take to cross each other completely?`, a: t, f: (x) => `${fmt(x)} s`, w: [(L1 + L2) / ((Math.abs(v1 - v2)) * 5 / 18 || 1), (L1 + L2) / (v1 + v2), t * 1.5, t / 2] };
});
add('catch-up', 'hard', (r) => {
  const v1 = ri(5, 12) * 10, v2 = ri(3, 8) * 10; if (v1 <= v2) return null; const d = ri(2, 12) * 10; const t = d / (v1 - v2); if (!c2(t)) return null;
  return { title: `Overtake after a ${d} km head start`, s: `Car A leaves ${d} km behind car B and both travel in the same direction. A moves at ${v1} km/h and B at ${v2} km/h. After how many hours does A catch B?`, a: t, f: hrs, w: [d / (v1 + v2), d / v1, d / v2, t + 1] };
});
add('boat-stream', 'medium', (r) => {
  const b = ri(4, 14), s = ri(1, b - 2); const D = ri(2, 12) * 6; const t = D / (b + s) + D / (b - s); if (!c2(t)) return null;
  return { title: `Boat ${b} km/h, stream ${s} km/h`, s: `A boat goes ${D} km downstream and comes back upstream. Its speed in still water is ${b} km/h and the stream flows at ${s} km/h. What is the total time taken?`, a: t, f: hrs, w: [2 * D / b, D / (b + s), D / (b - s), t + 1] };
});
add('boat-downstream', 'easy', (r) => {
  const b = ri(4, 20), s = ri(1, 4); return { title: `Downstream speed ${b}+${s}`, s: `A boat can travel ${b} km/h in still water and the stream flows at ${s} km/h. What is its speed downstream?`, a: b + s, f: (x) => `${fmt(x)} km/h`, w: [b - s, b * s, b, b + 2 * s] };
});
add('alligation-price', 'medium', (r) => {
  const p1 = ri(2, 12) * 10, p2 = ri(2, 12) * 10; if (p1 === p2) return null; const a = ri(1, 5), b = ri(1, 5); const v = (a * p1 + b * p2) / (a + b); if (!c2(v)) return null;
  return { title: `Mix ₹${p1}/kg and ₹${p2}/kg in ${a}:${b}`, s: `Rice at ${inr(p1)} per kg is mixed with rice at ${inr(p2)} per kg in the ratio ${a}:${b}. What is the price of the mixture per kg?`, a: v, f: inr, w: [(p1 + p2) / 2, (a * p2 + b * p1) / (a + b), v + 5, v - 5] };
});
add('milk-replacement', 'hard', (r) => {
  const V = pick(r, [20, 30, 40, 50, 60, 80, 100]), x = pick(r, [2, 4, 5, 6, 8, 10]); if (x >= V / 2) return null; const left = V * (1 - x / V) ** 2; if (!c2(left)) return null;
  return { title: `Replace ${x} L of ${V} L milk twice`, s: `A vessel holds ${V} litres of pure milk. ${x} litres are removed and replaced by water. The same is done once more. How much pure milk is left in the vessel?`, a: left, f: (v) => `${fmt(v)} litres`, w: [V - 2 * x, V - x, V * (1 - 2 * x / V) ** 2 || V - x * 3, left + 2] };
});
add('lcm-hcf', 'easy', (r) => {
  const g = ri(2, 9), a = ri(2, 12), b = ri(2, 12); if (a === b || gcd(a, b) !== 1) return null; const x = g * a, y = g * b; const ask = r() < 0.5;
  return ask ? { title: `LCM of ${x} and ${y}`, s: `What is the LCM of ${x} and ${y}?`, a: lcm(x, y), w: [x * y, g, lcm(x, y) * 2, lcm(x, y) / g] }
    : { title: `HCF of ${x} and ${y}`, s: `What is the HCF of ${x} and ${y}?`, a: gcd(x, y), w: [lcm(x, y), x - y, 1, g * 2] };
});
add('remainder-power', 'medium', (r) => {
  const a = ri(2, 9), n = ri(10, 99), m = pick(r, [5, 6, 7, 8, 9, 11, 13]); const v = modpow(a, n, m);
  return { title: `Remainder of ${a}^${n} by ${m}`, s: `What is the remainder when ${a}^${n} is divided by ${m}?`, a: v, w: [(v + 1) % m, (v + 2) % m, (v + m - 1) % m, 0] };
});
add('count-multiples', 'easy', (r) => {
  const k = ri(3, 13), lo = ri(1, 80), hi = lo + ri(60, 400); const n = Math.floor(hi / k) - Math.floor((lo - 1) / k);
  return { title: `Multiples of ${k} from ${lo} to ${hi}`, s: `How many multiples of ${k} are there from ${lo} to ${hi} (both inclusive)?`, a: n, w: [n + 1, n - 1, Math.floor((hi - lo) / k) + 2, Math.floor(hi / k)] };
});
add('bodmas', 'easy', (r) => {
  const a = ri(2, 12) * ri(2, 6), b = ri(2, 6), c = ri(2, 9), d = ri(2, 9), e = ri(1, 20); const x = a * b; const v = x / b + c * d - e; if (!Number.isInteger(v)) return null;
  const expr = `${x} ÷ ${b} + ${c} × ${d} − ${e}`;
  return { title: `Evaluate ${expr}`, s: `Evaluate: ${expr}`, a: v, w: [(x / b + c) * d - e, x / (b + c) * d - e, v + e, v - 2 * e] };
});
add('word-arrangements', 'medium', (r) => {
  const w = pick(r, ['LEVEL', 'APPLE', 'BANANA', 'SUCCESS', 'MISSISSIPPI', 'PEPPER', 'COMMITTEE', 'BALLOON', 'LETTER', 'ARRANGE', 'ENGINEER', 'STATISTICS']);
  const counts = {}; for (const ch of w) counts[ch] = (counts[ch] || 0) + 1; const v = Object.values(counts).reduce((p, c) => p / fact(c), fact(w.length));
  if (!Number.isInteger(v) || v > 4e7) return null;
  return { title: `Arrangements of ${w}`, s: `In how many distinct ways can the letters of the word ${w} be arranged?`, a: v, f: (x) => Number(x).toLocaleString('en-IN'), w: [fact(w.length), v * 2, v / 2, fact(w.length - 1)].filter((x) => Number.isInteger(x)) };
});
add('committee', 'medium', (r) => {
  const m = ri(3, 8), w = ri(2, 7), k = ri(2, Math.min(m + w - 1, 5)); const v = C(m + w, k) - C(m, k); if (v <= 0) return null;
  return { title: `Committee of ${k} from ${m} men and ${w} women`, s: `A committee of ${k} people is to be chosen from ${m} men and ${w} women. In how many ways can it be formed so that it has at least one woman?`, a: v, w: [C(m + w, k), C(m, k) * C(w, 1), C(w, k), v + C(m, k)] };
});
add('dice-sum', 'easy', (r) => {
  const k = ri(3, 11); let ways = 0; for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) if (i + j === k) ways++; const f = (v) => frac(v, 36);
  return { title: `Two dice sum to ${k}`, s: `Two fair dice are thrown together. What is the probability that the sum of the numbers is ${k}?`, a: ways, f, w: [ways + 1, ways - 1 || 7, ways + 2, ways * 2], step: 1 };
});
add('balls-without-replacement', 'medium', (r) => {
  const red = ri(3, 9), blue = ri(2, 8); const n = red + blue; const num = red * (red - 1), den = n * (n - 1);
  return { title: `Two red balls from ${red} red and ${blue} blue`, s: `A bag contains ${red} red and ${blue} blue balls. Two balls are drawn one after another without replacement. What is the probability that both are red?`, opts: [frac(num, den), frac(red * red, n * n), frac(red, n), frac(red * (red - 1) + blue, den)], correct: 0 };
});
add('rectangle-area', 'easy', (r) => {
  const l = ri(5, 30), w = ri(2, l - 1); const P = 2 * (l + w); return { title: `Rectangle perimeter ${P}, length ${l}`, s: `The perimeter of a rectangle is ${P} cm and its length is ${l} cm. What is its area?`, a: l * w, f: (x) => `${fmt(x)} cm²`, w: [l * w + l, (P / 4) ** 2, P * l / 2, l * (w + 1)] };
});
add('circle-area', 'easy', (r) => {
  const rr = ri(1, 10) * 7; return { title: `Circle of radius ${rr} cm`, s: `What is the area of a circle of radius ${rr} cm? (Use π = 22/7)`, a: 22 / 7 * rr * rr, f: (x) => `${fmt(x)} cm²`, w: [2 * 22 / 7 * rr, 22 / 7 * rr * rr * 2, 22 / 7 * rr, 22 / 7 * (rr / 2) ** 2] };
});
add('cylinder-volume', 'medium', (r) => {
  const rr = ri(1, 6) * 7, h = ri(2, 20); const v = 22 / 7 * rr * rr * h; return { title: `Cylinder r=${rr}, h=${h}`, s: `A cylinder has a base radius of ${rr} cm and height ${h} cm. What is its volume? (Use π = 22/7)`, a: v, f: (x) => `${fmt(x)} cm³`, w: [v / 3, 2 * 22 / 7 * rr * h, 22 / 7 * rr * h, 22 / 7 * rr * rr * (h + 1)] };
});
add('rectangle-diagonal', 'medium', (r) => {
  const [a, b, c] = pick(r, [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]]); const k = ri(1, 6);
  return { title: `Diagonal of a ${a * k} by ${b * k} rectangle`, s: `The sides of a rectangle are ${a * k} cm and ${b * k} cm. What is the length of its diagonal?`, a: c * k, f: (x) => `${fmt(x)} cm`, w: [(a + b) * k, c * k + 1, (a + b) * k - 1, Math.round((a * a + b * b) * k)] };
});
add('polygon-angle', 'easy', (r) => {
  const n = pick(r, [5, 6, 8, 9, 10, 12, 15, 18, 20]); return { title: `Interior angle of a regular ${n}-gon`, s: `What is the measure of each interior angle of a regular polygon with ${n} sides?`, a: (n - 2) * 180 / n, f: (x) => `${fmt(x)}°`, w: [360 / n, (n - 2) * 180, (n - 1) * 180 / n, 180 - 360 / n + 10] };
});
add('clock-angle', 'medium', (r) => {
  const h = ri(1, 11), m = pick(r, [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55]); let a = Math.abs(30 * h - 5.5 * m); a = Math.min(a, 360 - a); if (a === 0) return null;
  return { title: `Clock angle at ${h}:${String(m).padStart(2, '0')}`, s: `What is the smaller angle between the hour hand and the minute hand of a clock at ${h}:${String(m).padStart(2, '0')}?`, a, f: (x) => `${fmt(x)}°`, w: [Math.abs(30 * h - 6 * m), 360 - a, Math.abs(30 * h - 5.5 * m) + 15, a + 15] };
});
add('weekday', 'medium', (r) => {
  const y = ri(1990, 2060), mo = ri(1, 12), d = ri(1, 28); const names = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']; const dt = new Date(Date.UTC(y, mo - 1, d)); const idx = dt.getUTCDay();
  const mon = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][mo - 1];
  return { title: `Weekday of ${d} ${mon} ${y}`, s: `On which day of the week does ${d} ${mon} ${y} fall?`, opts: [names[idx], names[(idx + 1) % 7], names[(idx + 3) % 7], names[(idx + 5) % 7]], correct: 0 };
});
add('sum-difference', 'easy', (r) => {
  const S = ri(10, 99), D = ri(1, 9) * 2 + (S % 2); if (D >= S || (S + D) % 2) return null; return { title: `Two numbers: sum ${S}, difference ${D}`, s: `The sum of two numbers is ${S} and their difference is ${D}. What is the larger number?`, a: (S + D) / 2, w: [(S - D) / 2, S - D, S / 2, (S + D) / 2 + 1] };
});
add('ap-sum', 'medium', (r) => {
  const a = ri(1, 20), d = ri(1, 9), n = ri(8, 30); const s = n * (2 * a + (n - 1) * d) / 2;
  return { title: `Sum of ${n} terms of AP from ${a} step ${d}`, s: `Find the sum of the first ${n} terms of the arithmetic progression ${a}, ${a + d}, ${a + 2 * d}, ...`, a: s, w: [n * (a + (n - 1) * d), n * (2 * a + n * d) / 2, s - n, s + d * n] };
});
add('population-growth', 'medium', (r) => {
  const P = ri(5, 100) * 1000, g = pick(r, [5, 10, 20, 4, 8, 12]); const v = P * (1 + g / 100) ** 2; if (!c2(v)) return null;
  return { title: `Town of ${P} growing ${g}% a year`, s: `The population of a town is ${P.toLocaleString('en-IN')} and it grows by ${g}% every year. What will the population be after 2 years?`, a: v, f: (x) => Number(fmt(x)).toLocaleString('en-IN'), w: [P * (1 + 2 * g / 100), P * (1 + g / 100), P * (1 + g / 100) ** 3, P + 2 * g * 10] };
});
add('factor-count', 'medium', (r) => {
  const ps = [2, 3, 5, 7]; const e = ps.slice(0, ri(2, 3)).map((p) => [p, ri(1, 4)]); const N = e.reduce((a, [p, k]) => a * p ** k, 1); const v = e.reduce((a, [, k]) => a * (k + 1), 1);
  if (N > 5000) return null; return { title: `Number of factors of ${N}`, s: `How many positive factors does ${N} have?`, a: v, w: [v - 1, v + 2, e.reduce((a, [, k]) => a + k, 0) + 1, v * 2] };
});
add('trailing-zeros', 'hard', (r) => {
  const n = ri(20, 400); let z = 0; for (let p = 5; p <= n; p *= 5) z += Math.floor(n / p);
  return { title: `Trailing zeros of ${n}!`, s: `How many trailing zeros does ${n}! (${n} factorial) have?`, a: z, w: [Math.floor(n / 5), z + 1, z - 1, Math.floor(n / 10)] };
});
add('unit-digit', 'medium', (r) => {
  const a = ri(2, 19), n = ri(5, 99); const v = modpow(a, n, 10); return { title: `Unit digit of ${a}^${n}`, s: `What is the unit digit of ${a}^${n}?`, a: v, w: [(v + 1) % 10, (v + 3) % 10, (v + 6) % 10, (a % 10)] };
});
add('wages-share', 'hard', (r) => {
  const x = ri(3, 20), y = ri(3, 20), z = ri(3, 20); const T = (x + y + z) * ri(20, 120); const v = T * y / (x + y + z);
  return { title: `Wages for ${x}, ${y} and ${z} days of work`, s: `A, B and C worked for ${x}, ${y} and ${z} days respectively at the same daily rate. Together they were paid ${inr(T)}. How much did B get?`, a: v, f: inr, w: [T * x / (x + y + z), T * z / (x + y + z), T / 3, T * y / (x + y)] };
});
add('gst-bill', 'easy', (r) => {
  const X = ri(2, 80) * 50, g = pick(r, [5, 12, 18, 28]); const v = X * (1 + g / 100); if (!c2(v)) return null;
  return { title: `${inr(X)} plus ${g}% GST`, s: `An item is priced at ${inr(X)} before GST. If GST is ${g}%, what is the total amount payable?`, a: v, f: inr, w: [X + g, X * g / 100, X * (1 - g / 100), X * (1 + g / 50)] };
});
add('depreciation', 'medium', (r) => {
  const V = ri(5, 60) * 1000, d = pick(r, [5, 10, 20, 15, 25]); const v = V * (1 - d / 100) ** 2; if (!c2(v)) return null;
  return { title: `Machine ${inr(V)} losing ${d}% a year`, s: `A machine bought for ${inr(V)} depreciates by ${d}% every year. What is its value after 2 years?`, a: v, f: inr, w: [V * (1 - 2 * d / 100), V * (1 - d / 100), V * (1 + d / 100) ** 2, V - d * 100] };
});
add('discount-mp', 'easy', (r) => {
  const mp = ri(5, 100) * 20, d = pick(r, [5, 10, 15, 20, 25, 30, 40]); const v = mp * (1 - d / 100); if (!c2(v)) return null;
  return { title: `${d}% off ${inr(mp)}`, s: `The marked price of a shirt is ${inr(mp)}. After a discount of ${d}%, how much does a customer pay?`, a: v, f: inr, w: [mp - d, mp * d / 100, mp * (1 + d / 100), mp - d * 10] };
});
add('simple-equation', 'easy', (r) => {
  const a = ri(2, 9), x = ri(2, 20), b = ri(1, 30); const c = a * x + b; return { title: `Solve ${a}x + ${b} = ${c}`, s: `If ${a}x + ${b} = ${c}, what is the value of x?`, a: x, w: [x + 1, (c + b) / a, c - b, x - 1] };
});
add('mean-median', 'easy', (r) => {
  const n = 5; const xs = Array.from({ length: n }, () => ri(5, 60)); const sorted = [...xs].sort((a, b) => a - b); const med = sorted[2]; const mean = xs.reduce((a, b) => a + b, 0) / n; if (mean === med) return null;
  return { title: `Median of ${xs.join(', ')}`, s: `What is the median of the numbers ${xs.join(', ')}?`, a: med, w: [mean, sorted[1], sorted[3], (sorted[0] + sorted[4]) / 2] };
});
add('speed-distance-time', 'easy', (r) => {
  const s = ri(3, 15) * 10, t = ri(2, 9); const d = s * t; return { title: `${d} km at ${s} km/h`, s: `How long does a vehicle take to cover ${d} km at a speed of ${s} km/h?`, a: t, f: hrs, w: [d / (s + 10), t + 1, s / t, t * 2] };
});
add('sum-squares', 'medium', (r) => {
  const n = ri(5, 20); const v = n * (n + 1) * (2 * n + 1) / 6; return { title: `Sum of squares up to ${n}`, s: `What is the value of 1² + 2² + 3² + ... + ${n}²?`, a: v, w: [(n * (n + 1) / 2) ** 2, n * (n + 1) / 2, v + n, v - n * n] };
});


// ---- more hard templates (large parameter spaces) ----
add('pipes-with-leak', 'hard', (r) => {
  const R = [6, 8, 10, 12, 15, 20, 24, 30, 40, 60]; const a = pick(r, R), b = pick(r, R), c = pick(r, R); if (a === b || c <= Math.max(a, b)) return null;
  const rate = 1 / a + 1 / b - 1 / c; if (rate <= 0) return null; const t = 1 / rate; if (!c2(t)) return null;
  return { title: `Pipes ${a}h, ${b}h and a leak of ${c}h`, s: `Two pipes can fill a tank in ${a} hours and ${b} hours. A leak at the bottom can empty the full tank in ${c} hours. If both pipes and the leak work together, how long will the empty tank take to fill?`, a: t, f: hrs, w: [1 / (1 / a + 1 / b), 1 / (1 / a + 1 / b + 1 / c), (a + b - c) / 2, t + 1] };
});
add('reverse-percent', 'hard', (r) => {
  const p1 = pick(r, [10, 20, 25, 30, 40, 50]); const p2 = pick(r, [10, 20, 25, 40, 50]); const x = ri(2, 60) * 100; const y = x * (1 + p1 / 100) * (1 - p2 / 100); if (!isClean(y, 2) || p1 === p2) return null;
  return { title: `Up ${p1}% then down ${p2}% gives ${fmt(y)}`, s: `A number is increased by ${p1}% and the result is then decreased by ${p2}%. The final value is ${fmt(y)}. What was the original number?`, a: x, w: [y * (1 - p1 / 100) * (1 + p2 / 100), x + 100, x - 100, y * 100 / (100 + p1 - p2)] };
});
add('efficiency-ratio', 'hard', (r) => {
  const k = pick(r, [2, 3, 4, 5]); const T = ri(2, 12) * k; const a = T * (k + 1) / k; if (!Number.isInteger(a)) return null; const b = a * k;
  return { title: `A is ${k}x as efficient as B, together ${T} days`, s: `A is ${k} times as efficient as B. Working together they finish a job in ${T} days. How many days would B alone take to finish the job?`, a: b, f: days, w: [a, T * k, T * (k + 1), b + k] };
});
add('ci-half-yearly', 'hard', (r) => {
  const rate = pick(r, [10, 20]); const P = rate === 10 ? ri(1, 25) * 400 : ri(1, 40) * 100; const A = P * (1 + rate / 200) ** 2; const ci = A - P; if (!c2(ci)) return null;
  const ann = P * (rate / 100); const annCI = P * ((1 + rate / 100) ** 1 - 1);
  return { title: `Half-yearly CI on ${inr(P)} at ${rate}%`, s: `What is the compound interest on ${inr(P)} for 1 year at ${rate}% per annum, compounded half-yearly?`, a: ci, f: inr, w: [ann, ci + P / 50, ci - P / 100, annCI + P / 100] };
});
add('train-platform', 'hard', (r) => {
  const v = ri(10, 30), t = ri(10, 40), L = ri(5, v * t / 20 | 0) * 10, P = v * t - L; if (P <= 0 || L <= 0) return null; const pole = L / v; if (!c2(pole)) return null;
  const secs = (x) => `${fmt(x)} seconds`;
  return { title: `Train ${L} m crosses ${P} m platform in ${t}s`, s: `A train ${L} m long crosses a platform ${P} m long in ${t} seconds at a constant speed. How long will it take to cross a signal pole?`, a: pole, f: secs, w: [t * L / (L + P) * 2, t - pole, (L + P) / v + 1, pole + 2] };
});
add('same-colour-pair', 'hard', (r) => {
  const R = ri(2, 6), B = ri(2, 6), G = ri(2, 6); const N = R + B + G; const same = C(R, 2) + C(B, 2) + C(G, 2); const total = C(N, 2); if (!same) return null;
  const f = (x) => (typeof x === 'string' ? x : x); const ans = frac(same, total);
  const wrong = [frac(total - same, total), frac(R * R + B * B + G * G, N * N), frac(C(R, 2), total), frac(same + 1, total)];
  return { title: `Same colour pair from ${R}R ${B}B ${G}G`, s: `A bag has ${R} red, ${B} blue and ${G} green balls. Two balls are drawn at random without replacement. What is the probability that both are of the same colour?`, opts: [ans, ...wrong.filter((x) => x !== ans)].slice(0, 4), correct: 0 };
});
add('add-to-divisible', 'hard', (r) => {
  const d = ri(11, 97); const N = ri(1000, 99999); const m = N % d; if (!m) return null; const a = d - m;
  return { title: `Least to add to ${N} for divisibility by ${d}`, s: `What is the smallest number that must be added to ${N} so that the sum is exactly divisible by ${d}?`, a, w: [m, d, a + 1, d + m] };
});
add('ap-from-sum', 'hard', (r) => {
  const a = ri(1, 6), b = ri(1, 9), k = ri(4, 15); const Sn = (n) => a * n * n + b * n; const a1 = Sn(1); const term = Sn(k) - Sn(k - 1);
  return { title: `Sn = ${a}n² + ${b}n: term ${k}`, s: `The sum of the first n terms of a sequence is Sn = ${a}n² + ${b}n. What is its ${k}${k % 10 === 1 && k !== 11 ? 'st' : k % 10 === 2 && k !== 12 ? 'nd' : k % 10 === 3 && k !== 13 ? 'rd' : 'th'} term?`, a: term, w: [Sn(k), Sn(k) - Sn(k - 2), a1 + k, term + a] };
});
add('round-table-together', 'hard', (r) => {
  const n = ri(5, 9); const ans = 2 * fact(n - 2);
  return { title: `${n} people at a round table, two together`, s: `In how many ways can ${n} people sit around a circular table if two particular people must always sit next to each other?`, a: ans, f: (v) => String(v), w: [fact(n - 1), 2 * fact(n - 1), fact(n - 2), fact(n)] };
});
add('two-articles-same-price', 'hard', (r) => {
  const p = pick(r, [5, 10, 15, 20, 25, 30, 40]); const sp = ri(2, 40) * 100; const loss = p * p / 100; const costGain = sp / (1 + p / 100), costLoss = sp / (1 - p / 100); const net = 2 * sp - costGain - costLoss;
  const f = (v) => `${fmt(Math.abs(v))}% ${v < 0 ? 'loss' : 'gain'}`;
  return { title: `Two articles at ${inr(sp)}, ${p}% gain and ${p}% loss`, s: `Two articles are each sold for ${inr(sp)}. One is sold at a gain of ${p}% and the other at a loss of ${p}%. What is the overall gain or loss percentage?`, a: -loss, f, w: [0, loss, -p, p / 2] };
});

export default build(T, 920, 'quant-v1', 'quantitative');
