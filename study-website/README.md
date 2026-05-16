# 学习进度展示网站

基于 Docusaurus + GitHub Pages 的编译器工程师学习路线网站。

## 功能特性

- ✅ Markdown 支持（完整的 GFM 语法）
- ✅ Drawio 流程图支持
- ✅ 每日学习进度追踪
- ✅ 定时发送进度到微信（Server酱）和邮箱
- ✅ GitHub Actions 自动部署

## 快速开始

### 本地开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm start
```

### 构建生产版本

```bash
npm run build
```

### 部署到 GitHub Pages

```bash
npm run deploy
```

## 项目结构

```
.
├── docs/                    # 学习文档
│   ├── programming/         # 编程语言阶段
│   ├── compiler/           # 编译器理论阶段
│   ├── projects/           # 开源项目阶段
│   └── advanced/           # 专项技能阶段
├── src/
│   ├── components/         # React 组件
│   ├── css/               # 样式文件
│   └── pages/             # 页面组件
├── static/                # 静态资源
├── docusaurus.config.js   # Docusaurus 配置
└── sidebars.js            # 侧边栏配置
```

## 通知配置

### 微信通知 (Server酱)

1. 访问 https://sct.ftqq.com/
2. 注册并获取 SendKey
3. 在 GitHub Secrets 中添加 `SERVERCHAN_KEY`

### 邮箱通知

1. 在 GitHub Secrets 中添加邮件配置
2. 支持 SMTP 或 GitHub Actions 发送

## 自动部署

项目已配置 GitHub Actions，会在以下情况自动部署：
- 推送到 main 分支
- 每日定时执行学习进度统计

## 学习进度

查看完整学习计划：[学习路线](./docs/intro.md)
