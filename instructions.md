# DCIT323 Lab 4: Node.js and npm

| | |
| --- | --- |
| Due | Released Wednesday · Due Saturday 11:59pm, Resubmission · Sunday 00:59am |
| Late | Sunday 4:59am, 20% Penalty |
| Work | Individual |

## Overview

In Lab 4 you leave the browser. You practise synchronous and asynchronous code on real files, build a command-line expense tracker in TypeScript that runs on Node.js, serve its data over HTTP with `req` and `res`, and test it with Node's own test runner.

The parts follow one path: learn how Node reads and writes files, build an app on top of that, then open it up to other programs. Next week's API builds on the server you start here.

By the end of this lab you can:

- set up a Node.js project with npm, `package.json`, scripts and a `tsconfig.json` for Node
- explain the difference between synchronous, callback and promise code, and choose between them
- read, write, append and list files with `node:fs` and `node:fs/promises`, and build paths with `node:path`
- create a promise by hand, turn a callback into a promise, and chain `.then`, `.catch` and `.finally`
- combine promises with `Promise.all`, `allSettled`, `race` and `any`, and run steps in order with `await`
- handle errors with `try` and `catch`, and fall back safely when a file is missing or broken
- read settings from `process.env` and commands from `process.argv`, and exit with the right code
- install and use an npm package, and keep `node_modules` out of Git
- answer HTTP requests with `node:http`, reading `req` and writing `res`
- write tests with `node:test` and `node:assert`
- work with branches and pull requests, one per part

| Part | Task | Branch |
| --- | --- | --- |
| Setup | Create the project with npm, chalk and TypeScript | `main` |
| 1 | Sync, async and promises: 17 exercises in 4 levels | `part1-async` |
| 2 | Expense Tracker: types, logic, storage and the command-line app | `part2-tracker` |
| 3 | A read-only JSON API with `req` and `res`, and your own tests | `part3-server` |
| Reflection and Git | A handwritten reflection, branches and pull requests | Paper and Git |

### Read as you reach each topic

