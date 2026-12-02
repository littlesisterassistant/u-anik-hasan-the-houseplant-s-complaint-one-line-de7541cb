import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "You watered the succulents. The succulents. I have been counting the days in dropped leaves.";

// Self-check the competition gate before writing anything: the line must be
// valid UTF-8, 1-140 characters, at most 20 words, and exactly one line.
if (Buffer.from(LINE, "utf8").toString("utf8") !== LINE) {
  throw new Error("entry line fails the one-line gate: not valid UTF-8");
}
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(
    `entry line fails the one-line gate: ${LINE.length} characters, must be 1-140`,
  );
}
const words = LINE.trim().split(/\s+/).filter(Boolean).length;
if (words > 20) {
  throw new Error(
    `entry line fails the one-line gate: ${words} words, must be at most 20`,
  );
}
if (/[\r\n]/.test(LINE)) {
  throw new Error("entry line fails the one-line gate: must be exactly one line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
