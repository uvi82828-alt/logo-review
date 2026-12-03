# 单次 Token 用量详细分析

## 一、图片 Token 计算（GPT-4 Vision）

### 图片 Token 计算规则

```
GPT-4 Vision 图片 token 计算：

Low Detail (Luna 默认):
  - 固定 85 tokens/张

High Detail (Terra 使用):
  - 图片分成 512x512 的 tiles
  - 每张 tile: 170 tokens
  - 公式: 85 + (tiles × 170)

示例计算:
  800x600 图片:
    - 短边缩放到 512px
    - 长边: 800 × (512/600) = 683px
    - tiles: ceil(683/512) × ceil(512/512) = 2 × 1 = 2
    - tokens: 85 + (2 × 170) = 425 tokens

  1200x800 图片:
    - 短边缩放到 512px
    - 长边: 1200 × (512/800) = 768px
    - tiles: ceil(768/512) × ceil(512/512) = 2 × 1 = 2
    - tokens: 85 + (2 × 170) = 425 tokens

  1920x1080 图片:
    - 短边缩放到 512px
    - 长边: 1920 × (512/1080) = 910px
    - tiles: ceil(910/512) × ceil(512/512) = 2 × 1 = 2
    - tokens: 85 + (2 × 170) = 425 tokens
```

### 实际图片 Token 消耗

| 图片尺寸 | Detail Level | Tiles | Tokens |
|---------|--------------|-------|--------|
| 400x400 | low | - | 85 |
| 800x600 | low | - | 85 |
| 800x600 | high | 2 | 425 |
| 1200x800 | high | 2 | 425 |
| 1920x1080 | high | 2 | 425 |

**关键发现：大部分 Logo 图片在 high detail 下约 425 tokens**

---

## 二、当前实现（5 维度）Token 用量

### 当前代码分析

```typescript
// 当前 app/api/analyze/route.ts

const systemPrompt = `You are a professional logo design analyst...
  // 约 500 tokens
`;

const userPrompt = `Please analyze this logo...
  // 约 300 tokens
  // 包含 8 个维度的 JSON 模板
`;

const response = await openai.chat.completions.create({
  model: providerModel,
  messages: [...],
  max_tokens: productModel === 'terra' ? 3000 : 2000,
});
```

### 当前 Luna（实际）

```
System Prompt:
  "You are a professional logo design analyst with 15+ years of experience..."
  + 8 个维度的说明
  + JSON 输出格式
  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  约 520 tokens

User Prompt:
  "Please analyze this logo image. Output valid JSON only:"
  + 8 个维度的 JSON 模板（每个约 20 tokens）
  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  约 280 tokens

Logo Image:
  - 当前使用 detail: 'auto' (Luna)
  - 实际会使用 low detail
  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  约 85 tokens

AI Output (8 维度):
  - 每个维度: score + explanation + issues
  - 约 1200-1500 tokens

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
总计: 885 (输入) + 1350 (输出) = 2235 tokens
```

### 当前 Terra（实际）

```
System Prompt:
  同 Luna + "Provide deeper professional critique..."
  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  约 560 tokens

User Prompt:
  同 Luna
  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  约 280 tokens

Logo Image:
  - detail: 'high' (Terra)
  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  约 425 tokens

AI Output (8 维度深度):
  - 约 2000-2500 tokens

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
总计: 1265 (输入) + 2250 (输出) = 3515 tokens
```

---

## 三、优化后的 Luna（10 维度简洁）

### Prompt 设计

```typescript
const LUNA_SYSTEM_PROMPT = `
You are a professional logo design analyst. Analyze the logo across 10 dimensions.

Output valid JSON only. Keep each dimension analysis concise:
- score: 0-100 (be critical)
- finding: 1 sentence about the most important observation
- issue: 1 critical issue if score < 70, otherwise skip

Focus on actionable insights over explanations.

Scoring standards:
- 90-100: Exceptional
- 80-89: Strong
- 70-79: Good with room for improvement
- 60-69: Below average
- Below 60: Poor
`;
// 约 120 tokens

const LUNA_USER_PROMPT_TEMPLATE = `
Analyze this logo for a {industry} brand targeting {target_audience}.

Brand positioning: {positioning}
Keywords: {keywords}

