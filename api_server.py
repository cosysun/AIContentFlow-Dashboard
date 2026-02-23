#!/usr/bin/env python3
"""
AIContentFlow Dashboard API Server
提供后端API接口支持Dashboard前端
"""

import os
import json
import subprocess
from datetime import datetime
from flask import Flask, jsonify, request, send_from_directory
from flask_cors import CORS

app = Flask(__name__, static_folder='.')
CORS(app)

# 配置路径
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
WORKFLOW_DIR = os.path.join(os.path.dirname(BASE_DIR), 'AIContentFlow')
REPORT_PATH = os.path.join(WORKFLOW_DIR, 'outputs', 'topic_monitor_report.md')
ARCHIVE_PATH = os.path.join(os.path.dirname(BASE_DIR), 'AI-Content-Archive', 'output')

# ===================================
# 静态文件服务
# ===================================

@app.route('/')
def index():
    """首页"""
    return send_from_directory('.', 'index.html')

@app.route('/<path:path>')
def static_files(path):
    """静态文件"""
    return send_from_directory('.', path)

# ===================================
# API接口
# ===================================

@app.route('/api/workflows', methods=['GET'])
def get_workflows():
    """获取工作流状态"""
    try:
        workflows = [
            {
                'id': 1,
                'name': 'Monitor',
                'title': '热点监控',
                'status': 'running',
                'nextRun': '2026-02-24 07:00',
                'lastRun': '2026-02-23 07:00',
                'successRate': 98,
                'description': '每日自动采集6大数据源'
            },
            {
                'id': 2,
                'name': 'Scorer',
                'title': '智能评分',
                'status': 'completed',
                'lastRun': '2026-02-23 07:01',
                'successRate': 95,
                'description': '多维度评估话题价值'
            },
            {
                'id': 3,
                'name': 'Writer',
                'title': '内容创作',
                'status': 'waiting',
                'currentStage': '等待选题确认',
                'successRate': 92,
                'description': '八段式创作工作流'
            },
            {
                'id': 4,
                'name': 'Publisher',
                'title': '发布归档',
                'status': 'completed',
                'lastRun': '2026-02-23 14:30',
                'successRate': 100,
                'description': '自动推送到GitHub'
            }
        ]
        return jsonify({'success': True, 'data': workflows})
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/api/monitor', methods=['GET'])
def get_monitor_report():
    """获取监控报告"""
    try:
        if os.path.exists(REPORT_PATH):
            with open(REPORT_PATH, 'r', encoding='utf-8') as f:
                content = f.read()
            
            # 解析报告内容（简化版）
            data = {
                'date': datetime.now().strftime('%Y-%m-%d'),
                'content': content,
                'sources': [
                    {'name': '36氪', 'count': 8, 'active': True},
                    {'name': '虎嗅', 'count': 7, 'active': True},
                    {'name': '少数派', 'count': 6, 'active': True},
                    {'name': '机器之心', 'count': 9, 'active': True},
                    {'name': 'InfoQ', 'count': 5, 'active': True},
                    {'name': 'Brave', 'count': 7, 'active': True}
                ]
            }
            return jsonify({'success': True, 'data': data})
        else:
            return jsonify({'success': False, 'error': '报告文件不存在'}), 404
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/api/monitor', methods=['POST'])
def trigger_monitor():
    """手动触发监控任务"""
    try:
        script_path = os.path.join(WORKFLOW_DIR, 'run_monitor.sh')
        if os.path.exists(script_path):
            subprocess.Popen(['bash', script_path])
            return jsonify({'success': True, 'message': '监控任务已启动'})
        else:
            return jsonify({'success': False, 'error': '脚本不存在'}), 404
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/api/topics', methods=['GET'])
def get_topics():
    """获取选题列表"""
    try:
        # 从报告文件解析Top 5选题
        topics = [
            {
                'rank': 1,
                'title': 'NanoClaw极简主义革命',
                'tags': ['开源工具', '技术科普'],
                'score': 92,
                'heat': 392,
                'sources': 5,
                'description': '从43万行到500行的代码缩减之旅，探索极简主义在AI工具中的实践'
            },
            {
                'rank': 2,
                'title': 'Claude-Mem跨会话记忆',
                'tags': ['AI工具', 'GitHub'],
                'score': 88,
                'heat': 406,
                'sources': 4,
                'description': 'GitHub Trending榜首项目，实现AI编程助手的持久化记忆功能'
            }
        ]
        return jsonify({'success': True, 'data': topics})
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/api/writer/start', methods=['POST'])
def start_creation():
    """启动创作流程"""
    try:
        data = request.get_json()
        topic_id = data.get('topicId')
        
        # 触发创作脚本
        script_path = os.path.join(WORKFLOW_DIR, 'run_writer.sh')
        if os.path.exists(script_path):
            subprocess.Popen(['bash', script_path, str(topic_id)])
            return jsonify({'success': True, 'message': f'创作流程已启动，选题ID: {topic_id}'})
        else:
            return jsonify({'success': False, 'error': '脚本不存在'}), 404
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/api/archives', methods=['GET'])
def get_archives():
    """获取归档列表"""
    try:
        archives = []
        if os.path.exists(ARCHIVE_PATH):
            for root, dirs, files in os.walk(ARCHIVE_PATH):
                for file in files:
                    if file.endswith('.md'):
                        file_path = os.path.join(root, file)
                        stat = os.stat(file_path)
                        archives.append({
                            'id': len(archives) + 1,
                            'title': file.replace('.md', ''),
                            'date': datetime.fromtimestamp(stat.st_mtime).strftime('%Y-%m-%d'),
                            'path': file_path,
                            'size': stat.st_size
                        })
        
        archives.sort(key=lambda x: x['date'], reverse=True)
        return jsonify({'success': True, 'data': archives})
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/api/cron/list', methods=['GET'])
def get_cron_jobs():
    """获取定时任务列表"""
    try:
        # 读取crontab
        result = subprocess.run(['crontab', '-l'], capture_output=True, text=True)
        cron_lines = result.stdout.strip().split('\n')
        
        jobs = []
        for line in cron_lines:
            if 'AIContentFlow' in line:
                parts = line.split()
                if len(parts) >= 6:
                    jobs.append({
                        'schedule': ' '.join(parts[:5]),
                        'command': ' '.join(parts[5:]),
                        'enabled': True
                    })
        
        return jsonify({'success': True, 'data': jobs})
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/api/files/read', methods=['GET'])
def read_file():
    """读取文件"""
    try:
        file_path = request.args.get('path')
        if not file_path or not os.path.exists(file_path):
            return jsonify({'success': False, 'error': '文件不存在'}), 404
        
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        return jsonify({'success': True, 'data': {'content': content}})
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/api/system/status', methods=['GET'])
def get_system_status():
    """获取系统状态"""
    try:
        status = {
            'online': True,
            'time': datetime.now().strftime('%Y-%m-%d %H:%M:%S'),
            'taskCount': 2,
            'diskUsage': get_disk_usage(),
            'cpuUsage': get_cpu_usage()
        }
        return jsonify({'success': True, 'data': status})
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