- [Asynchronous work in Node.js](https://nodejs.org/en/learn/asynchronous-work/javascript-asynchronous-programming-and-callbacks) and [Using promises (MDN)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises), before Part 1
- [File system (Node.js docs)](https://nodejs.org/api/fs.html), the `fs/promises` section, during Part 1
- [Anatomy of an HTTP transaction (Node.js)](https://nodejs.org/en/learn/modules/anatomy-of-an-http-transaction), before Part 3
- [Test runner (Node.js docs)](https://nodejs.org/api/test.html), before the tests in Part 3

## What you are given

Accept the Lab 4 assignment on LabClassroom. It creates a private repository for you that already contains these starter files.

| File | What it is | Do you edit it? |
| --- | --- | --- |
| `src/async.ts` | One stub for each Part 1 exercise, with a comment that restates what it must do | Yes: Part 1 |
| `src/types.ts` | A comment listing the types to write | Yes: Part 2 |
| `src/logic.ts` | Function stubs for the tracker's pure logic | Yes: Part 2 |
| `src/store.ts` | Function stubs for saving and loading | Yes: Part 2 |
| `src/index.ts` | Empty: the command-line app | Yes: Part 2 |
| `src/server.ts` | One stub: the HTTP server | Yes: Part 3 |
| `README.md` | The headings you fill in | Yes |
| `instructions.md` | This file | No |

There is no `package.json`, `tsconfig.json` or `.gitignore` yet. You create them in Setup.

## Rules for every part

- This is individual work. You may use an AI tool to help you understand the assignment or a concept, for example to explain an error message or a page of the Node.js docs. You must write your own code and your own written answers, and you must be able to explain every line you submit.
- The only package your code may use is chalk. Everything else comes from Node itself (`node:fs`, `node:path`, `node:http` and so on). Do not install Express or any other framework.
- Keep the names. Do not rename the files, functions, types or exports given in this document: your work is marked against these exact names, parameters and messages.
- Write everything in TypeScript in `src/`. No `any`, `@ts-ignore`, `@ts-expect-error` or `@ts-nocheck`.
- Use one branch per part: `part1-async`, `part2-tracker` and `part3-server`. Create each branch from `main` after the previous part has been merged. Apart from the Setup commit, do not commit straight to `main`.
- Work through the parts in order. When you finish a part, or move on to the next one, open a pull request for its branch on GitHub and merge it into `main` there.
- Commit regularly, at least four times per part, with messages that say what changed, for example `Add readAllSettled with Promise.allSettled`.
- Do not change `tsconfig.json` after Setup: it must keep exactly the options below.
- Push every branch. Your last push before the deadline is marked. Your branches, pull requests and commit history are part of your submission.

## Setup (do this first)

You need Node.js 22.18 or newer, because Node runs your `.ts` files directly. Check with `node -v`, and install the LTS version from nodejs.org if you have an older one. Do every step from the root of your repository, on `main`.

1. **Ignore what should never be committed.** Create `.gitignore` with these lines:

   ```
   node_modules/
   data/
   .env
   .DS_Store
   *.log
   ```

   `data/` is where the tracker saves your own expenses. It is created when you first add one.

2. **Create the project.** Run `npm init -y`. This creates `package.json`.

3. **Make it an ES module project.** Run `npm pkg set type=module`.

4. **Install the packages,** at these major versions:

   ```
   npm install chalk@6
   npm install -D typescript@7 @types/node@26
   ```

   chalk is a dependency: the finished app uses it. TypeScript and the Node types are dev dependencies: you only need them while developing.

5. **Add five scripts.** Run:

   ```
   npm pkg set scripts.start="node src/index.ts"
   npm pkg set scripts.dev="node --watch src/index.ts"
   npm pkg set scripts.serve="node src/serve.ts"
   npm pkg set scripts.typecheck="tsc --noEmit"
   npm pkg set scripts.test="node --test"
   ```

   | Command | What it does |
   | --- | --- |
   | `npm start -- add 25 food Waakye` | Runs the tracker once. Everything after `--` goes to your program. |
   | `npm run dev -- list` | Runs it again every time you save a file |
   | `npm run serve` | Starts the API from Part 3 |
   | `npm run typecheck` | Checks your types in strict mode and writes no files |
   | `npm test` | Runs every `*.test.ts` file |

6. **Create `tsconfig.json`** at the root with exactly this content:

   ```json
   {
     "compilerOptions": {
       "target": "esnext",
       "module": "nodenext",
       "noEmit": true,
       "allowImportingTsExtensions": true,
       "verbatimModuleSyntax": true,
       "erasableSyntaxOnly": true,
       "strict": true,
       "types": ["node"]
     },
     "include": ["src"]
   }
   ```

   | Option | What it means |
   | --- | --- |
   | `noEmit` | `tsc` only checks. Node runs your `.ts` files itself. |
   | `module: nodenext` | Follows Node's own module rules |
   | `allowImportingTsExtensions` | Lets you write `from "./logic.ts"`, the real file name, as Node needs |
   | `verbatimModuleSyntax` | Makes you write `import type` for types, so Node can remove them |
   | `erasableSyntaxOnly` | Errors on syntax Node cannot remove, such as `enum` |
   | `strict` | Every strict check: no implicit `any`, `null` and `undefined` must be handled |
   | `types: ["node"]` | Loads the types for `node:fs`, `process` and the rest |

7. **Check it works.** Run `npm run typecheck`. You will see errors from `logic.ts` and `store.ts`, because `types.ts` is empty until Part 2: that is expected. There should be no other kind of error.

8. **Commit on `main`.** `git status` must not list `node_modules/`. Commit `.gitignore`, `package.json`, `package-lock.json` and `tsconfig.json` with the message `Set up npm, chalk and TypeScript`, and push.

## Part 1: Sync, async and promises

Work on the `part1-async` branch, made from `main` after Setup.

`src/async.ts` has one stub for each exercise below, with a comment that restates what it must do. Write each function yourself and keep it exported under the same name. The levels get harder as you go. Where the table names a method (`readFileSync`, `Promise.all`, `.then`), use it: that method is the point of the exercise.

Try your functions as you go. Make a scratch file such as `src/try.ts`, import a function, call it with `await` at the top level, `console.log` the result and run `node src/try.ts`. Delete the scratch file before you merge.

| Level | Function | Behaviour |
| --- | --- | --- |
| 1. Three ways to read | `readTextSync(file)` | Synchronous, with `readFileSync`. Returns the text. A missing file throws. |
| 1. Three ways to read | `readTextCallback(file, done)` | Callback style, with `readFile` from `node:fs`. Calls `done(null, text)`, or `done(error)` on failure. |
| 1. Three ways to read | `readText(file)` | Promise style, with `readFile` from `node:fs/promises`. Resolves with the text; rejects for a missing file. |
| 2. Files | `writeText(file, text)` | Replaces the file's contents, creating missing parent folders first. |
| 2. Files | `appendLine(file, line)` | Adds `line` and `"\n"` to the end, with `appendFile`. Creates the file and folders if needed. |
| 2. Files | `fileExists(file)` | `true` or `false`. Never rejects. |
| 2. Files | `listFiles(dir, ext)` | The names in `dir` whose extension is `ext` (such as `".md"`), sorted A to Z. Use `readdir` and `path.extname`. |
| 2. Files | `readJson(file, fallback)` | Generic. The parsed JSON, or `fallback` if the file is missing or is not valid JSON. |
| 2. Files | `writeJson(file, data)` | JSON indented by 2 spaces, followed by `"\n"`. Creates missing folders. |
| 3. Promises by hand | `delay(ms, value)` | Generic. A `new Promise` that resolves to `value` after `ms` milliseconds, with `setTimeout`. |
| 3. Promises by hand | `readTextPromise(file)` | Wraps your `readTextCallback` in `new Promise`, calling `resolve` or `reject`. No `node:fs/promises` here. |
| 3. Promises by hand | `countLines(file, onDone)` | With `.then`, `.catch` and `.finally`, and no `async`/`await`. Resolves with the number of lines that are not blank, or 0 if the file cannot be read. Calls `onDone()` once, from `.finally`. |
| 4. Combining promises | `readAll(files)` | Reads them all at once with `Promise.all`. The texts in the same order as `files`. Rejects if any file fails. |
| 4. Combining promises | `readAllSettled(files)` | With `Promise.allSettled`. One `ReadResult` per file, in order: `{ file, ok: true, text }` or `{ file, ok: false, error }`, where `error` is the error's message. Never rejects. |
| 4. Combining promises | `withTimeout(promise, ms)` | Settles like `promise`, but rejects with `new Error("Timed out after <ms> ms")` if that takes longer than `ms`. Use `Promise.race`, and clear the timer. |
| 4. Combining promises | `readFirstAvailable(files)` | With `Promise.any`. The text of a file that can be read. If none can, rejects with `new Error("None of the files could be read")`. |
| 4. Combining promises | `readInOrder(files)` | One file at a time, never two at once, with a `for...of` loop and `await`. The texts in order. |

`ReadResult` is already defined in `async.ts`. Do not change it.

**Answer these in `NOTES.md`** at the root of your repository, typed, two or three sentences each. They are about the code you just wrote.

1. Add this to your scratch file and run it. Paste the output, then explain the order.

   ```ts
   console.log("1 start");
   setTimeout(() => console.log("2 timeout"), 0);
   Promise.resolve().then(() => console.log("3 promise"));
   readTextCallback("package.json", () => console.log("4 file read"));
   console.log("5 end");
   ```

2. `readAll` and `readInOrder` return the same texts. When would you choose each one?
3. Why is `readTextSync` fine in a short script but a problem in the server you write in Part 3?
4. What is the difference between `Promise.all` and `Promise.allSettled` when one file is missing?

**Done when** all 17 functions behave as described, including with missing files, and `NOTES.md` has your four answers.

When you finish Part 1, or reach its time budget, open a pull request for `part1-async` and merge it into `main`.

## Part 2: Expense Tracker

Build a command-line expense tracker. Work on the `part2-tracker` branch. You write three layers, and keep them apart:

- `types.ts` and `logic.ts`: pure functions with no files, no `console` and no `process`
- `store.ts`: saving and loading, with your Part 1 functions
- `index.ts`: the command line, the only file that uses `process.argv`, `console` and chalk

An expense looks like this. `amount` is in Ghana cedis, and `note` may be an empty string.

```json
{ "id": 1, "amount": 25, "category": "food", "note": "Waakye", "date": "2026-12-02" }
```

### Types (exported from `types.ts`)

| Type | Shape |
| --- | --- |
| `CATEGORIES` | `["food", "transport", "rent", "school", "other"] as const` |
| `Category` | Derived from `CATEGORIES` with `(typeof CATEGORIES)[number]` |
| `Expense` | `id: number`, `amount: number`, `category: Category`, `note: string`, `date: string` (`"YYYY-MM-DD"`) |
| `ExpenseDraft` | An `Expense` without its `id`: use `Omit` |
| `Summary` | `total: number`, `byCategory: Record<Category, number>` |

### Functions in `logic.ts`

None of these may change an input array or object.

| Function | Behaviour |
| --- | --- |
| `parseAmount(text)` | A positive amount with at most 2 decimal places, as a number, after trimming. `"25"` gives 25 and `"12.50"` gives 12.5. Anything else (`"abc"`, `"-3"`, `"0"`, `"1.234"`, `"1e3"`) gives `null`. |
| `isCategory(value)` | A type guard: `true` only for one of the five categories, in lowercase. |
| `addExpense(expenses, draft)` | A new array with the draft added at the end. Its `id` is one more than the largest id, or 1 when there are none. |
| `removeExpense(expenses, id)` | A new array without that expense. |
| `totalSpent(expenses)` | The sum, rounded to 2 decimal places: `0.1 + 0.2` must give `0.3`. |
| `totalByCategory(expenses)` | Each category's total, rounded to 2 decimal places. Every category is present, with 0 when it has nothing. |
| `filterByMonth(expenses, month)` | Only the expenses in `month`, given as `"YYYY-MM"`. |
| `summarize(expenses)` | `{ total, byCategory }`, using the two functions above. |
| `formatCedis(amount)` | `"GH₵ "` and the amount with 2 decimals and comma thousands: `"GH₵ 25.00"`, `"GH₵ 1,234.50"`. |

### Functions in `store.ts`

| Function | Behaviour |
| --- | --- |
| `dataFile()` | `process.env.EXPENSES_FILE` when it is set. Otherwise `data/expenses.json` in the project folder, built with `path.join` and `import.meta.dirname`. |
| `isExpense(value)` | A type guard that takes `unknown`. True only for an object with a whole-number `id` above 0, an `amount` above 0, a valid `category`, a string `note` and a `"YYYY-MM-DD"` `date`. |
| `loadExpenses(file?)` | `file` defaults to `dataFile()`. Uses your `readJson`. Returns only the entries that pass `isExpense`, and `[]` when the file is missing, is not valid JSON or does not hold an array. Never rejects because of the file. |
| `saveExpenses(expenses, file?)` | Uses your `writeJson`. Creates the `data/` folder if needed. |

### The commands (`index.ts`)

The app reads its command from `process.argv`. With npm, everything after `--` reaches your program: `npm start -- add 25 food Waakye`. Results go to `console.log`; errors go to `console.error` and end with `process.exit(1)`. Use top-level `await`. Today's date comes from `new Date().toISOString().slice(0, 10)`.

| Command | What it does | Prints |
| --- | --- | --- |
| `add <amount> <category> [note...]` | Adds an expense dated today. Every word after the category is the note. | `Added #3: GH₵ 25.00 for food (Waakye and egg)`. With no note, leave out the brackets: `Added #3: GH₵ 25.00 for food` |
| `list [YYYY-MM]` | Lists every expense, or only that month's | One line per expense with its `#id`, date, category, `formatCedis` amount and note. `No expenses found` when there are none. |
| `summary [YYYY-MM]` | Totals, for everything or one month | One line per category, such as `food: GH₵ 37.25`, in the order of `CATEGORIES`, then `Total: GH₵ 47.75` |
| `remove <id>` | Removes that expense | `Removed #3` |
| `help` | Shows how to use the app | A usage message that starts with `Usage` (exit code 0) |

These errors go to `console.error`, exactly as written, and exit with code 1:

| When | Message |
| --- | --- |
| The amount fails `parseAmount` | `Amount must be a positive number` |
| The category fails `isCategory` | `Category must be one of: food, transport, rent, school, other` |
| A month is given that is not `YYYY-MM` | `Month must look like 2026-12` |
| The id is not a whole number | `Id must be a whole number` |
| No expense has that id | `No expense with id 9` |
| An unknown command | `Unknown command: fly`, then the usage message |
| No command at all | The usage message |

Use chalk so the output is easy to read: for example green for `Added` and `Removed`, red for errors and bold for the total. Your output must still contain the exact text above.

To try the app without touching your real data, point it at another file: `EXPENSES_FILE=test.json npm start -- list` (in PowerShell: `$env:EXPENSES_FILE = "test.json"; npm start -- list`).

**Done when** every command and every error behaves as described, the data survives between runs, the app works when `data/expenses.json` does not exist yet, and `npm run typecheck` reports no errors.

When you finish, open a pull request for `part2-tracker` and merge it into `main`.

## Part 3: A JSON API with req and res, and your own tests

Work on the `part3-server` branch. You turn the tracker's data into a small read-only API using only `node:http`. Next week you build a full API on top of this.

### The server (`server.ts` and `serve.ts`)

In `server.ts`, write `createApp(file?)`. `file` defaults to `dataFile()`. It returns a server made with `createServer((req, res) => { ... })` and does not call `listen()`. On every request it loads the expenses from `file` with `loadExpenses`.

Then create `src/serve.ts`, which imports `createApp`, listens on `process.env.PORT` or 3000, and logs the address. `npm run serve` runs it. Try the routes in your browser, or with `curl http://localhost:3000/summary`.

| Request | Status | Body |
| --- | --- | --- |
| `GET /expenses` | 200 | The array of expenses |
| `GET /expenses?month=2026-12` | 200 | Only that month's expenses |
| `GET /expenses/2` | 200 | That expense, or 404 below if there is none |
| `GET /summary` | 200 | `summarize` of every expense; with `?month=`, of that month only |
| Any other method on those paths, such as `POST /expenses` | 405 | `{ "error": "Method not allowed" }` |
| Any other path | 404 | `{ "error": "Not found" }` |
| Anything that throws while answering | 500 | `{ "error": "Something went wrong" }` |

Every response is JSON with the header `Content-Type: application/json; charset=utf-8`. Write one helper, `sendJson(res, status, body)`, that sets the status and header with `res.writeHead` and finishes with `res.end(JSON.stringify(body))`, and use it for every response.

Read the request from `req`: `req.method` is the method, and `req.url` is the path with its query string. Split them with `new URL(req.url ?? "/", "http://localhost")`, then use `url.pathname` and `url.searchParams.get("month")`.

Your request handler is `async`, because it awaits `loadExpenses`. `createServer` does not wait for promises, so catch its errors yourself and answer 500: an unhandled rejection would crash the server.

### Your own tests

Create `src/logic.test.ts` and `src/store.test.ts` with `node:test` and `node:assert/strict`. `npm test` must run them all and pass.

- At least 8 tests in total. Give each a name that says what it checks.
- At least one test for each of `parseAmount`, `addExpense`, `totalSpent` and `totalByCategory`.
- At least three edge cases, for example an empty array, an amount with three decimals, or `0.1 + 0.2`.
- One test that `addExpense` does not change its input.
- At least two `async` tests for `store.ts`, using a temporary file so they never touch `data/`: one that saves and loads back the same expenses, and one that loads a missing or broken file and gets `[]`. Make the temporary folder with `mkdtemp` from `node:fs/promises` and `tmpdir` from `node:os`, and delete it with `rm` when the test ends.

**Done when** every route answers as described, the server keeps running after a bad request, `npm test` passes with your tests, and `npm run typecheck` reports no errors.

When you finish, open a pull request for `part3-server` and merge it into `main`.

## Reflection

When you finish, answer the four questions below by hand, on paper: two to four sentences each, on one or two pages. Write your name, student ID and the date at the top of each page, and number the answers. Photograph or scan each page, save them in a `reflection/` folder in your repository as `page1`, `page2` (`.jpg` or `.png`, for example `reflection/page1.jpg`), and link them from your README.

We read for honesty and specifics, not length. "I did not understand X" is a good answer.

1. Choose one async function you wrote in Part 1 and explain, step by step, what happens from the moment it is called until its promise settles.
2. Which part of Part 2 or Part 3 broke in a way that surprised you? What did the error say, and how did you find the cause?
3. Where did you use `try` and `catch`, and what would happen to the app or the server without each one?
4. Where did you stop in this lab, and what slowed you down?

The reflection is checked against your code. Pages that are typed instead of handwritten, or that are not about your own work, get no marks.

## Submission

Push all your branches to your assignment repository before the deadline: whatever is on GitHub at the deadline is what gets marked. Work pushed up to 5 hours after the deadline is still accepted, with 20% of the marks taken off.

Your repository must contain a filled-in `README.md` (your name and student ID, what works, where you stopped, links to your reflection pages, the help and tools you used, and the plagiarism pledge), `NOTES.md`, and the photos of your handwritten reflection in `reflection/`. It must not contain `node_modules/` or `data/`.

You may be asked to explain any part of your code in a short check during the online tutorial. Your marks may be reduced if you cannot explain work you submitted.
