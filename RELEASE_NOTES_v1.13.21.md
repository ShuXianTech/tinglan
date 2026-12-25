# 听澜 v1.13.21 · 首启说清音源

## 这一版做了什么

**第一次打开，就把「为什么搜不了歌」讲清楚。** 一个音源端点都没配的时候，启动会弹一次说明框：

- 听澜本身不带音源地址，这是有意为之——它只做播放器外壳，搜索时把关键词发到你自己填的接口；
- 不填也能用：播放本地文件、导入歌单、看歌词都正常；
- 填法：把接口地址写进程序目录下的 `data/sources.json` 里的 `endpoints`，保存后重启。

框里有两个按钮：**「打开配置文件位置」**直接打开 `data/` 目录（`sources.json` 就在里面），**「以后再说」**关掉并记住，配置好之后也不会再弹。说明框中英双语，跟着界面语言走。

<p align="center">
  <img src="https://raw.githubusercontent.com/ShuXianTech/tinglan/main/docs/screenshots/07-sources-guide.jpg" alt="音源首启引导" width="860">
</p>

## 仓库侧的调整

- 源码许可改为标准 **MIT** 全文，`package.json` 同步为 `MIT`，GitHub 能正常识别（之前显示 `NOASSERTION`）；原「随包附带的开源组件」说明并入 `COMPLIANCE.md`，信息没丢。
- 历史发布说明 `v1.13.14` – `v1.13.20` 归档进 `docs/releases/`，仓库根目录只留最新一份。

## 下载

- 发布页：https://github.com/ShuXianTech/tinglan/releases/tag/v1.13.21
- 直链：https://github.com/ShuXianTech/tinglan/releases/download/v1.13.21/tinglan-v1.13.21-clean.zip

| 项目 | 值 |
| --- | --- |
| 文件名 | `tinglan-v1.13.21-clean.zip` |
| 大小 | 85.9 MB（90,025,967 字节） |
| SHA-256 | `86be76a1a56ca9543ae8bbc643755998bcc305e858a665f2a74c41d858585ebc` |

```powershell
Get-FileHash .\tinglan-v1.13.21-clean.zip -Algorithm SHA256
```

## 怎么升级

解压新包，把里面的 `resources\app` 整个替换到旧目录即可；`data\`（收藏、播放记录、设置）不用动，会被原样沿用。也可以直接换成新的整个文件夹，再把旧 `data\` 拷过去。

## 已知限制

- 音源仍需你自行配置，本期没有内置任何接口地址——这是合规设计，不是功能缺失。
- 分发包没有代码签名，SmartScreen 首次运行会拦一次，点「更多信息 → 仍要运行」。
- 本版在 Linux 侧完成了语法检查与界面渲染验证（中英双语弹窗均已出图），**未在 Win7 真机跑过**，装上后如有异常请回报。
