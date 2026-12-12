# Authoring brief: bulk multiple-choice questions

You are writing questions for an online assessment platform used to test job candidates. Questions are multiple choice,
exactly 4 options, ONE correct answer. Quality and factual correctness matter far more than speed.

## Files and format
- Write your questions into `question-bank/tech/<subjectId>_1.mjs`, `<subjectId>_2.mjs`, `<subjectId>_3.mjs` ... (about 60-80 questions per file,
  so no single file gets huge). Files starting with `_` are ignored by the build.
- Each file: `export default [ ...rows ];` where each row is an array:

```js
[difficulty, title, statement, [optionA, optionB, optionC, optionD], correctIndex, [tags], code?]
```
  - `difficulty`: `'easy' | 'medium' | 'hard'`.
  - `title`: 3-64 chars, short topic-style name, UNIQUE across the whole subject (all your files), e.g. `'Mutable default argument'`.
  - `statement`: 12-700 chars, self-contained, ends with a clear question.
  - `options`: exactly 4 distinct strings, each at most 160 chars, parallel in style and similar in length so the answer is not obvious from length.
  - `correctIndex`: 0-3. Don't worry about balancing it: the build shuffles the options deterministically.
  - `tags`: 1-5 lowercase tags (topic / sub-topic).
  - `code` (optional, at most 1000 chars): a code snippet shown in a code block under the statement. Use a template literal. Use it for
    "what is the output" / "what is the bug" questions.
- See `question-bank/tech/_example.mjs` for the exact shape.

## Hard rules
1. **Correctness first.** Every question must have exactly one defensible correct option and three clearly wrong (but plausible) ones.
   If you are not sure, do not write it. Avoid opinion, "best practice" debates, vendor marketing and trivia that changes by version.
   Prefer stable, well-established knowledge (language semantics, algorithms, protocols, standard behaviour).
2. **Verify code.** For any question with `code`, RUN the snippet (node / python / javac / gcc / sqlite via the tools you have) and confirm
   the output you claim. Never guess an output. If you cannot run a language, avoid output-prediction questions for it and ask about
   semantics instead.
3. **No positional options.** Never write "All of the above", "None of the above", "Both A and B", "Option C" etc. Options are shuffled.
4. **No duplicates.** No two questions may test the same fact in the same way (even reworded). Spread across the topics listed in your
   assignment. Do not copy questions from books, exam sites or existing platforms; write original ones.
5. **Difficulty mix per subject: about 35% easy, 40% medium, 25% hard.** easy = definition / direct recall or a one-step trace;
   medium = apply a concept, trace short code, pick the right tool for a scenario; hard = multi-step reasoning, subtle semantics,
   edge cases, trade-offs, debugging. Each question should be answerable in 2-4 minutes.
6. **Plain text.** No markdown tables. Backticks are fine inside statements/options. Keep a neutral professional tone. No offensive content.
7. **Realistic distractors.** Wrong options should be common misconceptions, not silly.

## Check your work (required)
After writing each file run, from the repo root:

```
node question-bank/validate_rows.mjs question-bank/tech/<subjectId>_*.mjs
```

It must print `OK`. Fix every reported problem (it also finds duplicate titles and duplicate statements across your files). Do not touch any
file other than your own `tech/<subjectId>_*.mjs` files. Do not run the full build, git, or npm install.

## When done
Reply with: the files written, the total number of questions, the difficulty split, the topics covered, and anything you were unsure about
(questions you deliberately skipped). Keep the reply under 150 words.
