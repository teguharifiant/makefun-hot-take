import { mkdirSync, writeFileSync } from "node:fs";

// Hot take: this stings because it flatters neither side — it admits the
// agent is genuinely fast, yet denies it is genuinely better. The speed is
// real; the danger is that review cannot keep up, so bugs hide in that gap.
const ENTRY =
  "Your AI coding agent does not write better code than you; it writes code faster than you can read, and that gap is where the bugs live.";

mkdirSync("/output", { recursive: true });
// Normalise: strip any trailing newlines so the file never gains a double
// newline if ENTRY ever ends with one; the entry itself stays newline-free.
writeFileSync("/output/entry.txt", ENTRY.replace(/\n+$/, ""), "utf8");
console.log(ENTRY);
