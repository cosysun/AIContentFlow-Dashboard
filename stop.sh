#!/bin/bash
# 停止Dashboard服务

cd "$(dirname "$0")"

if [ ! -f "dashboard.pid" ]; then
    echo "⚠️  未找到PID文件，服务可能未运行"
    exit 1
fi

PID=$(cat dashboard.pid)

if ps -p $PID > /dev/null 2>&1; then
    echo "🛑 停止Dashboard服务 (PID: $PID)..."
    kill $PID
    sleep 1
    
    # 强制停止
    if ps -p $PID > /dev/null 2>&1; then
        kill -9 $PID
    fi
    
    rm -f dashboard.pid
    echo "✅ 服务已停止"
else
    echo "⚠️  服务未运行"
    rm -f dashboard.pid
fi