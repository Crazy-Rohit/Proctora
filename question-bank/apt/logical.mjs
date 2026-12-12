// Logical reasoning: verified generator. Series, coding-decoding, relations, directions, ordering, seating and syllogisms.
// Syllogisms and seating puzzles are solved by brute force (model checking / permutation search), so every keyed answer is proven.
import { build, ri as ri0, pick, shuffle, fmt } from './util.mjs';
const ord = (n) => `${n}${n % 100 >= 11 && n % 100 <= 13 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th'}`; // 1st, 2nd, 3rd, 4th, 11th ...

let cur;
const ri = (a, b) => ri0(cur, a, b);
const T = [];
const add = (key, lvl, make) => T.push({ key, lvl, make: (r) => { cur = r; return make(r); } });
const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const NAMES = ['Aarav', 'Bina', 'Chirag', 'Divya', 'Esha', 'Farhan', 'Gauri', 'Harsh', 'Isha', 'Jay', 'Kavya', 'Lakshmi', 'Manav', 'Neha', 'Omkar', 'Pooja', 'Qasim', 'Riya', 'Sahil', 'Tara', 'Uday', 'Vimal', 'Yash', 'Zoya'];
const isPrime = (n) => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
const nextPrime = (n) => { let x = n + 1; while (!isPrime(x)) x++; return x; };
const num = (v) => String(v);

