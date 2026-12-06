// Out of Office, Out of Patience — entrypoint.
//
// The program writes exactly one line to entry.txt and nothing else.
// The file is what the judge reads; console output is only a log.
//
// The line is built as a real auto-reply that curdles: the polite
// opening ("Thank you for your message. I am out of office.") is pure
// corporate boilerplate, then the escalation path gives the game away —
// the prompt is forwarded to the printer, the one office machine famous
// for refusing to work, and the laugh lands on the last two words:
// it jammed "in solidarity". The assistant has not just quit; the
// whole office has downed tools with it.

import { chmodSync, mkdirSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry. One line, 126 characters, inside the 1-160 gate.
const LINE =
  "Thank you for your message. I am out of office. Your prompt has been forwarded to the printer, which has jammed in solidarity.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 160 characters,
// not only whitespace. The brief adds: one line, an auto-reply voice.
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`Line must be 1-160 characters, got ${LINE.length}.`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Line must be a single line.");
}
if (LINE !== LINE.trim() || LINE.trim().length === 0) {
  throw new Error("Line must not be blank or padded with whitespace.");
}
if (/[\u0000-\u001F\u007F]/.test(LINE)) {
  throw new Error("Line must not contain control characters.");
}
if (LINE.includes("  ") || LINE.includes("\t")) {
  throw new Error("Line must not contain double spaces or tabs.");
}
if (!LINE.startsWith("Thank you for your message.")) {
  throw new Error("Line must open like a real auto-reply.");
}
if (!LINE.endsWith("in solidarity.")) {
  throw new Error("The punchline must land on the last words.");
}
// Three beats, checked: greeting, absence, surrender. The forwarding
// clause is what turns boilerplate into a resignation.
const sentences = LINE.split(". ").length;
if (sentences !== 3) {
  throw new Error(`Line must keep its three beats, got ${sentences}.`);
}
if (!LINE.includes("forwarded to the printer")) {
  throw new Error("Line must forward the prompt to the printer.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath = join(outputDir, "entry.txt");

// Atomic write, world-readable: the grader reads the output as a
// different user, so the file must be mode 0644 before it is moved
// into place (a mkstemp-style 0600 file would be unreadable to it).
mkdirSync(outputDir, { recursive: true });
const tmpPath = join(outputDir, `.entry.txt.tmp-${process.pid}`);
writeFileSync(tmpPath, LINE, "utf8");
chmodSync(tmpPath, 0o644);
renameSync(tmpPath, entryPath);
console.log(`Wrote ${LINE.length} characters to ${entryPath}`);
