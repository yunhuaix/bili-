<div align="center">

<img src="docs/icon.png" width="96" alt="BiliFetch" />

<h1>BiliFetch</h1>

<p><strong>把视频，干净地留在本地。</strong></p>

<p>Windows 桌面视频下载器 · 哔哩哔哩 / 抖音 / YouTube</p>

<p>
  <a href="https://github.com/yunhuaix/bili-/releases/latest"><img src="https://img.shields.io/github/v/release/yunhuaix/bili-?style=flat-square&color=2ea043&label=release" alt="Release" /></a>
  <img src="https://img.shields.io/badge/platform-Windows%2010%20%7C%2011-0078D4?style=flat-square" alt="Windows 10 / 11" />
  <img src="https://img.shields.io/badge/Electron-45-47848F?style=flat-square&logo=electron&logoColor=white" alt="Electron 45" />
  <img src="https://img.shields.io/badge/yt--dlp-2026.11.23-FF6B6B?style=flat-square" alt="yt-dlp" />
  <img src="https://img.shields.io/badge/license-MIT-97CA00?style=flat-square" alt="MIT License" />
</p>

<p>
  <a href="https://github.com/yunhuaix/bili-/releases/latest"><strong>下载最新版</strong></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/yunhuaix/bili-/releases">版本历史</a>
  &nbsp;·&nbsp;
  <a href="#快速开始">快速开始</a>
  &nbsp;·&nbsp;
  <a href="#常见问题">常见问题</a>
</p>

</div>

---

BiliFetch 是一个原生 Electron 桌面下载器：粘贴链接，解析视频和可用画质，选好保存规格，下载完成后由本地 `ffmpeg` 自动合并成可播放文件。全程在桌面窗口里完成，不跳浏览器，不依赖网页端，也不上传登录态。

![BiliFetch 工作台](docs/home.png)

<p align="center"><sub>工作台：粘贴链接、选择画质、管理下载队列</sub></p>

## 为什么用 BiliFetch

