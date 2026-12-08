import { build } from 'esbuild';

const banner = `/*
 * Water Sort — WeChat mini-game port
 * Based on the GPL-3.0 Flutter project "water-sort" by sidhant947.
 * This file is generated from src/ by "npm run build". Do not edit by hand.
 * License: GPL-3.0-or-later. See LICENSE.
 */`;

await build({
  entryPoints: ['src/bootstrap/main.ts'],
  bundle: true,
  outfile: 'game.js',
  format: 'iife',
  target: 'es2017',
  platform: 'neutral',
  minify: false,
  sourcemap: false,
  legalComments: 'none',
  banner: { js: banner },
  logLevel: 'info',
});
