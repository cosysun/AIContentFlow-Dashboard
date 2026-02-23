#!/bin/bash
# 快速启动脚本

cd "$(dirname "$0")"

echo "🎮 AIContentFlow Dashboard"
echo "=================================="

# 检查Python依赖
if ! python3 -c "import flask" &> /dev/null; then
    echo "📦 首次运行，安装依赖..."
    pip3 install -r requirements.txt
fi

# 启动服务
echo "🚀 启动服务..."
echo "访问地址: http://localhost:8080"
echo "=================================="

python3 api_server.py