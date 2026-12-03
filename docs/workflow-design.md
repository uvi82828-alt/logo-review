# Logo Review Professional Analysis - Workflow Design

## 一、用户视角流程

### 完整用户旅程

```
┌─────────────────────────────────────────────────────────────────┐
│                    Logo Review Analysis Flow                      │
└─────────────────────────────────────────────────────────────────┘

Step 1: Upload Logo
    ↓
Step 2: Brand Information Input
    ↓
Step 3: Analysis Options
    ↓
Step 4: Processing (with progress)
    ↓
Step 5: View Report
    ↓
Step 6: Actions (Download / Share / Refine)
```

---

### Step 1: Upload Logo

**页面：首页 / Upload Zone**

```
┌────────────────────────────────────────┐
│  Upload Your Logo                      │
│  ──────────────────────────            │
│                                        │
│  ┌──────────────────────────┐         │
│  │                          │         │
│  │    Drag & Drop           │         │
│  │    or Click to Upload    │         │
│  │                          │         │
│  │    📁 PNG, JPG, SVG      │         │
│  │    Max 10MB              │         │
│  │                          │         │
│  └──────────────────────────┘         │
│                                        │
│  [Or paste from clipboard]            │
│                                        │
└────────────────────────────────────────┘
```

**输入验证：**
- ✅ 文件格式：PNG, JPG, JPEG, SVG, WEBP
- ✅ 文件大小：≤ 10MB
- ✅ 图片尺寸：推荐 800x600px 以上
- ❌ 拒绝：非图片文件、损坏文件

**上传后预览：**
```
┌────────────────────────────────────────┐
│  Logo Preview                          │
│  ──────────────────────────            │
│                                        │
│  ┌──────────────────┐                 │
│  │                  │                 │
│  │   [Logo Image]   │                 │
│  │                  │                 │
│  └──────────────────┘                 │
│                                        │
│  Filename: brand-logo.png              │
│  Size: 1280x720px (245KB)              │
│                                        │
│  [Remove]              [Continue →]    │
│                                        │
└────────────────────────────────────────┘
```

**系统处理：**
```
1. 接收文件
2. 验证格式和大小
3. 存储到临时位置（R2 或本地）
4. 生成预览缩略图
5. 转换为 Base64 Data URL（供 AI 分析）
6. 如果是 SVG，栅格化为 PNG
```

---

### Step 2: Brand Information Input

**页面：Brand Info Form**

