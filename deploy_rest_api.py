#!/usr/bin/env python3
"""
Cloudflare Workers REST API 部署脚本
用于 cfat_ 前缀的 Account API Token
"""

import requests
import hashlib
import os
import json
import base64
from pathlib import Path

# 配置
ACCOUNT_ID = "d274535184312a4e1863b611f34a242e"
with open("/tmp/logo_token.txt") as f:
    API_TOKEN = f.read().strip()
SCRIPT_NAME = "logo-review"
ASSETS_DIR = "/root/projects/logo-review/.open-next/assets"
WORKER_ENTRY = "/root/projects/logo-review/worker-entry.js"

# Bindings 配置（从 wrangler.jsonc 提取）
KV_NAMESPACE_ID = "5f5051342b834b57b209ccb66ab8e56c"
D1_DATABASE_ID = "cf70dd8d-1d72-4ef4-9f2a-5a024cd41d0c"
R2_BUCKET_NAME = "logo-review-storage"

def calculate_file_hash(filepath):
    """计算文件的 MD5 hash"""
    with open(filepath, 'rb') as f:
        return hashlib.md5(f.read()).hexdigest()

def generate_manifest(assets_dir):
    """生成 asset manifest"""
    manifest = {}
    hash_to_file = {}  # 用于后续上传
    
    print(f"正在扫描 {assets_dir}...")
    
    for root, dirs, files in os.walk(assets_dir):
        for file in files:
            file_path = os.path.join(root, file)
            relative_path = '/' + os.path.relpath(file_path, assets_dir)
            
            # 计算 hash 和 size
            file_hash = calculate_file_hash(file_path)
            file_size = os.path.getsize(file_path)
            
            manifest[relative_path] = {
                "hash": file_hash,
                "size": file_size
            }
            
            hash_to_file[file_hash] = file_path
    
    print(f"找到 {len(manifest)} 个文件")
    return manifest, hash_to_file

def submit_manifest(manifest, account_id, api_token, script_name):
    """提交 manifest 并获取 JWT token"""
    url = f"https://api.cloudflare.com/client/v4/accounts/{account_id}/workers/scripts/{script_name}/assets-upload-session"
    
    headers = {
        'Authorization': f'Bearer {api_token}',
        'Content-Type': 'application/json'
    }
    
    data = {"manifest": manifest}
    
    print("正在提交 manifest...")
    response = requests.post(url, headers=headers, json=data)
    
    result = response.json()
    
    if not result.get('success'):
        print(f"❌ 提交 manifest 失败: {result}")
        return None, None
    
    jwt_token = result['result'].get('jwt')
    buckets = result['result'].get('buckets', [])
    
    print(f"✓ Manifest 提交成功，获得 {len(buckets)} 个上传 bucket")
    return jwt_token, buckets

def upload_assets(buckets, hash_to_file, jwt_token, account_id):
    """上传 assets"""
    upload_url = f"https://api.cloudflare.com/client/v4/accounts/{account_id}/workers/assets/upload?base64=true"
    
    for i, bucket in enumerate(buckets):
        print(f"正在上传 bucket {i+1}/{len(buckets)} ({len(bucket)} 个文件)...")
        
        files_dict = {}
        
        for file_hash in bucket:
            if file_hash not in hash_to_file:
                print(f"⚠️  警告: hash {file_hash} 未找到对应文件")
                continue
            
            file_path = hash_to_file[file_hash]
            
            # 读取文件内容
            with open(file_path, 'rb') as f:
                content = f.read()
            
            # Base64 编码
            base64_str = base64.b64encode(content).decode('utf-8')
            
            # field name = hash, content = base64 string
            files_dict[file_hash] = (file_path, base64_str, 'application/octet-stream')
        
        # 上传
        headers = {'Authorization': f'Bearer {jwt_token}'}
        response = requests.post(upload_url, headers=headers, files=files_dict)
        
        result = response.json()
        
        if not result.get('success'):
            print(f"❌ 上传失败: {result.get('errors', result)}")
            return None
        
        # 更新 JWT token
        new_jwt = result.get('result', {}).get('jwt')
        if new_jwt:
            jwt_token = new_jwt
        
        print(f"✓ Bucket {i+1} 上传成功")
    
    return jwt_token