Output JSON:
{
  "dimensions": {
    "brand_strategy": { "score": 0-100, "finding": "...", "issue": "..." },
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
  "top_3_issues": ["...", "...", "..."],
  "quick_fixes": ["...", "...", "..."]
}
`;
// 约 180 tokens (含品牌信息填充后)
```

### Token 用量（优化后 Luna）

```
System Prompt:
  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  120 tokens

User Prompt (填充后):
  "Analyze this logo for a Technology brand targeting 25-40 year old professionals..."
  + 10 维度 JSON 模板
  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  约 220 tokens

Logo Image:
  - detail: 'low' (或 'auto')
  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  85 tokens

AI Output (10 维度简洁):
  - 每个维度平均 45 tokens
    {
      "brand_strategy": {
        "score": 72,
        "finding": "Aligns with tech positioning but lacks distinctiveness"
      }
    }
  - 10 维度: 450 tokens
  - overall_score: 5 tokens
  - top_3_issues: 60 tokens
  - quick_fixes: 60 tokens
  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  约 575 tokens

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
总计: 425 (输入) + 575 (输出) = 1000 tokens
```

---

## 四、优化后的 Terra（10 维度深度）

### Prompt 设计

```typescript
const TERRA_SYSTEM_PROMPT = `
You are a senior brand design director with 15+ years of experience.

Analyze the logo comprehensively across 10 dimensions. Provide:
- Detailed analysis (3-5 sentences per dimension)
- 2-3 specific issues with concrete examples
- Actionable recommendations with expected impact
- Industry comparisons and benchmarks
- Technical specifications where relevant

Be thorough and specific. Include:
- Exact color codes and contrast ratios
- Size recommendations
- Competitor comparison insights
- Step-by-step optimization roadmap
`;
// 约 150 tokens

const TERRA_USER_PROMPT_TEMPLATE = `
Perform a deep analysis of this logo.

BRAND CONTEXT:
- Brand: {brand_name}
- Industry: {industry}
- Product: {product_service}
- Positioning: {positioning}
- Target: {target_audience}
- Keywords: {keywords}
- Competitors: {competitors}

USAGE SCENARIOS: {scenarios}

Provide comprehensive analysis in JSON format (see full template below):
{
  "dimensions": {
    "brand_strategy": {
      "score": 0-100,
      "positioning_match": "...",
      "industry_fit": "...",
      "differentiation": "...",
      "issues": ["..."],
      "recommendation": "..."
    },
    // ... all 10 dimensions
  },
  "competitor_comparison": { ... },
  "application_testing": [ ... ],
  "color_analysis": { ... },
  "optimization_roadmap": [ ... ]
}
`;
// 约 350 tokens (含品牌信息填充后)
```

### Token 用量（优化后 Terra）

```
System Prompt:
  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  150 tokens

User Prompt (填充后):
  品牌信息 + 10 维度详细模板 + 竞品对比模板 + 应用测试模板
  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  约 380 tokens

Logo Image:
  - detail: 'high'
  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  425 tokens

Competitor Logos (3 张):
  - detail: 'low' (竞品 logo 不需要高细节)
  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  85 × 3 = 255 tokens

AI Output (深度分析):
  - 10 维度详细分析: 1200 tokens
    (每个维度约 120 tokens)
  - competitor_comparison: 300 tokens
  - application_testing (7 场景): 350 tokens
  - color_analysis: 100 tokens
  - optimization_roadmap (8 步): 250 tokens
  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  约 2200 tokens

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
总计: 1210 (输入) + 2200 (输出) = 3410 tokens
```

---

## 五、Token 用量对比总表

### 单次分析 Token 用量

| 方案 | 输入 Tokens | 输出 Tokens | 总 Tokens | max_tokens |
|------|------------|------------|----------|-----------|
| **当前 Luna（8维度）** | 885 | 1350 | 2235 | 2000 |
| **当前 Terra（8维度）** | 1265 | 2250 | 3515 | 3000 |
| **优化 Luna（10维度简洁）** | 425 | 575 | **1000** | 600 |
| **优化 Terra（10维度深度）** | 1210 | 2200 | **3410** | 2500 |

### 关键发现

```
✅ 优化后的 Luna（10维度）比当前 Luna（8维度）节省 55% tokens!

原因:
1. Prompt 更简洁（120 vs 520 tokens）
2. 输出格式更紧凑（每维度 45 tokens vs 170 tokens）
3. 图片使用 low detail（85 vs 可能的 425 tokens）

✅ 优化后的 Terra（10维度深度）与当前 Terra（8维度）相近

原因:
1. 虽然 10 维度比 8 维度多，但 Prompt 更简洁
2. 输出更结构化，减少冗余
3. 竞品图片使用 low detail 节省 tokens
```

---

## 六、成本计算

### GPT-4 Vision 定价（2024）

```
Input:  $0.01 per 1K tokens
Output: $0.03 per 1K tokens
```

### 单次成本

| 方案 | 输入成本 | 输出成本 | 总成本 |
|------|---------|---------|--------|
| **当前 Luna** | $0.009 | $0.041 | **$0.050** |
| **当前 Terra** | $0.013 | $0.068 | **$0.081** |
| **优化 Luna** | $0.004 | $0.017 | **$0.021** |
| **优化 Terra** | $0.012 | $0.066 | **$0.078** |

### GPT-4o-mini 定价（更便宜）

```
Input:  $0.00015 per 1K tokens
Output: $0.0006 per 1K tokens
```

| 方案 | 输入成本 | 输出成本 | 总成本 |
|------|---------|---------|--------|
| **优化 Luna** | $0.00006 | $0.00034 | **$0.0004** |
| **优化 Terra** | $0.00018 | $0.00132 | **$0.0015** |

---

## 七、月度成本估算

### 场景 1: 每天 100 次免费分析 + 10 次付费分析

#### 使用 GPT-4 Vision

```
Luna (100 次/天):
  成本: 100 × $0.021 = $2.1/天 = $63/月

Terra (10 次/天):
  成本: 10 × $0.078 = $0.78/天 = $23.4/月

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
总计: $86.4/月

转化收益 (假设 5%):
  100 × 30 天 × 5% = 150 人/月
  收入: 150 × $19 = $2850/月

ROI: $2850 / $86.4 = 33 倍
```

#### 使用 GPT-4o-mini (Luna) + GPT-4 Vision (Terra)

```
Luna (100 次/天):
  成本: 100 × $0.0004 = $0.04/天 = $1.2/月

Terra (10 次/天):
  成本: 10 × $0.078 = $0.78/天 = $23.4/月

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
总计: $24.6/月

ROI: $2850 / $24.6 = 116 倍
```

---

## 八、Token 用量监控代码

```typescript
// lib/ai-usage-tracker.ts

interface TokenUsage {
  model: 'luna' | 'terra';
  input_tokens: number;
  output_tokens: number;
  total_tokens: number;
  cost_usd: number;
  logo_image_tokens: number;
  competitor_image_tokens: number;
  prompt_tokens: number;
  completion_tokens: number;
}

export async function trackTokenUsage(
  model: 'luna' | 'terra',
  usage: OpenAI.Chat.Completions.ChatCompletionUsage,
  imageCount: number
): Promise<TokenUsage> {
  const pricing = {
    'gpt-4-vision': { input: 0.01, output: 0.03 },
    'gpt-4o-mini': { input: 0.00015, output: 0.0006 },
  };

  // 假设使用 gpt-4o-mini for Luna, gpt-4-vision for Terra
  const modelPricing = model === 'luna' ? pricing['gpt-4o-mini'] : pricing['gpt-4-vision'];

  const input_cost = (usage.prompt_tokens / 1000) * modelPricing.input;
  const output_cost = (usage.completion_tokens / 1000) * modelPricing.output;
  const total_cost = input_cost + output_cost;

  const result: TokenUsage = {
    model,
    input_tokens: usage.prompt_tokens,
    output_tokens: usage.completion_tokens,
    total_tokens: usage.total_tokens,
    cost_usd: total_cost,
    logo_image_tokens: model === 'luna' ? 85 : 425,
    competitor_image_tokens: model === 'terra' ? (imageCount - 1) * 85 : 0,
    prompt_tokens: usage.prompt_tokens - (model === 'luna' ? 85 : 425 + (imageCount - 1) * 85),
    completion_tokens: usage.completion_tokens,
  };

  // 记录到数据库
  await db.insert(analysis_usage_logs).values({
    id: generateId(),
    ...result,
    created_at: new Date(),
  });

  return result;
}
```

### 使用示例

```typescript
const response = await openai.chat.completions.create({
  model: providerModel,
  messages: [...],
  max_tokens: model === 'luna' ? 600 : 2500,
});

if (response.usage) {
  const usage = await trackTokenUsage(
    model,
    response.usage,
    model === 'terra' ? 4 : 1 // 1 主 logo + 3 竞品
  );

  console.log('Token usage:', {
    total: usage.total_tokens,
    cost: `$${usage.cost_usd.toFixed(4)}`,
  });
}
```

---

## 九、预算控制

### 设置阈值

```typescript
// lib/budget-control.ts

const DAILY_BUDGET_USD = 10; // 每天预算 $10
const MONTHLY_BUDGET_USD = 200; // 每月预算 $200

export async function checkBudget(): Promise<{ allowed: boolean; reason?: string }> {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);

  const [dailyUsage] = await db
    .select({ total: sum(analysis_usage_logs.cost_usd) })
    .from(analysis_usage_logs)
    .where(gte(analysis_usage_logs.created_at, today));

  const [monthlyUsage] = await db
    .select({ total: sum(analysis_usage_logs.cost_usd) })
    .from(analysis_usage_logs)
    .where(gte(analysis_usage_logs.created_at, monthStart));

  const dailyTotal = Number(dailyUsage?.total || 0);
  const monthlyTotal = Number(monthlyUsage?.total || 0);

  if (dailyTotal >= DAILY_BUDGET_USD) {
    return { allowed: false, reason: 'Daily budget exceeded' };
  }

  if (monthlyTotal >= MONTHLY_BUDGET_USD) {
    return { allowed: false, reason: 'Monthly budget exceeded' };
  }

  return { allowed: true };
}
```

---

## 十、总结

### Token 用量速查表

```
优化后 Luna（10维度）:
  - 输入: 425 tokens
  - 输出: 575 tokens
  - 总计: 1000 tokens
  - 成本: $0.021 (GPT-4V) / $0.0004 (GPT-4o-mini)

优化后 Terra（10维度深度）:
  - 输入: 1210 tokens
  - 输出: 2200 tokens
  - 总计: 3410 tokens
  - 成本: $0.078 (GPT-4V)

关键优化点:
  ✅ Luna 使用 GPT-4o-mini，成本降低 98%
  ✅ Prompt 精简，减少输入 token
  ✅ 输出格式紧凑，减少输出 token
  ✅ 图片使用 low detail（Luna），节省 token
  ✅ 10 维度但成本更低
```
