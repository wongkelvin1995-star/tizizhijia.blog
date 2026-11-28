import fs from 'node:fs';
import path from 'node:path';

const logDir = 'C:/Users/USERR/.gemini/antigravity/brain/cb3b4e4d-d2a7-4d82-b538-21a255bcd666/.system_generated/logs';
const p = fs.existsSync(path.join(logDir, 'transcript_full.jsonl'))
  ? path.join(logDir, 'transcript_full.jsonl')
  : path.join(logDir, 'transcript.jsonl');

const lines = fs.readFileSync(p, 'utf8').split(/\r?\n/).filter(Boolean);
const outDir = path.join(process.cwd(), 'data', 'source-md-v2');
fs.mkdirSync(outDir, { recursive: true });

let count = 0;
for (const l of lines) {
  const obj = JSON.parse(l);
  if (obj.type !== 'USER_INPUT' || !obj.content || !obj.content.includes('schema_version: "2.0"')) continue;
  const parts = obj.content.split(/\n(?=---\s*\nschema_version:\s*"2\.0")/);
  for (const part of parts) {
    const start = part.indexOf('---\nschema_version: "2.0"');
    const start2 = part.indexOf('---\r\nschema_version: "2.0"');
    const idx = start >= 0 ? start : start2;
    if (idx < 0) continue;
    const md = part.slice(idx).trim();
    const mId = md.match(/brand_id:\s*(\S+)/);
    const mOrd = md.match(/editor_order:\s*(\d+)/);
    if (!mId || !mOrd) continue;
    const fname = `${String(mOrd[1]).padStart(2, '0')}_${mId[1]}.md`;
    fs.writeFileSync(path.join(outDir, fname), md + '\n', 'utf8');
    count++;
  }
}
console.log('Extracted V2 MDs:', count);