// ---------- number series ----------
const series = (key, lvl, gen, label) => add(key, lvl, (r) => {
  const g = gen(r); if (!g) return null; const { terms, next, wrong } = g; const shown = terms.join(', ');
  return { title: `${label}: ${terms.slice(0, 5).join(', ')}`, s: `Find the next number in the series: ${shown}, ?`, a: next, f: num, w: wrong };
});
series('series-ap', 'easy', () => { const a = ri(1, 40), d = ri(2, 12); const t = Array.from({ length: 5 }, (_, i) => a + i * d); return { terms: t, next: a + 5 * d, wrong: [a + 6 * d, a + 4 * d + 1, a + 5 * d + d, a + 5 * d - 1] }; }, 'Series');
series('series-gp', 'medium', () => { const a = ri(1, 6), q = ri(2, 4); const t = Array.from({ length: 5 }, (_, i) => a * q ** i); return { terms: t, next: a * q ** 5, wrong: [a * q ** 4 + q, a * q ** 5 + q, t[4] + t[3], t[4] * (q + 1)] }; }, 'Series');
series('series-squares', 'easy', () => { const s = ri(1, 12), k = ri(0, 6); const t = Array.from({ length: 5 }, (_, i) => (s + i) ** 2 + k); return { terms: t, next: (s + 5) ** 2 + k, wrong: [(s + 5) ** 2, (s + 6) ** 2 + k, t[4] + 2 * (s + 4), t[4] + 2 * (s + 5) + 2] }; }, 'Squares');
series('series-cubes', 'medium', () => { const s = ri(1, 7), k = ri(-2, 5); const t = Array.from({ length: 5 }, (_, i) => (s + i) ** 3 + k); return { terms: t, next: (s + 5) ** 3 + k, wrong: [(s + 5) ** 3, (s + 6) ** 3 + k, t[4] + 3 * (s + 5) ** 2, (s + 5) ** 2 + k] }; }, 'Cubes');
series('series-increasing-gap', 'medium', () => { const a = ri(1, 30), g = ri(1, 4); const t = [a]; for (let i = 1; i <= 5; i++) t.push(t[i - 1] + g * i); return { terms: t.slice(0, 5), next: t[5], wrong: [t[4] + g * 4, t[5] + g, t[4] + g * 6, t[5] - g] }; }, 'Growing gap');
series('series-second-order', 'hard', () => { const a = ri(1, 15), d1 = ri(1, 5), dd = ri(1, 4); const t = [a]; let d = d1; for (let i = 1; i <= 5; i++) { t.push(t[i - 1] + d); d += dd; } return { terms: t.slice(0, 5), next: t[5], wrong: [t[4] + d - dd - dd, t[5] + dd, t[4] + d, t[5] - 1] }; }, 'Second order');
series('series-fibonacci', 'medium', () => { const a = ri(1, 6), b = ri(1, 9); const t = [a, b]; for (let i = 2; i < 6; i++) t.push(t[i - 1] + t[i - 2]); return { terms: t.slice(0, 5), next: t[5], wrong: [t[4] + t[3] + 1, t[4] * 2, t[4] + t[2], t[5] + t[4]] }; }, 'Sum of previous two');
series('series-alternating', 'hard', () => { const a = ri(1, 20), d1 = ri(2, 7), b = ri(30, 90), d2 = ri(2, 9); const t = [a, b, a + d1, b - d2, a + 2 * d1, b - 2 * d2]; return { terms: t.slice(0, 6), next: a + 3 * d1, wrong: [b - 3 * d2, a + 2 * d1 + d2, a + 3 * d1 + 1, a + 4 * d1] }; }, 'Alternating');
series('series-product', 'hard', () => { const a = ri(1, 4), b = ri(2, 4); const t = [a, b]; for (let i = 2; i < 6; i++) t.push(t[i - 1] * t[i - 2] > 9000 ? 1 : t[i - 1] * t[i - 2]); if (t.includes(1) && a !== 1) return null; return { terms: t.slice(0, 5), next: t[5], wrong: [t[4] + t[3], t[4] * 2, t[5] + 1, t[4] * t[2]] }; }, 'Product of previous two');
series('series-n-times-n-plus-one', 'medium', () => { const k = ri(0, 3); const t = Array.from({ length: 6 }, (_, i) => (i + 1) * (i + 2) + k); return { terms: t.slice(0, 5), next: t[5], wrong: [t[4] + 8, t[4] + 12, t[5] + 2, t[5] - 2] }; }, 'n(n+1) pattern');
add('series-prime', 'medium', () => {
  let p = ri(2, 40); while (!isPrime(p)) p++; const t = [p]; for (let i = 1; i < 5; i++) t.push(nextPrime(t[i - 1])); const nx = nextPrime(t[4]); const f = num;
  return { title: `Primes from ${p}`, s: `Find the next number in the series: ${t.join(', ')}, ?`, a: nx, f, w: [nx + 1, nx + 2, nx - 1, t[4] + 2] };
});
add('series-letters-skip', 'easy', () => {
  const st = ri(0, 8), k = ri(2, 4); const idx = Array.from({ length: 5 }, (_, i) => st + i * k); if (idx[4] + k + 1 > 25) return null; const L = (i) => A[i];
  return { title: `Letters ${idx.map(L).slice(0, 4).join(',')}...`, s: `Find the next letter in the series: ${idx.map(L).join(', ')}, ?`, opts: [L(idx[4] + k), L(idx[4] + k + 1), L(idx[4] + k - 1), L(idx[4] + 1)], correct: 0 };
});

