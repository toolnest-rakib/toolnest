#!/usr/bin/env node
/**
 * Regenerates public/og-default.png (1200×630) from public/og-default.svg.
 * Uses `sharp`, which is present in node_modules as part of Astro's image
 * tooling. If a future dependency cleanup removes it, run:
 *   npm i -D sharp
 * Usage: node scripts/build-og.mjs
 */
import sharp from 'sharp';
import { readFileSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const svg = readFileSync(join(root, 'public/og-default.svg'));
const out = join(root, 'public/og-default.png');
await sharp(svg, { density: 144 }).resize(1200, 630).png().toFile(out);
const meta = await sharp(out).metadata();
console.log(`og-default.png: ${meta.width}x${meta.height}, ${statSync(out).size} bytes`);