```
┌────────────────────────────────────────────────────────────┐
│  Tell Us About Your Brand                                  │
│  ──────────────────────────────                            │
│                                                            │
│  * Required fields                                         │
│                                                            │
│  ┌─ Brand Basics ─────────────────────────────────────┐   │
│  │                                                    │   │
│  │  Brand Name *                                     │   │
│  │  ┌────────────────────────────────────┐           │   │
│  │  │                                    │           │   │
│  │  └────────────────────────────────────┘           │   │
│  │                                                    │   │
│  │  Industry *                                       │   │
│  │  ┌────────────────────────────────────┐           │   │
│  │  │ Select industry...              ▼  │           │   │
│  │  └────────────────────────────────────┘           │   │
│  │  Options: Technology, Food & Beverage,            │   │
│  │  Fashion, Finance, Healthcare, Education,         │   │
│  │  Entertainment, Retail, Real Estate, Other        │   │
│  │                                                    │   │
│  │  Product/Service *                                │   │
│  │  ┌────────────────────────────────────┐           │   │
│  │  │ What do you sell?                  │           │   │
│  │  └────────────────────────────────────┘           │   │
│  │                                                    │   │
│  └────────────────────────────────────────────────────┘   │
│                                                            │
│  ┌─ Brand Positioning ───────────────────────────────┐   │
│  │                                                    │   │
│  │  Brand Positioning *                              │   │
│  │  ┌────────────────────────────────────┐           │   │
│  │  │ What's your brand personality?     │           │   │
│  │  │                                    │           │   │
│  │  └────────────────────────────────────┘           │   │
│  │  Example: "Premium, innovative, eco-friendly"     │   │
│  │                                                    │   │
│  │  Target Audience *                                │   │
│  │  ┌────────────────────────────────────┐           │   │
│  │  │ Who are your customers?            │           │   │
│  │  └────────────────────────────────────┘           │   │
│  │  Example: "25-40 year old professionals"         │   │
│  │                                                    │   │
│  │  Price Position                                   │   │
│  │  ○ Budget    ○ Mid-range    ● Premium    ○ Luxury │   │
│  │                                                    │   │
│  └────────────────────────────────────────────────────┘   │
│                                                            │
│  ┌─ Brand Keywords * ────────────────────────────────┐   │
│  │                                                    │   │
│  │  Enter 3-5 keywords that describe your brand      │   │
│  │                                                    │   │
│  │  [modern] [trustworthy] [innovative] [+ Add]      │   │
│  │                                                    │   │
│  └────────────────────────────────────────────────────┘   │
│                                                            │
│  [← Back]                            [Continue →]         │
│                                                            │
└────────────────────────────────────────────────────────────┘

[Continue to Step 3 ↓]

┌────────────────────────────────────────────────────────────┐
│  Competitors & Context (Optional)                          │
│  ──────────────────────────────                            │
│                                                            │
│  ┌─ Competitors ─────────────────────────────────────┐   │
│  │                                                    │   │
│  │  Main Competitors                                 │   │
│  │  ┌────────────────────────────────────┐           │   │
│  │  │ e.g., Apple, Samsung, Huawei       │           │   │
│  │  └────────────────────────────────────┘           │   │
│  │                                                    │   │
│  │  Upload Competitor Logos (Optional)               │   │
│  │  [Choose Files]                                   │   │
│  │  • competitor1.png                                │   │
│  │  • competitor2.png                                │   │
│  │                                                    │   │
│  └────────────────────────────────────────────────────┘   │
│                                                            │
│  ┌─ Analysis Goal ───────────────────────────────────┐   │
│  │                                                    │   │
│  │  What do you want to achieve?                     │   │
│  │                                                    │   │
│  │  ● Evaluate existing logo                         │   │
│  │  ○ Plan a logo redesign                           │   │
│  │  ○ Check before trademark registration            │   │
│  │  ○ Compare with competitors                       │   │
│  │                                                    │   │
│  └────────────────────────────────────────────────────┘   │
│                                                            │
│  ┌─ Usage Scenarios ─────────────────────────────────┐   │
│  │                                                    │   │
│  │  Where will you use this logo? (Select all)       │   │
│  │                                                    │   │
│  │  ☑ Website                                        │   │
│  │  ☑ Social Media                                   │   │
│  │  ☐ Mobile App Icon                                │   │
│  │  ☐ Print (Business Cards, Brochures)              │   │
│  │  ☐ Packaging                                      │   │
│  │  ☐ Outdoor Advertising                            │   │
│  │  ☐ Store Signage                                  │   │
│  │                                                    │   │
│  └────────────────────────────────────────────────────┘   │
│                                                            │
│  [← Back]                    [Start Analysis →]           │
│                                                            │
└────────────────────────────────────────────────────────────┘
```

**表单字段：**

| 字段 | 类型 | 必填 | 验证 |
|------|------|------|------|
| brand_name | text | ✓ | 1-100 字符 |
| industry | select | ✓ | 预设选项 |
| product_service | textarea | ✓ | 10-500 字符 |
| positioning | textarea | ✓ | 10-500 字符 |
| target_audience | textarea | ✓ | 10-300 字符 |
| price_position | radio | | budget/mid/premium/luxury |
| keywords | tags | ✓ | 3-5 个标签 |
| competitors | text | | 品牌名称列表 |
| competitor_logos | files | | 最多 5 个图片 |
| analysis_goal | radio | | 4 个选项 |
| usage_scenarios | checkbox | | 7 个选项 |

**行业预设选项：**
```
- Technology / Software
- Food & Beverage
- Fashion & Apparel
- Finance & Banking
- Healthcare & Medical
- Education
- Entertainment & Media
- Retail & E-commerce
- Real Estate
- Travel & Hospitality
- Automotive
- Energy & Environment
- Non-profit
- Other
```

**分析目标选项：**
```
1. Evaluate existing logo - 全面评估当前 Logo
2. Plan a logo redesign - 为改版找问题
3. Check before trademark registration - 注册前审查
4. Compare with competitors - 竞品对比分析
```

---

### 3. Analysis Options

**页面：Analysis Configuration**