// ---------- coding-decoding ----------
const WORDS = ['PLANET', 'GARDEN', 'MARKET', 'SILVER', 'BRIDGE', 'FOREST', 'WINDOW', 'POCKET', 'ORANGE', 'CASTLE', 'DOCTOR', 'FLIGHT', 'BASKET', 'CANDLE', 'ANSWER', 'PERSON', 'SCHOOL', 'MOTHER', 'STREAM', 'BUTTON', 'TICKET', 'MIRROR', 'HAMMER', 'TEMPLE', 'ROCKET'];
const shift = (w, k) => [...w].map((c) => A[(A.indexOf(c) + k + 26) % 26]).join('');
add('code-shift', 'medium', () => {
  const k = ri(1, 5), w = pick(cur, WORDS), z = pick(cur, WORDS); if (w === z) return null; const sign = ri(0, 1) ? 1 : -1;
  const dir = sign > 0 ? 'forward' : 'backward';
  return { title: `Shift code ${k} ${dir}: ${z}`, s: `In a certain code, every letter of a word is moved ${k} place${k > 1 ? 's' : ''} ${dir} in the alphabet (A→${A[(k * sign + 26) % 26]} and so on). How is ${z} written in that code?`, opts: [shift(z, sign * k), shift(z, -sign * k), shift(z, sign * (k + 1)), shift(z, sign * (k - 1) || 7)], correct: 0 };
});
add('code-reverse-alphabet', 'medium', () => {
  const w = pick(cur, WORDS); const mirror = (s) => [...s].map((c) => A[25 - A.indexOf(c)]).join('');
  return { title: `Mirror alphabet: ${w}`, s: `In a code language each letter is replaced by its opposite in the alphabet (A↔Z, B↔Y, C↔X, and so on). How is ${w} written in this code?`, opts: [mirror(w), shift(w, 3), [...mirror(w)].reverse().join(''), shift(mirror(w), 1)], correct: 0 };
});
add('code-letter-values', 'easy', () => {
  const w = pick(cur, ['CAB', 'BAD', 'FACE', 'BEAD', 'DEAF', 'HIDE', 'CODE', 'GAME', 'LAKE', 'MILE', 'NODE', 'RICE', 'BIG', 'DOG', 'EGG', 'FIG']); const v = [...w].reduce((s, c) => s + A.indexOf(c) + 1, 0);
  return { title: `Letter values of ${w}`, s: `If A = 1, B = 2, C = 3 and so on up to Z = 26, what is the sum of the values of the letters in the word ${w}?`, a: v, f: num, w: [v + 1, v - 1, v + 10, [...w].reduce((s, c) => s + A.indexOf(c), 0)] };
});
add('code-position-from-end', 'medium', () => {
  const w = pick(cur, WORDS); const sw = [...w].map((c) => A.indexOf(c) + 1).join(' ');
  const i = ri(0, w.length - 1); const ans = A.indexOf(w[i]) + 1;
  return { title: `Position of ${w[i]} in ${w}`, s: `In the word ${w}, letters are numbered 1 to ${w.length} from the left. If each letter is replaced by its position in the alphabet, which number stands in position ${i + 1}?`, a: ans, f: num, w: [ans + 1, ans - 1, 27 - ans, ans + 2] };
});

