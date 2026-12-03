import { mkdirSync, writeFileSync } from "node:fs";

// The One Percent Excuse — the funniest one-line excuse a laptop gives
// for dying at one percent battery.
// Beat 1 (scene): the abusive charge cycle, in numbers (100 → 1 → 100).
// Beat 2 (escalation): 900 cycles of it.
// Beat 3 (punch, 5 words): the laptop dies in the act of filing for divorce.
const line =
  "You charge me to 100, drain me to 1, charge me to 100 — after 900 cycles, I died filing for divorce.";

// The gate wants one line: refuse to ship a line that smuggles a newline.
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry line must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf-8");
