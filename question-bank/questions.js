// Combined question bank. Every question gets a STABLE id: `<subject slug>-<difficulty>-<slug(title)>`.
// Dev-only `reference` fields are kept here for the validators and are NEVER emitted by build.js.
import { coding } from './q_coding.js';
import { sql, nosql, ui, mcq } from './q_other.js';
import { coding2 } from './q_coding2.js';
import { ml } from './q_ml.js';
import { cloud } from './q_cloud.js';
import { readdirSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import { toQuestions } from './mcq_rows.mjs';

const TECH = 'Technology';
const APT = 'Aptitude';
export const subjects = [
  { id: 'dsa', name: 'Programming (DSA)', description: 'Data structures & algorithms problems in Python / JavaScript with multiple test cases and partial marking.', group: TECH },
  { id: 'sql', name: 'SQL', description: 'Relational queries (SQLite dialect) validated against multiple datasets.', group: TECH },
  { id: 'nosql', name: 'NoSQL (MongoDB)', description: 'MongoDB-style find and aggregation pipelines.', group: TECH },
  { id: 'ui', name: 'Quick Dev (UI Debug)', description: 'Fix a broken UI with live preview; behaviour is verified by automated checks.', group: TECH },
  { id: 'aiml', name: 'AI/ML', description: 'Scenario-based multiple-choice questions on applied machine learning.', group: TECH },
  { id: 'mlflow', name: 'ML Workflow (Drag & Drop)', description: 'Arrange the steps of a machine-learning pipeline in the right order, with visuals.', group: TECH },
  { id: 'cloud', name: 'Cloud (AWS, Azure, GCP)', description: 'Drag and drop services to design a simple architecture, or match services to what they do.', group: TECH },
  // ---- v1.2: bulk multiple-choice subjects (rows live in tech/ and apt/) ----
  { id: 'python', name: 'Python', description: 'Core Python: data types, functions, OOP, generators, the standard library and common pitfalls.', group: TECH },
  { id: 'javascript', name: 'JavaScript & TypeScript', description: 'Language semantics, closures, prototypes, async/await, the event loop and TypeScript types.', group: TECH },
  { id: 'java', name: 'Java', description: 'Java language, JVM memory, collections, streams, exceptions and concurrency.', group: TECH },
  { id: 'cpp', name: 'C & C++', description: 'Pointers, memory, undefined behaviour, classes, templates, the STL and modern C++.', group: TECH },
  { id: 'webdev', name: 'Web Development (HTML, CSS, React)', description: 'HTML, CSS layout, the DOM, browser APIs, web security basics and React.', group: TECH },
  { id: 'backend', name: 'Backend & APIs', description: 'HTTP, REST, authentication, caching, queues, API design and server-side concepts.', group: TECH },
  { id: 'dbms', name: 'Databases & SQL Concepts', description: 'Relational design, normalisation, SQL semantics, indexes, transactions and NoSQL concepts.', group: TECH },
  { id: 'dsatheory', name: 'Data Structures & Algorithms (Concepts)', description: 'Complexity, sorting, searching, trees, graphs, dynamic programming and problem patterns.', group: TECH },
  { id: 'os', name: 'Operating Systems', description: 'Processes, threads, scheduling, synchronisation, memory management and file systems.', group: TECH },
  { id: 'networks', name: 'Computer Networks', description: 'OSI/TCP-IP, IP addressing, routing, TCP/UDP, DNS, HTTP and network security basics.', group: TECH },
  { id: 'oop', name: 'OOP & Design Patterns', description: 'Object-oriented principles, SOLID and common design patterns.', group: TECH },
  { id: 'sysdesign', name: 'System Design', description: 'Scalability, caching, load balancing, databases at scale, messaging and reliability.', group: TECH },
  { id: 'devops', name: 'DevOps, Git & Linux', description: 'Git, Linux and shell, containers, Kubernetes, CI/CD, infrastructure as code and monitoring.', group: TECH },
  { id: 'security', name: 'Cyber Security', description: 'Cryptography, web vulnerabilities, authentication, network and application security.', group: TECH },
  { id: 'dataeng', name: 'Data Engineering & Big Data', description: 'ETL/ELT, warehouses and lakes, batch and streaming, Spark and data modelling.', group: TECH },
  { id: 'datasci', name: 'Data Science & Statistics', description: 'Statistics, probability, experiments, model evaluation, pandas and NumPy.', group: TECH },
  { id: 'genai', name: 'Generative AI & LLMs', description: 'Transformers, prompting, RAG, embeddings, fine-tuning, evaluation and safe use of LLMs.', group: TECH },
  { id: 'testing', name: 'Software Testing & QA', description: 'Test design techniques, levels and types, automation, defects, metrics and test strategy.', group: TECH },
  { id: 'quant', name: 'Quantitative Aptitude', description: 'Arithmetic, percentages, ratio, time and work, speed, algebra, number systems, and permutations and probability.', group: APT },
  { id: 'logical', name: 'Logical Reasoning', description: 'Series, coding-decoding, blood relations, directions, syllogisms, seating and puzzles.', group: APT },
  { id: 'datainterp', name: 'Data Interpretation', description: 'Read tables and chart data to compute totals, averages, ratios and percentage changes.', group: APT },
  { id: 'verbal', name: 'Verbal Ability', description: 'Grammar, vocabulary, sentence correction, analogies and reading comprehension.', group: APT },
];

export const slug = (s) => String(s).toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

const bySubjectName = new Map(subjects.map((s) => [s.name, s]));

// ---- Bulk multiple-choice rows: tech/<subject>_<part>.mjs and apt/<generator>.mjs (files starting with "_" are ignored) ----
// Rows are expanded by toQuestions(); a question whose statement (+ code) repeats an earlier one is dropped, so overlaps between
// subjects/authors never reach the bank. Set BANK_VERBOSE=1 to list what was dropped.
const here = path.dirname(fileURLToPath(import.meta.url));
const APT_SUBJECT = { quant: 'quant', logical: 'logical', di: 'datainterp' }; // apt/<file>.mjs -> subject id (verbal lives in tech/)
const norm = (x) => String(x).toLowerCase().replace(/\s+/g, ' ').trim();
// A title that contains the correct answer (e.g. "Confused: imminent", "Pointing puzzle: cousin") would hand the answer to anyone who can
// see titles (proctors browse the bank), so such titles are replaced by a neutral "<topic> (n)" label. Deterministic, so ids stay stable.
const words = (x) => ` ${String(x).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()} `;
function neutraliseRevealingTitles(list) {
  const taken = new Set(list.map((q) => `${q.subject}|${q.title.toLowerCase()}`)); const counter = new Map();
  for (const q of list) {
    const ans = words(q.config.options[q.config.correct[0]]).trim();
    if (ans.length < 4 || !words(q.title).includes(` ${ans} `)) continue;
    const safeTag = (q.tags || []).find((t) => !words(t).includes(` ${ans} `) && !ans.includes(words(t).trim())); // a tag that does not itself give the answer
    const topic = String(safeTag || 'question').replace(/[-_]+/g, ' '); const label = topic.charAt(0).toUpperCase() + topic.slice(1);
    let n = counter.get(`${q.subject}|${label}`) || 0; let t;
    do { n++; t = `${label} (${n})`.slice(0, 64); } while (taken.has(`${q.subject}|${t.toLowerCase()}`));
    counter.set(`${q.subject}|${label}`, n); taken.add(`${q.subject}|${t.toLowerCase()}`); q.title = t;
  }
}
async function loadBulk() {
  const out = []; const seenStem = new Set(); const dropped = [];
  const sources = [];
  for (const f of readdirSync(path.join(here, 'tech')).filter((n) => /^[a-z]+_\d+\.mjs$/.test(n)).sort()) sources.push([path.join(here, 'tech', f), f.split('_')[0], f]);
  for (const f of readdirSync(path.join(here, 'apt')).filter((n) => APT_SUBJECT[n.replace(/\.mjs$/, '')]).sort()) sources.push([path.join(here, 'apt', f), APT_SUBJECT[f.replace(/\.mjs$/, '')], f]);
  const byId = new Map(subjects.map((s) => [s.id, s]));
  for (const [file, subjectId, label] of sources) {
    const subject = byId.get(subjectId);
    if (!subject) throw new Error(`${label}: unknown subject "${subjectId}" (add it to the subjects list in questions.js)`);
    const rows = (await import(pathToFileURL(file).href)).default;
    const keep = rows.filter((r) => {
      const k = norm(r[2]) + '|' + (r[6] ? norm(r[6]) : '');
      if (seenStem.has(k)) { dropped.push(`${label}: ${r[1]}`); return false; }
      seenStem.add(k); return true;
    });
    out.push(...toQuestions(keep, subject.name));
  }
  neutraliseRevealingTitles(out);
  if (dropped.length && process.env.BANK_VERBOSE) console.error(`dropped ${dropped.length} duplicate statement(s):\n  ${dropped.join('\n  ')}`);
  return out;
}
const bulk = await loadBulk();

export const questions = [...coding, ...coding2, ...sql, ...nosql, ...ui, ...mcq, ...ml, ...cloud, ...bulk].map((q) => {
  const subject = bySubjectName.get(q.subject);
  if (!subject) throw new Error(`Unknown subject "${q.subject}" on question "${q.title}"`);
  return { ...q, id: `${subject.id}-${q.difficulty}-${slug(q.title)}`, subject_id: subject.id };
});

const seen = new Set();
for (const q of questions) {
  if (seen.has(q.id)) throw new Error(`Duplicate question id: ${q.id}`);
  seen.add(q.id);
}
