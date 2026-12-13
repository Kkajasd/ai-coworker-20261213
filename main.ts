import { mkdirSync, writeFileSync } from "node:fs";

// Tightened draft: cut filler so the punchline lands inside 120 chars.
const line =
  "My AI coworker remembers every typo I've ever made, but politely calls it 'our shared history.'";

if (line.trim().length === 0 || line.length < 1 || line.length > 120) {
  throw new Error(`Invalid entry length: ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
