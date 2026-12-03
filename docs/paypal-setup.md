# PayPal 订阅集成配置指南

## 概述

LogoReview 使用 PayPal 订阅功能实现按月付费会员系统。

---

## 定价方案

| 套餐 | 价格 | Plan ID 环境变量 |
|------|------|------------------|
| Plus | $6.99/月 | `PAYPAL_PLAN_PLUS_MONTHLY` |
| Pro | $14.99/月 | `PAYPAL_PLAN_PRO_MONTHLY` |

---

## PayPal 配置步骤

### 步骤 1: 创建 PayPal 商家账号

1. 访问 https://developer.paypal.com/dashboard/
2. 使用你的 PayPal 账号登录
3. 进入 Developer Dashboard

### 步骤 2: 创建应用（获取 Client ID/Secret）

#### Sandbox（测试环境）

1. 左侧菜单 → **Apps & Credentials**
2. 确保选择 **Sandbox** 标签
3. 点击 **Create App**
4. 填写：
   - App Name: `LogoReview Sandbox`
   - App Type: **Merchant** (默认)
5. 复制凭据：
   - **Client ID** → `PAYPAL_CLIENT_ID`
   - **Client Secret** → `PAYPAL_CLIENT_SECRET`

#### Live（生产环境）

1. 切换到 **Live** 标签
2. 点击 **Create App**
3. 填写相同信息
4. 复制生产环境凭据

### 步骤 3: 创建产品和订阅计划

#### 方法 A：通过 PayPal Dashboard（推荐）

1. 访问 https://developer.paypal.com/dashboard/products
2. 点击 **Create Product**
3. 填写产品信息：
   - Product Name: `LogoReview Plus`
   - Product Type: **Service**
   - Description: `Priority access + Luna & Terra unlimited`
4. 点击 **Create Plan**
5. 配置定价：
   - Plan Name: `Plus Monthly`
   - Billing Cycle: **Monthly**
   - Price: `$6.99`
   - Auto-bill: **Yes**
6. 复制 **Plan ID** (格式: `P-xxxxx`)
7. 重复步骤创建 Pro 计划（$14.99/月）

#### 方法 B：通过 API 创建

使用以下脚本创建产品和计划：

```bash
# 创建产品
curl -X POST https://api-m.sandbox.paypal.com/v1/catalogs/products \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "LogoReview Plus",
    "type": "SERVICE",
    "description": "Priority access + Luna & Terra unlimited"
  }'

# 创建订阅计划
curl -X POST https://api-m.sandbox.paypal.com/v1/billing/plans \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "product_id": "PROD-xxxxx",
    "name": "Plus Monthly",
    "billing_cycles": [{
      "frequency": {
        "interval_unit": "MONTH",
        "interval_count": 1
      },
      "tenure_type": "REGULAR",
      "sequence": 1,
      "total_cycles": 0,
      "pricing_scheme": {
        "fixed_price": {
          "value": "6.99",
          "currency_code": "USD"
        }
      }
    }],
    "payment_preferences": {
      "auto_bill_outstanding": true,
      "setup_fee_failure_action": "CONTINUE",
      "payment_failure_threshold": 3
    }
  }'
```

### 步骤 4: 配置 Webhook

1. 访问 https://developer.paypal.com/dashboard/webhooks
2. 点击 **Add Webhook**
3. 填写：
   - Webhook URL: `https://logoreview.org/api/webhooks/paypal`
   - Event Types: 选择以下事件
     - `BILLING.SUBSCRIPTION.ACTIVATED`
     - `BILLING.SUBSCRIPTION.CANCELLED`
     - `BILLING.SUBSCRIPTION.EXPIRED`
     - `BILLING.SUBSCRIPTION.SUSPENDED`
     - `PAYMENT.SALE.COMPLETED`
     - `PAYMENT.SALE.DENIED`
4. 点击 **Add Webhook**
5. 复制 **Webhook ID** (可选，用于验证)

