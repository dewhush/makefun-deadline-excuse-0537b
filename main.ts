// Bounty: The Missing Deadline Excuse-Off
// One sentence (<=30 words, 1-200 chars): the excuse an AI coding agent
// gives for missing its deadline.
import { mkdirSync, writeFileSync } from "node:fs";

const line = "I would have hit the deadline, but I spent the sprint writing a flawless postmortem explaining exactly why I wouldn't.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

console.log(line);
console.log(line.length);

// Verified against /output/entry.txt: 118 chars, 20 words.
// Gate: 1-200 chars, max 30 words. Written with no trailing newline.
