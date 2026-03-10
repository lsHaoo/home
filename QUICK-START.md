# OpenCode 内网访问 - 快速入门

## 🚀 最快启动（推荐给新手）

### Windows 用户：
```bat
# 双击运行或命令行执行
start-offline.bat
```

### Linux/Mac 用户：
```bash
chmod +x start-offline.sh
./start-offline.sh
```

### 简化版本（更快启动）：
```bat
# Windows
docker-compose -f docker-compose.simple-offline.yml up --build -d

# Linux/Mac
docker-compose -f docker-compose.simple-offline.yml up -d
```

## 🌐 访问地址

启动成功后，访问：

- **主界面**: http://localhost
- **Web应用**: http://localhost:3000
- **API接口**: http://localhost:3001

## 📋 系统要求

- ✅ Docker Desktop（Windows/Mac）或 Docker + Docker Compose（Linux）
- ✅ 至少 4GB 内存
- ✅ 至少 5GB 磁盘空间

## 🛠️ 停止服务

```bat
# Windows
stop-offline.bat

# Linux/Mac
./stop-offline.sh
```

## 🆘 常见问题

1. **端口被占用**：关闭其他使用 3000/3001 端口的程序
2. **内存不足**：关闭其他程序，或使用简化版本
3. **启动失败**：查看日志 `docker-compose logs -f`
4. **无法访问**：检查防火墙设置

## 📚 更多选项

- **完整离线版**: 包含 AI 服务、数据库、存储等完整功能
- **简化离线版**: 只包含基本功能，启动更快
- **开发模式**: 适合开发者调试

详细文档请查看：
- [离线部署指南](README-OFFLINE.md)
- [Web 端部署指南](README-DEPLOY.md)

## 💡 提示

- 首次启动可能需要下载 AI 模型，请耐心等待
- 所有数据都保存在本地 `data` 目录下
- 完全不需要外网连接