### 步骤 5: 设置 Cloudflare Secrets

```bash
cd /root/projects/logo-review

# PayPal 凭据
echo "你的_PAYPAL_CLIENT_ID" | wrangler secret put PAYPAL_CLIENT_ID
echo "你的_PAYPAL_CLIENT_SECRET" | wrangler secret put PAYPAL_CLIENT_SECRET

# PayPal Plan IDs
echo "P-PLUS-PLAN-ID" | wrangler secret put PAYPAL_PLAN_PLUS_MONTHLY
echo "P-PRO-PLAN-ID" | wrangler secret put PAYPAL_PLAN_PRO_MONTHLY

# PayPal Webhook ID（必须，用于签名验证）
echo "PAYPAL-WEBHOOK-ID" | wrangler secret put PAYPAL_WEBHOOK_ID

```

---

## 测试流程

### Sandbox 测试

1. 使用 PayPal Sandbox 测试账号：
   - 在 https://developer.paypal.com/dashboard/accounts 创建测试账号
   - 个人账号（买家）：用于测试支付
   - 商家账号：你的应用关联的账号

2. 测试订阅流程：
   - 访问 `https://logoreview.org/pricing`
   - 点击 "Subscribe Now"
   - 使用 Sandbox 买家账号登录 PayPal
   - 确认订阅
   - 检查 `/api/webhooks/paypal` 是否收到 webhook

3. 查看 PayPal Dashboard：
   - https://developer.paypal.com/dashboard/notifications
   - 确认订阅状态为 "Active"

---

## 用户权益

| 套餐 | tier 字段 | priority_credits |
|------|-----------|------------------|
| Free | `free` | 5 |
| Plus | `plus` | 999999 (无限) |
| Pro | `pro` | 999999 (无限) |

---

## 故障排查

### 订阅创建失败

1. 检查 PayPal Client ID/Secret 是否正确
2. 检查 Plan ID 是否存在
3. 查看 Cloudflare Workers 日志

### Webhook 未触发

1. 检查 Webhook URL 是否正确
2. 确认事件类型已选择
3. 查看 PayPal Dashboard → Webhooks 状态

### 用户 tier 未更新

1. 检查 Webhook 是否收到 `SUBSCRIPTION.ACTIVATED` 事件
2. 查看 D1 数据库 `subscriptions` 表
3. 手动更新用户 tier：
   ```sql
   UPDATE users SET tier = 'plus', priority_credits = 999999 WHERE id = 'user_xxx';
   ```

---

## 切换到生产环境

### 步骤

1. 在 PayPal Dashboard 切换到 **Live** 环境
2. 创建 Live App 并获取凭据
3. 创建 Live 产品和计划
4. 更新 Cloudflare Secrets：
   ```bash
   echo "LIVE_CLIENT_ID" | wrangler secret put PAYPAL_CLIENT_ID
   echo "LIVE_CLIENT_SECRET" | wrangler secret put PAYPAL_CLIENT_SECRET
   echo "LIVE_PLAN_PLUS" | wrangler secret put PAYPAL_PLAN_PLUS_MONTHLY
   echo "LIVE_PLAN_PRO" | wrangler secret put PAYPAL_PLAN_PRO_MONTHLY
   ```
5. 重新部署：
   ```bash
   npm run deploy
   ```

---

## 相关文档

- [PayPal Subscriptions API](https://developer.paypal.com/docs/api/subscriptions/v1/)
- [PayPal Webhooks](https://developer.paypal.com/docs/api-basics/notifications/webhooks/)
- [PayPal Sandbox Testing](https://developer.paypal.com/docs/api-basics/sandbox/)

---

**配置完成后，请提供：**
1. `PAYPAL_CLIENT_ID`
2. `PAYPAL_CLIENT_SECRET`
3. `PAYPAL_PLAN_PLUS_MONTHLY`
4. `PAYPAL_PLAN_PRO_MONTHLY`

我会立即配置到项目中。