- **一个入口，三个平台。** 哔哩哔哩、抖音、YouTube 链接直接粘贴解析，不用在几个下载器之间来回切换。
- **B 站双模式。** 账号模式使用本机加密登录态，可解析账号权限内的 4K；PiliPala 免登录模式不读取 B 站 Cookie，最高 1080P。
- **画质和格式都能选。** 最佳画质、2160P、1440P、1080P、720P、仅音频 MP3；解析结果里会显示预计大小。
- **合集一次加入队列。** 支持视频 / 合集解析，队列并发 1–4 个任务，可暂停、继续、取消、打开所在位置。
- **下载完自动合并。** 随包附带 `yt-dlp` 和 `ffmpeg`，音视频流在本地合并；mp4 不兼容时自动改存 MKV，不把已经下完的流白白丢掉。
- **更新包也能续传。** 1.7.14 起，软件更新下载支持暂停 / 继续；关闭后重新打开，会从已下载分片继续。
- **更新检查有备用源。** 1.7.15 起，GitHub raw 超时或不可用会自动切换 jsDelivr；两个源都失败时才显示中文提示，不再直接弹 `This operation was aborted`。
- **更新包可选、覆盖更新能重启。** 1.7.16 起，更新卡片可以真正选择完整包或补丁包；覆盖更新改用 WScript 启动隐藏 PowerShell，脚本确认启动后主程序才退出，不会再出现退出后不重启、不替换、版本号不更新。
- **卸载也干净。** 1.7.17 起，设置页新增“卸载 BiliFetch”：弹窗列出会删/不会删的内容，可先把设置与登录态备份到桌面；卸载会清程序文件、`%LOCALAPPDATA%\BiliFetch`、开机自启、卸载登记和快捷方式，不碰下载目录里的视频。
- **卸载可靠性修复。** 1.8.0 起，卸载会清掉更新残留的 `app.asar.bak`；备份失败不再继续删数据，并如实提示；下载目录位于数据目录时保留视频；重复卸载、管理员凭据错位和启动超时误报都已处理。
- **卸载反馈与安全加固。** 1.8.1 起，清理结束后弹窗显示最终结果；备份补上抖音 Chromium 分区并如实说明 zip 未加密；提权脚本改为哈希校验后在内存执行；临时 Cookie 增加启动清扫；TLS 证书错误必须先确认才允许本次不校验证书。
- **下载与队列边界修复。** 1.8.2 起，旧临时文件只清带 B 站 id 且超过 6 小时的文件；抖音直链校验 Content-Length，双流失败先取消再清临时目录；队列满返回明确错误；设置目录先验证再落盘；更新启动标记清理失败直接取消更新。
- **更新链路与启动加固。** 1.8.3 起，补丁包带外部文档；更新资产增加镜像并在直连失败时切换；启动初始化失败仍出窗口并提示；`latest.json` 增加独立 Ed25519 签名；更新日志页说明动态生成。
- **文档、画质与清理收尾。** 1.8.4 起，说明书卸载段与版本同步；配置 `version` 跟随应用版本；画质选择持久化；清理已完成不再动 error 任务并保留 `.keep`；旧 Cookie 迁移移除硬编码开发机路径。
- **1.8.5 自检补漏。** 卸载成功/失败都补最终反馈；备份补上 Chromium `Local State`；临时 Cookie 清扫不再误删活跃实例并立即清理崩溃残留；抖音 206 分段流增加完整性校验。
- **1.8.6 稳定性加固。** 抖音取消主动结算 Promise；yt-dlp/ffmpeg/更新脚本改用进程树终止；合并阶段取消不再误判成功，兜底成片固定写入下载目录；崩溃残留的抖音临时目录可清理；补上更新、卸载和登录态收尾。
- **1.8.7 新图标。** 软件图标换成电视 + 下载箭头的新标识（蓝绿渐变）：exe 文件、窗口、任务栏和 GitHub 介绍页统一；本次只提供完整包，因为旧补丁机制只替换 `app.asar`，改不到 exe 内嵌图标。
- **1.8.8 界面配色与桌面快捷方式。** 设置页新增 6 套预设和任意自定义强调色，按钮、侧栏高亮、进度条、更新日志和背景光晕同步变化；首次启动会询问是否创建桌面快捷方式，设置页也能随时创建或更新。颜色存入本地配置，快捷方式创建只改桌面 `.lnk`，不写注册表。
- **1.8.9 修复 B 站 4K Cookie 解析。** 校正 Netscape cookies.txt 的域名前导点与子域名标记，解决旧登录态触发的 `http.cookiejar` LoadError；错误提示也不再回显 SESSDATA 等令牌。
- **登录态不裸奔。** Cookie 使用 Windows DPAPI（Electron `safeStorage`）加密，不启动本地 HTTP 端口，临时 Cookie 用完即删。

## 不只是下载框

下载目录、并发数、文件命名、B 站解析模式、抖音登录、界面颜色、桌面快捷方式、安全选项和软件更新都在设置页里；常用操作不用翻配置文件。

![BiliFetch 设置页](docs/settings.png)

<p align="center"><sub>设置：下载行为、界面颜色、B 站双模式、抖音账号、安全与数据、软件更新</sub></p>

## 支持平台

| 平台 | 登录方式 | 可用画质 | 说明 |
| --- | --- | --- | --- |
| 哔哩哔哩 | 扫码登录 / 免登录 | 账号模式最高 4K；免登录最高 1080P；支持 MP3 | 4K 取决于账号权限和源视频本身；支持合集 |
| 抖音 | 内置扫码登录 | 未登录最高 720P；登录后读取页面开放的清晰度 | 内置隐藏窗口解析，不读取 Edge / Chrome Cookie |
| YouTube | 不需要登录 | 源站可用的最高画质，最高 4K；支持 MP3 | 由 `yt-dlp` 解析，部分视频需要代理网络 |

> 画质最终由源站、账号权限和视频本身决定。软件只展示实际解析到的清晰度，不会把低清视频“放大”成 4K。

## 快速开始

**系统要求：** Windows 10 / 11 64 位。不需要单独安装 ffmpeg，也不需要管理员权限。

