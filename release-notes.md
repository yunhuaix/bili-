## BiliFetch 1.26.6 · 更新镜像与补丁下载提速

整理更新镜像列表，移除近期持续失灵的代理，补入实测可用的新线路；补丁包按体积使用更轻量的测速采样，减少下载前等待。

### 本次更新

- 移除 ghp.keleyaa.com、gh.chjina.com、cdn.crashmc.com、gh-proxy.com 等持续返回 429、404 或 Content-Range 异常的更新代理。
- 新增 github-proxy.lixxing.top、github.1ms.xx.kg、github.880824.xyz、github.ihnic.com、github.tianrld.top、gh.jjj.gv.uy、cfgh.ikgy.top 等实测可用的下载镜像。
- 检查更新清单新增 gh-proxy.org、github-proxy.lixxing.top、github.1ms.xx.kg 回退源。
- 小于 32MB 的补丁包把筛速采样从 256KB 降到 128KB，深度测速从 5 条线路/2MB 降到 2 条/512KB，下载前少消耗约 6–10MB 探测流量。
- 完整包继续沿用 24 段并发；补丁包仍按实测吞吐分配分段，单段失败自动换源续传。
- 安装版与便携版继续使用同一版本号同步发布。
