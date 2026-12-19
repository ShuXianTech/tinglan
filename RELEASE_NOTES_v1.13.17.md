# 听澜 v1.13.17

2026-12-19 · Windows 便携版 · 86.1 MB（90,304,844 字节）

## 下载

附件名：`tinglan-v1.13.17-clean.zip`

发布页：https://github.com/ShuXianTech/tinglan/releases/tag/v1.13.17
直链：https://github.com/ShuXianTech/tinglan/releases/download/v1.13.17/tinglan-v1.13.17-clean.zip

SHA-256：`bf124c82ccfb28e9c6a61697be2f254dd278430797644bc5a2252054f414ca6e`

## 变更

- 只有 C 盘的单分区电脑不再被拦在启动前：放在系统盘先弹一次风险提示，选「仍然继续」即以本文件夹 `data` 目录运行，选择会记住。
- 包目录不可写（解压在 `C:\Program Files`、只读盘或被安全软件拦截）时，数据和缓存自动回落到 `%LOCALAPPDATA%\听澜`，不再直接报错退出。
- 修掉报错框里写死的旧文件夹名；窗口图标在缺 png 时按实际存在的文件回落。

## 兼容

- 收藏、历史、设置仍存放在程序目录 `data/`，旧数据直接沿用，无需迁移。
- 音源接口仍由 `data/sources.json` 提供，留空即降级为「未配置音源」。
- 沿用 v1.13.16：Pro 功能对所有人免费开放，授权面板、机器码、激活流程与验签代码整套移除，包内不含私钥或授权文件。
