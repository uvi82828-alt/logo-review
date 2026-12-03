#!/usr/bin/env python3
"""
激活 Cloudflare Worker 版本
"""

import requests
import json

# 配置
ACCOUNT_ID = "d274535184312a4e1863b611f34a242e"
API_TOKEN = "..."
SCRIPT_NAME = "logo-review"
WORKER_VERSION_ID = "45c350f0-5d5c-493e-b83e-ca13a537ec52"

def activate_worker_version():
    """激活 worker 版本"""
    # 方法 1: 尝试使用 /deployments 端点
    url = f"https://api.cloudflare.com/client/v4/accounts/{ACCOUNT_ID}/workers/scripts/{SCRIPT_NAME}/deployments"
    
    headers = {
        'Authorization': f'Bearer {API_TOKEN}',
        'Content-Type': 'application/json'
    }
    
    data = {
        "worker_version_id": WORKER_VERSION_ID,
        "strategy": {
            "type": "full"
        }
    }
    
    print(f"正在激活 Worker 版本 {WORKER_VERSION_ID}...")
    response = requests.post(url, headers=headers, json=data)
    
    result = response.json()
    
    if result.get('success'):
        print(f"✓ Worker 版本激活成功！")
        print(f"部署 ID: {result['result'].get('id')}")
        return True
    else:
        print(f"❌ 激活失败: {result.get('errors', result)}")
        return False

def check_worker_status():
    """检查 worker 状态"""
    url = f"https://api.cloudflare.com/client/v4/accounts/{ACCOUNT_ID}/workers/scripts/{SCRIPT_NAME}"
    
    headers = {
        'Authorization': f'Bearer {API_TOKEN}',
        'Content-Type': 'application/json'
    }
    
    print("检查 Worker 状态...")
    response = requests.get(url, headers=headers)
    
    result = response.json()
    
    if result.get('success'):
        print(f"✓ Worker 已部署")
        print(f"当前版本: {result['result'].get('latest_version', {}).get('id')}")
        return True
    else:
        print(f"状态检查失败: {result}")
        return False

if __name__ == "__main__":
    print("=" * 60)
    print("激活 Cloudflare Worker 版本")
    print("=" * 60)
    
    # 先检查状态
    check_worker_status()
    
    # 激活版本
    activate_worker_version()
    
    print("\n" + "=" * 60)
    print(f"网站: https://logoreview.org")
    print("=" * 60)