// ---------- relations ----------
const REL = [
  ['my father\'s brother', 'uncle'], ['my mother\'s sister', 'aunt'], ['my father\'s father', 'grandfather'], ['my mother\'s mother', 'grandmother'],
  ['my mother\'s brother', 'maternal uncle'], ['my father\'s sister', 'paternal aunt'], ['my brother\'s son', 'nephew'], ['my sister\'s daughter', 'niece'],
  ['my brother\'s daughter', 'niece'], ['my sister\'s son', 'nephew'], ['my father\'s only son', 'brother (me or my brother)'], ['my son\'s wife', 'daughter-in-law'],
  ['my daughter\'s husband', 'son-in-law'], ['my wife\'s brother', 'brother-in-law'], ['my husband\'s sister', 'sister-in-law'], ['my mother\'s father', 'maternal grandfather'],
  ['my father\'s mother', 'paternal grandmother'], ['my son\'s son', 'grandson'], ['my daughter\'s daughter', 'granddaughter'], ['my brother\'s wife', 'sister-in-law'],
];
const POOL = ['uncle', 'aunt', 'grandfather', 'grandmother', 'maternal uncle', 'paternal aunt', 'nephew', 'niece', 'daughter-in-law', 'son-in-law', 'brother-in-law', 'sister-in-law', 'maternal grandfather', 'paternal grandmother', 'grandson', 'granddaughter', 'cousin', 'father', 'mother'];
add('relation-direct', 'easy', () => {
  const [phrase, ans] = pick(cur, REL); const n1 = pick(cur, NAMES); let n2 = pick(cur, NAMES); if (n1 === n2) return null;
  const wrong = shuffle(cur, POOL.filter((x) => x !== ans && !x.includes(ans) && !ans.includes(x))).slice(0, 3);
  return { title: `${n1} points at ${n2}: ${phrase.replace('my ', '')}`, s: `${n1} says, "${n2} is ${phrase}." How is ${n2} related to ${n1}?`, opts: [ans, ...wrong], correct: 0 };
});
const CHAINS = [
  ['father', 'father', 'grandfather'], ['mother', 'mother', 'grandmother'], ['father', 'mother', 'paternal grandmother'], ['mother', 'father', 'maternal grandfather'],
];
add('relation-pointing', 'hard', () => {
  const k = pick(cur, [
    ['his mother is the only daughter of my mother', 'son', 'Pointing to a boy, a woman says, "His mother is the only daughter of my mother."', 'How is the boy related to the woman?', 'son', ['nephew', 'brother', 'cousin']],
    ['that man is the son of my father\'s only brother', 'cousin', 'Pointing to a man, a person says, "He is the son of my father\'s only brother."', 'How is the man related to the person?', 'cousin', ['brother', 'nephew', 'uncle']],
    ['she is the daughter of my grandfather\'s only son', 'sister', 'Pointing to a girl, a boy says, "She is the daughter of my grandfather\'s only son."', 'How is the girl related to the boy?', 'sister', ['cousin', 'niece', 'aunt']],
    ['he is my mother\'s only brother\'s son', 'cousin', 'Pointing to a boy, a girl says, "He is my mother\'s only brother\'s son."', 'How is the boy related to the girl?', 'cousin', ['brother', 'nephew', 'uncle']],
    ['the man is my wife\'s father\'s only son', 'brother-in-law', 'Pointing to a man, a person says, "He is my wife\'s father\'s only son."', 'How is the man related to the person?', 'brother-in-law', ['father-in-law', 'cousin', 'uncle']],
    ['she is my sister\'s husband\'s mother', 'mother-in-law of my sister', 'Pointing to a lady, a person says, "She is my sister\'s husband\'s mother."', 'How is the lady related to the person?', 'mother of my brother-in-law', ['aunt', 'my own mother', 'grandmother']],
  ]);
  return { title: `Pointing puzzle: ${k[1]}`.slice(0, 60), s: `${k[2]} ${k[3]}`, opts: [k[4], ...k[5]], correct: 0 };
});
add('relation-generation', 'medium', () => {
  const a = pick(cur, NAMES), b = pick(cur, NAMES); if (a === b) return null;
  const kind = pick(cur, [
    [`${a} is the father of ${b}'s mother`, `How is ${a} related to ${b}?`, 'maternal grandfather', ['father', 'paternal grandfather', 'uncle']],
    [`${a} is the mother of ${b}'s father`, `How is ${a} related to ${b}?`, 'paternal grandmother', ['mother', 'maternal grandmother', 'aunt']],
    [`${a} is the brother of ${b}'s father`, `How is ${a} related to ${b}?`, 'paternal uncle', ['father', 'maternal uncle', 'cousin']],
    [`${a}'s mother is the sister of ${b}'s mother`, `How are ${a} and ${b} related?`, 'cousins', ['brothers or sisters', 'uncle and nephew', 'friends']],
    [`${a} is the daughter of ${b}'s brother`, `How is ${a} related to ${b}?`, 'niece', ['sister', 'cousin', 'aunt']],
  ]);
  return { title: `${kind[0]}`.slice(0, 60), s: `${kind[0]}. ${kind[1]}`, opts: [kind[2], ...kind[3]], correct: 0 };
});

