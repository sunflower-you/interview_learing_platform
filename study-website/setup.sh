#!/bin/bash

# GPU编译器学习网站 - 快速安装脚本

echo "🚀 开始安装GPU编译器学习网站..."

# 检查Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js 未安装，请先安装 Node.js 18+"
    echo "   访问: https://nodejs.org/"
    exit 1
fi

# 检查npm
if ! command -v npm &> /dev/null; then
    echo "❌ npm 未安装"
    exit 1
fi

echo "✅ Node.js 版本: $(node --version)"
echo "✅ npm 版本: $(npm --version)"

# 安装依赖
echo "📦 安装项目依赖..."
npm install

echo ""
echo "✅ 安装完成！"
echo ""
echo "📝 接下来："
echo "   1. 配置 GitHub Secrets："
echo "      - SERVERCHAN_KEY: Server酱的SendKey"
echo "      - EMAIL_TO: 接收邮件的邮箱"
echo ""
echo "   2. 启动开发服务器："
echo "      npm start"
echo ""
echo "   3. 构建并部署："
echo "      npm run build"
echo "      npm run deploy"
echo ""
