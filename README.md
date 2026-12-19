# 听澜 TingLan

一个 Windows 便携式音乐播放器。解压即用，不写注册表，收藏 / 历史 / 设置全在程序目录的 `data/` 里，整包拷走就带走全部状态。

**当前版本：v1.13.16**（2026-12-18）

## 下载

安装包已挂到 Release 附件，长期入口如下（不使用临时分享链接）：

- 发布页：https://github.com/ShuXianTech/tinglan/releases/tag/v1.13.16
- 直链：https://github.com/ShuXianTech/tinglan/releases/download/v1.13.16/tinglan-v1.13.16-clean.zip

| 项目 | 值 |
| --- | --- |
| 文件名 | `tinglan-v1.13.16-clean.zip` |
| 大小 | 86.6 MB（90,834,456 字节） |
| SHA-256 | `f5e2457dc845f94b6a3e04a47b1c9a229fd5fdd31ce8c504cda56389235b1e73` |
| 运行时 | Electron，绿色版 |

下载后用下面的命令核对校验值：

```powershell
Get-FileHash .\tinglan-v1.13.16-clean.zip -Algorithm SHA256
```

## 安装

1. 用 7-Zip 或资源管理器解压到任意目录，别在压缩包里直接双击。
2. 用记事本打开程序目录下的 `data/sources.json`，把你的检索 / 音源接口填进 `endpoints`。不填也能打开、能播本地文件，只是搜索会提示「未配置音源」。
3. 双击 `听澜.exe`。首次启动可能弹 SmartScreen（没买代码签名证书），点「更多信息 → 仍要运行」。
4. `F` 进全屏歌词，`Esc` 退出；左上角关闭按钮随时可点。

### 音源配置字段

| 字段 | 用途 |
| --- | --- |
| `endpoints.searchA` | 主检索接口（关键词搜索） |
| `endpoints.searchB` | 备用检索接口 |
| `endpoints.meting` / `metingAlt` | Meting 兼容接口（歌单 / 歌词 / 音源），前者为主 |
| `endpoints.extraA` / `extraB` | 直出音源接口 |
| `endpoints.outer` | 外链模板，用 `{id}` 占位 |
| `endpoints.feeApi` | 会员标记接口，用 `{ids}` 占位，可留空 |
| `servers.a` / `servers.b` / `servers.c` | 接口协议要求的来源标识（Meting 类接口的 `?server=` 值） |
| `labels` | 三个检索位在界面上的显示名（`a` / `b` / `c` / `all`） |

## v1.13.16 改了什么

- 原 Pro 专属功能（3D 环绕、环绕速度调节）全部对所有人免费开放，不再需要授权码。
- 移除设置里的授权面板、机器码显示和激活流程；主进程不再保留授权校验与签名验签代码。

## v1.13.15 改了什么

- 代码、配置、搜索缓存里最后一批第三方来源代号全部换成内部 `a` / `b` / `c`；接口协议要求的 `?server=` 值改由 `data/sources.json` 的 `servers` 段提供。
- 旧收藏、播放记录、续播位置在读取时自动迁移，不用清数据。
- 修掉「来源 B 的备份结果把数组下标当来源」的 bug：第 2 条起 `source` 会写错，导致歌词和音源走错分支。

## v1.13.14 改了什么

- **接口外置**：检索、歌单、歌词、音源、会员标记全部改为从 `data/sources.json` 读取，包里不再出现任何第三方接口地址。文件不存在时自动生成空模板，留空即降级。
- **授权换成签名**：旧版是 HMAC + 明文密钥，任何人打开 `main.js` 就能算出任意机器码的授权码。现在改为 Ed25519 验签，包里只保留公钥，出码需要作者私钥。旧授权码作废。
- **文案中性化**：来源角标、筛选按钮、提示语统一成「音源 A / 音源 B / 音源 C」，显示名可在 `labels` 里改。
- **沿用 1.13.13**：全屏左上角关闭按钮点击区 180×160 → 44×44、深色主题淡色方块去除、控件淡出时按钮常驻可见。

## 兼容性

- Windows 7 SP1 / 8 / 10 / 11，64 位。
- 不需要管理员权限，不写系统目录。
- 没有 macOS / Linux / 手机版；安卓端是另一条线。

## 边界

- 播放器本身不带曲库，搜索结果来自公开接口，能不能听取决于当时接口状态。
- 没有代码签名，所以 SmartScreen 会拦一次；介意就先核 SHA-256。
- 数据不上传，删掉程序目录等于清空。

## 目录

```
src/               应用层源码：适配层、窗口外壳、主题、桌面歌词窗
config/            sources.json 空模板样例
docs/index.html   发布页镜像（跳转到在线发布页）
dist/              打包产物放这里，不进版本库
```

应用层源码已收录到 `src/`；可执行包见上方 Release 附件。

## 声明

个人作品，非商业发行。仓库只放应用层源码与说明，不含 Electron 运行时、音频文件、曲库镜像、接口地址或账号信息；可执行包以 Release 附件为准。仓库源码版权与使用条件见 [LICENSE](LICENSE)；发行包内附带的 Electron / Chromium 遵循其各自开源许可，原文见包内 `LICENSE` 与 `LICENSES.chromium.html`。

程序搜索时会调用若干公开的第三方接口，域名与数据归各自运营方所有；接口失效则搜索结果为空，属预期行为。权利人如需下架某个端点，见 [COMPLIANCE.md](COMPLIANCE.md) 的联系方式，我会在下一版移除。
