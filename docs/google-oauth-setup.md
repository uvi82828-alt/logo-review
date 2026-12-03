# Google OAuth 登录集成指南

## 概述

LogoReview.org 现已支持 Google OAuth 登录功能。用户可以使用 Google 账号登录，保存分析历史记录。

## 实现的功能

- ✅ Google OAuth 登录/注册
- ✅ 用户头像和姓名显示
- ✅ 登出功能
- ✅ 自动创建/关联用户账号
- ✅ 会话管理

## 技术实现

### 1. 数据库 Schema

用户表 (`users`) 已添加以下字段：

```sql
- name TEXT              -- 用户姓名
- image TEXT             -- 用户头像 URL
- oauth_provider TEXT    -- OAuth 提供商 ('google')
- oauth_id TEXT          -- 提供商用户 ID
- updated_at DATETIME    -- 更新时间
```

### 2. 核心文件

| 文件 | 说明 |
|------|------|
| `lib/auth.ts` | NextAuth.js 配置 |
| `lib/db/users.ts` | D1 用户适配器 |
| `app/api/auth/[...nextauth]/route.ts` | Auth API 路由 |
| `app/login/page.tsx` | 登录页面 |
| `components/user-menu.tsx` | 用户菜单组件 |
| `components/session-provider.tsx` | 会话 Provider |

### 3. 环境变量

需要在 `.env.local` 和 Cloudflare Workers Secrets 中配置：

```bash
# Google OAuth
GOOGLE_CLIENT_ID=your-client-id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your-client-secret

# NextAuth
NEXTAUTH_URL=https://logoreview.org
NEXTAUTH_SECRET=随机生成的密钥（至少 32 字符）
```

## 配置步骤

### 步骤 1: 创建 Google OAuth 凭证

1. 访问 [Google Cloud Console](https://console.cloud.google.com/apis/credentials)
2. 创建新项目或选择现有项目
3. 转到 "APIs & Services" → "Credentials"
4. 点击 "Create Credentials" → "OAuth client ID"
5. 选择 "Web application"
6. 配置授权重定向 URI：
   - 生产环境: `https://logoreview.org/api/auth/callback/google`
   - 测试环境: `http://localhost:3000/api/auth/callback/google`
7. 获取 Client ID 和 Client Secret

### 步骤 2: 配置环境变量

#### 本地开发 (.env.local)

```bash
GOOGLE_CLIENT_ID=你的_client_id
GOOGLE_CLIENT_SECRET=你的_client_secret
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=$(openssl rand -base64 32)
```

#### Cloudflare Workers (生产环境)

```bash
# 使用 wrangler 设置 secrets
wrangler secret put GOOGLE_CLIENT_ID
wrangler secret put GOOGLE_CLIENT_SECRET
wrangler secret put NEXTAUTH_URL
wrangler secret put NEXTAUTH_SECRET
```

### 步骤 3: 运行数据库迁移

在 Cloudflare Dashboard → D1 Console 中执行：

```sql
ALTER TABLE users ADD COLUMN name TEXT;
ALTER TABLE users ADD COLUMN image TEXT;
ALTER TABLE users ADD COLUMN oauth_provider TEXT;
ALTER TABLE users ADD COLUMN oauth_id TEXT;
ALTER TABLE users ADD COLUMN updated_at DATETIME DEFAULT CURRENT_TIMESTAMP;

CREATE INDEX IF NOT EXISTS idx_users_oauth ON users(oauth_provider, oauth_id);
```

或者使用迁移脚本：

```bash
wrangler d1 execute logo-review-db --file=database/migrations/001_add_oauth_fields.sql
```

### 步骤 4: 部署

```bash
npm run deploy
```

## 用户流程

1. **首次登录**：
   - 用户点击 "Sign In"
   - 选择 Google 登录
   - 授权后自动创建账号
   - 显示用户头像和姓名

2. **后续登录**：
   - 用户点击头像/姓名
   - 选择 "Sign Out" 登出
   - 或点击头像查看账户信息

## 安全说明

- ✅ OAuth 凭证存储在 Cloudflare Workers Secrets 中
- ✅ 密钥不会暴露给客户端
- ✅ 会话使用 JWT 管理
- ✅ 用户数据存储在 D1 数据库
- ⚠️ 需要配置正确的 NEXTAUTH_SECRET

## 故障排查

### 登录失败

1. 检查 Google Cloud Console 中的授权重定向 URI 是否正确
2. 检查环境变量是否正确配置
3. 查看 Cloudflare Workers 日志

### 用户创建失败

1. 检查 D1 数据库迁移是否已执行
2. 查看 `users` 表结构是否包含 OAuth 字段

### 会话问题

1. 检查 `NEXTAUTH_SECRET` 是否配置
2. 检查 `NEXTAUTH_URL` 是否正确

## 下一步

- [ ] 添加用户历史记录页面
- [ ] 添加用户设置页面
- [ ] 支持更多 OAuth 提供商（GitHub、Twitter 等）
- [ ] 添加邮箱验证功能

## 相关文档

- [NextAuth.js 文档](https://authjs.dev/)
- [Google OAuth 2.0 文档](https://developers.google.com/identity/protocols/oauth2)
- [Cloudflare D1 文档](https://developers.cloudflare.com/d1/)