// ---------- directions ----------
const DIRS = ['North', 'East', 'South', 'West']; const V = { North: [0, 1], East: [1, 0], South: [0, -1], West: [-1, 0] };
add('direction-distance', 'medium', () => {
  const [a, b, c] = pick(cur, [[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15], [7, 24, 25]]); const start = ri(0, 3); const turn = ri(0, 1) ? 1 : 3;
  const d1 = DIRS[start], d2 = DIRS[(start + turn) % 4];
  return { title: `Walk ${a} km ${d1}, ${b} km ${d2}`, s: `A man walks ${a} km ${d1}, then turns ${turn === 1 ? 'right' : 'left'} and walks ${b} km. How far is he from the starting point?`, a: c, f: (x) => `${fmt(x)} km`, w: [a + b, Math.abs(a - b), c + 1, c - 1] };
});
const COMPASS = ['North', 'North-East', 'East', 'South-East', 'South', 'South-West', 'West', 'North-West'];
add('direction-final', 'hard', () => {
  let x = 0, y = 0, d = ri(0, 3); const steps = []; const n = ri(3, 4);
  for (let i = 0; i < n; i++) { const dist = ri(2, 9); const t = ri(0, 1) ? 1 : 3; if (i > 0) d = (d + t) % 4; steps.push(i === 0 ? `walks ${dist} km ${DIRS[d]}` : `turns ${t === 1 ? 'right' : 'left'} and walks ${dist} km`); x += V[DIRS[d]][0] * dist; y += V[DIRS[d]][1] * dist; }
  if (x === 0 && y === 0) return null; const ang = Math.atan2(x, y) * 180 / Math.PI; const idx = (Math.round(ang / 45) + 8) % 8; if (x !== 0 && y !== 0 && Math.abs(Math.abs(x) - Math.abs(y)) > 0.01) return null;
  const ans = COMPASS[idx]; if (!(x === 0 || y === 0 || Math.abs(x) === Math.abs(y))) return null;
  return { title: `Final direction after ${n} legs`, s: `Ravi ${steps.join(', then ')}. In which direction is he now with respect to his starting point?`, opts: [ans, COMPASS[(idx + 4) % 8], COMPASS[(idx + 2) % 8], COMPASS[(idx + 6) % 8]], correct: 0 };
});
add('direction-facing', 'easy', () => {
  const start = ri(0, 3); const moves = ri(2, 4); let d = start; const parts = [];
  for (let i = 0; i < moves; i++) { const t = pick(cur, [[1, 'turns right'], [3, 'turns left'], [2, 'turns around']]); d = (d + t[0]) % 4; parts.push(t[1]); }
  return { title: `Facing ${DIRS[start]} then ${moves} turns`, s: `Priya is facing ${DIRS[start]}. She ${parts.join(', then ')}. Which direction is she facing now?`, opts: [DIRS[d], DIRS[(d + 1) % 4], DIRS[(d + 2) % 4], DIRS[(d + 3) % 4]], correct: 0 };
});
add('shadow-direction', 'medium', () => {
  const morning = ri(0, 1); const facing = pick(cur, ['to the left of', 'to the right of', 'behind', 'in front of']);
  // Morning: the sun is in the East, so a shadow falls to the West. Evening: the shadow falls to the East.
  const shadowDir = morning ? 'West' : 'East'; const rel = { 'in front of': shadowDir, behind: DIRS[(DIRS.indexOf(shadowDir) + 2) % 4] };
  const dirsAns = { 'in front of': 'facing the shadow', behind: 'with the shadow behind' };
  const s = `In the ${morning ? 'morning' : 'evening'} Mohan stands facing the direction of his shadow. In which direction is he facing?`; void dirsAns; void rel; void facing;
  return { title: `Shadow ${morning ? 'morning' : 'evening'} facing`, s, opts: [shadowDir, DIRS[(DIRS.indexOf(shadowDir) + 2) % 4], 'North', 'South'], correct: 0 };
});