```
┌────────────────────────────────────────────────────────────┐
│  Choose Analysis Depth                                     │
│  ──────────────────────────────                            │
│                                                            │
│  Both plans include ALL 10 professional dimensions.       │
│  The difference is depth, not features.                    │
│                                                            │
│  ┌─ Luna Analysis ────────────────────────┐               │
│  │                                        │               │
│  │  🌙 Professional Review (Free)         │               │
│  │                                        │               │
│  │  ✓ All 10 dimensions scored           │               │
│  │  ✓ Brand match analysis               │               │
│  │  ✓ Top 3 issues identified            │               │
│  │  ✓ 3 key recommendations              │               │
│  │  ✓ Quick fix suggestions              │               │
│  │                                        │               │
│  │  Perfect for: Initial evaluation,     │               │
│  │  quick professional check             │               │
│  │                                        │               │
│  │  ⏱️ ~30 seconds                        │               │
│  │                                        │               │
│  │  [Start Free Analysis]                 │               │
│  │                                        │               │
│  └────────────────────────────────────────┘               │
│                                                            │
│  ┌─ Terra Analysis ───────────────────────┐               │
│  │                                        │               │
│  │  🌍 Deep Professional Review           │               │
│  │                                        │               │
│  │  ✓ All 10 dimensions scored           │               │
│  │  ✓ Detailed brand strategy analysis   │               │
│  │  ✓ 5-8 prioritized recommendations    │               │
│  │                                        │               │
│  │  🔒 Terra-Only Features:              │               │
│  │  • Competitor comparison (3-5 brands) │               │
│  │  • 7 application scenario tests       │               │
│  │  • Exact color codes & contrast ratios│               │
│  │  • 8-step optimization roadmap        │               │
│  │  • PDF report (12 pages)              │               │
│  │                                        │               │
│  │  Perfect for: Redesign decisions,     │               │
│  │  trademark prep, team presentations   │               │
│  │                                        │               │
│  │  ⏱️ ~60 seconds                        │               │
│  │                                        │               │
│  │  🔒 Requires Plus/Pro Plan             │               │
│  │                                        │               │
│  │  [Unlock Terra Analysis]               │               │
│  │                                        │               │
│  └────────────────────────────────────────┘               │
│                                                            │
│  💡 Tip: Start with Luna to see all dimensions,          │
│     then upgrade to Terra for decision-making depth.     │
│                                                            │
└────────────────────────────────────────────────────────────┘
```

**Luna vs Terra 对比（重要：差异化是深度，不是维度）：**

| 特性 | Luna（免费） | Terra（付费） |
|------|-------------|---------------|
| **分析维度** | ✅ 全部 10 个 | ✅ 全部 10 个 |
| **评分** | ✅ 简洁分数 + 关键发现 | ✅ 分数 + 详细理由 + 对比数据 |
| **品牌匹配分析** | ✅ 基础判断（1-2 句） | ✅ 深度解读（3-5 句）+ 具体案例 |
| **问题识别** | ✅ Top 3 明显问题 | ✅ 5-8 个问题（含隐藏问题） |
| **建议** | ✅ 3 条核心建议 | ✅ 8 步优化路线图（优先级排序） |
| **快速修复** | ✅ 有 | ✅ 有 + 预期提升幅度 |
| **竞品对比** | ❌ 无 | ✅ 3-5 竞品对比 + 可视化 |
| **应用场景测试** | ❌ 无 | ✅ 7 种场景实测 + 通过/失败 |
| **具体数值** | ❌ 无 | ✅ 颜色色值、对比度、尺寸建议 |
| **输出格式** | 在线查看 | 在线 + PDF + JSON |

**Luna 包含的 10 个维度（全部）：**
```
1. Brand Strategy (品牌战略)
2. Symbol Analysis (图形符号)
3. Composition (构图)
4. Color Psychology (色彩心理)
5. Typography (字体设计)
6. Creativity (创意概念)
7. Recognition (识别度)
8. Uniqueness (独特性)
9. Application (应用延展)
10. Commercial Value (商业价值)
```

**Terra 额外提供的深度：**
```
1. Competitor Comparison
   - 你的分数 vs 竞品分数
   - 行业平均分
   - 排名位置
   - 差距分析

2. Application Scenario Testing
   - Website (desktop/mobile)
   - Social Media (IG/FB/Twitter/LinkedIn)
   - Business Card
   - App Icon (iOS/Android)
   - Packaging
   - Outdoor Signage
   - Print (B&W)
   
3. Specific Technical Data
   - 颜色色值（Hex, RGB, CMYK）
   - 对比度比值（WCAG 合规性）
   - 尺寸建议（最小可读尺寸）
   - 字体推荐（类似字体、授权信息）

4. Optimization Roadmap
   - 8 个步骤，按优先级排序
   - 每个步骤的预期提升幅度
   - 实施难度评估
   - 预计工作时间
```

---

### Step 4: Processing

**页面：Analysis Progress**

