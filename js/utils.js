// ===================================
// 工具函数库
// ===================================

// 日期时间格式化
const DateUtils = {
    /**
     * 格式化日期为 YYYY-MM-DD
     */
    formatDate(date) {
        if (typeof date === 'string') {
            date = new Date(date);
        }
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    },
    
    /**
     * 格式化时间为 HH:MM:SS
     */
    formatTime(date) {
        if (typeof date === 'string') {
            date = new Date(date);
        }
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        const seconds = String(date.getSeconds()).padStart(2, '0');
        return `${hours}:${minutes}:${seconds}`;
    },
    
    /**
     * 格式化日期时间为 YYYY-MM-DD HH:MM:SS
     */
    formatDateTime(date) {
        return `${this.formatDate(date)} ${this.formatTime(date)}`;
    },
    
    /**
     * 计算相对时间（如：3小时前）
     */
    relativeTime(date) {
        if (typeof date === 'string') {
            date = new Date(date);
        }
        const now = new Date();
        const diff = now - date;
        const seconds = Math.floor(diff / 1000);
        const minutes = Math.floor(seconds / 60);
        const hours = Math.floor(minutes / 60);
        const days = Math.floor(hours / 24);
        
        if (days > 0) return `${days}天前`;
        if (hours > 0) return `${hours}小时前`;
        if (minutes > 0) return `${minutes}分钟前`;
        return '刚刚';
    }
};

// 数字格式化
const NumberUtils = {
    /**
     * 格式化大数字（如：1234 -> 1.2K）
     */
    formatLargeNumber(num) {
        if (num >= 1000000) {
            return (num / 1000000).toFixed(1) + 'M';
        }
        if (num >= 1000) {
            return (num / 1000).toFixed(1) + 'K';
        }
        return num.toString();
    },
    
    /**
     * 格式化百分比
     */
    formatPercent(value, total) {
        return ((value / total) * 100).toFixed(1) + '%';
    },
    
    /**
     * 添加千分位分隔符
     */
    addCommas(num) {
        return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    }
};

