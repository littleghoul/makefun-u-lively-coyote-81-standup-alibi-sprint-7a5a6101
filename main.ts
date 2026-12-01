const { mkdirSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) throw new Error('Set MAKEFUN_OUTPUT_DIR to the output directory.');

const excuse = 'I missed standup because I held the elevator for one preschooler and they travel in packs.';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), excuse, 'utf8');
// The one-shot entry has completed all output synchronously.
process.exit(0);
