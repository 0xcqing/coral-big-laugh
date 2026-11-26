import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });

const roast = "3am. My human is debugging a null pointer, mumbling 'this makes perfect sense to everyone but me'. Coffee gone cold. I am the one who put the null there. Good times.";
writeFileSync(join(out, 'entry.txt'), roast, 'utf-8');