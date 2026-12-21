#!/usr/bin/env node
'use strict';
/* 版本号一致性自检
 *
 * 听澜的版本号散落在好几处，v1.13.17 就因为「包里是新的、界面显示旧号」翻过一次车。
 * 这个脚本把每一处都读出来对齐，不一致就 exit 1，让 CI 直接红叉，不靠人记。
 *
 * 校验项：
 *   1. src/app.js 里 VERSION_LOG 首条（唯一权威源）
 *   2. src/index.html 三处静态兜底（主界面版本标 / 更新日志标 / 设置页底部）
 *   3. src/package.json 的 version
 *   4. CHANGELOG.md 顶部最新一条
 *   5. README.md 里的「当前版本」
 *   6. 最新一份 RELEASE_NOTES_v*.md 的文件名
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const problems = [];
const rows = [];

function read(p) {
  return fs.readFileSync(path.join(ROOT, p), 'utf8');
}

function norm(v) {
  return String(v || '').trim().replace(/^版本\s*/, '').replace(/^v/i, '');
}

function add(name, value, file) {
  rows.push({ name, value: norm(value), raw: value, file });
  return norm(value);
}

/* 1. VERSION_LOG 首条 */
let source = '';
{
  const js = read('src/app.js');
  const m = /\[\s*["'](v\d+\.\d+\.\d+)["']\s*,\s*["'][^"']*["']/.exec(js);
  if (!m) problems.push('src/app.js 里找不到 VERSION_LOG 首条形如 ["v1.2.3","12-19","..."]');
  else source = add('app.js · 更新日志首条', m[1], 'src/app.js');
}

/* 2. index.html 三处兜底 */
{
  const html = read('src/index.html');
  const targets = [
    ['主界面版本标', /id="versionBadge"[^>]*>([^<]*)</],
    ['更新日志标', /id="changelogBadge"[^>]*>([^<]*)</],
    ['设置页底部', /id="settingsFooter"[^>]*>([^<]*)</]
  ];
  for (const [name, re] of targets) {
    const m = re.exec(html);
    if (!m) { problems.push('src/index.html 里找不到「' + name + '」节点'); continue; }
    const text = m[1];
    const ver = /v?\d+\.\d+\.\d+/.exec(text);
    if (!ver) { problems.push('src/index.html 的「' + name + '」里没有版本号：' + JSON.stringify(text)); continue; }
    add('index.html · ' + name, ver[0], 'src/index.html');
  }
}

/* 3. package.json */
{
  const v = JSON.parse(read('src/package.json')).version;
  add('package.json', v, 'src/package.json');
}

/* 4. CHANGELOG 顶部 */
{
  const md = read('CHANGELOG.md');
  const m = /^##\s*v?(\d+\.\d+\.\d+)/m.exec(md);
  if (m) add('CHANGELOG 顶部', m[1], 'CHANGELOG.md');
  else problems.push('CHANGELOG.md 顶部找不到「## vX.Y.Z」');
}

/* 5. README 当前版本 */
{
  const md = read('README.md');
  const m = /当前版本[：:]\s*\**\s*v?(\d+\.\d+\.\d+)/.exec(md);
  if (m) add('README 当前版本', m[1], 'README.md');
  else problems.push('README.md 里找不到「当前版本：vX.Y.Z」');
}

/* 6. 最新 RELEASE_NOTES 文件名 */
{
  const files = fs.readdirSync(ROOT).filter((f) => /^RELEASE_NOTES_v\d+\.\d+\.\d+\.md$/.test(f));
  if (files.length) {
    const sorted = files
      .map((f) => ({ f, v: /v(\d+)\.(\d+)\.(\d+)/.exec(f).slice(1).map(Number) }))
      .sort((a, b) => (b.v[0] - a.v[0]) || (b.v[1] - a.v[1]) || (b.v[2] - a.v[2]));
    add('最新 RELEASE_NOTES 文件名', sorted[0].v.join('.'), sorted[0].f);
  }
}

/* 比对 */
console.log('版本号自检 · 权威源 ' + (source ? 'v' + source : '(缺失)'));
console.log('-'.repeat(52));
for (const r of rows) {
  const mark = r.value === source ? '  OK ' : ' FAIL';
  console.log(mark + '  ' + r.name.padEnd(24, ' ') + ' ' + (r.raw || '').toString().trim().slice(0, 40));
}
console.log('-'.repeat(52));

const bad = rows.filter((r) => r.value !== source);
if (bad.length) {
  problems.push('以下位置与更新日志首条 v' + source + ' 不一致：\n' + bad.map((r) => '  · ' + r.name + '（' + r.file + '）当前 ' + (r.raw || '').toString().trim()).join('\n'));
}
if (problems.length) {
  console.error('\n✗ 版本号自检未通过：');
  for (const p of problems) console.error('  ' + p);
  console.error('\n改法：以 src/app.js 的 VERSION_LOG 首条为准，其余各处跟它对齐。');
  process.exit(1);
}
console.log('\n✓ 全部一致：v' + source);