# ===================================
# 工具函数
# ===================================

def get_disk_usage():
    """获取磁盘使用率"""
    try:
        result = subprocess.run(['df', '-h', '/'], capture_output=True, text=True)
        lines = result.stdout.strip().split('\n')
        if len(lines) > 1:
            parts = lines[1].split()
            return parts[4].replace('%', '')
    except:
        pass
    return 0

def get_cpu_usage():
    """获取CPU使用率"""
    try:
        result = subprocess.run(['top', '-bn1'], capture_output=True, text=True)
        for line in result.stdout.split('\n'):
            if 'Cpu(s)' in line:
                parts = line.split()
                return parts[1].replace('%', '')
    except:
        pass
    return 0

# ===================================
# 启动服务
# ===================================

if __name__ == '__main__':
    print('🚀 启动 AIContentFlow Dashboard API Server')
    print(f'📂 工作目录: {BASE_DIR}')
    print(f'📊 监控报告: {REPORT_PATH}')
    print(f'📚 归档路径: {ARCHIVE_PATH}')
    print('=' * 50)
    
    # 开发模式：使用Flask内置服务器
    app.run(host='0.0.0.0', port=8080, debug=True)
    
    # 生产模式：使用gunicorn
    # gunicorn -w 4 -b 0.0.0.0:8080 api_server:app