#!/bin/bash

# OpenCode 完全离线版启动脚本 (Linux/Mac)

echo "🚀 启动 OpenCode 完全离线版..."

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

# 创建必要目录
mkdir -p data/web data/postgres ai-models ssl logs

# 拉取本地 AI 模型（第一次需要）
echo "🤖 检查本地 AI 模型..."
if [ ! -f "ai-models/manifests.ollama" ]; then
    echo "📥 首次启动，下载 AI 模型（需要较长时间）..."
    docker run --rm -v "$(pwd)/ai-models:/root/.ollama" ollama/ollama:latest pull llama2
    if [ $? -ne 0 ]; then
        echo "⚠️ AI 模型下载失败，但可以继续使用"
        echo "后续可以手动下载: docker run --rm -v \"$(pwd)/ai-models:/root/.ollama\" ollama/ollama:latest pull llama2"
    fi
fi

# 启动服务
echo "🔨 构建并启动服务..."
docker-compose -f docker-compose.offline.yml up --build -d

# 等待服务启动
echo "⏳ 等待服务启动..."
sleep 30

# 检查服务状态
echo "📊 检查服务状态..."
docker-compose -f docker-compose.offline.yml ps

echo ""
echo "🎉 OpenCode 完全离线版已启动！"
echo ""
echo "📱 访问地址："
echo "   主界面: http://localhost"
echo "   Web应用: http://localhost:3000"
echo "   API接口: http://localhost:3001"
echo "   MinIO控制台: http://localhost:9001 (用户名: minio_user, 密码: minio_password)"
echo "   Ollama API: http://localhost:11434"
echo ""
echo "🔧 常用命令："
echo "   查看日志: docker-compose -f docker-compose.offline.yml logs -f"
echo "   停止服务: ./stop-offline.sh"
echo ""
echo "💡 注意事项："
echo "   1. 首次启动需要下载 AI 模型，可能需要 10-30 分钟"
echo "   2. 所有服务都在内网运行，不依赖外网"
echo "   3. 数据存储在 data 目录下"
echo ""