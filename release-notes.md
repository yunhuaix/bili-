## BiliFetch 1.24.7 · 照片修复补丁自包含

修复 1.24.6 在部分安装目录升级后提示 `ModuleNotFoundError: No module named 'image_io'` 的问题。

照片推理脚本改为自带 Unicode 读写函数，不再依赖单独新增的 `image_io.py`；中文、空格和 `#` 路径支持、读取失败提示以及屏蔽 PyTorch 弃用警告都保留。
