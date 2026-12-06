## BiliFetch 1.13.8

本次更新继续处理在线更新日志的同步问题。

### 更新日志
- 在线日志和更新清单改用 refs/heads 直链，绕过 GitHub 分支缓存，避免读到旧版本签名日志。
- 继续保留 ghfast、gh-proxy 和 jsDelivr 镜像，多源同时返回时按版本号取最高的一份。
- 网络不可用时沿用本地缓存或内置日志，不显示“同步失败”提示。

### 下载
- 安装版：`BiliFetch-Setup-1.13.8.exe`
- 便携版：`BiliFetch-1.13.8-portable.zip`
- 增量补丁：`BiliFetch-v1.13.8-patch.zip`
- 源码：`BiliFetch-v1.13.8-source.zip`

安装版与便携版为同一版本号，功能一致。
