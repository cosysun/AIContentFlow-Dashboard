// ===================================
// 主JavaScript文件 - 初始化和数据管理
// ===================================

// 模拟数据 - 实际部署时需要对接真实API
const mockData = {
    workflows: [
        {
            id: 1,
            name: 'Monitor',
            title: '热点监控',
            status: 'running',
            nextRun: '2026-02-24 07:00',
            lastRun: '2026-02-23 07:00',
            successRate: 98,
            description: '每日自动采集6大数据源'
        },
        {
            id: 2,
            name: 'Scorer',
            title: '智能评分',
            status: 'completed',
            lastRun: '2026-02-23 07:01',
            successRate: 95,
            description: '多维度评估话题价值'
        },
        {
            id: 3,
            name: 'Writer',
            title: '内容创作',
            status: 'waiting',
            currentStage: '等待选题确认',
            successRate: 92,
            description: '八段式创作工作流'
        },
        {
            id: 4,
            name: 'Publisher',
            title: '发布归档',
            status: 'completed',
            lastRun: '2026-02-23 14:30',
            successRate: 100,
            description: '自动推送到GitHub'
        }
    ],
    
    dataSources: [
        { name: '36氪', count: 8, active: true, color: '#ff00ff' },
        { name: '虎嗅', count: 7, active: true, color: '#00f0ff' },
        { name: '少数派', count: 6, active: true, color: '#ffff00' },
        { name: '机器之心', count: 9, active: true, color: '#00ff41' },
        { name: 'InfoQ', count: 5, active: true, color: '#ff006e' },
        { name: 'Brave', count: 7, active: true, color: '#9d00ff' }
    ],
    
    topics: [
        {
            rank: 1,
            title: 'NanoClaw极简主义革命',
            tags: ['开源工具', '技术科普'],
            score: 92,
            heat: 392,
            sources: 5,
            description: '从43万行到500行的代码缩减之旅，探索极简主义在AI工具中的实践'
        },
        {
            rank: 2,
            title: 'Claude-Mem跨会话记忆',
            tags: ['AI工具', 'GitHub'],
            score: 88,
            heat: 406,
            sources: 4,
            description: 'GitHub Trending榜首项目，实现AI编程助手的持久化记忆功能'
        },
        {
            rank: 3,
            title: 'Cloudflare Agents部署',
            tags: ['云服务', 'AI Agent'],
            score: 85,
            heat: 263,
            sources: 3,
            description: 'Cloudflare官方AI Agent部署工具，无需配置即可上手'
        },
        {
            rank: 4,
            title: 'OpenBB金融AI平台',
            tags: ['金融科技', '数据分析'],
            score: 82,
            heat: 148,
            sources: 2,
            description: '开源金融数据分析平台，集成AI能力的投资决策工具'
        },
        {
            rank: 5,
            title: 'OpenAI Evals框架',
            tags: ['评估工具', 'LLM'],
            score: 79,
            heat: 140,
            sources: 2,
            description: 'OpenAI官方LLM评估框架，快速测试模型性能'
        }
    ],
    
    pipeline: [
        { stage: 1, name: '确认选题', status: 'completed' },
        { stage: 2, name: '深度调研', status: 'completed' },
        { stage: 3, name: '内容创作', status: 'completed' },
        { stage: 4, name: '三遍审校', status: 'completed' },
        { stage: 5, name: '拟定标题', status: 'completed' },
        { stage: 6, name: '最终审阅', status: 'completed' },
        { stage: 7, name: '暂存草稿', status: 'completed' },
        { stage: 8, name: '发布归档', status: 'active' }
    ],
    
    archives: [
        {
            id: 1,
            title: '当OpenClaw征服世界时，有人却选择了"极简主义"',
            date: '2026-02-23',
            words: 5000,
            platform: 'GitHub',
            url: 'https://github.com/cosysun/AI-Content-Archive'
        },
        {
            id: 2,
            title: 'GitHub Trending 2026年2月第3周精选',
            date: '2026-02-20',
            words: 3200,
            platform: 'GitHub',
            url: 'https://github.com/cosysun/AI-Content-Archive'
        }
    ]
};

// ===================================
// 初始化函数
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 AIContentFlow Dashboard 启动中...');
    
    // 初始化各模块
    initSystemTime();
    initWorkflowCards();
    initTopicCards();
    initProgressPipeline();
    initArchiveList();
    
    // 启动定时更新
    setInterval(updateSystemTime, 1000);
    setInterval(updateWorkflowStatus, 5000);
    
    console.log('✅ Dashboard 加载完成');
});

// ===================================
// 系统时间更新
// ===================================

function initSystemTime() {
    updateSystemTime();
}

function updateSystemTime() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('zh-CN', { 
        hour12: false,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });
    document.getElementById('current-time').textContent = timeString;
}

// ===================================
// 工作流卡片渲染
// ===================================

function initWorkflowCards() {
    const container = document.getElementById('workflow-cards');
    if (!container) return;
    
    container.innerHTML = mockData.workflows.map(workflow => `
        <div class="workflow-card ${workflow.status}">
            <div class="workflow-card-header">
                <h3 class="workflow-card-title">${workflow.title}</h3>
                <span class="workflow-badge ${workflow.status}">
                    ${getStatusText(workflow.status)}
                </span>
            </div>
            <div class="workflow-card-body">
                <p style="color: rgba(0, 240, 255, 0.7); font-size: 0.9rem; margin-bottom: 12px;">
                    ${workflow.description}
                </p>
                <div class="workflow-info">
                    ${workflow.nextRun ? `
                        <div class="info-row">
                            <span class="info-label">下次运行</span>
                            <span class="info-value">${workflow.nextRun}</span>
                        </div>
                    ` : ''}
                    ${workflow.lastRun ? `
                        <div class="info-row">
                            <span class="info-label">上次运行</span>
                            <span class="info-value">${workflow.lastRun}</span>
                        </div>
                    ` : ''}
                    ${workflow.currentStage ? `
                        <div class="info-row">
                            <span class="info-label">当前状态</span>
                            <span class="info-value">${workflow.currentStage}</span>
                        </div>
                    ` : ''}
                    <div class="info-row">
                        <span class="info-label">成功率</span>
                        <span class="info-value">${workflow.successRate}%</span>
                    </div>
                </div>
            </div>
            <div class="workflow-progress">
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${workflow.successRate}%"></div>
                </div>
            </div>
        </div>
    `).join('');
    
    // 更新任务计数
    document.getElementById('task-count').textContent = 
        `${mockData.workflows.filter(w => w.status === 'running').length}/${mockData.workflows.length}`;
}