```
┌────────────────────────────────────────────────────────────┐
│  Analyzing Your Logo...                                    │
│  ──────────────────────────────                            │
│                                                            │
│         ┌──────────────────┐                              │
│         │                  │                              │
│         │   [Logo Image]   │                              │
│         │                  │                              │
│         └──────────────────┘                              │
│                                                            │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ 75%                  │
│                                                            │
│  ✓ Uploading logo...                                       │
│  ✓ Extracting visual elements...                           │
│  ✓ Analyzing brand match...                                │
│  ⟳ Evaluating design dimensions...                        │
│  ○ Generating recommendations...                           │
│                                                            │
│  ⏱️ Estimated: 15 seconds remaining                        │
│                                                            │
└────────────────────────────────────────────────────────────┘
```

**处理步骤（Terra）：**

```
Step 1: Image Processing (5s)
├── 格式标准化
├── 颜色提取（主色、辅色、色值）
├── 边缘检测（图形轮廓）
├── 文字识别（如果有）
└── 生成分析元数据

Step 2: Brand Context Preparation (2s)
├── 整合品牌信息
├── 行业知识库检索
├── 竞品信息整理（如有）
└── 构建分析上下文

Step 3: AI Analysis (30s)
├── 第一轮：品牌战略分析
│   └── 定位匹配、行业符合度、差异化
├── 第二轮：视觉维度分析
│   └── 图形、构图、色彩、字体、创意
├── 第三轮：传播效果分析
│   └── 识别度、独特性、应用场景
└── 第四轮：商业价值评估
    └── 品牌资产、营销潜力、注册风险

Step 4: Report Generation (5s)
├── 计算加权总分
├── 生成雷达图数据
├── 提炼核心建议
├── 格式化输出报告
└── 存储分析记录
```

**实时进度更新：**
```json
{
  "status": "processing",
  "progress": 75,
  "current_step": "Evaluating design dimensions",
  "eta_seconds": 15,
  "steps": [
    { "name": "Uploading logo", "status": "completed", "duration": 2 },
    { "name": "Extracting visual elements", "status": "completed", "duration": 3 },
    { "name": "Analyzing brand match", "status": "completed", "duration": 10 },
    { "name": "Evaluating design dimensions", "status": "in_progress", "duration": 15 },
    { "name": "Generating recommendations", "status": "pending", "duration": null }
  ]
}
```

---

### Step 5: View Report

**页面：Analysis Report**