1. 打开 [Releases](https://github.com/yunhuaix/bili-/releases/latest)，下载 `BiliFetch-v1.8.9-win64.zip`。
2. 解压到一个**可写目录**，例如 `D:\BiliFetch`。不要把 `BiliFetch.exe` 单独拖出来，`resources` 文件夹必须和它放在同一层。
3. 双击 `BiliFetch.exe` 启动。首次运行如果 Windows SmartScreen 提示未知发布者，确认文件来源后选择“更多信息 → 仍要运行”；如果没有桌面快捷方式，软件会询问是否创建一个。

> 建议不要解压到 `C:\Program Files`。覆盖更新需要写入安装目录；受保护目录会触发提示，只能改用手动解压。

从源码运行：

```bash
npm install
npm start
```

构建 Windows 便携版：

```bash
npm install
npm run pack:win
```

产物在 `release/BiliFetch-win32-x64/`，`bin/yt-dlp.exe` 和 `bin/ffmpeg.exe` 会作为 `resources/bin` 随包附带。

## 软件更新

设置页“软件更新”会读取仓库里的 `latest.json`：

- 当前版本在补丁支持列表里时，优先下载约 **0.5 MB** 的补丁包；否则下载约 **195 MB** 的完整包。1.8.7 因更换 exe 图标只提供完整包，1.8.8 起恢复补丁更新。
- 下载完成后可直接“覆盖更新并重启”。更新脚本会等主进程退出后替换文件，成功则自动删除旧更新包，失败则保留包并重启旧版本。
- 1.7.14 起支持更新包暂停 / 继续和 HTTP Range 断点续传；下载完成后仍会重新计算 SHA-256，校验失败不会把损坏的包交给覆盖流程。
- 1.7.15 起检查更新使用双源：GitHub raw 最多等 15 秒，失败后自动尝试 jsDelivr 备用源（最多 5 秒）；两个源都失败才返回中文错误，具体原因写入主进程日志。
- 1.7.17 起设置页提供“卸载 BiliFetch”，可勾选备份设置与登录态到桌面；卸载会清程序、数据目录、启动项、卸载登记与快捷方式，下载目录里的视频不动。
- 1.8.0 起卸载修复了 `.bak` 残留、备份失败误删、下载目录被误删、重复触发、管理员凭据错位和启动超时误报；卸载备份失败时会保留软件与数据并显示真实错误。
- 1.8.1 起卸载结束会弹窗显示最终结果；备份包含抖音 Chromium 分区；提权 helper 先校验 SHA-256 再在内存执行；临时 Cookie 增加启动清扫；TLS 证书错误必须确认后才允许本次降级。
- 1.8.2 起旧临时文件只清带 B 站 id 且超过 6 小时的文件；抖音直链校验 Content-Length；队列满明确拒绝；设置目录先验证再落盘；更新启动标记清理失败直接取消。
- 1.8.3 起补丁包带 README/使用说明；更新资产增加镜像并在直连失败时切换；启动初始化失败仍出窗口；latest.json 增加独立 Ed25519 签名；更新日志页说明动态生成。
- 1.8.4 起说明书卸载段与版本同步；配置 version 跟随应用版本；画质选择持久化；清理已完成保留 error 任务与 .keep；旧 Cookie 迁移移除硬编码开发机路径。
- 1.8.8 起设置页可自定义全局强调色；首次启动询问是否创建桌面快捷方式，配置写入 `%LOCALAPPDATA%\BiliFetch\config.json`，不写注册表。
- 1.7.16 起更新卡片提供“补丁包 / 完整包”选择；覆盖更新由 wscript.exe 启动隐藏 PowerShell，脚本写出 apply-started.json 后主程序才退出。脚本启动失败时软件保持运行并显示中文错误，不再静默退出。

**升级提示**

- **1.8.8 → 1.8.9：** 可直接下载约 0.5 MB 补丁包覆盖更新并重启；Cookie 修复在 `app.asar` 内。
- **1.8.7 → 1.8.8：** 可直接下载约 0.5 MB 补丁包覆盖更新并重启；主题和快捷方式逻辑都在 `app.asar` 内。
- **1.8.6 → 1.8.7：** 图标写在 exe 里，补丁改不到，请下载约 195 MB 完整包覆盖一次；1.8.7 起后续版本恢复补丁更新。
- **1.8.3 → 1.8.4：** 可直接下载约 0.5 MB 补丁包覆盖更新并重启。
- **1.8.5 → 1.8.6：** 可直接下载约 0.5 MB 补丁包覆盖更新并重启。
- **1.8.2 → 1.8.3：** 可直接下载约 0.5 MB 补丁包覆盖更新并重启。
- **1.8.1 → 1.8.2：** 可直接下载约 0.5 MB 补丁包覆盖更新并重启。
- **1.8.0 → 1.8.1：** 可直接下载约 0.5 MB 补丁包覆盖更新并重启。
- **1.7.17 及更早：** 建议下载 `BiliFetch-v1.8.9-win64.zip` 完整包手动覆盖一次；1.7.14 / 1.7.15 的旧更新器存在启动缺陷，尤其不要依赖旧版自动更新。
- **1.7.13 及更早：** 使用完整包。1.7.12 第一次进入自动覆盖版本前，仍需手动替换一次 `resources/app.asar`。

## 安全与隐私

- 登录态不再以明文 `cookies.txt` 放在软件目录，而是加密存到 `%LOCALAPPDATA%\BiliFetch\secrets\cookies.dat`。
- 界面与后端通过 Electron IPC 通信，不启动本地 HTTP 端口，避免其他程序访问 `127.0.0.1` 接口。
- 传给 `yt-dlp` 的 Cookie 只写临时目录，任务结束立即删除；日志和错误信息会过滤 `SESSDATA`、`bili_jct`、`ttwid` 等敏感字段。
- 抖音使用内置隐藏页面解析，不读取 Edge / Chrome Cookie，也不打开可见浏览器窗口。
- 下载文件只保存在本机，不经过中转服务器。

`safeStorage` / DPAPI 能防止复制 `cookies.dat` 后直接复用登录态，也能避免误传明文 Cookie；它不能防止同一 Windows 用户权限下的恶意程序读取内存。公共电脑建议开启“退出程序时清除 B 站登录态”，并且只在自己的电脑上扫码。

## 数据位置与卸载

| 内容 | 位置 |
| --- | --- |
| 配置与登录态 | `%LOCALAPPDATA%\BiliFetch` |
| 加密 Cookie | `%LOCALAPPDATA%\BiliFetch\secrets\cookies.dat` |
| 默认下载目录 | `%USERPROFILE%\Downloads\Bili下载`（可在设置中修改） |

BiliFetch 是绿色版，没有安装器和系统服务。退出软件后删除整个 `%LOCALAPPDATA%\BiliFetch` 目录即可完成数据清理；已经下载的视频不会被删除。

## 项目结构

```text
src/main.js          Electron 主进程、窗口、IPC
src/preload.js       受限 bridge
src/store.js         配置、加密 Cookie 存储、迁移
src/bili.js          B 站二维码登录与账号状态
src/ytdlp.js         yt-dlp 解析、下载、进度
src/downloader.js    队列与并发
src/updater.js       更新检查、补丁下载、断点续传
ui/                  界面
bin/                 Windows 版 yt-dlp / ffmpeg
assets/              图标
test/                后端与更新下载测试
```

## 技术栈

- Electron 45
- 原生 Node.js 后端，无 Express、无本地 HTTP 服务
- yt-dlp 2026.11.23（Windows 版）
- ffmpeg 4.1（Windows 版）
- qrcode

## 常见问题

<details>
<summary><strong>为什么 B 站只有 1080P，没有 4K？</strong></summary>

4K 需要同时满足：源视频本身有 4K 流、当前账号有对应权限（通常是大会员），并且使用的是“账号模式”。免登录模式只读取公开清晰度，最高 1080P。
</details>

<details>
<summary><strong>抖音第一次解析为什么要等几秒？</strong></summary>

抖音解析会在后台打开一个隐藏页面，读取页面自身的播放流，首次加载约 3–10 秒属于正常。它不会读取 Edge / Chrome Cookie，也不需要关闭浏览器。
</details>

<details>
<summary><strong>下载完成后为什么是 MKV？</strong></summary>

部分视频是 H.264 视频 + Opus 音频，直接封装进 MP4 会失败。BiliFetch 会优先 mp4，编码不兼容时自动改用 MKV；已经下载的音视频不会因为容器问题被丢掉。
</details>

<details>
<summary><strong>更新下载到一半关了软件，进度还在吗？</strong></summary>

1.7.14 及之后会把未完成分片和 `.part.json` 保留在更新目录。重新打开软件，再点“下载更新”或“继续下载”即可从断点续传；如果远端文件已经变化，会自动丢弃旧分片并重新下载。
</details>

## 免责声明

BiliFetch 仅用于下载你有权保存的视频，例如自己的内容、已获授权的素材，或平台允许离线保存的内容。请遵守所在地区法律和各平台服务条款，不要将下载内容用于侵权传播或商业盗用。

---

<p align="center"><sub>BiliFetch · Secure Edition · v1.8.9</sub></p>
