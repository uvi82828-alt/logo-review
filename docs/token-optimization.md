# Token Optimization Strategy for Luna vs Terra

## 目标

- Luna: 保持专业价值感，控制成本
- Terra: 提供决策级深度，成本更高但用户付费

---

## 一、Luna Prompt 优化（简洁但专业）

### System Prompt (Luna)

```
You are a professional logo design analyst. Analyze the logo across 10 dimensions.

Output valid JSON only. Keep each dimension analysis concise:
- score: 0-100 (be critical)
- finding: 1 sentence about the most important observation
- issue: 1 critical issue if score < 70, otherwise skip

Focus on actionable insights over explanations.

Scoring standards:
- 90-100: Exceptional, industry-leading
- 80-89: Strong, professional level
- 70-79: Good, with room for improvement
- 60-69: Below average, needs work
- Below 60: Poor, major issues
```

**Token count: ~150 tokens**

### User Prompt (Luna)

```
Analyze this logo for a {industry} brand targeting {target_audience}.

Brand positioning: {positioning}
Keywords: {keywords}

Output JSON:
{
  "dimensions": {
    "brand_strategy": {
      "score": 0-100,
      "finding": "...",
      "issue": "..." // only if score < 70
    },
    "symbol_analysis": { ... },
    "composition": { ... },
    "color_psychology": { ... },
    "typography": { ... },
    "creativity": { ... },
    "recognition": { ... },
    "uniqueness": { ... },
    "application": { ... },
    "commercial_value": { ... }
  },
  "overall_score": 0-100,
  "top_3_issues": ["issue1", "issue2", "issue3"],
  "quick_fixes": ["fix1", "fix2", "fix3"]
}
```

**Token count: ~200 tokens**

### Luna Output (Expected)

```json
{
  "dimensions": {
    "brand_strategy": {
      "score": 72,
      "finding": "Aligns with tech positioning but lacks distinctiveness vs competitors"
    },
    "symbol_analysis": {
      "score": 78,
      "finding": "Circle represents connectivity well, subtle arrow suggests growth"
    },
    "composition": {
      "score": 75,
      "finding": "Balanced layout with good hierarchy, slightly left-heavy"
    },
    "color_psychology": {
      "score": 74,
      "finding": "Blue conveys trust effectively for tech industry"
    },
    "typography": {
      "score": 70,
      "finding": "Clean sans-serif matches brand, could use custom lettering",
      "issue": "Standard font limits uniqueness"
    },
    "creativity": {
      "score": 65,
      "finding": "Hidden arrow is clever but lacks memorable brand story element",
      "issue": "No strong emotional hook"
    },
    "recognition": {
      "score": 68,
      "finding": "Works at website size but fails at favicon (16px)",
      "issue": "Needs simplified version for small sizes"
    },
    "uniqueness": {
      "score": 52,
      "finding": "Moderate similarity to 3 competitors in the industry",
      "issue": "High risk of trademark conflict"
    },
    "application": {
      "score": 71,
      "finding": "Passes website and social media, fails at app icon below 40px",
      "issue": "Small size adaptation needed"
    },
    "commercial_value": {
      "score": 76,
      "finding": "Solid foundation but weak uniqueness limits brand equity potential"
    }
  },
  "overall_score": 70,
  "top_3_issues": [
    "Uniqueness score (52/100) is too low - high trademark risk",
    "Fails at small sizes (16-40px) - needs simplified variant",
    "Standard font limits distinctiveness"
  ],
  "quick_fixes": [
    "Add a unique visual element representing your brand story",
    "Create simplified circle-only version for small applications",
    "Consider custom lettering for brand name"
  ]
}
```

**Token count: ~450 tokens**

### Luna Total Tokens

```
System Prompt:    ~150 tokens
User Prompt:      ~200 tokens
Logo Image:       ~850 tokens (800x600 image base64)
AI Output:        ~450 tokens
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Total:            ~1650 tokens

Cost (GPT-4 Vision):
  Input:  1200 tokens × $0.01/1K = $0.012
  Output:  450 tokens × $0.03/1K = $0.014
  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  Total:                         ≈ $0.026
```

