# BiliFetch 1.22.3

- 运行环境配置到 torchvision 时改为三源分段直连下载兼容包，校验大小和 SHA-256 后本地安装。
- pip 超时降到 45 秒、重试限制为 2 次，避免镜像连接卡住时长时间停在 48%。
- 安装过程写入 `%LOCALAPPDATA%\BiliFetch\logs\runtime-setup.log`，下次卡住可直接查看阶段和报错。
- 安装器与便携版继续使用同一版本号发布。