// ---------- ranking and order ----------
add('rank-row', 'easy', () => {
  const n = ri(15, 50), p = ri(3, n - 3); return { title: `Rank ${p} from left in ${n}`, s: `In a row of ${n} students, Anil is ${ord(p)} from the left end. What is his position from the right end?`, a: n - p + 1, f: num, w: [n - p, n - p + 2, p, n + p] };
});
add('rank-total', 'medium', () => {
  const p = ri(3, 30), q = ri(3, 30); return { title: `Rank ${p} from top and ${q} from bottom`, s: `Sunita ranks ${ord(p)} from the top and ${ord(q)} from the bottom in a class. How many students are there in the class?`, a: p + q - 1, f: num, w: [p + q, p + q - 2, p * q, p + q + 1] };
});
add('rank-between', 'hard', () => {
  const n = ri(25, 60), p = ri(3, 12), q = ri(3, 12); const pos2 = n - q + 1; if (pos2 <= p + 1) return null; const between = pos2 - p - 1;
  return { title: `People between ${ord(p)} from left and ${ord(q)} from right`, s: `In a line of ${n} people, Dev is ${ord(p)} from the left end and Eesha is ${ord(q)} from the right end. How many people are standing between them?`, a: between, f: num, w: [between + 1, between - 1, n - p - q, n - p - q + 2] };
});
add('swap-position', 'hard', () => {
  const p = ri(5, 15), shiftBy = ri(3, 9), n = ri(30, 45); const newPos = p + shiftBy;
  return { title: `Swap: ${ord(p)} becomes ${ord(newPos)} in ${n}`, s: `In a row of ${n} students, Kiran is ${ord(p)} from the left. After he and another student change places, Kiran becomes ${ord(newPos)} from the left. How many students are between the two students now?`, a: shiftBy - 1, f: num, w: [shiftBy, shiftBy + 1, newPos - p + 2, shiftBy - 2] };
});
add('calendar-shift', 'medium', () => {
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']; const d0 = ri(0, 6), a = ri(1, 12), b = ri(14, 28); const ans = days[(d0 + b - a) % 7];
  return { title: `${ord(a)} is ${days[d0]}: day of the ${ord(b)}`, s: `If the ${ord(a)} of a month is a ${days[d0]}, what day of the week is the ${ord(b)} of the same month?`, opts: [ans, days[(d0 + b - a + 1) % 7], days[(d0 + b - a + 6) % 7], days[(d0 + b - a + 3) % 7]], correct: 0 };
});

// ---------- odd one out and analogy ----------
add('odd-one-out-numbers', 'easy', () => {
  const kind = pick(cur, ['multiple', 'square', 'prime']); let group = []; let odd;
  if (kind === 'multiple') { const k = ri(3, 9); group = Array.from({ length: 3 }, () => k * ri(2, 15)); odd = k * ri(2, 15) + ri(1, k - 1); }
  else if (kind === 'square') { group = Array.from({ length: 3 }, () => ri(2, 15) ** 2); odd = ri(2, 15) ** 2 + ri(1, 3); }
  else { group = []; while (group.length < 3) { const p = ri(2, 60); if (isPrime(p) && !group.includes(p)) group.push(p); } odd = ri(10, 60); while (isPrime(odd)) odd++; }
  const all = [...new Set([...group, odd])]; if (all.length !== 4) return null; const desc = kind === 'multiple' ? 'multiples of the same number' : kind === 'square' ? 'perfect squares' : 'prime numbers';
  if (kind === 'multiple' && group.every((g) => odd % (group.reduce((a, b) => (b ? gcdN(a, b) : a))) === 0)) return null;
  void desc; const shuffled = shuffle(cur, all);
  return { title: `Odd one out: ${shuffled.join(', ')}`, s: `Three of the following numbers share a property and one does not. Which number is the odd one out?\n${shuffled.join(', ')}`, opts: [String(odd), ...group.map(String)], correct: 0 };
});
function gcdN(a, b) { return b ? gcdN(b, a % b) : a; }
add('analogy-number', 'medium', () => {
  const rel = pick(cur, [['square', (x) => x * x], ['cube', (x) => x ** 3], ['double plus one', (x) => 2 * x + 1], ['triple', (x) => 3 * x], ['square minus one', (x) => x * x - 1]]);
  const a = ri(2, 9), c = ri(2, 12); if (a === c) return null; const ans = rel[1](c);
  return { title: `Analogy ${a}:${rel[1](a)} :: ${c}:?`, s: `${a} : ${rel[1](a)} :: ${c} : ?`, a: ans, f: num, w: [ans + 1, ans - 1, rel[1](c + 1), c * 2] };
});

