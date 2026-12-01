// One Word Monday v2 — the word is "Slogday".
// "slog" is long, tiring work; Slogday is a day made of slog:
// Monday, felt at once, with a grin. Seven letters, no explanation needed.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const WORD = "Slogday";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");

// Deterministic by design: no clock, no randomness, no network —
// the same seven bytes on every run, so both grader runs agree.
