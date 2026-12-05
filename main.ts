// news-image-20261205 — one poster summing up Saturday 5 December 2026.
//
// The poster carries 48 dated stories from stories.json: 3 lead stories,
// 12 illustrated cards and 33 briefs across 9 regions. Every story
// happened or was first reported on 5 December 2026 in some time zone,
// or carries its own UTC timestamp and source on the poster (Friday-night
// developments are labelled Fri). Saturday's leads: Bitcoin crashing
// below $45,000 in the weekend rout, Russian ballistic missiles killing
// 2 in Kyiv on Friday evening, and Iran saying 3 tankers hit mines in
// the Strait of Hormuz.
//
// entry.png is rendered deterministically with Pillow from stories.json:
// the same input always produces the same image, pixel for pixel.
// stories.json is the poster's source of truth for text; this program
// never edits it and never re-renders the image.
//
// This program's job: validate that entry.png is a PNG within the gate
// limits, then copy it byte-for-byte to MAKEFUN_OUTPUT_DIR (default
// /output).
//
// Run: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, 'entry.png');
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const bytes = readFileSync(source);

const isPng =
  bytes.length > 8 &&
  bytes[0] === 0x89 &&
  bytes[1] === 0x50 &&
  bytes[2] === 0x4e &&
  bytes[3] === 0x47;

if (!isPng) {
  throw new Error('entry.png is missing or is not a PNG');
}

// Gate limits: at most 1 MiB and at most 1024x1024 pixels. The width and
// height live in the IHDR chunk right after the 8-byte PNG signature:
// length (4) + "IHDR" (4) + width (4) + height (4), big-endian.
if (bytes.length > 1048576) {
  throw new Error(`entry.png is ${bytes.length} bytes (max 1048576)`);
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width > 1024 || height > 1024) {
  throw new Error(`entry.png is ${width}x${height} pixels (max 1024x1024)`);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, join(outDir, 'entry.png'));
