# AIContentFlow Dashboard 🎮

<div align="center">

![Status](https://img.shields.io/badge/Status-Active-00ff41?style=for-the-badge)
![Version](https://img.shields.io/badge/Version-2.0-00f0ff?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-ff00ff?style=for-the-badge)

**赛博朋克风格的AI内容工作流监控面板**

</div>

---

## 🌟 项目简介

AIContentFlow Dashboard 是一个具有赛博朋克视觉风格的实时监控面板，用于可视化管理AI内容自动化生产流水线。

### ✨ 核心特性

- 🎨 **赛博朋克美学** - 霓虹色调、毛玻璃效果、Glitch动画
- 📊 **实时监控** - 工作流状态、数据源健康度、创作进度追踪
- 🔥 **热点雷达** - 6大数据源热点可视化分析
- 📝 **选题推荐** - Top 5 智能选题卡片墙
- 🚀 **一键操作** - 手动触发监控、启动创作、发布归档
- 📚 **历史归档** - 已发布内容展示与下载

---

## 🎯 功能模块

### 1️⃣ 工作流状态面板
实时展示4大工作流模块：
- **Monitor** - 热点监控（每日07:00自动运行）
- **Scorer** - 智能评分（自动触发）
- **Writer** - 内容创作（手动确认）
- **Publisher** - 发布归档（手动确认）

### 2️⃣ 热点雷达图
可视化6大数据源的热点采集情况：
- 36氪 | 虎嗅 | 少数派
- 机器之心 | InfoQ | Brave Search

### 3️⃣ 选题卡片墙
展示每日Top 5推荐选题，包含：
- 评分 | 热度 | 数据源数量
- 话题标签 | 详细描述
- 点击即可启动创作流程

### 4️⃣ 创作进度流水线
八段式创作流程可视化：
```
确认选题 → 深度调研 → 内容创作 → 三遍审校 
   ↓         ↓         ↓         ↓
拟定标题 → 最终审阅 → 暂存草稿 → 发布归档
```

### 5️⃣ 历史归档
展示已发布内容，支持：
- 查看详情
- 下载Markdown文件
- 跳转GitHub仓库

---

## 🚀 快速开始

### 📦 依赖环境

```bash
# Python环境
Python 3.8+
Flask
Flask-CORS

# 前端依赖（CDN）
Chart.js 4.4.0
Google Fonts (Orbitron, Rajdhani)
```

### 🔧 安装步骤

```bash
# 1. 克隆项目（或直接使用现有目录）
cd /data/workspace/AIContentFlow-Dashboard

# 2. 安装Python依赖
pip install flask flask-cors

# 3. 启动API服务器
python api_server.py

# 4. 访问Dashboard
浏览器打开: http://localhost:8080
```

### 🎮 使用说明

#### 方式一：本地开发模式

```bash
# 启动开发服务器
python api_server.py

# 服务器将在以下地址运行：
# http://0.0.0.0:8080
```

#### 方式二：生产环境部署

```bash
# 使用gunicorn（推荐）
pip install gunicorn
gunicorn -w 4 -b 0.0.0.0:8080 api_server:app

# 使用Nginx反向代理
# 配置示例见下方
```

---

## 📁 项目结构

```
AIContentFlow-Dashboard/
├── index.html              # 主页面
├── styles/
│   ├── main.css           # 主样式
│   └── cyberpunk.css      # 赛博风格样式
├── js/
│   ├── main.js            # 主逻辑
│   ├── radar.js           # 雷达图模块
│   ├── workflow.js        # 工作流管理
│   └── utils.js           # 工具函数
├── api_server.py          # Flask API服务器
├── README.md              # 本文件
└── requirements.txt       # Python依赖
```

---

## 🔌 API接口文档

### 获取工作流状态
```http
GET /api/workflows
Response: { success: true, data: [...] }
```

### 手动触发监控
```http
POST /api/monitor
Response: { success: true, message: "监控任务已启动" }
```

### 获取选题列表
```http
GET /api/topics
Response: { success: true, data: [...] }
```

### 启动创作流程
```http
POST /api/writer/start
Body: { topicId: 1 }
Response: { success: true, message: "创作流程已启动" }
```

### 获取归档列表
```http
GET /api/archives
Response: { success: true, data: [...] }
```

### 获取系统状态
```http
GET /api/system/status
Response: { success: true, data: {...} }
```

---

## ⚙️ 配置说明

### 修改API服务器配置

编辑 `api_server.py`：

```python
# 修改端口
app.run(host='0.0.0.0', port=8080, debug=True)

# 修改路径
WORKFLOW_DIR = '/path/to/AIContentFlow'
ARCHIVE_PATH = '/path/to/AI-Content-Archive/output'
```

### Nginx反向代理配置

```nginx
server {
    listen 80;
    server_name your-domain.com;
    
    location / {
        proxy_pass http://127.0.0.1:8080;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }
}
```

---

## 🎨 自定义样式

### 修改赛博颜色主题

编辑 `styles/cyberpunk.css`：

```css
:root {
    --cyber-primary: #00f0ff;    /* 主色调（青色） */
    --cyber-secondary: #ff00ff;  /* 次要色（粉色） */
    --cyber-accent: #ffff00;     /* 强调色（黄色） */
    --cyber-green: #00ff41;      /* 成功色（绿色） */
    --cyber-pink: #ff006e;       /* 错误色（粉红） */
    --cyber-purple: #9d00ff;     /* 紫色 */
}
```

### 调整动画速度

```css
:root {
    --anim-fast: 0.3s;
    --anim-normal: 0.6s;
    --anim-slow: 1.2s;
}
```

---

## 📊 数据对接

### 对接真实AIContentFlow数据

修改 `js/main.js` 中的 `mockData`，改为调用API：

```javascript
// 替换模拟数据
async function initWorkflowCards() {
    const data = await WorkflowAPI.fetchWorkflowStatus();
    // 渲染逻辑...
}
```

### 对接WebSocket实时更新

```javascript
// 在main.js中添加
const ws = new DashboardWebSocket('ws://localhost:8080/ws');
ws.connect();
ws.on('workflow_update', (data) => {
    updateWorkflowCards(data);
});
```

---

## 🛠️ 开发指南

### 添加新模块

1. 在 `index.html` 中添加HTML结构
2. 在 `styles/main.css` 中添加样式
3. 在 `js/main.js` 中添加渲染逻辑
4. 在 `api_server.py` 中添加API接口

### 调试技巧

```javascript
// 开启控制台调试
console.log('🔍 当前数据:', mockData);

// 手动刷新模块
initWorkflowCards();
initRadarChart();
```

---

## 🐛 故障排查

### Dashboard无法加载

```bash
# 检查API服务器是否运行
ps aux | grep api_server.py

# 查看端口占用
netstat -tulnp | grep 8080

# 检查防火墙
sudo ufw status
```

### 雷达图不显示

- 检查Chart.js是否加载成功
- 打开浏览器控制台查看报错
- 确认 `radarChart` 元素存在

### API调用失败

- 检查 `WORKFLOW_DIR` 和 `ARCHIVE_PATH` 配置
- 确认文件权限
- 查看Flask日志输出

---

## 📝 待办事项

- [ ] 添加WebSocket实时推送
- [ ] 集成身份认证
- [ ] 移动端响应式优化
- [ ] 添加更多主题配色
- [ ] 支持导出PDF报告
- [ ] 集成Prometheus监控
- [ ] 添加暗黑模式切换

---

## 🤝 贡献指南

欢迎提交Issue和Pull Request！

### 贡献步骤

1. Fork本项目
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启Pull Request

---

## 📄 许可证

本项目采用 MIT 许可证 - 详见 [LICENSE](LICENSE) 文件

---

## 🙏 致谢

- [Chart.js](https://www.chartjs.org/) - 数据可视化
- [Flask](https://flask.palletsprojects.com/) - Python Web框架
- [Google Fonts](https://fonts.google.com/) - 字体资源

---

## 📞 联系方式

- 项目作者: cosysun
- GitHub: https://github.com/cosysun/AI-Content-Archive
- 邮箱: [your-email@example.com]

---

<div align="center">

**🎮 享受赛博监控体验 🎮**

Made with ❤️ and ⚡ by AIContentFlow Team

</div>