# LogoReview.org 技术架构文档

## 一、系统概述

**项目**: LogoReview.org - 专业 Logo 分析工具
**版本**: v0.1
**日期**: 2026-07-24
**负责人**: 开尚书

### 核心功能
1. 免费上传 Logo 并获取专业分析报告
2. 8 项设计维度测试（视觉清晰度、对比度、色彩和谐度等）
3. AI 生成可执行改进建议
4. 分享链接（7 天有效期）
5. 可选注册保存历史记录

---

## 二、技术栈

| 层级 | 技术选型 | 版本 | 理由 |
|------|----------|------|------|
| **前端框架** | Next.js | 14.x (App Router) | SSR/SSG 支持，SEO 友好，React 生态成熟 |
| **UI 库** | Tailwind CSS | 3.x | 快速开发，响应式设计 |
| **组件库** | shadcn/ui | Latest | 可复用组件，设计系统统一 |
| **运行时** | Cloudflare Workers | - | 边缘计算，全球低延迟 |
| **数据库** | Cloudflare D1 | - | Serverless SQLite，Workers 原生集成 |
| **缓存** | Cloudflare KV | - | 快速键值存储 |
| **文件存储** | Cloudflare R2 | - | S3 兼容对象存储，零出口流量费 |
| **AI 引擎** | OpenAI GPT-4 Vision | gpt-4o | 图像理解能力强，结构化输出稳定 |
| **部署平台** | Cloudflare Pages + Workers | - | 全栈部署，CDN 自动优化 |

---

## 三、系统架构

### 3.1 架构图

```
┌─────────────────────────────────────────────────────────────┐
│                     Cloudflare Edge Network                  │
│                                                               │
│  ┌──────────────┐   ┌──────────────┐   ┌──────────────┐    │
│  │   Pages      │   │   Workers    │   │      R2      │    │
│  │  (Frontend)  │←─→│  (Backend)   │←─→│  (Storage)   │    │
│  │  Next.js     │   │  API Routes  │   │  Logo Files  │    │
│  └──────────────┘   └──────────────┘   └──────────────┘    │
│         ↓                   ↓                               │
│  ┌──────────────┐   ┌──────────────┐                        │
│  │     D1       │   │      KV      │                        │
│  │  (Database)  │   │   (Cache)    │                        │
│  │  SQLite      │   │  Share Links │                        │
│  └──────────────┘   └──────────────┘                        │
└─────────────────────────────────────────────────────────────┘
                          ↓
          ┌────────────────────────────┐
          │   External AI Service      │
          │   OpenAI GPT-4 Vision API  │
          └────────────────────────────┘
```

### 3.2 请求流程

```
用户访问
  → Cloudflare CDN (全球节点)
    → Next.js SSR/SSG 页面
      → 用户上传 Logo
        → Workers API 处理
          → R2 存储文件
            → GPT-4 Vision 分析
              → D1 保存结果
                → KV 缓存分享链接
                  → 返回分析报告
```

---

## 四、数据库设计

### 4.1 表结构

#### users（用户表）

```sql
CREATE TABLE users (
    id TEXT PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    last_login DATETIME
);

CREATE INDEX idx_users_email ON users(email);
```

#### analyses（分析记录表）

```sql
CREATE TABLE analyses (
    id TEXT PRIMARY KEY,
    user_id TEXT REFERENCES users(id) ON DELETE CASCADE,
    logo_url TEXT NOT NULL,
    logo_storage_key TEXT NOT NULL,
    
    -- 8 项测试维度评分 (0-100)
    overall_score INTEGER NOT NULL,
    visual_clarity_score INTEGER NOT NULL,
    contrast_accessibility_score INTEGER NOT NULL,
    color_harmony_score INTEGER NOT NULL,
    scalability_score INTEGER NOT NULL,
    shape_balance_score INTEGER NOT NULL,
    typography_score INTEGER,
    uniqueness_score INTEGER NOT NULL,
    versatility_score INTEGER NOT NULL,
    
    -- AI 建议详情（JSON 格式）
    suggestions TEXT NOT NULL,
    
    -- 元数据
    file_size INTEGER,
    file_format TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    expires_at DATETIME
);

CREATE INDEX idx_analyses_user ON analyses(user_id);
CREATE INDEX idx_analyses_created ON analyses(created_at DESC);
```

#### share_links（分享链接表）

```sql
CREATE TABLE share_links (
    id TEXT PRIMARY KEY UNIQUE,
    analysis_id TEXT NOT NULL REFERENCES analyses(id) ON DELETE CASCADE,
    expires_at DATETIME NOT NULL,
    view_count INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_share_links_analysis ON share_links(analysis_id);
CREATE INDEX idx_share_links_expires ON share_links(expires_at);
```

