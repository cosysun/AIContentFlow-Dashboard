// ===================================
// 雷达图渲染模块
// ===================================

let radarChartInstance = null;

// 初始化雷达图
function initRadarChart() {
    const canvas = document.getElementById('radarChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    
    // 准备数据
    const labels = mockData.dataSources.map(s => s.name);
    const data = mockData.dataSources.map(s => s.count);
    const colors = mockData.dataSources.map(s => s.color);
    
    // 销毁旧实例
    if (radarChartInstance) {
        radarChartInstance.destroy();
    }
    
    // 创建新图表
    radarChartInstance = new Chart(ctx, {
        type: 'radar',
        data: {
            labels: labels,
            datasets: [{
                label: '热点数量',
                data: data,
                backgroundColor: 'rgba(0, 240, 255, 0.2)',
                borderColor: '#00f0ff',
                borderWidth: 3,
                pointBackgroundColor: colors,
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 6,
                pointHoverRadius: 8,
                pointHoverBackgroundColor: colors,
                pointHoverBorderColor: '#fff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: true,
                    position: 'top',
                    labels: {
                        color: '#00f0ff',
                        font: {
                            family: 'Orbitron',
                            size: 14,
                            weight: 'bold'
                        },
                        padding: 20
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(10, 14, 39, 0.9)',
                    titleColor: '#00f0ff',
                    bodyColor: '#00ff41',
                    borderColor: '#00f0ff',
                    borderWidth: 2,
                    padding: 12,
                    titleFont: {
                        family: 'Orbitron',
                        size: 14,
                        weight: 'bold'
                    },
                    bodyFont: {
                        family: 'Rajdhani',
                        size: 13
                    },
                    callbacks: {
                        label: function(context) {
                            return `热点数: ${context.parsed.r} 条`;
                        }
                    }
                }
            },
            scales: {
                r: {
                    angleLines: {
                        color: 'rgba(0, 240, 255, 0.2)',
                        lineWidth: 1
                    },
                    grid: {
                        color: 'rgba(0, 240, 255, 0.2)',
                        lineWidth: 1
                    },
                    pointLabels: {
                        color: '#00f0ff',
                        font: {
                            family: 'Orbitron',
                            size: 13,
                            weight: 'bold'
                        },
                        padding: 10
                    },
                    ticks: {
                        color: '#00ff41',
                        backdropColor: 'transparent',
                        font: {
                            family: 'Orbitron',
                            size: 11
                        },
                        stepSize: 2,
                        showLabelBackdrop: false
                    },
                    suggestedMin: 0,
                    suggestedMax: 10
                }
            },
            animation: {
                duration: 1500,
                easing: 'easeInOutQuart'
            }
        }
    });
    
    // 初始化数据源列表
    initDataSources();
}

// 初始化数据源状态列表
function initDataSources() {
    const container = document.getElementById('data-sources');
    if (!container) return;
    
    container.innerHTML = mockData.dataSources.map(source => `
        <div class="source-item">
            <div class="source-indicator ${source.active ? 'active' : 'inactive'}"></div>
            <div class="source-info">
                <div class="source-name">${source.name}</div>
                <div class="source-count">${source.count} 条热点</div>
            </div>
        </div>
    `).join('');
}

// 更新雷达图数据
function updateRadarData(newData) {
    if (!radarChartInstance) return;
    
    radarChartInstance.data.datasets[0].data = newData.map(s => s.count);
    radarChartInstance.update();
    
    // 同时更新数据源列表
    initDataSources();
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', () => {
    // 等待Chart.js加载
    if (typeof Chart !== 'undefined') {
        initRadarChart();
    } else {
        console.error('❌ Chart.js 未加载');
    }
});

// 导出函数
window.initRadarChart = initRadarChart;
window.updateRadarData = updateRadarData;