# 🎮 部署指南

## 📋 前置要求

- **Python**: 3.8 或更高版本
- **操作系统**: Linux / macOS / Windows
- **浏览器**: Chrome / Firefox / Edge（支持ES6）
- **网络**: 能访问CDN（Chart.js、Google Fonts）

---

## 🚀 一键部署

### 方式一：使用快速启动脚本

```bash
# 1. 进入项目目录
cd /data/workspace/AIContentFlow-Dashboard

# 2. 运行启动脚本
bash start.sh

# 3. 浏览器访问
# http://localhost:8080
```

### 方式二：手动部署

```bash
# 1. 安装Python依赖
pip3 install -r requirements.txt

# 2. 启动API服务器
python3 api_server.py

# 3. 访问Dashboard
# 浏览器打开 http://localhost:8080
```

### 方式三：生产环境部署

```bash
# 1. 安装gunicorn
pip3 install gunicorn

# 2. 使用gunicorn启动（4个worker）
gunicorn -w 4 -b 0.0.0.0:8080 --access-logfile logs/access.log --error-logfile logs/error.log api_server:app

# 3. 后台运行
nohup gunicorn -w 4 -b 0.0.0.0:8080 api_server:app > logs/dashboard.log 2>&1 &
```

---

## 🔧 配置修改

### 修改端口

编辑 `config.ini`:
```ini
[dashboard]
port = 8888  # 改为你想要的端口
```

或直接修改 `api_server.py`:
```python
app.run(host='0.0.0.0', port=8888, debug=True)
```

### 修改路径

编辑 `config.ini`:
```ini
[paths]
workflow_dir = /your/path/to/AIContentFlow
archive_path = /your/path/to/AI-Content-Archive/output
```

### 修改主题颜色

编辑 `styles/cyberpunk.css`:
```css
:root {
    --cyber-primary: #YOUR_COLOR;
    --cyber-secondary: #YOUR_COLOR;
}
```

---

## 🌐 反向代理配置

### Nginx

创建配置文件 `/etc/nginx/sites-available/dashboard`:

```nginx
server {
    listen 80;
    server_name your-domain.com;
    
    location / {
        proxy_pass http://127.0.0.1:8080;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
    
    # 静态资源缓存
    location ~* \.(css|js|png|jpg|jpeg|gif|ico|svg)$ {
        proxy_pass http://127.0.0.1:8080;
        expires 7d;
        add_header Cache-Control "public, immutable";
    }
}
```

启用配置：
```bash
sudo ln -s /etc/nginx/sites-available/dashboard /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

### Apache

创建虚拟主机配置：

```apache
<VirtualHost *:80>
    ServerName your-domain.com
    
    ProxyPreserveHost On
    ProxyPass / http://127.0.0.1:8080/
    ProxyPassReverse / http://127.0.0.1:8080/
    
    <Proxy *>
        Order deny,allow
        Allow from all
    </Proxy>
</VirtualHost>
```

启用模块：
```bash
sudo a2enmod proxy
sudo a2enmod proxy_http
sudo systemctl restart apache2
```

---

## 🐳 Docker部署

### 创建Dockerfile

```dockerfile
FROM python:3.10-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE 8080

CMD ["gunicorn", "-w", "4", "-b", "0.0.0.0:8080", "api_server:app"]
```

### 创建docker-compose.yml

```yaml
version: '3.8'

services:
  dashboard:
    build: .
    ports:
      - "8080:8080"
    volumes:
      - ./logs:/app/logs
      - /data/workspace/AIContentFlow:/workflow:ro
      - /data/workspace/AI-Content-Archive:/archive:ro
    environment:
      - WORKFLOW_DIR=/workflow
      - ARCHIVE_PATH=/archive/output
    restart: unless-stopped
```

### 部署命令

```bash
# 构建镜像
docker-compose build

# 启动服务
docker-compose up -d

# 查看日志
docker-compose logs -f

# 停止服务
docker-compose down
```

---

## 🔐 安全配置

### 添加基础认证

修改 `api_server.py`，添加认证中间件：

```python
from functools import wraps
from flask import request, Response

def check_auth(username, password):
    return username == 'admin' and password == 'your_password'

def authenticate():
    return Response(
        'Authentication required', 401,
        {'WWW-Authenticate': 'Basic realm="Login Required"'}
    )

def requires_auth(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        auth = request.authorization
        if not auth or not check_auth(auth.username, auth.password):
            return authenticate()
        return f(*args, **kwargs)
    return decorated

# 保护所有路由
@app.before_request
@requires_auth
def before_request():
    pass
```

### 配置HTTPS

使用Let's Encrypt证书：

```bash
# 安装certbot
sudo apt install certbot python3-certbot-nginx

# 获取证书
sudo certbot --nginx -d your-domain.com

# 自动续期
sudo certbot renew --dry-run
```

---

## 📊 监控与日志

### 查看访问日志

```bash
tail -f logs/access.log
```

### 查看错误日志

```bash
tail -f logs/error.log
```

### 系统监控

使用systemd管理服务，创建 `/etc/systemd/system/dashboard.service`:

```ini
[Unit]
Description=AIContentFlow Dashboard
After=network.target

[Service]
Type=simple
User=www-data
WorkingDirectory=/data/workspace/AIContentFlow-Dashboard
ExecStart=/usr/bin/gunicorn -w 4 -b 0.0.0.0:8080 api_server:app
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
```

启用服务：
```bash
sudo systemctl daemon-reload
sudo systemctl enable dashboard
sudo systemctl start dashboard
sudo systemctl status dashboard
```

---

## 🔄 更新与维护

### 更新Dashboard

```bash
# 停止服务
sudo systemctl stop dashboard  # 或 pkill -f api_server.py

# 拉取最新代码
git pull origin main

# 更新依赖
pip3 install -r requirements.txt --upgrade

# 重启服务
sudo systemctl start dashboard
```

### 备份数据

```bash
# 备份配置
cp config.ini config.ini.backup

# 备份日志
tar -czf logs_backup_$(date +%Y%m%d).tar.gz logs/
```

---

## 🐛 常见问题

### 端口被占用

```bash
# 查找占用进程
lsof -i :8080

# 停止占用进程
kill -9 PID
```

### Flask导入失败

```bash
# 重新安装
pip3 uninstall flask
pip3 install flask==3.0.0
```

### 跨域问题

确保 `api_server.py` 中启用了CORS：
```python
from flask_cors import CORS
CORS(app)
```

### 静态文件404

检查 `api_server.py` 中的 `static_folder` 配置：
```python
app = Flask(__name__, static_folder='.')
```

---

## 📞 技术支持

遇到问题？

1. 查看日志: `tail -f logs/error.log`
2. 检查配置: `cat config.ini`
3. 提交Issue: [GitHub Issues](https://github.com/cosysun/AI-Content-Archive/issues)

---

## ✅ 部署检查清单

- [ ] Python 3.8+ 已安装
- [ ] 依赖包已安装 (`pip3 list | grep flask`)
- [ ] 端口8080未被占用 (`netstat -tuln | grep 8080`)
- [ ] 配置文件已修改 (`config.ini`)
- [ ] 服务正常启动 (`curl http://localhost:8080`)
- [ ] 浏览器可访问 (打开 http://localhost:8080)
- [ ] 雷达图正常显示
- [ ] API接口正常响应 (`curl http://localhost:8080/api/workflows`)

---

<div align="center">

**🎮 部署完成！尽情享受赛博监控体验 🎮**

</div>