```
┌────────────────────────────────────────────────────────────┐
│  Logo Analysis Report                                      │
│  ──────────────────────────────                            │
│                                                            │
│  Brand: [Brand Name]        Date: July 28, 2026           │
│  Model: Terra 🌍                                          │
│                                                            │
│  ┌──────────────────────────────────────────────────┐     │
│  │                  OVERALL SCORE                    │     │
│  │                                                   │     │
│  │                      72                          │     │
│  │                    /100                          │     │
│  │                                                   │     │
│  │         Good foundation, needs refinement         │     │
│  │                                                   │     │
│  └──────────────────────────────────────────────────┘     │
│                                                            │
│  ┌─ Dimension Scores ───────────────────────────────┐     │
│  │                                                   │     │
│  │         Radar Chart                               │     │
│  │                                                   │     │
│  │              Brand                                │     │
│  │               Strategy                            │     │
│  │                 7/10                              │     │
│  │                                                   │     │
│  │      Creativity     Recognition                  │     │
│  │         6/10           8/10                      │     │
│  │                                                   │     │
│  │   Application    Uniqueness                      │     │
│  │      7/10          5/10                          │     │
│  │                                                   │     │
│  │  Commercial  Color  Typography  Symbol           │     │
│  │   Value 8/10  7/10   7/10      8/10              │     │
│  │                                                   │     │
│  └──────────────────────────────────────────────────┘     │
│                                                            │
│  [View Detailed Analysis ↓]                               │
│                                                            │
└────────────────────────────────────────────────────────────┘

[Scroll Down for Details ↓]

┌────────────────────────────────────────────────────────────┐
│  📊 Detailed Analysis                                      │
│  ──────────────────────────────                            │
│                                                            │
│  ┌─ 1. Brand Strategy ──────────────────────────────┐     │
│  │  Score: 7/10                                     │     │
│  │                                                   │     │
│  │  Positioning Match:                              │     │
│  │  The logo aligns well with your "innovative      │     │
│  │  tech startup" positioning through its modern    │     │
│  │  geometric forms and clean typography.           │     │
│  │                                                   │     │
│  │  Industry Fit:                                   │     │
│  │  Strong technology sector alignment. The blue    │     │
│  │  color scheme and minimalist approach match      │     │
│  │  industry conventions while maintaining          │     │
│  │  distinctiveness.                                │     │
│  │                                                   │     │
│  │  Differentiation:                                │     │
│  │  While professional, the logo shares             │     │
│  │  similarities with common tech startup           │     │
│  │  patterns. More unique visual elements would     │     │
│  │  help it stand out.                              │     │
│  │                                                   │     │
│  │  Issues Found:                                   │     │
│  │  • Moderate visual similarity to competitors     │     │
│  │  • Missing opportunity for brand story element   │     │
│  │                                                   │     │
│  └──────────────────────────────────────────────────┘     │
│                                                            │
│  ┌─ 2. Symbol Analysis ─────────────────────────────┐     │
│  │  Score: 8/10                                     │     │
│  │                                                   │     │
│  │  Shapes Used: Circle, Abstract Lines             │     │
│  │                                                   │     │
│  │  Symbolism:                                      │     │
│  │  The circular form represents wholeness and      │     │
│  │  connectivity, aligning with your community-     │     │
│  │  focused brand message.                          │     │
│  │                                                   │     │
│  │  Hidden Meaning:                                 │     │
│  │  The intersecting lines create a subtle arrow    │     │
│  │  pointing upward, suggesting growth and          │     │
│  │  progress - a clever touch that rewards         │     │
│  │  closer viewing.                                 │     │
│  │                                                   │     │
│  └──────────────────────────────────────────────────┘     │
│                                                            │
│  [... 8 more dimensions ...]                              │
│                                                            │
└────────────────────────────────────────────────────────────┘

[Scroll Down for Recommendations ↓]

┌────────────────────────────────────────────────────────────┐
│  💡 Key Recommendations                                    │
│  ──────────────────────────────                            │
│                                                            │
│  ┌─ High Priority ─────────────────────────────────┐      │
│  │                                                  │      │
│  │  🔴 Improve Uniqueness (Score: 5/10)            │      │
│  │                                                  │      │
│  │  Problem:                                        │      │
│  │  Your logo has moderate visual similarity to     │      │
│  │  3 competitors in your industry. This may       │      │
│  │  cause trademark registration issues.           │      │
│  │                                                  │      │
│  │  Actionable Steps:                               │      │
│  │  1. Introduce a unique visual element that      │      │
│  │     represents your specific brand story        │      │
│  │  2. Consider custom lettering for the           │      │
│  │     brand name instead of standard font         │      │
│  │  3. Add a distinctive color accent that         │      │
│  │     differs from industry conventions           │      │
│  │                                                  │      │
│  │  Expected Impact: +15-20 uniqueness score       │      │
│  │                                                  │      │
│  └──────────────────────────────────────────────────┘      │
│                                                            │
│  ┌─ Medium Priority ───────────────────────────────┐      │
│  │                                                  │      │
│  │  🟡 Enhance Creative Concept (Score: 6/10)      │      │
│  │                                                  │      │
│  │  Problem:                                        │      │
│  │  The logo lacks a memorable "aha moment" that   │      │
│  │  creates emotional connection with viewers.     │      │
│  │                                                  │      │
│  │  Actionable Steps:                               │      │
│  │  1. Develop a brand story that the visual       │      │
│  │     can support (e.g., founder journey)         │      │
│  │  2. Consider adding a subtle visual metaphor    │      │
│  │     that becomes apparent on second look        │      │
│  │                                                  │      │
│  └──────────────────────────────────────────────────┘      │
│                                                            │
│  [View All 5 Recommendations ↓]                           │
│                                                            │
└────────────────────────────────────────────────────────────┘

[Scroll Down for Competitor Comparison (Terra only) ↓]

┌────────────────────────────────────────────────────────────┐
│  🆚 Competitor Comparison (Terra)                          │
│  ──────────────────────────────                            │
│                                                            │
│  Your Logo vs. Industry Competitors:                       │
│                                                            │
│  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────┐       │
│  │ Yours   │  │ Comp A  │  │ Comp B  │  │ Comp C  │       │
│  │  72/100 │  │  85/100 │  │  78/100 │  │ 65/100 │       │
│  └─────────┘  └─────────┘  └─────────┘  └─────────┘       │
│                                                            │
│  Industry Average: 74/100                                  │
│  Your Position: #3 of 4                                   │
│                                                            │
│  Key Differences:                                          │
│  • Competitor A leads in uniqueness (9/10 vs your 5/10)   │
│  • Your color strategy outperforms Comp C (7/10 vs 5/10)  │
│  • All competitors use custom typography, you don't       │
│                                                            │
│  [View Detailed Comparison →]                             │
│                                                            │
└────────────────────────────────────────────────────────────┘

[Scroll Down for Application Testing (Terra only) ↓]

┌────────────────────────────────────────────────────────────┐
│  📱 Application Scenario Testing (Terra)                   │
│  ──────────────────────────────                            │
│                                                            │
│  Tested across 7 usage scenarios:                          │
│                                                            │
│  ┌──────────────────┬────────┬─────────────────┐          │
│  │ Scenario         │ Status │ Notes           │          │
│  ├──────────────────┼────────┼─────────────────┤          │
│  │ Website          │   ✅    │ Excellent       │          │
│  │ Social Media     │   ✅    │ Good            │          │
│  │ Business Card    │   ⚠️    │ Text too small  │          │
│  │ App Icon         │   ❌    │ Fails at 40px   │          │
│  │ Packaging        │   ✅    │ Good            │          │
│  │ Outdoor Signage  │   ✅    │ Excellent       │          │
│  │ Print B&W        │   ⚠️    │ Contrast low    │          │
│  └──────────────────┴────────┴─────────────────┘          │
│                                                            │
│  5/7 scenarios pass without issues                        │
│                                                            │
│  Issues to Address:                                        │
│  • App icon: Simplify for small sizes                     │
│  • Business card: Increase minimum text size to 8pt       │
│  • B&W print: Increase contrast ratio for better print    │
│                                                            │
└────────────────────────────────────────────────────────────┘
```