// 字符串工具
const StringUtils = {
    /**
     * 截断字符串
     */
    truncate(str, maxLength, suffix = '...') {
        if (str.length <= maxLength) return str;
        return str.substring(0, maxLength - suffix.length) + suffix;
    },
    
    /**
     * 高亮关键词
     */
    highlight(text, keyword) {
        if (!keyword) return text;
        const regex = new RegExp(`(${keyword})`, 'gi');
        return text.replace(regex, '<mark>$1</mark>');
    },
    
    /**
     * 转义HTML
     */
    escapeHtml(text) {
        const map = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;'
        };
        return text.replace(/[&<>"']/g, m => map[m]);
    }
};

// DOM操作工具
const DOMUtils = {
    /**
     * 安全获取元素
     */
    getElement(selector) {
        const element = document.querySelector(selector);
        if (!element) {
            console.warn(`⚠️ 元素未找到: ${selector}`);
        }
        return element;
    },
    
    /**
     * 批量获取元素
     */
    getElements(selector) {
        return Array.from(document.querySelectorAll(selector));
    },
    
    /**
     * 创建元素
     */
    createElement(tag, attributes = {}, children = []) {
        const element = document.createElement(tag);
        
        Object.keys(attributes).forEach(key => {
            if (key === 'className') {
                element.className = attributes[key];
            } else if (key === 'dataset') {
                Object.assign(element.dataset, attributes[key]);
            } else {
                element.setAttribute(key, attributes[key]);
            }
        });
        
        children.forEach(child => {
            if (typeof child === 'string') {
                element.appendChild(document.createTextNode(child));
            } else {
                element.appendChild(child);
            }
        });
        
        return element;
    },
    
    /**
     * 平滑滚动到元素
     */
    scrollToElement(selector, offset = 0) {
        const element = this.getElement(selector);
        if (element) {
            const y = element.getBoundingClientRect().top + window.pageYOffset + offset;
            window.scrollTo({ top: y, behavior: 'smooth' });
        }
    }
};

// 本地存储工具
const StorageUtils = {
    /**
     * 保存到LocalStorage
     */
    save(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (error) {
            console.error('❌ LocalStorage保存失败:', error);
            return false;
        }
    },
    
    /**
     * 从LocalStorage读取
     */
    load(key, defaultValue = null) {
        try {
            const value = localStorage.getItem(key);
            return value ? JSON.parse(value) : defaultValue;
        } catch (error) {
            console.error('❌ LocalStorage读取失败:', error);
            return defaultValue;
        }
    },
    
    /**
     * 从LocalStorage删除
     */
    remove(key) {
        try {
            localStorage.removeItem(key);
            return true;
        } catch (error) {
            console.error('❌ LocalStorage删除失败:', error);
            return false;
        }
    },
    
    /**
     * 清空LocalStorage
     */
    clear() {
        try {
            localStorage.clear();
            return true;
        } catch (error) {
            console.error('❌ LocalStorage清空失败:', error);
            return false;
        }
    }
};

// 动画工具
const AnimationUtils = {
    /**
     * 数字动画
     */
    animateNumber(element, from, to, duration = 1000) {
        const startTime = Date.now();
        const range = to - from;
        
        function update() {
            const now = Date.now();
            const progress = Math.min((now - startTime) / duration, 1);
            const easeProgress = 1 - Math.pow(1 - progress, 3); // easeOutCubic
            const current = from + range * easeProgress;
            
            element.textContent = Math.round(current);
            
            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }
        
        requestAnimationFrame(update);
    },
    
    /**
     * 淡入效果
     */
    fadeIn(element, duration = 300) {
        element.style.opacity = '0';
        element.style.display = 'block';
        
        let start = null;
        function animate(timestamp) {
            if (!start) start = timestamp;
            const progress = timestamp - start;
            const opacity = Math.min(progress / duration, 1);
            
            element.style.opacity = opacity;
            
            if (progress < duration) {
                requestAnimationFrame(animate);
            }
        }
        
        requestAnimationFrame(animate);
    },
    
    /**
     * 淡出效果
     */
    fadeOut(element, duration = 300) {
        let start = null;
        function animate(timestamp) {
            if (!start) start = timestamp;
            const progress = timestamp - start;
            const opacity = Math.max(1 - progress / duration, 0);
            
            element.style.opacity = opacity;
            
            if (progress < duration) {
                requestAnimationFrame(animate);
            } else {
                element.style.display = 'none';
            }
        }
        
        requestAnimationFrame(animate);
    }
};

// 防抖和节流
const ThrottleUtils = {
    /**
     * 防抖函数
     */
    debounce(func, wait = 300) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },
    
    /**
     * 节流函数
     */
    throttle(func, wait = 300) {
        let inThrottle;
        return function executedFunction(...args) {
            if (!inThrottle) {
                func(...args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, wait);
            }
        };
    }
};

// 颜色工具
const ColorUtils = {
    /**
     * 十六进制转RGB
     */
    hexToRgb(hex) {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? {
            r: parseInt(result[1], 16),
            g: parseInt(result[2], 16),
            b: parseInt(result[3], 16)
        } : null;
    },
    
    /**
     * RGB转十六进制
     */
    rgbToHex(r, g, b) {
        return '#' + [r, g, b].map(x => {
            const hex = x.toString(16);
            return hex.length === 1 ? '0' + hex : hex;
        }).join('');
    },
    
    /**
     * 随机赛博颜色
     */
    randomCyberColor() {
        const colors = [
            '#00f0ff', '#ff00ff', '#ffff00', 
            '#9d00ff', '#ff006e', '#00ff41'
        ];
        return colors[Math.floor(Math.random() * colors.length)];
    }
};

// 导出所有工具
window.Utils = {
    Date: DateUtils,
    Number: NumberUtils,
    String: StringUtils,
    DOM: DOMUtils,
    Storage: StorageUtils,
    Animation: AnimationUtils,
    Throttle: ThrottleUtils,
    Color: ColorUtils
};