### 4.2 数据关系

```
users (可选)
  ↓ 1:N
analyses
  ↓ 1:1
share_links
```

---

## 五、API 设计

### 5.1 端点列表

| 端点 | 方法 | 功能 | 认证 |
|------|------|------|------|
| `/api/analyze` | POST | 上传并分析 Logo | 无需 |
| `/api/report/[id]` | GET | 获取分析报告 | 无需 |
| `/api/share/[id]` | GET | 获取分享链接页面 | 无需 |
| `/api/auth/register` | POST | 用户注册 | 无需 |
| `/api/auth/login` | POST | 用户登录 | 无需 |
| `/api/history` | GET | 获取历史分析 | JWT |
| `/api/history/[id]` | DELETE | 删除历史记录 | JWT |

### 5.2 核心接口详细设计

#### POST /api/analyze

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
  "id": "ana_abc123",
  "overall_score": 78,
  "dimensions": {
    "visual_clarity": {
      "score": 85,
      "explanation": "Logo remains clear at 16x16px",
      "issues": []
    },
    "contrast_accessibility": {
      "score": 72,
      "explanation": "Contrast ratio 3.2:1, below WCAG AA",
      "issues": ["Low contrast on dark backgrounds"]
    },
    ...
  },
  "suggestions": [
    {
      "priority": "high",
      "dimension": "contrast_accessibility",
      "title": "Increase contrast ratio",
      "description": "Current contrast is 3.2:1. Increase to at least 4.5:1 for WCAG AA compliance.",
      "actionable": "Darken primary colors by 20% or lighten background"
    },
    ...
  ],
  "share_link": "https://logoreview.org/share/shr_xyz789",
  "created_at": "2026-07-24T10:30:00Z"
}
```

---

## 六、AI 分析引擎

### 6.1 GPT-4 Vision Prompt 设计

**系统提示词**:
```
You are a professional logo design analyst. Analyze the uploaded logo based on 8 design dimensions:
1. Visual Clarity - readability at different sizes
2. Contrast & Accessibility - color contrast, colorblind simulation
3. Color Harmony - color theory principles
4. Scalability - adaptation across media
5. Shape & Balance - optical weight, symmetry
6. Typography - font choice and brand alignment
7. Uniqueness - distinctiveness vs common logos
8. Versatility - adaptation across backgrounds

For each dimension, provide:
- A score from 0-100
- A brief explanation (1-2 sentences)
- Specific issues if any

Then provide 3-5 actionable improvement suggestions with priority levels (high/medium/low).

Output in JSON format:
{
  "dimensions": {
    "dimension_name": {
      "score": 0-100,
      "explanation": "...",
      "issues": ["..."]
    }
  },
  "suggestions": [
    {
      "priority": "high/medium/low",
      "dimension": "...",
      "title": "...",
      "description": "...",
      "actionable": "..."
    }
  ]
}
```

### 6.2 成本估算

| 项目 | 单价 | 预估用量 | 月成本 |
|------|------|----------|--------|
| GPT-4 Vision Input | $0.005/1K tokens | ~500 tokens/分析 | $0.0025/次 |
| GPT-4 Vision Output | $0.015/1K tokens | ~800 tokens/分析 | $0.012/次 |
| **单次分析成本** | - | - | **~$0.015** |
| **月度成本（1000次）** | - | - | **~$15** |

---

## 七、部署方案

### 7.1 Cloudflare 配置

#### wrangler.toml

```toml
name = "logo-review"
main = "src/worker.js"
compatibility_date = "2024-01-01"

[site]
bucket = ".next"

[[d1_databases]]
binding = "DB"
database_name = "logo-review-db"
database_id = "xxx-xxx-xxx"

[[r2_buckets]]
binding = "STORAGE"
bucket_name = "logo-review-storage"

[[kv_namespaces]]
binding = "CACHE"
id = "xxx-xxx-xxx"

[vars]
ENVIRONMENT = "production"
```

### 7.2 部署流程

```bash
# 1. 构建前端
npm run build

# 2. 部署到 Cloudflare
npx wrangler deploy

# 3. 初始化数据库
npx wrangler d1 execute logo-review-db --file=./schema.sql

# 4. 创建 R2 bucket
npx wrangler r2 bucket create logo-review-storage
```

### 7.3 CI/CD 配置

```yaml
# .github/workflows/deploy.yml
name: Deploy to Cloudflare
on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm ci
      - run: npm run build
      - run: npx wrangler deploy
        env:
          CLOUDFLARE_API_TOKEN: ${{ secrets.CLOUDFLARE_API_TOKEN }}