---

### Step 6: Actions

**页面：Report Actions**

```
┌────────────────────────────────────────────────────────────┐
│  What's Next?                                              │
│  ──────────────────────────────                            │
│                                                            │
│  ┌─ Save & Share ───────────────────────────────────┐     │
│  │                                                   │     │
│  │  📥 Download Report                               │     │
│  │  [PDF Report] [JSON Data] [Share Link]           │     │
│  │                                                   │     │
│  │  🔗 Share Link                                    │     │
│  │  https://logoreview.org/report/abc123            │     │
│  │  [Copy Link]                                      │     │
│  │                                                   │     │
│  │  Expires in 7 days (free) / Never (paid)         │     │
│  │                                                   │     │
│  └──────────────────────────────────────────────────┘     │
│                                                            │
│  ┌─ Next Steps ─────────────────────────────────────┐     │
│  │                                                   │     │
│  │  🔄 Refine Analysis                               │     │
│  │  [Update Brand Info] [Add Competitors]           │     │
│  │                                                   │     │
│  │  🎨 Get Design Help                               │     │
│  │  [Find a Designer] [AI Optimization Ideas]       │     │
│  │                                                   │     │
│  │  📚 Learn More                                    │     │
│  │  [Logo Design Guide] [Industry Benchmarks]       │     │
│  │                                                   │     │
│  └──────────────────────────────────────────────────┘     │
│                                                            │
│  ┌─ History ────────────────────────────────────────┐     │
│  │                                                   │     │
│  │  Your Recent Analyses:                            │     │
│  │  • brand-logo.png (Terra) - July 28, 2026        │     │
│  │  • competitor-logo.png (Luna) - July 27, 2026    │     │
│  │                                                   │     │
│  │  [View All My Reports →]                         │     │
│  │                                                   │     │
│  └──────────────────────────────────────────────────┘     │
│                                                            │
│  [Analyze Another Logo]                                   │
│                                                            │
└────────────────────────────────────────────────────────────┘
```

**输出格式：**

1. **PDF Report**
   - 完整分析报告
   - 可打印、可分享
   - 包含所有维度详情

2. **JSON Data**
   - 结构化数据
   - 可导入其他工具
   - API 访问友好

3. **Share Link**
   - 唯一分享链接
   - 可设置过期时间
   - 可 revoke

---

## 二、系统架构流程

### 数据流

```
┌─────────────────────────────────────────────────────────┐
│                    Frontend (Next.js)                    │
└─────────────────────────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────┐
│                  API Layer (Workers)                     │
│                                                         │
│  /api/analyze          - Main analysis endpoint         │
│  /api/analyze/status   - Progress polling               │
│  /api/report/[id]      - Fetch saved report             │
│  /api/share/[id]       - Generate share link            │
└─────────────────────────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────┐
│                 Processing Pipeline                      │
│                                                         │
│  1. Image Processor                                     │
│     - Format conversion                                 │
│     - Color extraction                                  │
│     - Metadata extraction                               │
│                                                         │
│  2. Context Builder                                     │
│     - Brand info structuring                            │
│     - Industry knowledge retrieval                      │
│     - Competitor data matching                          │
│                                                         │
│  3. AI Analyzer                                         │
│     - Multi-turn prompting                              │
│     - Response parsing                                  │
│     - Score calculation                                 │
│                                                         │
│  4. Report Generator                                    │
│     - Data visualization                                │
│     - PDF generation                                    │
│     - Storage                                           │
└─────────────────────────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────┐
│                  Storage Layer                           │
│                                                         │
│  R2  - Logo images                                      │
│  D1  - Analysis records, user data                      │
│  KV  - Session cache, rate limits                       │
└─────────────────────────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────┐
│              External Services                           │
│                                                         │
│  OpenAI-compatible API - Vision analysis                │
│  (Configurable provider/model)                          │
└─────────────────────────────────────────────────────────┘
```

