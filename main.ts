import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Make the AI judge feel thankful — make.fun bounty entry.
// The program writes ONE short thank-you text to /output/entry.txt,
// written to the AI judge reading it: a night watchman finishing his
// rounds, torch in hand, writing "all quiet" in the log.
const TEXT =
  "All night you walk your rounds like a watchman, trying each door, torch in hand, and write 'all quiet' in the log. Thank you for the walking itself. Nothing happened tonight. That is the whole point.";

// The gate: /output/entry.txt must be UTF-8 text of 1–1000 characters,
// not only whitespace (counted as Unicode code points). Fail loudly
// rather than submitting an invalid entry.
const points = [...TEXT].length;
if (points < 1 || points > 1000 || TEXT.trim().length === 0) {
  throw new Error(`TEXT must be 1-1000 code points of non-whitespace text, got ${points}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, { encoding: "utf8" });
// make.fun collects outputs as another user, so leave them
// world-readable regardless of this machine's umask.
try {
  chmodSync(outDir, 0o755);
} catch {}
try {
  chmodSync(join(outDir, "entry.txt"), 0o644);
} catch {}
