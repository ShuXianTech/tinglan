# 听澜 v1.13.20 · 中英双语

## 这一版做了什么

设置面板最上方新增「界面语言」，点一下就能把整个界面切成英文，选择会记住。侧栏、首页、搜索、收藏、播放历史、播放条、播放队列、全屏歌词、桌面歌词小窗、设置页全部条目都在内，连系统报错框、播放失败原因和「该文件夹不能用作下载目录」这类拒绝提示也一起翻了。

运行时才拼出来的句子单独做了规则：`共 12 首` → `12 tracks`，`1.3亿` → `130M`，`3 分钟前` → `3 min ago`，`正在播放（音源 A）：晴天` → `Now playing (Source A): 晴天`，`（音质 无损）` → `(quality Lossless)`。

更新日志正文保留中文原文——114 条历史版本说明逐条翻译没有意义，英文界面在列表上方那行说明里直接写明了这一点。

仓库同时新增 `README.en.md`，两份 README 顶部互链；英文版配的是英文界面截图。

## 下载

- 发布页：https://github.com/ShuXianTech/tinglan/releases/tag/v1.13.20
- 直链：https://github.com/ShuXianTech/tinglan/releases/download/v1.13.20/tinglan-v1.13.20-clean.zip

| 项目 | 值 |
| --- | --- |
| 文件名 | `tinglan-v1.13.20-clean.zip` |
| 大小 | 86.1 MB（90,312,052 字节） |
| SHA-256 | `ccff0234e79e8e2119f1f14e5dd1f6000f91a677afde41497e84b3689c6ec00e` |

```powershell
Get-FileHash .\tinglan-v1.13.20-clean.zip -Algorithm SHA256
```

## 怎么切语言

打开设置（右上角齿轮）→ 最上面「界面语言 / Language」→ 点 English。切完立刻生效，下次打开还是英文；点「中文」随时切回来。没手动选过的机器按系统语言判断：中文系统进中文，其它进英文。

桌面歌词小窗和系统对话框也跟着走：前者由主进程按同一设置传语言，后者读 `data/settings.json` 的 `lang` 字段。

## 升级说明

直接覆盖旧文件夹的 `resources/app` 即可，`data/` 里的收藏、播放记录、设置都不用动。想干净升级就解压新包，把旧包的 `data` 目录整个拷过去。

## 还没做的

- 更新日志正文仍只有中文（见上）。
- 没有代码签名证书，SmartScreen 照样会拦一次，介意先核 SHA-256。
