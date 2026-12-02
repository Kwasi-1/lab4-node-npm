// Part 1: sync, async and promises.
// Write each function yourself and keep its name, parameters and return type.
// Replace each `throw new Error("Not implemented")` with your code.
// Add the imports you need from "node:fs", "node:fs/promises" and "node:path".

// ---------- Level 1: three ways to read a file ----------

// Synchronous: read the whole file as UTF-8 text with readFileSync and return it.
// A missing file throws.
export function readTextSync(file: string): string {
  throw new Error("Not implemented");
}

// Callback style: read the file with readFile from "node:fs" (not the promises
// version). Call done(null, text) on success, or done(error) on failure.
export function readTextCallback(
  file: string,
  done: (error: Error | null, text?: string) => void,
): void {
  throw new Error("Not implemented");
}

// Promise style: read the file with readFile from "node:fs/promises".
// Resolves with the text; rejects when the file is missing.
export async function readText(file: string): Promise<string> {
  throw new Error("Not implemented");
}

// ---------- Level 2: working with files ----------

// Write text to file, replacing what was there. Create any missing parent
// folders first (mkdir with { recursive: true }).
export async function writeText(file: string, text: string): Promise<void> {
  throw new Error("Not implemented");
}

// Add line plus "\n" to the end of file with appendFile. Creates the file,
// and any missing parent folders, if needed.
export async function appendLine(file: string, line: string): Promise<void> {
  throw new Error("Not implemented");
}

// True if the file exists, false if it does not. Never rejects.
export async function fileExists(file: string): Promise<boolean> {
  throw new Error("Not implemented");
}

// The names (not full paths) of the files in dir whose extension is ext,
// for example ".md", sorted A to Z. Use readdir and path.extname.
export async function listFiles(dir: string, ext: string): Promise<string[]> {
  throw new Error("Not implemented");
}

// Read file and parse it as JSON. Return fallback if the file is missing or
// is not valid JSON.
export async function readJson<T>(file: string, fallback: T): Promise<T> {
  throw new Error("Not implemented");
}

// Save data as JSON indented by 2 spaces, followed by "\n".
// Create any missing parent folders.
export async function writeJson(file: string, data: unknown): Promise<void> {
  throw new Error("Not implemented");
}

// ---------- Level 3: promises by hand ----------

// Return a new Promise that resolves to value after ms milliseconds.
// Use new Promise and setTimeout.
export function delay<T>(ms: number, value: T): Promise<T> {
  throw new Error("Not implemented");
}

// Turn your callback version into a promise: wrap readTextCallback in
// new Promise, calling resolve or reject. Do not use "node:fs/promises" here.
export function readTextPromise(file: string): Promise<string> {
  throw new Error("Not implemented");
}

// Using .then, .catch and .finally (no async/await in this one):
// resolve with the number of lines in file that are not blank.
// If the file cannot be read, resolve with 0. Call onDone() exactly once
// in either case, from .finally.
export function countLines(file: string, onDone: () => void): Promise<number> {
  throw new Error("Not implemented");
}

// ---------- Level 4: combining promises ----------

// Read every file at the same time with Promise.all. Resolve with their texts
// in the same order as files. Reject if any file cannot be read.
export async function readAll(files: string[]): Promise<string[]> {
  throw new Error("Not implemented");
}

export type ReadResult =
  | { file: string; ok: true; text: string }
  | { file: string; ok: false; error: string };

// Read every file at the same time with Promise.allSettled. Resolve with one
// ReadResult per file, in order. error is the error's message. Never rejects.
export async function readAllSettled(files: string[]): Promise<ReadResult[]> {
  throw new Error("Not implemented");
}

// Settle like promise, but reject with new Error(`Timed out after ${ms} ms`)
// if promise takes longer than ms. Use Promise.race, and clear the timer.
export function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  throw new Error("Not implemented");
}

// Try every file at the same time with Promise.any and resolve with the text
// of one that can be read. If none can, reject with
// new Error("None of the files could be read").
export async function readFirstAvailable(files: string[]): Promise<string> {
  throw new Error("Not implemented");
}

// Read the files one after another, never two at once, with a for...of loop
// and await. Resolve with their texts in order.
export async function readInOrder(files: string[]): Promise<string[]> {
  throw new Error("Not implemented");
}
