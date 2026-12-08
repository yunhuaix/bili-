# BiliFetch 1.20.7

- 源码包补齐 `real-esrgan-src`，解压后可直接运行 `npm test`。
- 无 NVIDIA 显卡时自动改用 CPU 版 PyTorch，不再默认下载 3.2GB CUDA 包。
- 模型下载接入镜像、重试、Range 断点续传与并发下载，显示整体进度和速度。
- 安装本地增强环境前检查磁盘空间，空间不足时提前提示。