def deploy_worker(jwt_token, account_id, api_token, script_name, worker_entry_path):
    """部署 worker"""
    url = f"https://api.cloudflare.com/client/v4/accounts/{account_id}/workers/scripts/{script_name}"
    
    # 收集模块文件：只上传 worker 实际依赖的模块（handler.mjs 是自包含 bundle，node_modules 冗余）
    module_files = {}
    module_files['worker-entry.js'] = worker_entry_path
    opennext_dir = Path("/root/projects/logo-review/.open-next")
    # 白名单：worker.js 顶层 import + 动态 import 的模块
    REQUIRED_MODULES = [
        ".open-next/worker.js",
        ".open-next/cloudflare/images.js",
        ".open-next/cloudflare/init.js",
        ".open-next/cloudflare/next-env.mjs",
        ".open-next/cloudflare/skew-protection.js",
        ".open-next/middleware/handler.mjs",
        ".open-next/middleware/open-next.config.mjs",
        ".open-next/server-functions/default/handler.mjs",
        ".open-next/.build/durable-objects/queue.js",
        ".open-next/.build/durable-objects/sharded-tag-cache.js",
        ".open-next/.build/durable-objects/bucket-cache-purge.js",
    ]
    for rel in REQUIRED_MODULES:
        full = opennext_dir.parent / rel
        if full.exists():
            module_files[rel] = str(full)
    print(f"共 {len(module_files)} 个模块文件")
    
    # Metadata（assets 在顶层）
    metadata = {
        "main_module": "worker-entry.js",
        "compatibility_date": "2026-07-24",
        "compatibility_flags": ["nodejs_compat", "global_fetch_strictly_public"],
        "assets": {
            "jwt": jwt_token  # completion token
        },
        "bindings": [
            {"type": "kv_namespace", "name": "CACHE", "namespace_id": KV_NAMESPACE_ID},
            {"type": "d1", "name": "DB", "database_id": D1_DATABASE_ID},
            {"type": "r2_bucket", "name": "STORAGE", "bucket_name": R2_BUCKET_NAME},
            {"type": "service", "name": "WORKER_SELF_REFERENCE", "service": "logo-review"},
            {"type": "images", "name": "IMAGES"},
            {"type": "assets", "name": "ASSETS"},
            {"type": "durable_object_namespace", "name": "NEXT_CACHE_DO_QUEUE", "class_name": "DOQueueHandler"},
            {"type": "durable_object_namespace", "name": "NEXT_TAG_CACHE_DO_SHARDED", "class_name": "DOShardedTagCache"},
            {"type": "durable_object_namespace", "name": "NEXT_CACHE_DO_PURGE", "class_name": "BucketCachePurge"}
        ],
        "migrations": {
            "tag": "v1",
            "existing_classes": ["DOQueueHandler", "DOShardedTagCache", "BucketCachePurge"]
        }
    }
    
    files = {}
    for rel, path in module_files.items():
        with open(path, 'rb') as f:
            content = f.read()
        files[rel] = (rel, content, 'application/javascript+module')
    files['metadata'] = (None, json.dumps(metadata), 'application/json')
    
    headers = {'Authorization': f'Bearer {api_token}'}
    
    print("正在部署 worker...")
    response = requests.put(url, headers=headers, files=files)
    
    result = response.json()
    
    if not result.get('success'):
        print(f"❌ Worker 部署失败: {result.get('errors', result)}")
        return False
    
    print(f"✓ Worker 部署成功！")
    print(f"Worker ID: {result['result'].get('id')}")
    
    return True

def main():
    print("=" * 60)
    print("Cloudflare Workers REST API 部署")
    print("=" * 60)
    
    # 步骤 1: 生成 manifest
    manifest, hash_to_file = generate_manifest(ASSETS_DIR)
    
    # 步骤 2: 提交 manifest
    jwt_token, buckets = submit_manifest(manifest, ACCOUNT_ID, API_TOKEN, SCRIPT_NAME)
    
    if not jwt_token:
        return
    
    # 步骤 3: 上传 assets
    final_jwt = upload_assets(buckets, hash_to_file, jwt_token, ACCOUNT_ID)
    
    if not final_jwt:
        return
    
    # 步骤 4: 部署 worker
    success = deploy_worker(final_jwt, ACCOUNT_ID, API_TOKEN, SCRIPT_NAME, WORKER_ENTRY)
    
    if success:
        print("\n" + "=" * 60)
        print("✓ 部署完成！")
        print(f"网站: https://logoreview.org")
        print("=" * 60)

if __name__ == "__main__":
    main()
