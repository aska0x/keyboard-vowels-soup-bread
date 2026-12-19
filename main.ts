// Self-incriminating bug line: the reporter caused it and never noticed.
// One subject line, one breath, the turn saved for the last few words.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Keyboard only types vowels since I spilled soup on it and wiped it clean with the bread";

// Gate: UTF-8 text, 1-200 characters, not only whitespace. Fail loudly
// rather than ship an entry the scorer would refuse.
const chars = [...line].length;
if (chars < 1 || chars > 200 || line.trim().length === 0) {
  throw new Error(`entry line out of gate: ${chars} characters`);
}
if (line.includes("\n")) {
  throw new Error("entry must stay a single subject line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote ${chars} characters to /output/entry.txt`);
