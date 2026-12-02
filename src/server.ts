// Part 3: a read-only JSON API with node:http. See instructions.md, Part 3.
// Do not call listen() in this file: serve.ts does that.
import type { Server } from "node:http";
import { dataFile } from "./store.ts";

// Return a server made with createServer((req, res) => { ... }) that answers
// the routes in instructions.md, reading the expenses from file.
export function createApp(file: string = dataFile()): Server {
  throw new Error("Not implemented");
}
