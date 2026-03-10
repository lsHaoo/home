#!/bin/bash

# OpenCode Web 端停止脚本

echo "🛑 停止 OpenCode Web 端..."

# 停止并删除容器
docker-compose -f docker-compose.web.yml down -v

echo "✅ 服务已停止"