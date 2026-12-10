## BiliFetch 1.24.3 · PyTorch 可单独卸载

设置 → 存储的 PyTorch 运行库分类新增卸载按钮：只删除 torch、torchvision、torchaudio 与 CUDA 库及元数据，保留 Python 环境、numpy/opencv 等依赖和模型权重，通常释放 5–7GB；卸载后状态回到运行库未配置，下次配置本地增强时重新安装，安装包缓存可复用。清理动作同步拆到独立模块，避免存储页继续膨胀。
