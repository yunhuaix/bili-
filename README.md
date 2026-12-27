<div align="center">

<img src="docs/icon.png" width="96" alt="BiliFetch" />

<h1>BiliFetch</h1>

<p><strong>把视频，干净地留在本地。</strong></p>

<p>Windows 桌面下载与本地增强工具 · 哔哩哔哩 / 抖音 / YouTube</p>

<p>
  <a href="https://github.com/yunhuaix/bili-/releases/latest"><img src="https://img.shields.io/github/v/release/yunhuaix/bili-?style=flat-square&color=2ea043&label=release" alt="Release" /></a>
  <img src="https://img.shields.io/badge/platform-Windows%2010%20%7C%2011-0078D4?style=flat-square" alt="Windows 10 / 11" />
  <img src="https://img.shields.io/badge/Electron-45-47848F?style=flat-square&logo=electron&logoColor=white" alt="Electron 45" />
  <img src="https://img.shields.io/badge/ffmpeg-8.1-3f8c3f?style=flat-square" alt="ffmpeg 8.1" />
  <img src="https://img.shields.io/badge/yt--dlp-2026.12.06-FF6B6B?style=flat-square" alt="yt-dlp" />
  <img src="https://img.shields.io/badge/UI%20languages-7-6f42c1?style=flat-square" alt="7 UI languages" />
  <img src="https://img.shields.io/badge/license-MIT-97CA00?style=flat-square" alt="MIT License" />
</p>

<p>
  <a href="https://github.com/yunhuaix/bili-/releases/latest"><strong>下载最新版</strong></a>
  &nbsp;·&nbsp;
  <a href="#功能总览">功能总览</a>
  &nbsp;·&nbsp;
  <a href="#快速开始">快速开始</a>
  &nbsp;·&nbsp;
  <a href="https://github.com/yunhuaix/bili-/releases">版本历史</a>
  &nbsp;·&nbsp;
  <a href="#常见问题">常见问题</a>
</p>

</div>

---

BiliFetch 是一个原生 Electron 桌面工具：粘贴链接解析视频和可用画质，下载完成后由本地 `ffmpeg` 自动合并成可播放文件；也可以保存音频、无声视频、字幕和弹幕。除下载外，还内置手机取件、下载统计、超清图片、视频超清和照片修复，全程在桌面窗口内完成。

![BiliFetch 工作台](docs/home.png)

<p align="center"><sub>工作台：批量粘贴链接、选择画质与下载内容、管理下载队列</sub></p>

## 功能总览

### 下载与解析

- **一个入口，三个平台**：哔哩哔哩、抖音、YouTube 链接直接粘贴解析；也支持拖入链接文本、`Ctrl+Shift+V` 从剪贴板解析，以及一次粘贴最多 20 个链接批量解析。
- **B 站双模式**：账号模式使用本机加密登录态，可读取账号权限内的 4K；PiliPala 免登录模式不读取 B 站 Cookie，最高 1080P。支持扫码登录和合集解析。
- **画质与内容可选**：画质、仅音频、仅视频等选择会自动保存；B 站支持字幕（SRT / ASS）和弹幕（XML / ASS），还能把弹幕烧录进视频。
- **合集与图集**：合集支持单集勾选、全选、按起止集数选择和翻页保留选择；抖音图集支持网格预览、勾选下载，并保留原图序号和动态图片。
- **解析前预览与查重**：解析结果和合集支持逐集预览；加入队列前按标题与时长或大小查重，重复时可选择继续下载。
- **本地合并**：随包附带 `yt-dlp` 和 `ffmpeg`，音视频流在本地合并；MP4 容器不兼容时自动改存 MKV，不丢掉已经下完的流。

### 弹幕与字幕

- **外挂字幕与弹幕**：B 站单视频可选下载 SRT / ASS 字幕和 XML 弹幕；弹幕还可导出为与视频同名的 `.danmaku.ass`，供 PotPlayer、VLC、mpv 等播放器加载。
- **弹幕烧录进视频**：滚动、顶部和底部弹幕可直接压入画面，采用微软雅黑粗体和原始字号等比缩放；密集弹幕自动按轨道限流，避免叠字。
- **显卡加速**：烧录保留源视频编码类型，H.264 / HEVC / AV1 分别接入 NVENC，长视频按帧精确分段并行处理，再无损拼接；检测不到显卡编码时自动回退 CPU 编码。