```

---

## 八、性能优化

### 8.1 前端优化

- **SSG**: 首页、关于页、隐私政策等静态页面
- **SSR**: 分析报告页（动态内容）
- **图片优化**: Next.js Image 组件自动优化
- **字体优化**: 使用 `next/font` 加载系统字体

### 8.2 后端优化

- **边缘缓存**: Workers 在全球边缘节点运行
- **KV 缓存**: 分享链接结果缓存 7 天
- **R2 CDN**: Logo 文件通过 Cloudflare CDN 分发
- **并发控制**: 限制单用户并发请求数

### 8.3 目标性能指标

| 指标 | 目标值 | 监控工具 |
|------|--------|----------|
| 页面加载时间 | < 2s | Lighthouse |
| API 响应时间 | < 30s | Cloudflare Analytics |
| Lighthouse Score | > 90 | PageSpeed Insights |
| 可用性 | > 99.5% | Cloudflare Status |

---

## 九、安全措施

### 9.1 文件上传安全

- **文件类型校验**: 仅允许 JPG/PNG/SVG
- **文件大小限制**: 最大 5MB
- **病毒扫描**: 可选集成 ClamAV
- **文件重命名**: UUID 重命名防止路径攻击

### 9.2 API 安全

- **Rate Limiting**: 单 IP 10 次/分钟
- **CSRF 保护**: Next.js 内置 CSRF token
- **输入验证**: Zod schema 验证所有输入
- **输出编码**: 防止 XSS 攻击

### 9.3 数据安全

- **密码加密**: bcrypt (cost factor 12)
- **HTTPS 强制**: Cloudflare 自动 HTTPS
- **数据隔离**: 每个用户数据独立存储
- **定期清理**: 自动清理过期分享链接

---

## 十、监控与日志

### 10.1 监控指标

- **应用性能**: Cloudflare Analytics
- **错误追踪**: Sentry (可选)
- **用户行为**: Google Analytics 4
- **AI 调用**: OpenAI Usage Dashboard

### 10.2 日志策略

```javascript
// Workers 日志示例
export default {
  async fetch(request, env, ctx) {
    console.log({
      timestamp: new Date().toISOString(),
      method: request.method,
      url: request.url,
      userAgent: request.headers.get('user-agent'),
      ip: request.headers.get('cf-connecting-ip')
    });
    
    // ... 业务逻辑
  }
}
```

---

## 十一、开发计划

### 11.1 开发阶段

| 阶段 | 功能 | 工期 | 优先级 |
|------|------|------|--------|
| **Phase 1** | 核心功能开发 | 2 周 | P0 |
| Phase 1.1 | Logo 上传 + 存储 | 3 天 | P0 |
| Phase 1.2 | AI 分析集成 | 4 天 | P0 |
| Phase 1.3 | 报告页面展示 | 3 天 | P0 |
| Phase 1.4 | 分享链接功能 | 2 天 | P0 |
| **Phase 2** | 用户系统 | 1 周 | P1 |
| Phase 2.1 | 注册/登录 | 3 天 | P1 |
| Phase 2.2 | 历史记录 | 2 天 | P1 |
| Phase 2.3 | 用户面板 | 2 天 | P1 |
| **Phase 3** | 优化与测试 | 1 周 | P2 |
| Phase 3.1 | 性能优化 | 3 天 | P2 |
| Phase 3.2 | SEO 优化 | 2 天 | P2 |
| Phase 3.3 | 端到端测试 | 2 天 | P2 |
| **Phase 4** | 部署与上线 | 3 天 | P0 |

**总工期**: ~4-5 周

### 11.2 技术风险评估

| 风险 | 等级 | 缓解措施 |
|------|------|----------|
| AI API 限流 | P1 | 实现请求队列，降级到缓存结果 |
| 文件上传失败 | P2 | 客户端重试机制，本地存储降级 |
| 数据库性能 | P2 | D1 读写分离，KV 缓存热点数据 |
| 部署失败 | P1 | CI/CD 自动化测试，回滚机制 |

---

## 十二、后续扩展（v1）

### 12.1 功能扩展

- 商标风险检查（USPTO 集成）
- Mockup 预览生成
- PDF 报告导出
- 白标报告定制
- API 开放

### 12.2 技术扩展

- 多 AI 模型对比分析
- 用户行为数据训练自定义模型
- 实时协作功能（WebSocket）
- 移动端 App（React Native）

---

**文档状态**: FINAL
**最后更新**: 2026-07-24
**负责人**: 开尚书