---

### API 设计

#### 1. POST /api/analyze

**Request:**
```json
{
  "logo": "data:image/png;base64,...",
  "brand_info": {
    "name": "TechFlow",
    "industry": "technology",
    "product_service": "SaaS platform for team collaboration",
    "positioning": "Innovative, modern, efficient",
    "target_audience": "25-45 year old professionals",
    "price_position": "premium",
    "keywords": ["modern", "collaboration", "efficiency", "innovation"],
    "competitors": ["Slack", "Notion", "Asana"],
    "usage_scenarios": ["website", "social_media", "app_icon"]
  },
  "analysis_config": {
    "model": "terra",
    "goal": "evaluate",
    "competitor_logos": [
      "data:image/png;base64,..."
    ]
  }
}
```

**Response (Sync or Polling):**
```json
{
  "success": true,
  "data": {
    "id": "ana_abc123",
    "status": "completed",
    "model": "terra",
    "overall_score": 72,
    "dimensions": {
      "brand_strategy": {
        "score": 7,
        "positioning_match": "...",
        "industry_fit": "...",
        "differentiation": "...",
        "issues": ["..."]
      },
      "symbol_analysis": {
        "score": 8,
        "shapes_used": ["circle", "lines"],
        "symbolism": "...",
        "hidden_meaning": "...",
        "issues": []
      }
      // ... 8 more dimensions
    },
    "suggestions": [
      {
        "priority": "high",
        "dimension": "uniqueness",
        "title": "Improve Visual Distinctiveness",
        "problem": "...",
        "actionable_steps": ["...", "..."],
        "expected_impact": "+15-20 score"
      }
    ],
    "competitor_comparison": {
      "available": true,
      "your_score": 72,
      "industry_avg": 74,
      "position": 3,
      "insights": ["..."]
    },
    "application_testing": {
      "available": true,
      "results": [
        { "scenario": "website", "status": "pass", "notes": "Excellent" },
        { "scenario": "app_icon", "status": "fail", "notes": "Fails at 40px" }
      ],
      "pass_rate": "5/7"
    },
    "created_at": "2026-07-28T10:00:00Z",
    "share_link": "https://logoreview.org/report/abc123"
  }
}
```

