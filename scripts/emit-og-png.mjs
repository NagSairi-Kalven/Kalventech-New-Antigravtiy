import fs from 'node:fs';
import path from 'node:path';

const b64 = fs.readFileSync(path.resolve('scripts/og-kalventech.png.b64'), 'utf8').trim();
const buf = Buffer.from(b64, 'base64');
fs.mkdirSync(path.resolve('dist/v04'), { recursive: true });
fs.writeFileSync(path.resolve('dist/v04/og-kalventech.png'), buf);
