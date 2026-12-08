import { writeFileSync, mkdirSync } from "node:fs";

// One-line memecoin pitch. Gate: 1-160 chars, UTF-8.
// One made-up coin, one straight-faced pitch; judged on wit and plausibility.
const ENTRY =
  "$NAPCOIN: stake your coins, earn yield in naps, and sleep through every crash — the only asset contractually guaranteed to rest in peace.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
try {
  mkdirSync(outDir, { recursive: true });
} catch {}
const text = ENTRY.endsWith("\n") ? ENTRY : ENTRY + "\n";
writeFileSync(`${outDir}/entry.txt`, text, "utf8");
process.stdout.write(text);
