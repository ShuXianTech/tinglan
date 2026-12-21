#!/usr/bin/env node
'use strict';
/* 1.13.19 的文档与发布说明。 */
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const NEW = '1.13.19';
const SIZE = '90,295,967';
const SHA = '0b38fb6e54e33263ca2706294d0cde3a179a3bfb1b24538e0941740a3f4fb89a';

function rw(rel, fn) {
  const p = path.join(ROOT, rel);
  const s = fs.readFileSync(p, 'utf8');
  const n = fn(s);
  if (n === s) { console.log('无改动 ' + rel); return; }
  fs.writeFileSync(p, n);
  console.log('改好 ' + rel);
}

rw('CHANGELOG.md', (s) => {
  if (s.includes('## v' + NEW)) return s;
  const anchor = '## v1.13.18 · 2026-12-19';
  if (!s.includes(anchor)) throw new Error('CHANGELOG 里找不到 v1.13.18 段');
  const block = [
    '## v' + NEW + ' · 2026-12-21', '',
    '- 备份导出的 JSON 里那个版本号不再写死（原来停在 `1.13.17`），跟界面一起从更新日志首条读取。',
    '- 新增版本号一致性自检 `scripts/check-versions.js` 并纳入 CI：更新日志首条、界面三处兜底、`package.json`、CHANGELOG、README、最新发布说明文件名，八处对不上就让构建失败。',
    '- README 开头改成能力清单，新增「30 秒上手」。', '', ''
  ].join('\n');
  return s.replace(anchor, block + anchor);
});

rw('README.md', (s) => {
  let t = s;
  t = t.replace('**当前版本：v1.13.18**（2026-12-19）', '**当前版本：v' + NEW + '**（2026-12-21）');
  t = t.split('releases/tag/v1.13.18').join('releases/tag/v' + NEW);
  t = t.split('releases/download/v1.13.18/tinglan-v1.13.18-clean.zip').join('releases/download/v' + NEW + '/tinglan-v' + NEW + '-clean.zip');
  t = t.split('`tinglan-v1.13.18-clean.zip`').join('`tinglan-v' + NEW + '-clean.zip`');
  t = t.replace('86.1 MB（90,304,001 字节）', '86.1 MB（' + SIZE + ' 字节）');
  t = t.replace('71fc50180d3c992a77fda9ad94a90c438c439e51291a0808299c648652697382', SHA);
  t = t.split('.\\tinglan-v1.13.18-clean.zip').join('.\\tinglan-v' + NEW + '-clean.zip');
  if (!t.includes('## v' + NEW + ' 改了什么')) {
    const anchor = '## v1.13.18 改了什么';
    if (!t.includes(anchor)) throw new Error('README 里找不到 v1.13.18 段');
    const block = [
      '## v' + NEW + ' 改了什么', '',
      '- 备份导出的 JSON 里版本号不再写死，跟界面一起从更新日志首条读取（之前停在 v1.13.17）。',
      '- 新增版本号一致性自检，纳入 CI，八处对不上就让构建失败。', '', ''
    ].join('\n');
    t = t.replace(anchor, block + anchor);
  }
  return t;
});

const rn = path.join(ROOT, 'RELEASE_NOTES_v' + NEW + '.md');
if (!fs.existsSync(rn)) {
  fs.writeFileSync(rn, [
    '# 听澜 v' + NEW, '', '发布：2026-12-21', '', '## 下载', '',
    '- 文件：`tinglan-v' + NEW + '-clean.zip`',
    '- 大小：' + SIZE + ' 字节',
    '- SHA-256：`' + SHA + '`', '', '## 这一版改了什么', '',
    '- 备份导出的 JSON 里版本号不再写死，跟界面一起从更新日志首条读取。',
    '- 新增版本号一致性自检 `scripts/check-versions.js`，纳入 CI。',
    '- README 开头改成能力清单，新增「30 秒上手」。', '', '## 升级', '',
    '解压覆盖到原目录即可，`data/` 不要动——收藏、播放记录、设置都在里面。', ''
  ].join('\n'));
  console.log('新建 RELEASE_NOTES_v' + NEW + '.md');
}