// ---------- ordering by comparison ----------
add('ordering-tallest', 'medium', () => {
  const n = ri(4, 5); const people = shuffle(cur, NAMES).slice(0, n); const order = shuffle(cur, people); // order[0] tallest
  const clues = []; for (let i = 0; i < n - 1; i++) clues.push(`${order[i]} is taller than ${order[i + 1]}`);
  const target = ri(0, 2); const askTall = target === 0; const shuffledClues = shuffle(cur, clues);
  const ans = askTall ? order[0] : target === 1 ? order[n - 1] : order[1];
  const q = askTall ? 'Who is the tallest?' : target === 1 ? 'Who is the shortest?' : 'Who is the second tallest?';
  const wr = people.filter((p) => p !== ans);
  return { title: `Height order of ${people.slice(0, 3).join(', ')}${n > 3 ? '…' : ''}`, s: `${shuffledClues.join('. ')}. ${q}`, opts: [ans, ...wr.slice(0, 3)], correct: 0 };
});

// ---------- syllogisms (model checking) ----------
const SETS = [['pens', 'books', 'bags'], ['cats', 'dogs', 'birds'], ['roses', 'flowers', 'plants'], ['doctors', 'teachers', 'engineers'], ['cars', 'vehicles', 'machines'], ['apples', 'fruits', 'sweets'], ['tablets', 'phones', 'devices'], ['poets', 'writers', 'artists'], ['chairs', 'tables', 'desks'], ['pilots', 'sailors', 'drivers'], ['rivers', 'lakes', 'ponds'], ['monks', 'saints', 'sages']];
const FORMS = ['All', 'No', 'Some', 'SomeNot'];
const regionsOf = (m, x) => { const out = []; for (let reg = 1; reg < 8; reg++) if ((m >> reg) & 1) { void x; out.push(reg); } return out; };
const inSet = (reg, s) => (reg >> s) & 1; // set index 0,1,2 -> bit
const holds = (m, form, x, y) => { // m: bitmask of non-empty regions (regions 0..7, region 0 = outside everything)
  const regs = []; for (let reg = 0; reg < 8; reg++) if ((m >> reg) & 1) regs.push(reg);
  if (form === 'All') return regs.every((g) => !inSet(g, x) || inSet(g, y));
  if (form === 'No') return regs.every((g) => !(inSet(g, x) && inSet(g, y)));
  if (form === 'Some') return regs.some((g) => inSet(g, x) && inSet(g, y));
  return regs.some((g) => inSet(g, x) && !inSet(g, y));
};
void regionsOf;
const sentence = (form, X, Y) => (form === 'All' ? `All ${X} are ${Y}` : form === 'No' ? `No ${X} are ${Y}` : form === 'Some' ? `Some ${X} are ${Y}` : `Some ${X} are not ${Y}`);
add('syllogism', 'hard', () => {
  const names = pick(cur, SETS); const [n0, n1, n2] = shuffle(cur, names);
  const f1 = pick(cur, FORMS), f2 = pick(cur, FORMS); // premise 1 over (0,1), premise 2 over (1,2)
  const follows = (form, x, y) => { let any = false; for (let m = 1; m < 256; m++) { if (holds(m, f1, 0, 1) && holds(m, f2, 1, 2)) { any = true; if (!holds(m, form, x, y)) return false; } } return any; };
  const cands = []; for (const form of FORMS) for (const [x, y] of [[0, 2], [2, 0]]) cands.push({ form, x, y, ok: follows(form, x, y) });
  const good = cands.filter((c) => c.ok), bad = cands.filter((c) => !c.ok); if (good.length < 1 || bad.length < 3) return null;
  const g = pick(cur, good); const wrong = shuffle(cur, bad).slice(0, 3); const nm = [n0, n1, n2]; const text = (c) => sentence(c.form, nm[c.x], nm[c.y]);
  const dup = new Set([text(g), ...wrong.map(text)]); if (dup.size !== 4) return null;
  return { title: `Syllogism: ${n0}, ${n1}, ${n2} (${f1}/${f2})`.slice(0, 60), s: `Statements:\n1. ${sentence(f1, n0, n1)}.\n2. ${sentence(f2, n1, n2)}.\nWhich of the following conclusions definitely follows?`, opts: [text(g), ...wrong.map(text)], correct: 0 };
});
add('syllogism-none', 'hard', () => {
  const names = pick(cur, SETS); const [n0, n1, n2] = shuffle(cur, names); const f1 = pick(cur, FORMS), f2 = pick(cur, FORMS);
  const follows = (form, x, y) => { let any = false; for (let m = 1; m < 256; m++) { if (holds(m, f1, 0, 1) && holds(m, f2, 1, 2)) { any = true; if (!holds(m, form, x, y)) return false; } } return any; };
  const cands = []; for (const form of FORMS) for (const [x, y] of [[0, 2], [2, 0]]) cands.push({ form, x, y, ok: follows(form, x, y) });
  if (cands.some((c) => c.ok)) return null; const nm = [n0, n1, n2]; const text = (c) => sentence(c.form, nm[c.x], nm[c.y]);
  const shown = shuffle(cur, cands).slice(0, 3).map(text);
  return { title: `Syllogism: ${n0}, ${n1}, ${n2} (${f1}/${f2})`.slice(0, 60), s: `Statements:\n1. ${sentence(f1, n0, n1)}.\n2. ${sentence(f2, n1, n2)}.\nWhich of the following conclusions definitely follows?`, opts: ['None of these conclusions follows', ...shown], correct: 0 };
});

