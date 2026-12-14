// Character-lock recipe for AI shorts. The payload is assembled from
// labelled clauses so each production step can be reviewed on its own,
// then checked against the 1000-character ceiling before it is saved.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const lockClause =
  "CHARACTER LOCK (paste verbatim in every shot): [NAME], [build: 1:6 head], [face: round, freckles, gap tooth], [hair: teal bob, left clip], [outfit: mustard hoodie, red sneakers], palette #F2B705/#0E7C7B/#FFF3E0, flat 2D, thick outline.";
const sheetClause = " 1) Sheet first: front/side/back, 6 expressions, 4 poses; pick 3 hero refs.";
const shotClause =
  " 2) Shot: '[LOCK] + [action] in [place], [shot size], [camera move], [light]; negative: new face, outfit change, extra fingers, text.'";
const continuityClause =
  " 3) Continuity: same seed, image-ref/LoRA 0.7, first frame = previous last frame, wardrobe/prop/background bible; change one variable per retry.";
const soundClause =
  " 4) Sound: one locked voice (pitch/pace fixed), lines of 12 words max, TTS before animating, lip-sync to that track; ambience -28dB, music -18dB, SFX on the action.";
const qcClause =
  " 5) QC: face/hair/outfit at first/mid/last frame, deflicker, upscale 1080p 24fps, H.264. Drift? Raise ref weight, shorten shot, simplify pose.";

const clauses = [lockClause, sheetClause, shotClause, continuityClause, soundClause, qcClause];
const payload = clauses.join("");
const ceiling = 1000;

if (payload.length > ceiling) {
  throw new Error(`payload is ${payload.length} chars, ceiling is ${ceiling}`);
}
if (payload.trim().length === 0 || payload.includes("\n") || payload.includes("\r")) {
  throw new Error("payload must be a non-empty single line");
}

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), payload, "utf8");