### 下载体验

- **队列管理**：并发 1–4 个任务，支持搜索、排序、置顶、拖拽调整顺序、全部暂停 / 继续、单条删除和清理失败记录；队列会跨重启恢复未完成任务。
- **稳定与提速**：B 站、抖音、YouTube 和更新包下载共用多连接传输层，支持断点续传、自动重试、慢速线路切换、下载前磁盘空间预检和 Windows 路径长度处理。
- **自动化**：支持下载完成后按 UP 主、合集或日期自动归档，文件名模板变量，应用级 HTTP / HTTPS / SOCKS5 代理，全局限速（KB/s 或 MB/s）和定时开始下载。
- **完成提醒**：任务栏与托盘显示总进度；下载完成可发系统通知和提示音，本轮全部成功后支持倒计时关机或休眠。
- **后台运行**：可设置关闭主窗口时最小化到托盘，下载继续；托盘菜单可恢复窗口、暂停 / 继续任务或退出。关闭时若还有未完成任务会先确认。

### 手机取件与下载统计

- **手机取件**：电脑和手机连同一个 Wi-Fi 后，打开“手机取件”页即按需启动局域网取件服务并生成二维码，扫码即可在手机浏览器查看并下载电脑上已完成的视频和图集。
- **局域网内有效**：服务只展示已完成的下载，链接带一次性取件码，离开局域网不可用；页面提供电脑地址选择和连接检查，可一键放行防火墙；关闭软件或停止服务后链接立即失效。

### 下载统计

- 按今日、本周和全部查看下载完成量、成功率与平均速度，并保留最近的完成、失败和取消记录；最近记录支持单条删除或一键清空，不影响累计统计和已下载文件。

### 本地增强

- **超清图片**：基于 Upscayl 引擎，支持 2K / 4K / 8K、自动或手动模型、双重增强、前后对比和预计时间；引擎与模型按需下载，可独立卸载。
- **视频超清与照片修复**：基于 Real-ESRGAN，支持模型管理、独立队列、输出目录、预计剩余时间和前后对比；首次使用按需配置共享的 Python / PyTorch 运行环境，支持 GPU 与 CPU。
- **省心清理**：本地增强运行环境、模型和 PyTorch 可分别卸载；设置页提供硬盘占用明细，说明软件本体、运行环境、模型和缓存分别占用了多少。

### 界面与多语言

- 支持跟随系统、浅色和深色主题，6 套预设强调色与任意自定义颜色；设置自动保存，确认弹窗、侧栏、卡片和更新页统一风格。
- 界面提供 7 种语言：简体中文、繁體中文、English、Русский、Français、日本語、한국어。
- 支持精简模式，可独立隐藏超清图片、视频超清、照片修复、手机取件和下载统计入口；任务进度只前进不回退，界面进程崩溃可自动恢复。

### 安全与更新

- 登录态使用 Windows DPAPI（Electron `safeStorage`）加密保存；主界面与后端通过 IPC 通信，手机取件之外不常驻本地 HTTP 端口。
- 更新清单与更新日志使用 Ed25519 签名校验；更新包支持多镜像测速、4MB 共享分块队列、末段 512KB 细分块、断点续传和 SHA-256 校验。
- 增量补丁按上一版本文件差异生成，普通小版本只下载变化资源（通常约几 MB）；跨较旧版本自动回退完整包。安装版与便携版始终同版本号同步发布。

![BiliFetch 设置页](docs/settings.png)

<p align="center"><sub>设置：系统、存储、界面、语言、账号与关于</sub></p>

## 支持平台

