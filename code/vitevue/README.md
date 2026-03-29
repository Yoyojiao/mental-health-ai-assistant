# 心理健康AI助手（Vue 3 + Vite）

一个用于“AI心理健康助手”的前后端管理前台项目（偏简历展示/演示用）。

## 主要功能

1. 前台
1. AI咨询：会话列表、创建会话、SSE 流式回复、展示情绪分析“情绪花园”
1. 情绪日志：今日情绪评分、主要情绪选择、记录触发因素与感想，并提交到后端
1. 知识库：文章列表（分页/分类标签）、文章详情（正文渲染）
1. 登录/注册：基于 Token 的路由鉴权（前台/后台不同入口）

1. 后台（管理）
1. 数据分析：ECharts 统计看板
1. 文章管理：文章新增/编辑、富文本编辑、封面上传、分类与发布/下线/删除
1. 咨询分析：会话列表与详情弹窗
1. 情绪日志管理：列表筛选、详情弹窗、删除

## 技术栈

- Vue 3
- Vue Router 4
- Pinia
- Element Plus
- axios（统一请求封装与 Token 注入）
- `@microsoft/fetch-event-source`（SSE 流式对话）
- echarts（数据看板）
- `@wangeditor/editor-for-vue`（富文本编辑）

## 本地运行

1. 安装依赖

```bash
npm install
```

2. 配置环境变量

复制示例文件：

```bash
copy .env.example .env
```

需要改的主要是：

- `VITE_API_TARGET`：后端服务地址（Vite devServer 会把 `/api` 代理到这里）
- `VITE_FILE_BASE_URL`：文章封面/富文本图片的资源域名

3. 启动开发服务器

```bash
npm run dev
```

## 请求代理说明

项目里所有以 `/api` 开头的请求，会在开发环境通过 Vite 代理到 `VITE_API_TARGET`。