function getStatusText(status) {
    const statusMap = {
        'running': 'RUNNING',
        'waiting': 'WAITING',
        'completed': 'COMPLETED',
        'error': 'ERROR'
    };
    return statusMap[status] || 'UNKNOWN';
}

function updateWorkflowStatus() {
    // 模拟状态更新 - 实际部署时调用API
    console.log('🔄 更新工作流状态...');
}

// ===================================
// 选题卡片渲染
// ===================================

function initTopicCards() {
    const container = document.getElementById('topic-cards');
    if (!container) return;
    
    container.innerHTML = mockData.topics.map(topic => `
        <div class="topic-card" onclick="selectTopic(${topic.rank})">
            <div class="topic-rank">${topic.rank}</div>
            <h3 class="topic-title">${topic.title}</h3>
            <div class="topic-meta">
                ${topic.tags.map(tag => `
                    <span class="topic-tag">${tag}</span>
                `).join('')}
            </div>
            <p class="topic-desc">${topic.description}</p>
            <div class="topic-stats">
                <div class="stat-item">
                    <span class="stat-label">评分</span>
                    <span class="stat-value">${topic.score}</span>
                </div>
                <div class="stat-item">
                    <span class="stat-label">热度</span>
                    <span class="stat-value">${topic.heat}</span>
                </div>
                <div class="stat-item">
                    <span class="stat-label">来源</span>
                    <span class="stat-value">${topic.sources}</span>
                </div>
            </div>
        </div>
    `).join('');
}

function selectTopic(rank) {
    console.log(`📝 选择了选题 #${rank}`);
    alert(`已选择选题 #${rank}，即将启动创作流程...`);
    // 实际部署时触发创作工作流
}

function refreshTopics() {
    console.log('🔄 刷新选题列表...');
    // 模拟刷新动画
    const container = document.getElementById('topic-cards');
    container.style.opacity = '0.3';
    setTimeout(() => {
        initTopicCards();
        container.style.opacity = '1';
    }, 500);
}

// ===================================
// 进度流水线渲染
// ===================================

function initProgressPipeline() {
    const container = document.getElementById('progress-pipeline');
    if (!container) return;
    
    const completedCount = mockData.pipeline.filter(s => s.status === 'completed').length;
    const progressPercent = (completedCount / mockData.pipeline.length) * 100;
    
    container.innerHTML = `
        <div class="pipeline-stages">
            <div class="pipeline-line">
                <div class="pipeline-line-fill" style="width: ${progressPercent}%"></div>
            </div>
            ${mockData.pipeline.map(stage => `
                <div class="pipeline-stage ${stage.status}">
                    <div class="stage-circle">${stage.stage}</div>
                    <span class="stage-label">${stage.name}</span>
                </div>
            `).join('')}
        </div>
    `;
}

// ===================================
// 历史归档渲染
// ===================================

function initArchiveList() {
    const container = document.getElementById('archive-list');
    if (!container) return;
    
    container.innerHTML = mockData.archives.map(item => `
        <div class="archive-item" onclick="viewArchive(${item.id})">
            <div class="archive-info">
                <h3 class="archive-title">${item.title}</h3>
                <div class="archive-meta">
                    <span>📅 ${item.date}</span>
                    <span>📝 ${item.words} 字</span>
                    <span>🚀 ${item.platform}</span>
                </div>
            </div>
            <div class="archive-actions">
                <button class="action-btn" onclick="event.stopPropagation(); openUrl('${item.url}')">
                    查看
                </button>
                <button class="action-btn" onclick="event.stopPropagation(); downloadArchive(${item.id})">
                    下载
                </button>
            </div>
        </div>
    `).join('');
}

function viewArchive(id) {
    console.log(`📖 查看归档 #${id}`);
    const archive = mockData.archives.find(a => a.id === id);
    if (archive) {
        window.open(archive.url, '_blank');
    }
}

function openUrl(url) {
    window.open(url, '_blank');
}

function downloadArchive(id) {
    console.log(`💾 下载归档 #${id}`);
    alert('下载功能开发中...');
}

// ===================================
// 全局控制函数
// ===================================

function toggleFullscreen() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen();
    } else {
        document.exitFullscreen();
    }
}

function toggleTheme() {
    console.log('🎨 切换主题...');
    alert('主题切换功能开发中...');
}

function showSettings() {
    console.log('⚙️ 打开设置...');
    alert('设置面板开发中...');
}

// ===================================
// 工具函数
// ===================================

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('zh-CN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
    });
}

function formatTime(dateString) {
    const date = new Date(dateString);
    return date.toLocaleTimeString('zh-CN', {
        hour12: false,
        hour: '2-digit',
        minute: '2-digit'
    });
}

// 导出全局函数
window.refreshTopics = refreshTopics;
window.selectTopic = selectTopic;
window.toggleFullscreen = toggleFullscreen;
window.toggleTheme = toggleTheme;
window.showSettings = showSettings;