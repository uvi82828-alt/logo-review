# LogoReview.org - Professional Logo Analysis Tool

> 一个面向设计师的专业 Logo 分析工具，基于设计原则提供可执行的建议。

## 项目状态

**当前阶段**: 技术架构完成，核心开发进行中
**版本**: v0.1-dev
**最后更新**: 2026-07-24

## 技术栈

### 前端
- **框架**: Next.js 14 (App Router)
- **UI 库**: Tailwind CSS
- **组件库**: shadcn/ui
- **语言**: TypeScript

### 后端
- **运行时**: Cloudflare Workers
- **数据库**: Cloudflare D1 (SQLite)
- **缓存**: Cloudflare KV
- **存储**: Cloudflare R2

### AI
- **模型**: OpenAI GPT-4 Vision
- **用途**: Logo 图像分析和建议生成

## 快速开始

### 安装依赖

```bash
npm install
```

### 环境变量

创建 `.env.local` 文件：

```env
OPENAI_API_KEY=sk-...
```

### 本地开发

```bash
npm run dev
```

访问 http://localhost:3000

### 部署到 Cloudflare

```bash
# 1. 创建 D1 数据库
npx wrangler d1 create logo-review-db

# 2. 创建 R2 bucket
npx wrangler r2 bucket create logo-review-storage

# 3. 创建 KV namespace
npx wrangler kv:namespace create CACHE

# 4. 更新 wrangler.toml 中的 database_id 和 kv id

# 5. 初始化数据库 schema
npx wrangler d1 execute logo-review-db --file=./database/schema.sql

# 6. 部署
npm run build
npx wrangler deploy
```

## 项目结构

```
logo-review/
├── app/                    # Next.js App Router
│   ├── api/               # API Routes
│   │   └── analyze/       # Logo 分析接口
│   ├── page.tsx           # 首页
│   ├── layout.tsx         # 根布局
│   └── globals.css        # 全局样式
├── components/            # React 组件
│   └── ui/               # shadcn/ui 组件
├── database/             # 数据库相关
│   └── schema.sql        # 数据库 schema
├── lib/                  # 工具函数
│   └── utils.ts          # 通用工具
├── architecture.md       # 技术架构文档
├── wrangler.toml         # Cloudflare Workers 配置
├── tailwind.config.ts    # Tailwind 配置
└── package.json          # 项目依赖
```

## 核心功能

### v0 功能范围

#### ✅ 已完成
- [x] 技术架构设计
- [x] 数据库设计
- [x] AI 分析 Prompt 设计
- [x] 项目初始化
- [x] 核心分析 API 接口

#### 🚧 进行中
- [ ] Logo 上传组件
- [ ] 分析报告页面
- [ ] 分享链接功能
- [ ] 前端 UI 设计

#### 📋 待开发
- [ ] 用户注册/登录
- [ ] 历史记录功能
- [ ] SEO 优化
- [ ] 性能优化
- [ ] 测试覆盖

### v0 不包含

以下功能延后到 v1+：

- ❌ Logo 生成功能
- ❌ Mockups 生成
- ❌ 商标风险检查
- ❌ 付费功能
- ❌ API 开放
- ❌ 白标报告

## 开发计划

| 阶段 | 功能 | 工期 | 状态 |
|------|------|------|------|
| **Phase 1** | 核心功能 | 2 周 | 🚧 进行中 |
| Phase 1.1 | Logo 上传 + 存储 | 3 天 | 📋 待开始 |
| Phase 1.2 | AI 分析集成 | 4 天 | ✅ 已完成 |
| Phase 1.3 | 报告页面展示 | 3 天 | 📋 待开始 |
| Phase 1.4 | 分享链接功能 | 2 天 | 📋 待开始 |
| **Phase 2** | 用户系统 | 1 周 | 📋 待开始 |
| **Phase 3** | 优化与测试 | 1 周 | 📋 待开始 |
| **Phase 4** | 部署与上线 | 3 天 | 📋 待开始 |

**预计总工期**: 4-5 周

## API 文档

### POST /api/analyze

上传并分析 Logo

**请求**:
```json
{
  "logo": "data:image/png;base64,iVBORw0KGgo...",
  "format": "png",
  "filename": "my-logo.png"
}
```

**响应**:
```json
{
  "success": true,
  "data": {
    "id": "ana_abc123",
    "overall_score": 78,
    "dimensions": {
      "visual_clarity": {
        "score": 85,
        "explanation": "Logo remains clear at 16x16px",
        "issues": []
      },
      // ... 其他维度
    },
    "suggestions": [
      {
        "priority": "high",
        "dimension": "contrast_accessibility",
        "title": "Increase contrast ratio",
        "description": "Current contrast is 3.2:1...",
        "actionable": "Darken primary colors by 20%"
      }
    ],
    "share_link": "https://logoreview.org/share/shr_xyz789",
    "created_at": "2026-07-24T10:30:00Z"
  }
}
```

## 成本估算

### AI 成本（GPT-4 Vision）

- **单次分析**: ~$0.015
- **月度（1000次）**: ~$15
- **预估（10K次）**: ~$150

### Cloudflare 成本

- **Workers**: 免费额度 100K 请求/天
- **D1**: 免费额度 5GB 存储
- **R2**: 免费额度 10GB 存储
- **KV**: 免费额度 1GB 存储

**初期月度成本**: < $50

## 贡献指南

### 代码规范

- 使用 TypeScript
- 遵循 ESLint 规则
- 组件使用函数式写法
- API 使用 Next.js App Router

### Git 工作流

```bash
# 功能开发
git checkout -b feature/xxx

# 提交代码
git commit -m "feat: add xxx"

# 推送到远程
git push origin feature/xxx

# 创建 Pull Request
```

## 监控与日志

- **应用性能**: Cloudflare Analytics
- **错误追踪**: Sentry (计划中)
- **用户行为**: Google Analytics 4
- **AI 调用**: OpenAI Usage Dashboard

## 安全措施

- ✅ 文件类型校验（JPG/PNG/SVG）
- ✅ 文件大小限制（5MB）
- ✅ 输入验证（Zod schema）
- ✅ Rate Limiting（计划中）
- ✅ CSRF 保护（Next.js 内置）

## 许可证

Proprietary - All rights reserved

## 联系方式

- **负责人**: 开尚书
- **团队**: AI出海风来
- **邮箱**: support@logoreview.org

---

**构建日期**: 2026-07-24
**维护者**: 开尚书