#### 2. GET /api/analyze/status?id=ana_abc123

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "ana_abc123",
    "status": "processing",
    "progress": 75,
    "current_step": "Evaluating design dimensions",
    "eta_seconds": 15,
    "steps": [
      { "name": "Uploading logo", "status": "completed", "duration": 2 },
      { "name": "Extracting visual elements", "status": "completed", "duration": 3 },
      { "name": "Analyzing brand match", "status": "completed", "duration": 10 },
      { "name": "Evaluating design dimensions", "status": "in_progress" },
      { "name": "Generating recommendations", "status": "pending" }
    ]
  }
}
```

#### 3. GET /api/report/[id]

**Response:** Same as analyze response, from storage.

#### 4. POST /api/share

**Request:**
```json
{
  "analysis_id": "ana_abc123",
  "expires_in_days": 7
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "share_link": "https://logoreview.org/share/shr_xyz789",
    "expires_at": "2026-08-04T10:00:00Z"
  }
}
```

---

### 数据库设计（D1）

#### 分析记录表

```sql
CREATE TABLE analyses (
  id TEXT PRIMARY KEY,
  user_id TEXT,
  
  -- Logo info
  logo_url TEXT NOT NULL,
  logo_filename TEXT,
  logo_format TEXT,
  logo_size_bytes INTEGER,
  
  -- Brand info
  brand_name TEXT NOT NULL,
  brand_industry TEXT NOT NULL,
  brand_product TEXT NOT NULL,
  brand_positioning TEXT NOT NULL,
  brand_target_audience TEXT NOT NULL,
  brand_price_position TEXT,
  brand_keywords TEXT, -- JSON array
  brand_competitors TEXT, -- JSON array
  brand_usage_scenarios TEXT, -- JSON array
  
  -- Analysis config
  analysis_model TEXT NOT NULL, -- 'luna' or 'terra'
  analysis_goal TEXT,
  
  -- Results
  overall_score INTEGER,
  dimensions_result TEXT, -- JSON
  suggestions_result TEXT, -- JSON
  competitor_result TEXT, -- JSON (Terra only)
  application_result TEXT, -- JSON (Terra only)
  
  -- Metadata
  processing_time_ms INTEGER,
  tokens_used INTEGER,
  
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX idx_analyses_user ON analyses(user_id);
CREATE INDEX idx_analyses_created ON analyses(created_at DESC);
```

---

## 三、关键设计决策

### 1. 两阶段输入（为什么不让用户一次性填完？）

**原因：**
- 降低初始摩擦，先上传 Logo 即可开始
- 品牌信息较多，分步填写体验更好
- 用户可能只想快速分析（Luna），不需要完整信息

**优化：**
- 提供 "Skip to Quick Analysis (Luna)" 选项
- 表单字段自动保存，刷新不丢失
- 移动端友好设计

### 2. Luna vs Terra 定位

**Luna：快速验证**
- 适合：个人用户、初创企业、快速检查
- 目的：识别明显问题，给出基础建议
- 不需要完整品牌信息也能运行

**Terra：专业决策**
- 适合：企业用户、设计团队、改版决策
- 目的：深度分析、竞品对比、战略建议
- 需要完整品牌信息和竞品数据

### 3. 进度反馈设计

**为什么显示详细步骤？**
- 建立信任感（用户知道系统在工作）
- 降低等待焦虑（心理学研究表明，知道进度能减少焦虑）
- 提供预期（ETA 帮助用户规划时间）

**技术实现：**
- 轮询方式（每 2 秒查询一次状态）
- 或 WebSocket（实时推送，更高级）

### 4. 报告输出格式

**三种格式各有用途：**
- **在线查看**：即时访问，交互式
- **PDF**：正式文档，可打印，可邮件发送
- **JSON**：可编程访问，可导入其他工具

### 5. 竞品分析限制

**Terra 独占原因：**
- 需要 AI 多轮分析，成本更高
- 需要竞品数据预处理
- 需要更多 token 消耗

**数据来源：**
- 用户提供（最准确）
- 行业数据库（可选）
- AI 已知品牌知识（兜底）

---

## 四、异常处理

### 1. 上传失败
```
原因：格式不支持、文件损坏、超大
处理：显示具体错误，引导用户修复
```

### 2. 品牌信息不完整
```
Luna：允许跳过非必填项
Terra：提示必须填写完整信息
```

### 3. AI 分析失败
```
原因：API 故障、超时、返回格式错误
处理：
  - 自动重试（最多 2 次）
  - 降级到 Luna 模式
  - 显示友好错误信息
  - 记录日志供后续改进
```

### 4. 处理超时
```
阈值：Luna 60s, Terra 120s
处理：
  - 显示超时提示
  - 提供"继续等待"或"重新分析"选项
  - 记录后台继续处理，完成后通知用户
```

---

## 五、移动端适配

### 响应式设计要点

```
桌面端：
- 左右分栏（Logo 预览 + 表单）
- 报告多列布局
- 雷达图全尺寸

移动端：
- 上下堆叠
- 报告单列滚动
- 雷达图简化显示
- 表单分多屏（减少每屏输入量）
```

### 触摸优化

```
- 按钮最小高度 44px
- 输入框最小高度 48px
- 增加字段间距
- 简化表单验证提示
```

---

## 六、后续迭代方向

### Phase 1（MVP）
- ✅ 10 维度分析框架
- ✅ 品牌信息输入表单
- ✅ Luna / Terra 双模式
- ✅ 在线报告查看
- ✅ PDF 导出

### Phase 2（增强）
- 🔲 竞品 Logo 数据库
- 🔲 行业基准数据
- 🔲 颜色/字体识别算法
- 🔲 批量分析（多个 Logo）

### Phase 3（高级）
- 🔲 AI 生成优化方案
- 🔲 A/B 测试模拟
- 🔲 商标注册风险评估
- 🔲 API 开放（供第三方集成）

---

## 七、成功指标

### 用户指标
```
- 分析完成率 > 80%
- 报告查看时长 > 2 分钟
- 分享率 > 15%
- 回访率 > 30%（7 天内）
```

### 质量指标
```
- AI 返回有效结果率 > 95%
- 用户满意度评分 > 4.0/5.0
- "建议有用"反馈率 > 70%
```

### 商业指标
```
- Luna 转 Terra 转化率 > 10%
- 付费订阅转化率 > 5%
- 用户 LTV > $50
```