---

## 二、Terra Prompt 优化（深度分析）

### System Prompt (Terra)

```
You are a senior brand design director with 15+ years of experience.

Analyze the logo comprehensively across 10 dimensions. Provide:
- Detailed analysis (3-5 sentences per dimension)
- 2-3 specific issues with concrete examples
- Actionable recommendations with expected impact
- Industry comparisons and benchmarks
- Technical specifications where relevant

Be thorough and specific. Include:
- Exact color codes and contrast ratios
- Size recommendations for different applications
- Competitor comparison insights
- Step-by-step optimization roadmap

Scoring standards (be critical, not generous):
- 90-100: Industry-leading, could be a case study
- 80-89: Strong professional work
- 70-79: Good with clear improvement areas
- 60-69: Below average, needs significant work
- Below 60: Poor, fundamental redesign recommended
```

**Token count: ~200 tokens**

### User Prompt (Terra)

```
Perform a deep analysis of this logo.

BRAND CONTEXT:
- Brand: {brand_name}
- Industry: {industry}
- Product: {product_service}
- Positioning: {positioning}
- Target: {target_audience}
- Keywords: {keywords}
- Competitors: {competitors}

ANALYSIS GOAL: {goal}
USAGE SCENARIOS: {scenarios}

Provide comprehensive analysis in JSON format:

{
  "dimensions": {
    "brand_strategy": {
      "score": 0-100,
      "positioning_match": "detailed analysis...",
      "industry_fit": "...",
      "differentiation": "...",
      "issues": ["..."],
      "recommendation": "..."
    },
    // ... all 10 dimensions with detailed fields
  },
  "overall_score": 0-100,
  "competitor_comparison": {
    "your_score": 0-100,
    "competitors": [
      { "name": "...", "score": 0-100, "strengths": "...", "your_gap": "..." }
    ],
    "industry_avg": 0-100,
    "your_ranking": "X of Y",
    "key_insights": ["..."]
  },
  "application_testing": [
    {
      "scenario": "website_desktop",
      "status": "pass/warn/fail",
      "size_tested": "120x80px",
      "notes": "...",
      "fix_if_fail": "..."
    },
    // ... 7 scenarios
  ],
  "color_analysis": {
    "primary": { "hex": "#...", "rgb": "...", "psychology": "..." },
    "secondary": { ... },
    "contrast_ratio": { "on_white": "4.5:1", "wcag": "AA compliant" }
  },
  "optimization_roadmap": [
    {
      "step": 1,
      "priority": "high/medium/low",
      "title": "...",
      "impact": "+X score",
      "effort": "low/medium/high",
      "time_estimate": "X hours",
      "action": "..."
    },
    // ... 8 steps
  ]
}
```

**Token count: ~400 tokens**

### Terra Output (Expected)

**Token count: ~2000-2500 tokens** (包含竞品对比、场景测试、优化路线图等)

### Terra Total Tokens

```
System Prompt:    ~200 tokens
User Prompt:      ~400 tokens
Logo Image:       ~850 tokens (same image)
Competitor Logos: ~2500 tokens (3 images × ~850 each)
AI Output:        ~2500 tokens
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Total:            ~6450 tokens

Cost (GPT-4 Vision):
  Input:  3950 tokens × $0.01/1K = $0.040
  Output: 2500 tokens × $0.03/1K = $0.075
  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  Total:                         ≈ $0.115
```

---

## 三、成本对比总结

| 方案 | 输入 Tokens | 输出 Tokens | 总 Tokens | 成本 | 分析深度 |
|------|------------|------------|----------|------|---------|
| **Luna（优化后）** | ~1200 | ~450 | ~1650 | **$0.026** | 10维度简洁分析 |
| **Terra** | ~3950 | ~2500 | ~6450 | **$0.115** | 10维度深度 + 竞品 + 场景 |
| **原方案（5维度）** | ~850 | ~1000 | ~1850 | $0.048 | 5维度，无价值感 |

### 关键发现

