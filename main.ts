// Entry for the make.fun bounty "BTC Tomorrow: Sharpest Price Call Wins".
// The program prints one call for tomorrow's Bitcoin close into
// /output/entry.txt. Node 22, no network, same output on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CALL =
  "Bitcoin closes tomorrow near $48,600, grinding up from $47,100 as BlackRock, Fidelity, Coinbase and Strategy backing post-quantum signature research steadies buyers after the $48,764 rejection. Dead if it closes the day below $46,000.";

function checkCall(text: string): void {
  // The bounty caps the call at 400 characters, so refuse to write a call
  // the sealed scorer would throw out instead of guessing.
  if (text.length > 400) {
    throw new Error(`call is ${text.length} chars, over the 400-char cap`);
  }
  // One call means one line. A newline in the middle would split it into
  // two texts and the scorer would see something else entirely.
  if (text.includes("\n")) {
    throw new Error("call must be a single line");
  }
  // The call should read like a person wrote it, so keep em dashes, en
  // dashes and stacked semicolons out of it and fail here if one slips in.
  if (/[\u2014\u2013;]/.test(text)) {
    throw new Error("call must not contain an em dash, en dash or semicolon");
  }
  if (text.trim().length === 0) {
    throw new Error("call must not be blank");
  }
}

checkCall(CALL);

// The grader calls the program with no arguments, so it writes to /output.
// Passing a directory is only for checking the output locally.
const outDir = process.argv[2] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), CALL, "utf8");
