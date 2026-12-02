import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "You watered the succulents. The succulents. I have been counting the days in dropped leaves.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
