// Part 2: pure functions. No files, no console, no process in this file.
// Never change an input array or object: return new ones.
import { CATEGORIES } from "./types.ts";
import type { Category, Expense, ExpenseDraft, Summary } from "./types.ts";

// A positive amount with at most 2 decimal places, as a number, or null.
// "25" -> 25, "12.50" -> 12.5, " 3.5 " -> 3.5; "abc", "-3", "0", "1.234", "1e3" -> null.
export function parseAmount(text: string): number | null {
  throw new Error("Not implemented");
}

// Type guard: true only for one of the five categories, in lowercase.
export function isCategory(value: string): value is Category {
  throw new Error("Not implemented");
}

// A new array with the draft added at the end. Its id is one more than the
// largest id in expenses, or 1 when expenses is empty.
export function addExpense(expenses: readonly Expense[], draft: ExpenseDraft): Expense[] {
  throw new Error("Not implemented");
}

// A new array without the expense with this id.
export function removeExpense(expenses: readonly Expense[], id: number): Expense[] {
  throw new Error("Not implemented");
}

// The sum of every amount, rounded to 2 decimal places (0.1 + 0.2 gives 0.3).
export function totalSpent(expenses: readonly Expense[]): number {
  throw new Error("Not implemented");
}

// The total for each category, rounded to 2 decimal places.
// Every category is present, with 0 when it has no expenses.
export function totalByCategory(expenses: readonly Expense[]): Record<Category, number> {
  throw new Error("Not implemented");
}

// Only the expenses whose date is in month, given as "YYYY-MM".
export function filterByMonth(expenses: readonly Expense[], month: string): Expense[] {
  throw new Error("Not implemented");
}

// { total, byCategory }, using totalSpent and totalByCategory.
export function summarize(expenses: readonly Expense[]): Summary {
  throw new Error("Not implemented");
}

// "GH₵ " followed by the amount with 2 decimals and comma thousands:
// 25 -> "GH₵ 25.00", 1234.5 -> "GH₵ 1,234.50".
export function formatCedis(amount: number): string {
  throw new Error("Not implemented");
}
