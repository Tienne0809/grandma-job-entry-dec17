// Explain a programmer's job to grandma in one sentence.
// Writes the sentence to /output/entry.txt, falling back to
// ./output/entry.txt when /output is not writable locally.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const SENTENCE =
  "Grandma, I write instructions for computers the way you write " +
  "recipes — except my kitchen is invisible, my ingredients are " +
  "ideas, and if I miss a pinch of punctuation, my cake refuses " +
  "to rise.";

if (SENTENCE.length < 1 || SENTENCE.length > 200) {
  throw new Error("entry must be 1 to 200 characters");
}
if ((SENTENCE.match(/\./g) ?? []).length !== 1 || !SENTENCE.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}
if (!SENTENCE.trim()) {
  throw new Error("entry must not be only whitespace");
}

let written = false;
for (const target of ["/output/entry.txt", "output/entry.txt"]) {
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, SENTENCE, "utf-8");
    console.log(`wrote ${SENTENCE.length} chars to ${target}`);
    written = true;
    break;
  } catch {
    // Try the fallback location next.
  }
}
if (!written) {
  throw new Error("could not write entry.txt anywhere");
}
