## BiliFetch 1.23.7 · 渲染层拆分收口

在 1.23.6 的拆分基础上继续收口：账号渲染从 `core` 下沉到 `account` 视图，七个页面统一 `init / show / render / hide` 生命周期，`switchView` 收敛为纯路由；更新中心延迟到初始化阶段创建，入口 `ui/app.js` 降到 217 行。

新增 `test/ui-budgets.json` 行数预算、视图生命周期架构护栏和 `docs/ui-smoke.md` 冒烟清单；导航、解析、下载、设置、账号、更新和本地增强行为保持不变。
