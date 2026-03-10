@echo off
REM OpenCode Web 端内网部署启动脚本 (Windows)

echo 🚀 启动 OpenCode Web 端...

REM 检查 Docker 是否已安装
docker --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Docker 未安装，请先安装 Docker
    pause
    exit /b 1
)

REM 检查 Docker Compose 是否已安装
docker-compose --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Docker Compose 未安装，请先安装 Docker Compose
    pause
    exit /b 1
)

REM 创建必要的目录
if not exist "data" mkdir data

REM 构建并启动服务
echo 🔨 构建镜像...
docker-compose -f docker-compose.web.yml up --build -d

REM 等待服务启动
echo ⏳ 等待服务启动...
timeout /t 10 /nobreak

REM 检查服务状态
echo 📊 检查服务状态...
docker-compose -f docker-compose.web.yml ps

echo.
echo 🎉 OpenCode Web 端已启动！
echo 📱 访问地址：
echo    本地访问: http://localhost:3000
echo    局域网访问: http://%computername%:3000
echo.
echo 🛑 停止服务请运行: stop-web.bat
pause