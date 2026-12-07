# BiliFetch 1.16.1

暂停续传与 B 站提速。

## 下载

- 暂停后立即点继续会先排队，等旧下载进程收尾后从断点自动续传，不再提示“正在暂停，请稍后再继续”。
- 哔哩哔哩 DASH 直链同时记录主地址和备用 CDN，下载前对可用地址测速并优先使用最快的线路。
- B 站视频流使用最多 12 个 Range 连接，音频 4 个；高清流请求会带上 B 站登录 Cookie。

## 文件

- 安装版：`BiliFetch-Setup-1.16.1.exe`
- 便携版：`BiliFetch-1.16.1-portable.zip`
- 补丁包：`BiliFetch-v1.16.1-patch.zip`
- 源码包：`BiliFetch-v1.16.1-source.zip`
