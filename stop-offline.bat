@echo off
REM OpenCode 完全离线版停止脚本 (Windows)

echo 🛑 停止 OpenCode 完全离线版...

REM 停止并删除容器
docker-compose -f docker-compose.offline.yml down -v

echo ✅ 服务已停止
echo 💾 数据已保存在 data 目录下
echo.
pause