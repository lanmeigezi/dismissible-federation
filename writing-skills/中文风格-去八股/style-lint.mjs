#!/usr/bin/env node
// style-lint: 中文去八股体检。用法：node style-lint.mjs <文件…>
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const patterns = JSON.parse(fs.readFileSync(path.join(here, 'patterns.json'), 'utf-8'));
const files = process.argv.slice(2);

if (files.length === 0) {
  console.log('用法: node style-lint.mjs <文件…>');
  process.exit(0);
}

let totalHits = 0;
let cleanFiles = 0;

for (const f of files) {
  if (!fs.existsSync(f)) { console.log('[缺失]', f); continue; }
  const text = fs.readFileSync(f, 'utf-8');
  const lines = text.split(/\r?\n/);
  let hits = 0;
  console.log('════', f, '════');
  for (const p of patterns) {
    const re = new RegExp(p.re, 'g');
    lines.forEach((line, idx) => {
      // 真实语录豁免：含「」的整行不查（逐字引用优先于风格）
      if (p.name === '不是…是…转折' && /[「」]/.test(line)) return;
      let m;
      while ((m = re.exec(line)) !== null) {
        hits++; totalHits++;
        const ctx = line.slice(Math.max(0, m.index - 12), m.index + m[0].length + 12).trim();
        console.log('  [' + p.name + '] 第' + (idx + 1) + '行「…' + ctx + '…」→ ' + p.hint);
      }
    });
  }
  if (hits === 0) { console.log('  通过（无命中）'); cleanFiles++; }
  console.log('  本文件命中 ' + hits + ' 处');
  console.log('');
}

console.log('总计命中 ' + totalHits + ' 处，' + cleanFiles + '/' + files.length + ' 个文件通过。');
process.exit(totalHits > 0 ? 1 : 0);
