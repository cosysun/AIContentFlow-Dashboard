// ===================================
// 工作流管理模块
// ===================================

// API端点配置（实际部署时替换为真实API）
const API_CONFIG = {
    baseUrl: '/api',
    endpoints: {
        workflows: '/workflows',
        monitor: '/monitor',
        topics: '/topics',
        archives: '/archives'
    }
};

// ===================================
// API调用封装
// ===================================

async function fetchAPI(endpoint, options = {}) {
    try {
        const url = `${API_CONFIG.baseUrl}${endpoint}`;
        const response = await fetch(url, {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers
            },
            ...options
        });
        
        if (!response.ok) {
            throw new Error(`API Error: ${response.status}`);
        }
        
        return await response.json();
    } catch (error) {
        console.error('❌ API调用失败:', error);
        return null;
    }
}

// ===================================
// 工作流数据获取
// ===================================

async function fetchWorkflowStatus() {
    // 实际部署时调用真实API
    // const data = await fetchAPI(API_CONFIG.endpoints.workflows);
    // return data;
    
    // 当前返回模拟数据
    return mockData.workflows;
}

async function fetchMonitorReport() {
    // 实际部署时读取真实报告文件
    // const data = await fetchAPI(API_CONFIG.endpoints.monitor);
    // return data;
    
    return {
        date: new Date().toISOString().split('T')[0],
        sources: mockData.dataSources,
        topics: mockData.topics
    };
}

async function fetchArchives() {
    // 实际部署时从GitHub读取
    // const data = await fetchAPI(API_CONFIG.endpoints.archives);
    // return data;
    
    return mockData.archives;
}

// ===================================
// 工作流操作
// ===================================

async function triggerMonitor() {
    console.log('🚀 手动触发监控任务...');
    
    // 实际部署时调用API
    // const result = await fetchAPI(API_CONFIG.endpoints.monitor, {
    //     method: 'POST'
    // });
    
    // 模拟执行
    alert('监控任务已启动，预计1分钟后完成');
    return true;
}

async function startCreation(topicId) {
    console.log(`✍️ 启动创作流程，选题ID: ${topicId}`);
    
    // 实际部署时调用API
    // const result = await fetchAPI('/api/writer/start', {
    //     method: 'POST',
    //     body: JSON.stringify({ topicId })
    // });
    
    // 模拟执行
    alert(`创作流程已启动，选题: ${mockData.topics[topicId - 1]?.title}`);
    return true;
}

async function publishContent(archiveId) {
    console.log(`📤 发布内容，归档ID: ${archiveId}`);
    
    // 实际部署时调用API
    // const result = await fetchAPI('/api/publisher/publish', {
    //     method: 'POST',
    //     body: JSON.stringify({ archiveId })
    // });
    
    alert('内容发布中...');
    return true;
}

// ===================================
// 定时任务管理
// ===================================

async function getCronJobs() {
    // 实际部署时调用系统API
    // const jobs = await fetchAPI('/api/cron/list');
    // return jobs;
    
    return [
        {
            id: 'bd53f1bf-2057-4281-8a7a-afea7de90121',
            name: 'AIContentFlow-Monitor',
            schedule: '0 7 * * *',
            nextRun: '2026-02-24 07:00:00',
            enabled: true
        }
    ];
}

async function updateCronJob(jobId, config) {
    console.log(`⚙️ 更新定时任务: ${jobId}`, config);
    
    // 实际部署时调用API
    // const result = await fetchAPI(`/api/cron/${jobId}`, {
    //     method: 'PUT',
    //     body: JSON.stringify(config)
    // });
    
    return true;
}

// ===================================
// 数据刷新管理
// ===================================

class DataRefreshManager {
    constructor() {
        this.intervals = {};
        this.callbacks = {};
    }
    
    register(name, callback, interval = 5000) {
        this.callbacks[name] = callback;
        this.intervals[name] = setInterval(callback, interval);
        console.log(`✅ 注册刷新任务: ${name} (${interval}ms)`);
    }
    
    unregister(name) {
        if (this.intervals[name]) {
            clearInterval(this.intervals[name]);
            delete this.intervals[name];
            delete this.callbacks[name];
            console.log(`🗑️ 注销刷新任务: ${name}`);
        }
    }
    
    refresh(name) {
        if (this.callbacks[name]) {
            this.callbacks[name]();
        }
    }
    
    stopAll() {
        Object.keys(this.intervals).forEach(name => {
            clearInterval(this.intervals[name]);
        });
        this.intervals = {};
        this.callbacks = {};
        console.log('🛑 停止所有刷新任务');
    }
}

const refreshManager = new DataRefreshManager();

// ===================================
// 文件系统操作
// ===================================

async function readReportFile(filePath) {
    // 实际部署时需要后端API支持
    // const content = await fetchAPI(`/api/files/read?path=${encodeURIComponent(filePath)}`);
    // return content;
    
    console.log(`📄 读取文件: ${filePath}`);
    return null;
}

async function writeReportFile(filePath, content) {
    // 实际部署时需要后端API支持
    // const result = await fetchAPI('/api/files/write', {
    //     method: 'POST',
    //     body: JSON.stringify({ path: filePath, content })
    // });
    
    console.log(`💾 写入文件: ${filePath}`);
    return true;
}

// ===================================
// WebSocket连接（可选）
// ===================================

class DashboardWebSocket {
    constructor(url) {
        this.url = url;
        this.ws = null;
        this.reconnectDelay = 3000;
        this.handlers = {};
    }
    
    connect() {
        try {
            this.ws = new WebSocket(this.url);
            
            this.ws.onopen = () => {
                console.log('🔌 WebSocket已连接');
            };
            
            this.ws.onmessage = (event) => {
                const data = JSON.parse(event.data);
                this.handleMessage(data);
            };
            
            this.ws.onerror = (error) => {
                console.error('❌ WebSocket错误:', error);
            };
            
            this.ws.onclose = () => {
                console.log('🔌 WebSocket已断开，尝试重连...');
                setTimeout(() => this.connect(), this.reconnectDelay);
            };
        } catch (error) {
            console.error('❌ WebSocket连接失败:', error);
        }
    }
    
    on(event, handler) {
        this.handlers[event] = handler;
    }
    
    handleMessage(data) {
        if (this.handlers[data.type]) {
            this.handlers[data.type](data.payload);
        }
    }
    
    send(type, payload) {
        if (this.ws && this.ws.readyState === WebSocket.OPEN) {
            this.ws.send(JSON.stringify({ type, payload }));
        }
    }
    
    disconnect() {
        if (this.ws) {
            this.ws.close();
        }
    }
}

// 导出模块
window.WorkflowAPI = {
    fetchWorkflowStatus,
    fetchMonitorReport,
    fetchArchives,
    triggerMonitor,
    startCreation,
    publishContent,
    getCronJobs,
    updateCronJob,
    readReportFile,
    writeReportFile
};

window.refreshManager = refreshManager;
window.DashboardWebSocket = DashboardWebSocket;