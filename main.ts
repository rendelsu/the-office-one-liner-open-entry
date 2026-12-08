import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const SETUP =
  "The 9 a.m. standup lasted 47 minutes, covered zero decisions, and ended with a meeting to plan the next meeting.";
const EVIDENCE =
  " The intern took notes for all 47 minutes and wrote down exactly one word: 'synergy' —";
const PUNCH =
  " the only thing still standing was the clock, and even it gave up at 9:47.";

const LINE = SETUP + EVIDENCE + PUNCH;
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`entry length ${LINE.length} outside gate 1-280`);
}

process.umask(0o022);
const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE, "utf8");
chmodSync(outFile, 0o644);
