# BiliFetch 1.21.9

- PyTorch wheel 缓存从程序目录迁到 `%LOCALAPPDATA%\BiliFetch\torch-cache`，升级或换便携版目录后仍能复用已有分片。
- 旧版 `.runtime-cache` 里的 `0.part`～`11.part` 前缀会在首次配置时自动迁移到新缓存，继续下载，不清空。
- 补丁更新后，app.asar 内置后端种子会按版本刷新 `setup_windows.ps1` 和下载器，patch 更新也能拿到后端修复。
