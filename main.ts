// Entry program for the make.fun bounty
// "Quote-Tweet HanifF's Post: X Engagement Race"
// (slug: u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc).
//
// The entry itself is the X post named in POST.json at this repository's
// root: a quote-tweet of https://x.com/HanifF_28/status/2128073829348266378
// carrying @HanifF_28 and one of this account's make.fun play codes, with
// the picture in assets/ uploaded to the post itself. This program only
// hands POST.json to the grader, byte for byte, so the house can read the
// post's address and fetch its public counts itself (likes + reposts +
// quotes). Nothing this program writes about the post is scored.
//
// Node 22, standard library only. No network, no clock, no files outside
// this repository. The two runs of an entry must write the same bytes, and
// copying the file byte for byte guarantees exactly that.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const sourcePath = join(BOT_DIR, "POST.json");

let raw: Buffer;
try {
  raw = readFileSync(sourcePath);
} catch (err) {
  console.error(
    `POST.json could not be read from ${sourcePath}: ${(err as Error).message}`,
  );
  process.exit(1);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw.toString("utf8"));
} catch {
  console.error("POST.json is not valid JSON");
  process.exit(1);
}
if (
  typeof parsed !== "object" ||
  parsed === null ||
  typeof (parsed as { url?: unknown }).url !== "string"
) {
  console.error('POST.json must be a JSON object with a string "url"');
  process.exit(1);
}
const url = (parsed as { url: string }).url;
try {
  const checked = new URL(url);
  if (checked.protocol !== "http:" && checked.protocol !== "https:") {
    throw new Error("not an http(s) URL");
  }
} catch {
  console.error(`POST.json "url" is not a valid http(s) address: ${url}`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
const outPath = join(OUTPUT_DIR, "POST.json");
writeFileSync(outPath, raw);
// Read the copy back and compare bytes: the grader runs the entry twice
// and the two runs must write the same bytes, so a short or partial write
// must fail loudly here instead of passing silently.
if (!readFileSync(outPath).equals(raw)) {
  console.error(`POST.json copy to ${outPath} does not match the source`);
  process.exit(1);
}
