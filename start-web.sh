#!/bin/bash

# OpenCode Web 端内网部署启动脚本

echo "🚀 启动 OpenCode Web 端..."

# 检查 Docker 是否已安装
if ! command -v docker &> /dev/null; then
    echo "❌ Docker 未安装，请先安装 Docker"
    exit 1
fi

# 检查 Docker Compose 是否已安装
if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose 未安装，请先安装 Docker Compose"
    exit 1
fi

# 创建必要的目录
mkdir -p data

# 构建并启动服务
echo "🔨 构建镜像..."
docker-compose -f docker-compose.web.yml up --build -d

# 等待服务启动
echo "⏳ 等待服务启动..."
sleep 10

# 检查服务状态
echo "📊 检查服务状态..."
docker-compose -f docker-compose.web.yml ps

echo ""
echo "🎉 OpenCode Web 端已启动！"
echo "📱 访问地址："
echo "   本地访问: http://localhost:3000"
echo "   局域网访问: http://$(hostname -I | awk '{print $1}'):3000"
echo ""
echo "🛑 停止服务请运行: ./stop-web.sh"