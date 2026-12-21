#!/usr/bin/env node
'use strict';
/* 把版本号从 1.13.18 提到 1.13.19：
 *  - src/app.js      更新日志 VERSION_LOG 头部插一条（唯一权威源）
 *  - src/index.html  三处静态兜底
 *  - src/package.json
 */
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const NEW = '1.13.19';
const NEWV = 'v' + NEW;
const DATE = '12-21';

function rw(rel, fn) {
  const p = path.join(ROOT, rel);
  const s = fs.readFileSync(p, 'utf8');
  const n = fn(s);
  if (n === s) { console.log('无改动 ' + rel); return; }
  fs.writeFileSync(p, n);
  console.log('改好 ' + rel);
}

rw('src/app.js', (s) => {
  if (s.includes('["' + NEWV + '"')) return s;
  const anchor = '    const VERSION_LOG = [';
  const i = s.indexOf(anchor);
  if (i < 0) throw new Error('src/app.js 里找不到 const VERSION_LOG = [');
  const eol = s.indexOf('\r\n') >= 0 ? '\r\n' : '\n';
  const line = eol + '        ["' + NEWV + '","' + DATE + '","电脑端：备份导出的版本号也改成从更新日志自动读取，不再写死；补上版本号一致性自检，CI 里八处对不上就红。","Windows"],';
  const at = i + anchor.length;
  return s.slice(0, at) + line + s.slice(at);
});

rw('src/index.html', (s) => s.split('v1.13.18').join(NEWV));
rw('src/package.json', (s) => s.replace(/"version":\s*"1\.13\.18"/, '"version": "' + NEW + '"'));
