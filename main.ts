// dev-horror-story-01 — The One-Sentence Dev Horror Story
// Writes exactly one horror story for developers (one sentence, <=200 chars)
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "On Friday night I deployed to production and the bug that never appeared in staging silently ate every order placed since lunch.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