```
1. Luna 成本实际比原方案更低!
   - 通过 Prompt 优化，控制输出长度
   - 只在分数低时才输出 issue 字段
   - 使用简洁的 "finding" 代替长篇分析

2. Luna 提供全部 10 维度，但成本仅 $0.026
   - 用户感受到完整专业价值
   - 转化率预期从 1-2% 提升到 5-8%

3. Terra 成本是 Luna 的 4.4 倍
   - 但这是付费功能，有收入支撑
   - ROI: 每次分析成本 $0.12，但用户付费 $19/月
   - 月分析 100 次 = $12 成本，但用户已付费 $19
```

---

## 四、实施建议

### 1. 分离 Prompt 模板

```typescript
// lib/ai-prompts.ts

export const LUNA_SYSTEM_PROMPT = `...`; // 简洁版
export const TERRA_SYSTEM_PROMPT = `...`; // 深度版

export function buildLunaUserPrompt(brandInfo: BrandInfo): string {
  return `Analyze this logo for a ${brandInfo.industry} brand...
  Output JSON with 10 dimensions, keep each dimension concise.`;
}

export function buildTerraUserPrompt(brandInfo: BrandInfo): string {
  return `Perform a deep analysis of this logo...
  Include competitor comparison, application testing, and optimization roadmap.`;
}
```

### 2. 控制 Output 长度

```typescript
// Luna: 限制 max_tokens
const lunaResponse = await openai.chat.completions.create({
  model: providerModel,
  messages: [...],
  max_tokens: 600, // 足够输出 10 维度简洁分析
});

// Terra: 允许更长输出
const terraResponse = await openai.chat.completions.create({
  model: providerModel,
  messages: [...],
  max_tokens: 3000, // 允许深度分析
});
```

### 3. 缓存策略

```typescript
// 相同 logo + 相同品牌信息 = 缓存结果
// 避免重复分析浪费 token

const cacheKey = `analysis:${logoHash}:${brandInfoHash}`;
const cached = await kv.get(cacheKey);

if (cached && model === 'luna') {
  return cached; // Luna 结果可缓存 7 天
}
```

---

## 五、成本监控

### 1. 记录每次分析

```typescript
await db.insert(analysis_logs).values({
  id: generateId(),
  model: 'luna',
  input_tokens: response.usage?.prompt_tokens,
  output_tokens: response.usage?.completion_tokens,
  cost_usd: calculateCost(response.usage),
  created_at: new Date(),
});
```

### 2. 设置预算预警

```
每日预算: $10
每月预算: $200

如果超过:
  - 自动降级 Luna 分析到更简洁模式
  - 或暂时限制免费用户频次
```

### 3. 优化模型选择

```
如果成本过高:
  - Luna 可用 GPT-4o-mini (成本降低 90%)
  - Terra 保持 GPT-4 Vision (保证质量)

GPT-4o-mini 成本:
  Luna: $0.026 → $0.003 (降低 88%)
```

---

## 六、ROI 计算

### 场景 1: 每天 100 次免费分析

```
成本: 100 × $0.026 = $2.6/天 = $78/月
转化: 5% × 100 × 30 天 = 150 人/月付费
收入: 150 × $19 = $2850/月
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
ROI: $2850 / $78 = 36.5 倍
```

### 场景 2: 使用 GPT-4o-mini

```
成本: 100 × $0.003 = $0.3/天 = $9/月
转化: 保持 5% (质量影响不大)
收入: $2850/月
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
ROI: $2850 / $9 = 316 倍
```

---

## 结论

1. **Luna 包含全部 10 维度是正确的**
   - 成本实际比原方案更低（通过 Prompt 优化）
   - 用户感受到完整专业价值
   - 转化率预期大幅提升

2. **Token 成本是可控的**
   - Luna: $0.026/次 (或 $0.003 用 GPT-4o-mini)
   - Terra: $0.115/次 (付费功能，有收入支撑)

3. **ROI 极高**
   - 即使每天 100 次免费分析，ROI 也超过 30 倍
   - 使用 GPT-4o-mini 后，ROI 可达 300+ 倍

4. **关键成功因素**
   - Prompt 优化控制输出长度
   - Luna 用简洁分析，Terra 用深度分析
   - 缓存策略避免重复计算
   - 监控成本，必要时降级模型
