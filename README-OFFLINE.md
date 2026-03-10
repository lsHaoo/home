# OpenCode 完全离线部署指南

这个方案让你能够在完全内网的环境中部署和使用 OpenCode，不需要任何外网访问。

## 🚀 快速启动

### 方案一：完整离线版（推荐）

```bat
# Windows
start-offline.bat

# 停止服务
stop-offline.bat
```

### 方案二：简化离线版（更快启动）

```bat
# Windows
docker-compose -f docker-compose.simple-offline.yml up --build -d

# 停止服务
docker-compose -f docker-compose.simple-offline.yml down -v
```

## 🌐 访问地址

启动成功后，你可以通过以下地址访问：

- **主界面**: http://localhost
- **Web应用**: http://localhost:3000
- **API接口**: http://localhost:3001
- **MinIO控制台**: http://localhost:9001 (用户名: minio_user, 密码: minio_password)
- **Ollama API**: http://localhost:11434

## 📋 服务架构

### 完整离线版包含：

1. **Web 应用** - OpenCode 前端界面
2. **API 服务** - 本地后端 API
3. **本地 AI 服务** - Ollama + OpenAI 兼容 API
4. **PostgreSQL** - 主数据库
5. **Redis** - 缓存服务
6. **MinIO** - 对象存储
7. **Nginx** - 反向代理

### 简化离线版包含：

1. **Web 应用** - OpenCode 前端界面
2. **API 服务** - 简化的本地 API
3. **Redis** - 缓存服务

## 🛠️ 前置要求

### Docker 和 Docker Compose
```bash
# Windows
# 下载并安装 Docker Desktop: https://www.docker.com/products/docker-desktop

# Linux
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh
sudo usermod -aG docker $USER

# 安装 Docker Compose
sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose
```

### 磁盘空间要求
- 完整版: 至少 10GB 可用空间
- 简化版: 至少 2GB 可用空间

### 内存要求
- 完整版: 至少 8GB 内存
- 简化版: 至少 4GB 内存

## 🚀 详细部署步骤

### 1. 完整离线版部署

```bash
# 1. 启动完整服务
start-offline.bat

# 2. 等待服务启动（首次需要下载 AI 模型）
# 首次启动会下载 Ollama 模型，可能需要 10-30 分钟

# 3. 访问应用
open http://localhost
```

### 2. 简化离线版部署

```bash
# 1. 启动简化服务
docker-compose -f docker-compose.simple-offline.yml up --build -d

# 2. 访问应用
open http://localhost:3000
```

## 🔧 配置说明

### 环境变量配置

在 `docker-compose.offline.yml` 中可以配置：

```yaml
environment:
  - VITE_OFFLINE_MODE=true           # 启用离线模式
  - VITE_API_URL=http://localhost:3001  # API 地址
  - AI_SERVICE_URL=http://localhost:5000  # 本地 AI 服务
```

### AI 模型配置

完整离线版使用 Ollama 运行本地 AI 模型：

```bash
# 查看可用模型
docker run --rm -v %cd%\ai-models:/root/.ollama ollama/ollama:latest ls

# 下载其他模型
docker run --rm -v %cd%\ai-models:/root/.ollama ollama/ollama:latest pull mistral
docker run --rm -v %cd%\ai-models:/root/.ollama ollama/ollama:latest pull codellama
```

## 🛠️ 故障排除

### 1. 端口被占用

```bash
# Windows
netstat -ano | findstr :3000
# 然后停止占用端口的进程

# 修改端口配置
# 编辑 docker-compose.offline.yml 中的 ports 配置
```

### 2. 内存不足

```bash
# 减少内存使用
export DOCKER_OPTS="--memory=4g"

# 或者停止不需要的服务
docker-compose -f docker-compose.offline.yml stop minio postgres
```

### 3. AI 服务启动慢

首次下载 AI 模型需要较长时间，请耐心等待：

```bash
# 检查模型下载状态
docker-compose -f docker-compose.offline.yml logs local-ai
```

### 4. 数据库问题

```bash
# 重置数据库
docker-compose -f docker-compose.offline.yml down -v
docker volume rm opencode_postgres_data opencode_redis_data
```

### 5. 查看日志

```bash
# 查看所有服务日志
docker-compose -f docker-compose.offline.yml logs -f

# 查看特定服务日志
docker-compose -f docker-compose.offline.yml logs -f opencode-web
docker-compose -f docker-compose.offline.yml logs -f opencode-api
```

## 🔒 安全建议

1. **内网隔离**: 确保服务只在内网中访问
2. **访问控制**: 根据需要添加认证层
3. **数据备份**: 定期备份 `data` 目录
4. **日志监控**: 定期查看服务日志

## 📊 性能优化

### 1. 资源限制

```yaml
services:
  opencode-web:
    deploy:
      resources:
        limits:
          memory: 2G
          cpus: '1.0'
```

### 2. 缓存优化

- 启用浏览器缓存
- 使用 Redis 缓存
- 预加载 AI 模型

### 3. 简化配置

如果性能不足，可以使用简化版：

```bash
# 只启动必要服务
docker-compose -f docker-compose.simple-offline.yml up -d
```

## 🔄 升级维护

### 更新版本

```bash
# 1. 停止服务
stop-offline.bat

# 2. 拉取最新代码
git pull origin master

# 3. 重新构建
start-offline.bat
```

### 备份数据

```bash
# 备份数据目录
tar -czf opencode-backup-$(date +%Y%m%d).tar.gz data/

# 恢复数据
tar -xzf opencode-backup-20240101.tar.gz
```

## 💡 使用技巧

1. **本地 AI 模型**: 使用 `llama2` 或 `mistral` 等开源模型
2. **文件上传**: 支持 本地文件上传和管理
3. **会话管理**: 所有数据存储在本地
4. **离线模式**: 完全不依赖外网服务

## 🆘 故障排除清单

- [ ] Docker 和 Docker Compose 是否正常运行？
- [ ] 端口 3000, 3001, 5432, 6379 是否可用？
- [ ] 内存是否充足？
- [ ] 防火墙是否阻止了端口访问？
- [ ] 查看详细日志找出问题

如果遇到其他问题，请查看日志文件或检查系统资源使用情况。