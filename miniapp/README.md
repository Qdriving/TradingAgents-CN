# TradingAgents-CN 微信小程序（MVP）

这是一个**可直接导入微信开发者工具**的基础小程序工程，用于快速验证 TradingAgents-CN 后端在微信端的可用性。

## 已实现能力

1. 登录：调用 `POST /api/auth/login` 获取 token。
2. 发起分析：调用 `POST /api/analysis/single` 创建任务。
3. 轮询进度：调用 `GET /api/analysis/tasks/{task_id}/status`。
4. 查看结果：调用 `GET /api/analysis/tasks/{task_id}/result` 并展示文本。

## 目录结构

```text
miniapp/
├── app.js
├── app.json
├── app.wxss
├── project.config.json
├── pages/
│   ├── login/
│   ├── analysis/
│   └── result/
└── utils/
    ├── api.js
    └── request.js
```

## 快速开始

1. 启动后端服务（默认 `http://127.0.0.1:8000`）。
2. 打开微信开发者工具，导入 `miniapp/` 目录。
3. 在登录页填写后端地址、用户名、密码。
4. 登录后输入股票代码，提交分析任务。

> 小程序真机访问本地服务时，请将登录页地址改成内网 IP（例如 `http://192.168.1.10:8000`），并确保手机与服务在同一局域网。

## 下一步建议（从 MVP 到生产）

- 接入 WebSocket/SSE 实时推送，替代轮询。
- 增加任务列表、历史报告、收藏股票页。
- 对分析结果进行 Markdown 渲染和图表展示。
- 增加 token 刷新、统一错误码映射、重试机制。
- 接入 CI：自动校验小程序语法、样式和接口契约。
