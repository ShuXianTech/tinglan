#!/usr/bin/env node
'use strict';
/* 一次性：把备份导出里的手写版本号改成走 appVersion()，并补上 appVersion()
 * 只用不含换行的锚点，兼容 LF / CRLF。
 */
const fs = require('fs');
const path = require('path');
const p = path.join(__dirname, '..', 'src', 'app.js');
let s = fs.readFileSync(p, 'utf8');
const eol = s.indexOf('\r\n') >= 0 ? '\r\n' : '\n';
const before = s;

/* 1. 备份导出的 version 字段 */
if (!s.includes('version: appVersion(),')) {
  const m = /version: '1\.13\.\d+',/.exec(s);
  if (!m) throw new Error("app.js 里找不到 version: '1.13.x', 这一行");
  s = s.replace(m[0], 'version: appVersion(),');
  console.log('改好 备份导出版本号: ' + m[0] + ' -> version: appVersion(),');
} else {
  console.log('跳过 备份导出版本号（已经是 appVersion()）');
}

/* 2. 补 appVersion() */
if (!s.includes('function appVersion()')) {
  const lines = s.split(/\r?\n/);
  const i = lines.findIndex((l) => l.includes('function syncVersionLabels()'));
  if (i < 0) throw new Error('app.js 里找不到 function syncVersionLabels()');
  const indent = (lines[i].match(/^\s*/) || [''])[0];
  const block = [
    indent + '// 版本号的唯一来源：更新日志首条（VERSION_LOG[0][0]）。',
    indent + '// 界面三处、备份导出、诊断文本全走这里，改版本只改 VERSION_LOG 一处。',
    indent + 'function appVersion() {',
    indent + "    var first = (typeof VERSION_LOG !== 'undefined' && VERSION_LOG[0]) ? VERSION_LOG[0][0] : '';",
    indent + "    return String(first || '').replace(/^v/, '');",
    indent + '}',
    ''
  ];
  lines.splice(i, 0, ...block);
  s = lines.join(eol);
  console.log('补上 function appVersion() @ 行 ' + (i + 1));
} else {
  console.log('跳过 appVersion()（已存在）');
}

if (s === before) {
  console.log('没有产生改动');
  process.exit(0);
}
fs.writeFileSync(p, s);
console.log('写回 src/app.js');
