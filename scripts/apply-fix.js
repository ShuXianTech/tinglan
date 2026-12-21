#!/usr/bin/env node
'use strict';
/* 一次性修复脚本：把版本号收敛到单一来源
 * 1) src/app.js：备份导出的 version 字段改为 appVersion()（不再手写）
 * 2) .github/workflows/ci.yml：加版本一致性校验，job 改名 checks
 * 3) README.md：开头补一句「能干什么」，新增「30 秒上手」
 * 跑完由 workflow 自行删除。
 */
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const rp = (p) => path.join(ROOT, p);

function rw(p, fn) {
  const s = fs.readFileSync(rp(p), 'utf8');
  const n = fn(s);
  if (n === s) throw new Error('没有产生改动：' + p);
  fs.writeFileSync(rp(p), n);
  console.log('改好 ' + p);
}

/* 1. src/app.js */
rw('src/app.js', (s) => {
  let t = s;
  if (!/version: appVersion\(\),/.test(t)) {
    if (!t.includes("            version: '1.13.17',")) {
      throw new Error("app.js 里找不到备份导出版本号 version: '1.13.17',");
    }
    t = t.replace("            version: '1.13.17',", '            version: appVersion(),');
  }
  if (!t.includes('function appVersion()')) {
    const anchor = '    // 界面上的版本号一律取自更新日志首条，避免页面里写死后与版本脱节\n    function syncVersionLabels() {';
    if (!t.includes(anchor)) throw new Error('app.js 里找不到 syncVersionLabels 锚点');
    const block = [
      '    // 版本号的唯一来源：更新日志首条（VERSION_LOG[0][0]）。',
      '    // 界面三处、备份导出、诊断文本全走这里，改版本只改 VERSION_LOG 一处。',
      '    function appVersion() {',
      "        var first = (typeof VERSION_LOG !== 'undefined' && VERSION_LOG[0]) ? VERSION_LOG[0][0] : '';",
      "        return String(first || '').replace(/^v/, '');",
      '    }',
      '',
      anchor
    ].join('\n');
    t = t.replace(anchor, block);
  }
  return t;
});

/* 2. .github/workflows/ci.yml */
rw('.github/workflows/ci.yml', (s) => {
  let t = s.replace('jobs:\n  syntax-check:', 'jobs:\n  checks:');
  if (!t.includes('check-versions.js')) {
    t = t.replace(/\s*$/, '\n')
      + '      - name: Version consistency (VERSION_LOG is the single source of truth)\n'
      + '        run: node scripts/check-versions.js\n';
  }
  return t;
});

/* 3. README.md */
rw('README.md', (s) => {
  let t = s;
  const oldIntro = '一个 Windows 便携式音乐播放器。解压即用，不写注册表，收藏 / 历史 / 设置全在程序目录的 `data/` 里，整包拷走就带走全部状态。';
  const newIntro = '一个 Windows 便携式音乐播放器：搜索、播放、下载、收藏、播放历史、全屏沉浸歌词、桌面歌词窗、3D 环绕、导入歌单，解压即用。不写注册表，收藏 / 历史 / 设置全在程序目录的 `data/` 里，整包拷走就带走全部状态。';
  if (t.includes(oldIntro)) t = t.replace(oldIntro, newIntro);

  if (!t.includes('## 30 秒上手')) {
    const anchor = '## 下载\n';
    if (!t.includes(anchor)) throw new Error('README 里找不到 ## 下载');
    const quick = [
      '## 30 秒上手',
      '',
      '1. **下**：到 [最新 Release](https://github.com/ShuXianTech/tinglan/releases/latest) 抓 `tinglan-*-clean.zip`（下面有直链）。',
      '2. **解**：解压到 `D:\\听澜\\`，别在压缩包里直接双击。只有 C 盘的机器也能用，首次会问一次，选「仍然继续」。',
      '3. **跑**：双击 `听澜.exe`。没买代码签名，SmartScreen 会拦一次，点「更多信息 → 仍要运行」。',
      '4. **搜**：想搜歌，用记事本打开 `data\\sources.json`，把音源填进 `endpoints`；不填也能打开、能播本地文件，只是搜索会提示「未配置音源」。',
      '',
      '开起来之后：`F` 进全屏歌词，`Esc` 退出，左上角关闭按钮随时可点。收藏、播放记录、续播位置都写在这个文件夹的 `data\\` 里，整个文件夹拷到 U 盘就等于带着全部状态走。',
      '',
      ''
    ].join('\n');
    t = t.replace(anchor, quick + anchor);
  }
  return t;
});

console.log('全部改完');
