# Proctora — Admin, Proctor & Candidate Guide

**Proctora v1.0.0**

A step-by-step guide to running timed assessments with Proctora: how an **admin** sets the platform up for their own organisation, how a **proctor** creates a session and shares one-time links, how a **candidate** takes the test, and how results are read.

> **Prefer to watch?** A narrated, animated walkthrough of exactly the steps below is available as a single HTML file, shared separately with this guide. Open it in Microsoft Edge or Chrome and press **Play guide**. Turn your sound on. The chapter numbers in the video match the table in [section 12](#12-video-chapters-and-where-to-read-more).

---

## 1. The three roles

| Role | What they do |
|---|---|
| **Admin** | Sets the platform up for the organisation: adds users, decides which subjects each proctor can use, checks the question bank, brands the platform (name, logo, colours) and reads the audit log. |
| **Proctor** | Signs in, builds a session (choosing the questions and the time), shares one-time links, watches the test live, helps candidates, and reviews every attempt. |
| **Candidate** | Opens a one-time link, accepts the rules, takes the timed test, and then sees **only their marks**, with a result PDF and a certificate. |

**How a test flows**

1. The admin sets up the platform once (branding, proctors, subjects).
2. The proctor creates a **session** (name, number of candidates, subjects, paper, time).
3. The platform generates **one unique, one-time link per candidate**, each with its own **Tester ID**.
4. Candidates open their link, press **Start assessment**, and take the test in fullscreen.
5. Everything is **marked automatically by the platform** (no manual marking).
6. The candidate sees their marks and downloads the PDF and certificate. The proctor reviews the attempts and exports the results.

---

## 2. Make it yours

Proctora is built so that you can **choose and set it up according to your own organisation**. One deployment is one organisation, and everything the people see is yours:

- **Your name and identity** — the app name, short name, organisation name and the title printed on certificates and reports.
- **Your logo** — shown in the header, on the sign-in page, on the test screen and on certificates.
- **Your colours** — pick a ready-made preset or set your own three colours; the whole app (every role, the test screen, the PDFs) follows them.
- **Your subjects** — choose which subjects each proctor can use. Give one proctor only Technology, another only Aptitude, or everything.
- **Your questions** — the question bank can be extended with your own subjects and questions by your technical team (see `docs/QUESTION_BANK.md` in the repository).
- **Your people** — you create your own admins, proctors and candidates.

How to change the branding and theme is covered in [section 5.5](#55-settings-name-logo-and-theme).

---

## 3. What you can test

Subjects are arranged in two groups, **Technology** and **Aptitude**, and every subject has **Easy, Medium and Hard** levels. Proctors choose how many questions of each level they want, per subject.

**Technology**

| Area | Subjects |
|---|---|
| **Programming and databases (run and marked)** | Programming (DSA) · SQL · NoSQL (MongoDB) · Quick Dev (UI Debug) |
| **Drag and drop** | ML Workflow (Drag & Drop) · Cloud (AWS, Azure, GCP) |
| **Languages** | Python · JavaScript & TypeScript · Java · C & C++ |
| **Web and backend** | Web Development (HTML, CSS, React) · Backend & APIs |
| **Core computer science** | Databases & SQL Concepts · Data Structures & Algorithms (Concepts) · Operating Systems · Computer Networks · OOP & Design Patterns |
| **Engineering practice** | System Design · DevOps, Git & Linux · Cyber Security · Software Testing & QA |
| **Data and AI** | AI/ML · Data Engineering & Big Data · Data Science & Statistics · Generative AI & LLMs |

**Aptitude**

| Subject | Covers |
|---|---|
| **Quantitative Aptitude** | Arithmetic, percentages, ratio, time and work, speed, algebra, number systems, permutations and probability |
| **Logical Reasoning** | Series, coding-decoding, blood relations, directions, syllogisms, seating and puzzles |
| **Data Interpretation** | Tables and chart data: totals, averages, ratios and percentage changes |
| **Verbal Ability** | Grammar, vocabulary, sentence correction, analogies and reading comprehension |

Most subjects are multiple-choice. Many include a short **code snippet** or a **data table** that the candidate reads before choosing. Subjects are made available to proctors by the admin (see [section 5.2](#52-users-and-subjects)).

---

## 4. Before you start

**Admins**
- Your admin sign-in email and password.
- Your logo (PNG, JPG, SVG or WebP) and, if you have them, your brand colours.
- The list of proctors you want to add, and which subjects each one should use.

**Proctors**
- Your sign-in email and password.
- The subjects you want to use must be available to your account. You will see them in **New session → Subjects**. If the wizard says **No subjects assigned**, ask your admin.
- A list of your candidates (names and emails, one per line) is helpful but optional.

**Candidates**
- A laptop or desktop with a stable internet connection and a recent **Microsoft Edge** or **Google Chrome**.
- Your personal **one-time link** from your proctor. Do not share it.
- A quiet place. You will be in fullscreen and will not be able to leave the test screen more than twice (see [section 9](#9-integrity-rules)).

---

## 5. Admin guide

### 5.1 Sign in and the dashboard
1. Enter your **Email** and **Password** and press **Sign in**. **Forgot password?** is on the same page.
2. Your **Dashboard** shows an overview of the organisation: sessions, attempts and people.
3. The admin menu has five items: **Dashboard**, **Users**, **Questions**, **Audit log** and **Settings**.

### 5.2 Users and subjects
Open **Users**. There are three tabs: **Admins**, **Proctors** and **Candidates**, each with a count.

- **+ Add admin / proctor / candidate** — enter the name and email, and set a password (or leave it for the platform to generate one). A candidate can be linked to a proctor.
- **Bulk add** — paste many proctors or candidates at once.
- **Reset password** — gives a user a new password.
- **Deactivate / Activate** — a deactivated user can no longer sign in; nothing is deleted.
- **Subjects** (proctors only) — decides which subjects the proctor can use in New session. The picker is grouped as **Technology** and **Aptitude**, with **Select all** for each group. Press **Save subjects**. A proctor with **None assigned** cannot build a session until you add at least one subject.

### 5.3 The question bank and Reveal answers
Open **Questions** to browse every subject and level. You can read the full question: statement, options, code or table, marks and time. Use the **subject filter** (grouped as Technology and Aptitude) and the level filter.

- Answers stay **sealed** by default.
- Press **Reveal answers** and enter **your admin password** to see the correct answers. They hide again by themselves after **10 minutes**.
- Proctors can open the bank too, but **never** see answers or hidden tests.

### 5.4 Audit log
**Audit log** lists every administrative and proctoring action, newest first: who did what, to which record, and when. Search it by person, action or record. Use **↻ Refresh** to reload.

### 5.5 Settings: name, logo and theme
Open **Settings** to make the platform your own. The page has a **live preview**, so you see the result before you save.

**Identity**
- **App name** — shown in the header, on the sign-in page and on the test screen.
- **Short name** — used in file names and links.
- **Organisation name** — shown in the footer and on certificates.
- **Certificate / report title** — printed on certificates and result PDFs.

**Logo**
- Upload your logo. You can replace or remove it later.
- The logo is stored with the platform and shown everywhere the brand appears.

**Theme**
1. Pick a **preset** — **Default**, **Neutral**, **Indigo**, **Crimson**, **Forest** or **Slate** — or set the three colours yourself:
   - **Primary** — header, headings and dark panels.
   - **Secondary** — buttons, links and highlights.
   - **Accent** — success, progress and calls to action.
2. Use the colour pickers or type a hex value. A **contrast readout** warns you when text would be hard to read on a colour.
3. Press **✨ Suggest colours from logo** to build a theme from your logo automatically.
4. Check the **live preview** (buttons, header and cards in your colours).
5. Press **Save changes**. The whole app re-colours at once, for every role, and so do the test screen, the PDFs and the certificates.
6. **Reset branding to defaults** returns everything to the standard Proctora look.

> **Tip:** Set up the branding first, before you add proctors, so everyone sees your brand from their first sign-in.

---

## 6. Proctor guide

### 6.1 Sign in
1. Open the platform and enter your **Email** and **Password**, then press **Sign in**.
2. Forgot your password? Use **Forgot password?** on the sign-in page.
3. You land on your **Dashboard**.

### 6.2 The dashboard
- Cards: **Sessions**, **Live now** (attempts in progress), **Submitted**, **Candidates**.
- **My sessions** lists your sessions and their progress.
- Menu: **Dashboard**, **Sessions**, **Question bank**, **Candidates**.
- The **Question bank** is read-only. You can read every question (statement, options, code or table, constraints, examples, sample tests, marks, time) but **never the answers or hidden tests**. The drag-and-drop questions (see [section 7.6](#76-question-types-you-will-see)) show their scenario, visual and the shuffled steps or services, never the correct order or placement.
- Press **+ New session** to start.

### 6.3 Create a session (5 steps)

The wizard shows five steps: **Basics → Subjects → Review paper → Time → Summary**.

**Step 1 — Basics**
- **Session name**, for example `Campus Drive — Batch A`.
- Optional **Opens at** / **Closes at**.
- **How many candidates will take this test?** — use the − / + stepper (**max 50 per session**). Every candidate gets their own one-time link.
- Or paste **names and emails** (one per line: `name,email` or just `name`). You can also upload a CSV. The count then follows the list.
- **Lock the name on the link** — when ticked, candidates cannot change the name/email you entered.
- **Each link is valid for** — 1 hour, 6 hours, 24 hours, 2 days, 3 days or 7 days.

**Step 2 — Subjects**
- The subjects available to you are listed under two headings, **Technology** and **Aptitude**. Mix them freely, for example a few Python questions, some Logical Reasoning and a SQL query.
- Choose the **paper type**:
  - **Same paper for everyone** — the system proposes random questions; you review them and swap any you do not like. Everyone gets exactly this paper.
  - **Different random set per candidate** — each candidate gets their own random questions from the counts you set. There is no review step.
- Set how many **Easy**, **Medium** and **Hard** questions you want from each subject. The summary shows questions, marks and minutes of work.
- Press **Generate paper →** (same-paper mode) or **Next →**.

**Step 3 — Review paper** *(same-paper mode)*

The system shows its proposed paper grouped by subject, with live totals of questions, marks and minutes. For each question:

| Button | What it does |
|---|---|
| **Preview** | Read the question (statement, code or table, constraints, sample tests). Answers and hidden tests are never shown. |
| **Keep** | Mark it as one you like; **Shuffle all** will not touch it. |
| **↻ Shuffle** | Swap it for another question of the **same subject and level**. |
| **Replace…** | Choose any question of that subject yourself. |
| **Remove** | Take it out of the paper. |

Also: **+ Add question** (or **+ Add** per subject) and **↻ Shuffle all unlocked (N)**.

**Preview works for every question type, including the drag-and-drop ones.** For an ML Workflow question you see the scenario, the chart and the step cards in a shuffled tray; for a Cloud question you see the diagram with its empty slots and the palette of services (or the service chips and descriptions). You never see the correct order, slot placement or matches. Try a Preview yourself before you release the links, so you know what candidates will see.

**Step 4 — Time**
- The duration is worked out **after** you finalise the questions: question time × 1.2, rounded up to the next 5 minutes (at least 10). Example: 18 minutes of questions → **25 minutes**.
- Adjust with **−5 / +5**, or press **Use suggested**. A warning appears if the time is shorter than the questions' total time.

**Step 5 — Summary**
- Check the session name, paper, questions, total marks, duration and number of candidates, then press **Create session**.

### 6.4 Links ready
After creation you see **Links ready**: one row per candidate with the **Tester ID**, the **Candidate**, and the **Link**.

- **Links are shown only once.** Copy or download them now.
- **Copy all**, **Copy selected (N)**, **⬇ Download CSV**, **🖨 Print sheet**; per row: **Copy**, **Mail**, **WhatsApp** (these only open your own app with the text filled in).
- **Tip — release links in waves of 10–15 candidates** so everyone can start calmly and you can help each candidate if needed.
- Every link works for **one start only**. If a link is lost, use **Reissue** (see [section 10](#10-troubleshooting)).

### 6.5 The live board
Open the session to see every candidate's link and progress. It refreshes by itself.

- **Status chips** (they also filter the list): **Total**, **Not opened**, **Opened**, **In progress**, **Submitted**, **Needs attention**, **Average**. Revoked/expired links are hidden by default; use **Show revoked / expired** to see them.
- **Highlights** tell you who needs attention: a link **opened but not started** (10+ minutes), a candidate with **no activity for 5+ minutes**, or **2 screen leaves**.
- **Search** by name, email or Tester ID.
- **Per candidate:** **Review**, **+ Time** (extend), **Resume link**, **Revoke**, **Reissue**, **Remove** (for revoked/expired links).
- **Bulk actions:**
  - **⏱ Extend time (all in progress)** — 1–60 minutes; a reason is required.
  - **Revoke unused links (N)**.
  - **Remove revoked & expired links (N)** — permanently deletes links that were never used (used links and results are never deleted).
  - **Close session**.
- **⬇ Export results** downloads a CSV.

### 6.6 Reviewing an attempt
Press **Review** on a candidate to open **Review — {name}**:
- Tester ID, Session, Proctor, Status and **Score**.
- **Answers**: marks per question and **tests passed / total**.
- **Proctoring events**: every tab switch or screen leave, with the time.
- For coding answers, **Analyze complexity** estimates **Time** and **Space** with graphs. It is an estimate to support your review and **never changes the marks**.

### 6.7 Finishing
When everyone has finished, press **Close session** and **⬇ Export results**. A closed session can be reopened from its page with **Reopen session**.

---

## 7. Candidate guide

### 7.1 Open your link
- You will see the **assessment name**, **duration**, **number of questions**, **total marks** and your **Tester ID**.
- If your proctor locked your name, it is already filled in (🔒). If it is wrong, tell your proctor before you start.
- If the test has not opened yet, a countdown is shown and the Start button appears by itself.

### 7.2 Read the rules, then start
Read the rules, tick **I have read and agree to follow these rules.**, and press **Start assessment**. The rules are:

1. The test can be **started only once**. Closing or reloading the page does not restart it or reset the timer.
2. The test runs in **fullscreen**. You may leave the test screen (switch tab / window or exit fullscreen) **at most 2 times**. You get a warning each time, and on the **3rd time your test is submitted automatically**.
3. **Screenshots, screen recording, printing and copying questions are strictly prohibited.** The page is watermarked with your identity, content is hidden whenever you leave the window, and any attempt is recorded and reported to your proctor.
4. **Tab switches, window changes and copy/paste** are monitored and reported to your proctor. Violations may lead to disqualification.
5. Your answers autosave. If you lose connection, keep working and reconnect — you can resume.
6. Code is run and marked in your browser; partial marks are given for passing test cases.
7. The test auto-submits when time runs out. You will see only your marks afterwards.

Then press **Enter fullscreen to begin**. The timer is already running.

### 7.3 The test screen
- **Top bar:** the countdown timer (⏱) and **Screen leaves: x/2**.
- **Question navigator:** **Q1, Q2, …** — a ✓ shows what you have answered, and the counter shows how many (for example `3/6 answered`).
- **Multiple-choice questions** show a heading such as **Question 3**, the question (with a code snippet or a data table when needed) and the options. Pick your answer.
- **Coding questions:** the problem (statement, constraints, examples and sample tests; hidden tests are only counted, not shown) is on the left and the code editor, with **colour highlighting** and **automatic indentation**, is on the right.
- **Language menu:** pick your language from one list — Python, JavaScript, TypeScript, C, C++, Java, C#, Go, Rust, Ruby, PHP, Kotlin, Swift or Bash. Your code for each language is kept separately, so you can switch and come back.
- **▶ Run sample tests** shows how your code does on the sample tests (sample tests run for Python, JavaScript and TypeScript). **More hidden tests run when you submit.** (The first Python run takes a few seconds to prepare.)
- **← Prev / Next →** move between questions; **Submit assessment** finishes the test.

**Other question types** — SQL, NoSQL, Quick Dev (UI Debug), AI/ML multiple-choice and the drag-and-drop questions each have their own answer area. See [section 7.6](#76-question-types-you-will-see) for how to answer each one.

### 7.4 Warnings and automatic submission
- **1st time you leave the screen:** *Warning 1 of 2* — press **I understand — return to the test**.
- **2nd time:** *Final warning*.
- **3rd time:** the test is **submitted automatically** with whatever you have saved.

### 7.5 Submit and your result
1. Press **Submit assessment**. You will see any questions you have not attempted. You **cannot change answers after submitting**. Choose **Keep working** or **Yes, submit**.
2. The platform marks everything automatically ("Grading your answers…").
3. You see **only your marks**: total, percentage, **grade**, and **Marks by subject**. You never see the code, answers or test cases.
4. Press **⬇ Download result PDF** or **🏅 Download certificate**. The certificate carries a unique **Certificate ID** that anyone can verify.

### 7.6 Question types you will see

A test can mix several kinds of question.

| Type | What you see | How to answer |
|---|---|---|
| **Multiple-choice (concepts and aptitude)** | A heading **Question N**, the question, sometimes a **code snippet** or a **data table**, and four options. | Pick the one correct option. Read code and tables carefully before you answer. |
| **Coding** | The problem, examples and constraints on the left; the code editor on the right. | Write your solution in the language you choose. **▶ Run sample tests** shows how you do on the sample tests; the remaining hidden tests run when you submit. Any correct approach counts. |
| **SQL** | The sample tables and the problem. | Write one `SELECT` / `WITH` query. |
| **NoSQL (MongoDB-style)** | A sample collection and the problem. | Write a `find` specification or an aggregation pipeline. |
| **Quick Dev (UI Debug)** | A broken page and a **live preview**. | Fix the HTML / CSS / JavaScript and use **▶ Run checks**. |
| **AI/ML multiple-choice** | A short scenario and the options. | Pick the answer (or answers, when the question says "select all that apply"). |
| **ML Workflow — put the steps in order** | A scenario, a chart (for example a scatter plot, a confusion matrix, a loss curve or a data-split bar), a tray of **step cards**, and an empty **Your sequence** area. A **live pipeline diagram** lights up each stage as you place a step from it. | **Drag** the cards from the tray into **Your sequence**, in the order you would run them. Drag inside the sequence to reorder, or use the **↑ / ↓ / Add / Remove** buttons on each card (this also works with the keyboard and on touch screens). **Reset** starts again. A counter shows **how many steps you have placed**. Where two orders are equally sensible, either is accepted. **Steps you leave in the tray score nothing.** |
| **Cloud — match the services** | Service **chips** (for example AWS, Azure or Google Cloud services) and a list of descriptions. | **Drag** each service onto the description that fits it best. Each description takes one chip, and a couple of descriptions are extras that match nothing. On a touch screen you can tap a chip and then tap the description. |
| **Cloud — build the architecture** | A diagram with labelled, empty **slots**, arrows showing the flow, and a **palette of services**. | **Drag** a service from the palette into each slot (or tap a service, then tap a slot). You can move or remove a placed service. The palette contains a few services that **do not belong** — leave them out. Where a slot has more than one reasonable service, any of them is accepted. A counter shows **how many slots you have filled**. |

**Good to know for the drag-and-drop questions**
- There is **no Run button and no right/wrong feedback** during the test. Your arrangement **saves automatically**; you can change it any time before you submit.
- Items you do not place (steps left in the tray, empty slots, unmatched chips) **score nothing for that part**, but a partly correct answer still earns **partial marks**.
- There is **no negative marking**, but a **random arrangement earns almost nothing**, so use your knowledge.

---

## 8. How marking works (in brief)

All marking is **automatic**. For each question:

> **Question score = marks × tests passed ÷ total tests** (partial marking; hidden tests included). For the drag-and-drop questions a "test" is one ordering rule, one slot or one match.

Marks per question: **Easy 10, Medium 20, Hard 30** for coding, SQL, NoSQL and UI questions; **5 / 10 / 15** for multiple-choice questions. There is **no negative marking**; an unanswered question scores 0.

| Question type | What counts as one "test" |
|---|---|
| **Coding** | One input → expected output case: 3 visible and the rest hidden. |
| **SQL** | One data set (5–6 per question). Row values must match; row order is ignored unless the question needs `ORDER BY`. |
| **NoSQL** | One data set (5 per question); the result documents must match. |
| **Quick Dev (UI Debug)** | One behaviour check on the live page. |
| **Multiple-choice (concepts, aptitude)** | Single answer: all or nothing. |
| **AI/ML multiple-choice** | Single answer: all or nothing. Multiple answers: correct picks − wrong picks (never below 0), out of the number of correct options. |
| **ML Workflow (steps in order)** | One **ordering rule** ("step A must come before step B"). Score = marks × max(0, 2 × rules met − total rules) ÷ total rules, so a fully correct order earns full marks, one misplaced step still earns about 85 %, and random dragging earns about 9 %. Equally valid alternative orders are accepted. |
| **Cloud — architecture** | One **slot** filled with an acceptable service (equivalent services are accepted). |
| **Cloud — matching** | One service matched to the right description. |

**Grades:** 80 % and above — **Excellent** · 60–79 % — **Good** · 40–59 % — **Fair** · below 40 % — **Needs Improvement**.

---

## 9. Integrity rules

- **One start per link.** A link cannot be used to begin again after Start.
- **Fullscreen.** Leaving the test screen (switch tab / window or exit fullscreen) counts as a **screen leave**. **2 are allowed; the 3rd submits the test automatically.** Reloading the page does not reset the count.
- **No screenshots, recording, printing or copying.** These are blocked or logged where possible, the page carries an identity watermark, and content is hidden whenever the window is not in focus.
- **Everything is recorded** for the proctor (screen leaves, paste/copy attempts) and shown in the attempt's **Proctoring events**. Admins can also see the actions in the **Audit log**.

---

## 10. Troubleshooting

| What you see | What it means / what to do |
|---|---|
| **"This link has already been used"** | Every link works once. Proctor: open the live board and use **Reissue** to give that Tester ID a fresh link. If the candidate had already started and lost their browser, use **Resume link** instead. |
| **Candidate closed the browser or lost the page mid-test** | The attempt and timer continue. Proctor: use **Resume link** on the live board; the same attempt continues and the timer is **not** reset. |
| **"This link has expired"** | Proctor: **Reissue** — you choose how long the new link is valid. |
| **"This link is no longer active"** | The proctor revoked or replaced it. Send the latest link. |
| **"This assessment is not open right now"** | The session is closed or has finished. Proctor: open the session page; if it was closed by mistake use **Reopen session**, otherwise create a new session. |
| **"Your assessment has not opened yet"** | The session has an **Opens at** time. Keep the page open — **Start assessment** appears by itself. |
| **Candidate lost internet during the test** | Keep working and reconnect — answers autosave and the test can be resumed. If the browser was closed, the proctor creates a **Resume link**. |
| **Candidate got a warning** | They left the test screen. Two leaves are allowed; the 3rd submits the test automatically. |
| **The test submitted by itself** | Either time ran out or the 3rd screen leave happened. Answers saved so far are marked; the candidate sees their marks. It cannot be restarted. |
| **"A session can have at most 50 candidates"** | Create another session for the remaining candidates. |
| **Cannot see a subject in New session** | You can only use the subjects available to your account. If the wizard says **No subjects assigned**, ask your admin to add subjects under **Users → Proctors → Subjects**. |
| **Forgot your password** | Use **Forgot password?** on the sign-in page, or ask your admin to **Reset password**. |
| **A proctor or candidate cannot sign in** | An admin can check **Users**: the person may be **Disabled**. Use **Activate**, or **Reset password**. |
| **The colours or logo look wrong after a change** | Open **Settings** and check the preview. Press **Save changes**, then reload the page. **Reset branding to defaults** returns to the standard look. |
| **A Python question seems slow the first time** | The first Python run takes a few seconds to prepare. After that it is quick. |
| **A drag-and-drop card will not move** | Click or tap the card first, then use the **↑ / ↓ / Add** buttons or tap the target slot instead of dragging. On a small screen the cards and slots are stacked, so scroll to the target. **Reset** clears the question. |
| **A candidate asks "is my drag-and-drop answer right?"** | Drag-and-drop questions never show right or wrong during the test. The arrangement saves automatically and is marked when the test ends. |
| **Cannot find a link after leaving "Links ready"** | Links are shown only once. Use **Reissue** on the live board to create a fresh link for that Tester ID. |

---

## 11. Checklist for the day

- [ ] **Admin:** branding is set (name, logo, colours), proctors exist and have the right subjects.
- [ ] Create the session a day early and check the paper in **Review paper**. Use **Preview** on every question, including the drag-and-drop ones.
- [ ] Decide the number of candidates (up to 50 per session) and prepare the names/emails list.
- [ ] Release links in waves of **10–15** candidates, so everyone starts calmly.
- [ ] Ask candidates to use a laptop with a stable internet connection and **Edge** or **Chrome**.
- [ ] Read the rules out loud: **one start, two screen leaves, no screenshots**.
- [ ] Keep an eye on the **live board** highlights (opened but not started, idle, screen leaves).
- [ ] Keep **Reissue** and **Resume link** in mind for lost links or browsers.
- [ ] When everyone has finished: **Close session** and **⬇ Export results**.

---

## 12. Video chapters and where to read more

| # | Chapter | Guide section |
|---|---|---|
| 1 | Welcome and the three roles | [1](#1-the-three-roles), [2](#2-make-it-yours) |
| 2 | The admin signs in | [5.1](#51-sign-in-and-the-dashboard) |
| 3 | Managing users | [5.2](#52-users-and-subjects) |
| 4 | Assigning subjects to a proctor | [5.2](#52-users-and-subjects) |
| 5 | The question bank | [5.3](#53-the-question-bank-and-reveal-answers) |
| 6 | Settings: name and logo | [5.5](#55-settings-name-logo-and-theme) |
| 7 | Settings: choosing colours | [5.5](#55-settings-name-logo-and-theme) |
| 8 | Settings: saving and resetting | [5.5](#55-settings-name-logo-and-theme) |
| 9 | The audit log | [5.4](#54-audit-log) |
| 10 | What you can test | [3](#3-what-you-can-test) |
| 11 | The proctor signs in | [6.1](#61-sign-in) |
| 12 | The proctor dashboard | [6.2](#62-the-dashboard) |
| 13 | New session: the basics | [6.3](#63-create-a-session-5-steps) |
| 14 | Subjects and paper type | [6.3](#63-create-a-session-5-steps) |
| 15 | Review the proposed paper | [6.3](#63-create-a-session-5-steps) |
| 16 | Set the time | [6.3](#63-create-a-session-5-steps) |
| 17 | Summary and create | [6.3](#63-create-a-session-5-steps) |
| 18 | Links ready | [6.4](#64-links-ready) |
| 19 | The candidate opens the link | [7.1–7.2](#71-open-your-link) |
| 20 | Taking the test | [7.3](#73-the-test-screen), [7.6](#76-question-types-you-will-see) |
| 21 | Integrity: screen leaves | [7.4](#74-warnings-and-automatic-submission), [9](#9-integrity-rules) |
| 22 | Submit and results | [7.5](#75-submit-and-your-result) |
| 23 | The live board | [6.5](#65-the-live-board) |
| 24 | Reviewing an attempt | [6.6](#66-reviewing-an-attempt) |
| 25 | Tips and checklist | [10](#10-troubleshooting), [11](#11-checklist-for-the-day) |

*The video runs about 15–17 minutes in total (25 chapters). Chapter 7 covers the theme settings in detail, so you can follow along when you brand your own platform.*

*In the video you can change the voice and speed (⚙), toggle captions (C), voice (V) and music (M), jump between chapters (← →, or ☰ Chapters), and go fullscreen (F).*

---

**Need help? Ask your proctor or your admin.**

*Proctora v1.0.0*
