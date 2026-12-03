import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { isUtf8 } from 'node:buffer';

const entry = "You answer delivery drivers in seconds and leave friends unread for days because you know who will put up with it.";
const bytes = Buffer.from(entry, 'utf8');
const count = Array.from(entry).length;

if (!isUtf8(bytes) || count < 1 || count > 200 || !entry.trim()) {
  throw new Error('Entry must be nonblank UTF-8 text of 1-200 characters');
}
if (!/^[^.?!\r\n\u0085\u2028\u2029]+\.$/u.test(entry) || /^\s*(?:[-*•]|\d+[.)])/u.test(entry)) {
  throw new Error('Entry must be one sentence with one terminal period and no list or newline');
}

const output = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(output, { recursive: true });
writeFileSync(join(output, 'entry.txt'), bytes);
