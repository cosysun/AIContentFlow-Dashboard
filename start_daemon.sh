#!/bin/bash
# 后台启动Dashboard服务

cd "$(dirname "$0")"

# 检查是否已经在运行
if [ -f "dashboard.pid" ]; then
    PID=$(cat dashboard.pid)
    if ps -p $PID > /dev/null 2>&1; then
        echo "⚠️  Dashboard已在运行 (PID: $PID)"
        echo "访问地址: http://localhost:8080"
        exit 0
    fi
fi

# 创建日志目录
mkdir -p logs

# 后台启动
echo "🚀 启动Dashboard服务..."
nohup python3 api_server.py > logs/dashboard.log 2>&1 &

# 保存PID
echo $! > dashboard.pid

sleep 2

# 检查是否启动成功
if ps -p $(cat dashboard.pid) > /dev/null 2>&1; then
    echo "✅ Dashboard启动成功！"
    echo "=================================="
    echo "访问地址: http://localhost:8080"
    echo "PID文件: dashboard.pid"
    echo "日志文件: logs/dashboard.log"
    echo "=================================="
    echo ""
    echo "管理命令:"
    echo "  查看日志: tail -f logs/dashboard.log"
    echo "  停止服务: bash stop.sh"
    echo "  重启服务: bash restart.sh"
else
    echo "❌ 启动失败，请查看日志: logs/dashboard.log"
    exit 1
fi