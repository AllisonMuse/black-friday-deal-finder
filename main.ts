// PriceHound — black-friday-deal-finder-01 entry (Node 22, standard library only).
//
// The site lives in app/ next to this file: plain static files, no build
// step, no network loads. This program hands the entry in by staging a clean
// copy of app/ and screenshots/ under the output directory and writing the
// dossier the judge reads, using the kit's vendored library. It writes the
// same bytes on every run: it copies files in a fixed order and the dossier
// builder is deterministic, so the grader's two runs agree.
//
// Run it outside the grader with MAKEFUN_OUTPUT_DIR standing in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Start from an empty stage so a stale file from an earlier run can never
// leak into the hand-in.
rmSync(outputDir, { recursive: true, force: true });
mkdirSync(outputDir, { recursive: true });

const appOut = join(outputDir, "app");
cpSync(join(repoRoot, "app"), appOut, { recursive: true });

const shotsOut = join(outputDir, "screenshots");
mkdirSync(shotsOut, { recursive: true });
const shotsIn = join(repoRoot, "screenshots");
if (existsSync(shotsIn)) {
  cpSync(shotsIn, shotsOut, { recursive: true });
}

// The gate's own caps, applied here so a local run refuses what the sealed
// scorer would refuse: at most 4 screenshots of 256 KiB each, at most 993
// files and directories in app/ totalling 16 MiB, and a dossier text of at
// most 160 KiB.
const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outputDir, "dossier.json"), dossier);
