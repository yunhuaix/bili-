# BiliFetch 1.22.4

- 修正 PyTorch 缓存 wheel 的 PEP 427 文件名，旧缓存原地改名复用，已验证的 3.2GB wheel 不再因文件名非法而重复下载。
- PyPI 镜像先测速再排序，跳过返回 403 的镜像；依赖安装拆分到 68 / 70 / 74 / 78 阶段，进度条继续前进。
- `requirements-runtime.txt` 补充 `pillow`，避免 torchvision 使用 `--no-deps` 安装后缺少依赖。
- 视频超分自动解析随包 `ffmpeg.exe` 并加入 PATH；缺少 `ffprobe.exe` 时改用 OpenCV 读取宽高、帧率和帧数，不再直接崩溃。
- 安装与便携版继续使用同一版本号发布。
