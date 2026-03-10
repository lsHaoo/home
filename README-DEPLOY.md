# OpenCode 内网 Web 端部署指南

## 🚀 快速启动

### Windows 用户
```bat
# 一键启动
start-web.bat

# 停止服务
stop-web.bat
```

### Linux/Mac 用户
```bash
# 赋予执行权限
chmod +x start-web.sh stop-web.sh

# 启动服务
./start-web.sh

# 停止服务
./stop-web.sh
```

## 🌐 访问地址

启动成功后，你可以通过以下地址访问：

- **本地访问**: http://localhost:3000
- **局域网访问**: http://你的内网IP:3000

获取你的内网IP：
- Windows: 在命令行运行 `ipconfig` 查看 IPv4 地址
- Linux: 在终端运行 `hostname -I`
- Mac: 在终端运行 `ifconfig | grep "inet " | grep -v 127.0.0.1`

## 📋 系统要求

- Docker (20.10+)
- Docker Compose (2.0+)
- 至少 4GB 可用内存
- 至少 2GB 磁盘空间

## ⚙️ 配置说明

### 环境变量

在 `docker-compose.web.yml` 中可以配置：

```yaml
environment:
  - VITE_API_URL=http://localhost:3001/api  # API 服务地址
  - VITE_PUBLIC_URL=http://your-internal-ip:3000  # 公开访问地址
```

### 端口配置

默认端口：
- Web 应用: 3000
- API 服务: 3001

如需修改端口，编辑 `docker-compose.web.yml` 中的 `ports` 配置。

## 🔧 故障排除

### 1. 端口被占用
如果遇到端口被错误，可以修改端口映射：

```yaml
ports:
  - "3001:3000"  # 将宿主机端口改为 3001
```

### 2. 内存不足
减少 Docker 分配的内存：
```bash
# 停止服务
docker-compose -f docker-compose.web.yml down

# 限制内存
export DOCKER_OPTS="--memory=2g"
docker-compose -f docker-compose.web.yml up -d
```

### 3. 网络问题
确保内网防火墙允许端口访问：
```bash
# Windows (以管理员身份运行)
netsh advfirewall firewall add rule name="OpenCode" dir=in action=allow protocol=TCP localport=3000

# Linux
sudo ufw allow 3000
```

### 4. 重新构建镜像
```bash
# 完全重新构建
docker-compose -f docker-compose.web.yml up --build --force-recreate -d

# 查看日志
docker-compose -f docker-compose.web.yml logs -f
```

## 🛠️ 开发模式

如果你想在开发模式下运行：

```bash
# 进入项目根目录
cd /path/to/opencode

# 安装依赖
bun install

# 启动 Web 应用（开发模式）
cd packages/app
bun run dev -- --host 0.0.0.0 --port 3000
```

## 🔒 安全建议

1. **内网访问**: 仅在内网环境中使用，不要暴露到公网
2. **认证**: 默认没有认证，建议添加访问控制
3. **数据备份**: 定期备份数据目录
4. **日志监控**: 定期查看服务日志

## 📞 故障排除

查看服务日志：
```bash
# 查看所有服务日志
docker-compose -f docker-compose.web.yml logs -f

# 查看特定服务日志
docker-compose -f docker-compose.web.yml logs -f opencode-web
```

进入容器调试：
```bash
docker-compose -f docker-compose.web.yml exec opencode-web sh
```

## 📈 性能优化

1. **资源限制**: 根据服务器配置调整 Docker 资源限制
2. **缓存**: 启用浏览器缓存和 Redis 缓存
3. **静态资源**: 使用 CDN 或本地静态文件服务
4. **数据库**: 使用 PostgreSQL 替代 SQLite（生产环境）

## 🚀 升级

```bash
# 拉取最新代码
git pull origin master

# 重新构建和启动
./start-web.sh
```