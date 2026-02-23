#!/bin/bash
# AIContentFlow Dashboard 部署脚本

set -e

echo "🚀 开始部署 AIContentFlow Dashboard..."
echo "=================================="

# 1. 检查Python环境
if ! command -v python3 &> /dev/null; then
    echo "❌ 未找到Python3，请先安装"
    exit 1
fi
echo "✅ Python3: $(python3 --version)"

# 2. 检查pip
if ! command -v pip3 &> /dev/null; then
    echo "❌ 未找到pip3，请先安装"
    exit 1
fi
echo "✅ pip3: $(pip3 --version)"

# 3. 安装依赖
echo ""
echo "📦 安装Python依赖..."
pip3 install -r requirements.txt

# 4. 检查Flask
if python3 -c "import flask" &> /dev/null; then
    echo "✅ Flask 已安装"
else
    echo "❌ Flask 安装失败"
    exit 1
fi

# 5. 创建必要目录
echo ""
echo "📁 创建目录结构..."
mkdir -p logs
mkdir -p public
echo "✅ 目录创建完成"

# 6. 检查端口占用
PORT=8080
if netstat -tuln 2>/dev/null | grep -q ":$PORT "; then
    echo "⚠️  端口 $PORT 已被占用"
    read -p "是否尝试停止占用进程? (y/n): " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        PID=$(lsof -ti:$PORT 2>/dev/null)
        if [ ! -z "$PID" ]; then
            kill -9 $PID
            echo "✅ 已停止进程 $PID"
        fi
    else
        echo "❌ 请手动处理端口占用后重试"
        exit 1
    fi
fi

# 7. 启动服务
echo ""
echo "🎮 启动Dashboard服务..."
echo "=================================="
echo "访问地址: http://localhost:$PORT"
echo "按 Ctrl+C 停止服务"
echo "=================================="
echo ""

# 开发模式
python3 api_server.py

# 生产模式（取消注释使用）
# gunicorn -w 4 -b 0.0.0.0:$PORT api_server:app