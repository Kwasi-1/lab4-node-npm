// Part 2: saving and loading expenses. Reuse readJson and writeJson from async.ts.
import type { Expense } from "./types.ts";

// The path of the data file: process.env.EXPENSES_FILE when it is set,
// otherwise data/expenses.json in the project folder, built with path.join
// and import.meta.dirname.
export function dataFile(): string {
  throw new Error("Not implemented");
}

// Type guard for one expense read from a file: a whole-number id above 0,
// an amount above 0, a valid category, a note string (it may be empty) and a
// "YYYY-MM-DD" date.
export function isExpense(value: unknown): value is Expense {
  throw new Error("Not implemented");
}

// The valid expenses in file. [] when the file is missing, is not valid JSON
// or does not hold an array. Entries that fail isExpense are left out.
export async function loadExpenses(file: string = dataFile()): Promise<Expense[]> {
  throw new Error("Not implemented");
}

// Save expenses to file as JSON indented by 2 spaces, creating folders as needed.
export async function saveExpenses(
  expenses: readonly Expense[],
  file: string = dataFile(),
): Promise<void> {
  throw new Error("Not implemented");
}