// ---------- seating (permutation search) ----------
add('seating-row', 'hard', () => {
  const n = 5; const people = shuffle(cur, NAMES).slice(0, n); const perm = shuffle(cur, people); const pos = (p, arr) => arr.indexOf(p);
  const clueFns = []; const clueText = [];
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j) {
    const a = perm[i], b = perm[j];
    if (i === j - 1) { clueFns.push((arr) => pos(a, arr) + 1 === pos(b, arr)); clueText.push(`${a} sits immediately to the left of ${b}`); }
    if (i < j) { clueFns.push((arr) => pos(a, arr) < pos(b, arr)); clueText.push(`${a} sits somewhere to the left of ${b}`); }
    if (Math.abs(i - j) === 1) { clueFns.push((arr) => Math.abs(pos(a, arr) - pos(b, arr)) === 1); clueText.push(`${a} and ${b} sit next to each other`); }
  }
  for (let i = 0; i < n; i++) { const a = perm[i]; if (i === 0) { clueFns.push((arr) => pos(a, arr) === 0); clueText.push(`${a} sits at the extreme left`); } if (i === n - 1) { clueFns.push((arr) => pos(a, arr) === n - 1); clueText.push(`${a} sits at the extreme right`); } }
  const perms = []; const gen = (cur2, rest) => { if (!rest.length) perms.push(cur2); else rest.forEach((x, k) => gen([...cur2, x], [...rest.slice(0, k), ...rest.slice(k + 1)])); }; gen([], people);
  const order = shuffle(cur, clueFns.map((_, i) => i)); let alive = perms; const used = [];
  for (const i of order) { const next = alive.filter(clueFns[i]); if (next.length < alive.length) { alive = next; used.push(i); if (alive.length === 1) break; } if (used.length > 7) break; }
  if (alive.length !== 1) return null; const ask = ri(0, 2);
  if ((ask === 1 && used.some((i) => clueText[i].includes('extreme left'))) || (ask === 2 && used.some((i) => clueText[i].includes('extreme right')))) return null; // the clue would give the answer away
  const target = alive[0][ask === 0 ? 2 : ask === 1 ? 0 : 4]; const q = ask === 0 ? 'Who sits in the middle?' : ask === 1 ? 'Who sits at the extreme left?' : 'Who sits at the extreme right?';
  return { title: `Seating of ${people.slice(0, 3).join(', ')}…`.slice(0, 60), s: `Five friends ${people.join(', ')} sit in a row facing north. ${shuffle(cur, used).map((i) => clueText[i]).join('. ')}. ${q}`, opts: [target, ...people.filter((p) => p !== target).slice(0, 3)], correct: 0 };
});

export default build(T, 540, 'logical-v1', 'logical-reasoning');