| 平台 | 登录方式 | 可用画质 | 说明 |
| --- | --- | --- | --- |
| 哔哩哔哩 | 扫码登录 / 免登录 | 账号模式最高 4K；免登录最高 1080P；支持 MP3 | 4K 取决于账号权限和源视频本身；支持合集、字幕、弹幕与弹幕烧录 |
| 抖音 | 内置扫码登录 | 未登录最高 720P；登录后读取页面开放的清晰度 | 内置隐藏窗口解析，不读取 Edge / Chrome Cookie；支持图集与动态图片 |
| YouTube | 不需要登录；需要时可导入 Cookie | 源站可用的最高画质，最高 4K；支持 MP3 | 由 `yt-dlp` 解析，部分视频需要代理网络 |

> 画质最终由源站、账号权限和视频本身决定。软件只展示实际解析到的清晰度，不会把低清视频“放大”成 4K。

## 快速开始

**系统要求：** Windows 10 / 11 64 位。音视频合并所需的 ffmpeg 已随包附带，不需要单独安装。

1. 打开 [Releases](https://github.com/yunhuaix/bili-/releases/latest)，下载 `BiliFetch-Setup-<版本>.exe`（推荐，当前用户安装，不需要管理员权限）或 `BiliFetch-<版本>-portable.zip`（便携版）。
2. 安装版按向导安装到 `%LOCALAPPDATA%\Programs\BiliFetch`；便携版解压到可写目录（例如 `D:\BiliFetch`），不要把 `BiliFetch.exe` 单独拖出来，`resources` 文件夹要和它放在同一层。
3. 启动 BiliFetch，粘贴链接解析即可。首次运行如果 Windows SmartScreen 提示未知发布者，确认文件来源后选择“更多信息 → 仍要运行”。

> 便携版目录下带有 `portable.flag` 时，配置、登录态和任务记录会保存到程序目录的 `data`，换电脑或换目录后配置跟着走；安装版使用 `%LOCALAPPDATA%\BiliFetch`。

从源码运行：

```bash
npm install
npm start
```

构建 Windows 发布资产：

```bash
npm run pack:win      # 便携版目录 release/BiliFetch-win32-x64
npm run pack:release  # win64 / 便携版 / 增量补丁 / 源码包，输出到 artifacts/v<版本>/
npm test              # 完整回归测试
```

## 软件更新

在“软件更新”页检查更新，启动时也会自动检查；有可用版本时显示补丁包或完整包：

- 最近两个版本优先下载按文件差异生成的增量补丁，只包含 `resources/app.asar` 和变化资源，通常约几 MB；更早版本自动下载完整包（约 250MB）。
- 更新下载支持多镜像并发、慢线路自动换源、暂停 / 继续和跨重启续传；下载完成后会校验 SHA-256，校验失败不会执行覆盖。
- 下载完成后可选择“覆盖更新并重启”：程序退出并替换安装文件，成功后删除旧更新包；失败时保留安装包方便手动重试。
- 更新清单 `latest.json` 和仓库中的 `changelog.json` 均带 Ed25519 签名，客户端验证通过后才会使用。

## 安全与隐私

- 登录态加密保存到配置目录的 `secrets/cookies.dat`，使用 Windows DPAPI（Electron `safeStorage`），Cookie 不会明文落盘。
- 主界面和后台通过 Electron IPC 通信；除按需开启的手机取件局域网文件服务外，不常驻本地 HTTP 端口。
- 手机取件服务只提供已完成下载文件，链接带一次性取件码，停止服务或退出软件后立即失效；请只在可信的同一局域网内使用，不要转发取件链接。
- 传给 `yt-dlp` 的 Cookie 只写临时目录，任务结束立即删除；日志和错误信息会过滤 `SESSDATA`、`bili_jct`、`ttwid` 等敏感字段。
- 抖音使用内置隐藏页面解析，不读取 Edge / Chrome Cookie，也不打开可见浏览器窗口。
- 下载文件只保存在本机，不经过中转服务器。

`safeStorage` / DPAPI 能防止复制 `cookies.dat` 后直接复用登录态，也能避免误传明文 Cookie；它不能防止同一 Windows 用户权限下的恶意程序读取内存。公共电脑建议开启“退出程序时清除 B 站登录态”，并且只在自己的电脑上扫码。

## 数据位置与卸载

| 内容 | 安装版 | 便携版 |
| --- | --- | --- |
| 程序目录 | `%LOCALAPPDATA%\Programs\BiliFetch` | 解压目录 |
| 配置与登录态 | `%LOCALAPPDATA%\BiliFetch` | `程序目录\data`（存在 `portable.flag`） |
| 默认下载目录 | `%USERPROFILE%\Downloads\Bili下载` | 同左，可在设置中修改 |
| 本地增强运行环境 / 模型 | `%LOCALAPPDATA%\BiliFetch` 内按需保存 | `程序目录\data` 内按需保存 |

卸载入口在 **设置 → 存储 → 卸载 BiliFetch**，也可以用 Windows“应用和功能”。卸载前可选择把设置与登录态备份到桌面；卸载会清理程序文件、登录态、设置、启动项、快捷方式及本地增强模型，但不会删除下载目录里的视频。已经下载的安装包和输出文件也不会被清理。

## 项目结构

```text
src/                 Electron 主进程、下载解析、更新、手机取件与本地增强调度
ui/                  模块化主界面、设置视图、确认弹窗与多语言
ui/views/            工作台、设置、手机取件、下载统计、更新日志与工具页
ui/tools/            独立工具窗口入口
bin/                 Windows 版 yt-dlp / ffmpeg 与 yt-dlp 插件
real-esrgan-src/     本地增强后端源码种子
scripts/             构建打包、增量补丁规划与更新镜像检查
test/                后端、界面与发布链路回归测试
assets/ docs/        图标与界面截图
```

## 技术栈

- Electron 45 + 原生 Node.js 后端，主界面与后端通过 IPC 通信
- yt-dlp 2026.12.06（Windows 版）
- ffmpeg 8.1（Windows 版）+ NVENC 硬件编码
- Python / PyTorch / Real-ESRGAN（视频超清、照片修复按需环境）
- Upscayl NCNN（超清图片按需组件）
- qrcode

## 常见问题

<details>
<summary><strong>为什么 B 站只有 1080P，没有 4K？</strong></summary>

4K 需要同时满足：源视频本身有 4K 流、当前账号有对应权限（通常是大会员），并且使用的是“账号模式”。免登录模式只读取公开清晰度，最高 1080P。
</details>

<details>
<summary><strong>弹幕烧录需要独立显卡吗？</strong></summary>

支持 NVENC 的显卡会自动使用硬件编码；检测不到可用显卡编码时会自动回退 CPU 编码，仍可完成烧录，只是速度较慢。弹幕烧录或转码失败时也会自动回退为普通合并并提示。
</details>

<details>
<summary><strong>手机取件打不开怎么办？</strong></summary>

先确认手机和电脑连接同一个 Wi-Fi，再在“手机取件”页查看电脑地址并展开“连接不上？查看网络状态”。如果 Windows 防火墙拦截，可以点“立即放行”或按页面提示允许 BiliFetch 的局域网访问；也可以手动切换电脑地址，避开虚拟网卡。
</details>

<details>
<summary><strong>抖音第一次解析为什么要等几秒？</strong></summary>

抖音解析会在后台打开一个隐藏页面，读取页面自身的播放流，首次加载约 3–10 秒属于正常。它不会读取 Edge / Chrome Cookie，也不需要关闭浏览器；后续解析会复用预热页面。
</details>

<details>
<summary><strong>下载完成后为什么是 MKV？</strong></summary>

部分视频是 H.264 视频 + Opus 音频，直接封装进 MP4 会失败。BiliFetch 会优先 MP4，编码不兼容时自动改用 MKV；已经下载的音视频不会因为容器问题被丢掉。
</details>

<details>
<summary><strong>更新下载到一半关了软件，进度还在吗？</strong></summary>

会保留未完成分片和记录，重新打开软件后再点“下载更新”或“继续下载”即可从断点续传；如果远端文件已经变化，会自动丢弃旧分片并重新下载。
</details>

## 免责声明

BiliFetch 仅用于下载你有权保存的视频，例如自己的内容、已获授权的素材，或平台允许离线保存的内容。请遵守所在地区法律和各平台服务条款，不要将下载内容用于侵权传播或商业盗用。

---

<p align="center"><sub>BiliFetch · v1.34.3</sub></p>