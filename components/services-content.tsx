import type { Metadata } from 'next';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { 
  Upload, 
  Search, 
  FileText, 
  Share2, 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  Image, 
  Palette,
  ArrowRight,
  HelpCircle
} from 'lucide-react';
import Link from 'next/link';

export const metadata = {
  title: 'Our Services | Free AI Logo Analysis & Design Evaluation',
  description: '了解Logo Review的服务内容、所需资料和使用流程。免费AI Logo分析，专业设计评估，快速获取改进建议。Get professional logo analysis with actionable design insights.',
  keywords: ['logo review services', 'AI logo analysis', 'design evaluation', 'logo improvement tips', '品牌设计评估'],
  alternates: { canonical: 'https://logoreview.org/services' },
};

// 服务流程步骤
const serviceSteps = [
  {
    step: 1,
    icon: Upload,
    title: '上传Logo',
    description: '将您的Logo文件上传到我们的分析平台',
    time: '即时',
    action: '点击首页的上传区域',
  },
  {
    step: 2,
    icon: Search,
    title: 'AI智能分析',
    description: '我们的AI引擎对Logo进行多维度专业分析',
    time: '约30秒',
    action: '系统自动处理，无需操作',
  },
  {
    step: 3,
    icon: FileText,
    title: '查看分析报告',
    description: '获得详细的分析报告和改进建议',
    time: '即时',
    action: '在页面查看完整报告',
  },
  {
    step: 4,
    icon: Share2,
    title: '保存与分享',
    description: '保存报告或分享给团队成员',
    time: '即时',
    action: '复制分享链接或下载报告',
  },
];

// 用户需要提供的资料
const requiredMaterials = [
  {
    category: '必需资料',
    required: true,
    items: [
      {
        name: 'Logo图片文件',
        formats: 'JPG, PNG, SVG',
        maxSize: '最大5MB',
        note: '支持透明背景，建议分辨率不低于500x500像素',
        icon: Image,
      },
    ],
  },
  {
    category: '可选资料（有助于更精准分析）',
    required: false,
    items: [
      {
        name: '品牌名称',
        formats: '文字输入',
        maxSize: '-',
        note: '帮助AI理解品牌定位和行业背景',
        icon: FileText,
      },
      {
        name: '行业/领域',
        formats: '选择或输入',
        maxSize: '-',
        note: '不同行业有不同的设计标准和风格倾向',
        icon: Search,
      },
      {
        name: '品牌色调偏好',
        formats: '颜色选择',
        maxSize: '-',
        note: '如果您有特定的品牌色，可以一并上传',
        icon: Palette,
      },
    ],
  },
];

// 服务类型说明
const serviceTypes = [
  {
    name: 'Luna 基础分析',
    tier: 'free',
    price: '免费',
    description: '快速、高效的基础Logo评估',
    features: [
      '10个设计维度评分',
      '整体设计建议',
      '快速改进要点',
      '报告有效期7天',
    ],
    bestFor: '初步了解Logo设计质量',
    analysisTime: '约30秒',
  },
  {
    name: '深度分析',
    tier: 'plus',
    price: 'Plus/Pro会员',
    description: '专业、全面的Logo深度评估',
    features: [
      '所有Luna功能',
      '竞争对手对比分析',
      '应用场景测试',
      '精确色彩代码提取',
      '优化路线图',
      '无限期报告保存',
    ],
    bestFor: '专业设计师、品牌团队',
    analysisTime: '约1-2分钟',
  },
];

// 常见问题
const faqs = [
  {
    question: '分析需要多长时间？',
    answer: '基础分析通常在30秒内完成，深度分析需要1-2分钟。高峰期可能需要排队，Plus和Pro用户享有优先队列。',
  },
  {
    question: '我的Logo文件安全吗？',
    answer: '所有上传的文件都经过加密存储，仅用于分析。未注册用户的文件在7天后自动删除，注册用户可以自行管理文件保留时间。',
  },
  {
    question: '分析报告可以保存多久？',
    answer: '免费用户的报告保存7天，Plus和Pro用户的报告永久保存，可以随时查看和下载。',
  },
  {
    question: '支持哪些文件格式？',
    answer: '支持JPG、PNG、SVG格式，最大文件大小5MB。建议上传高分辨率图片以获得更准确的分析结果。',
  },
  {
    question: '分析结果准确吗？',
    answer: '我们的AI模型经过大量专业Logo数据训练，评分标准基于行业标准。深度分析还提供人工审核级别的详细建议。',
  },
];

export function ServicesContent() {
  return (
    <section className="flex-1">
        {/* Hero Section */}
        <section className="py-16 md:py-20 bg-gradient-to-b from-solar-amber/10 to-white">
          <div className="container max-w-4xl">
            <div className="text-center mb-8">
              <span className="inline-block bg-solar-amber/20 text-solar-amber px-4 py-1 rounded-full text-sm font-medium mb-4">
                服务说明
              </span>
              <h1 className="text-4xl md:text-5xl font-bold text-graphite-ink mb-4">
                Logo Review 服务指南
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                了解我们的Logo分析服务，您需要准备什么，以及如何使用。让我们帮您打造更好的品牌形象。
              </p>
            </div>
            
            <div className="flex justify-center gap-4">
              <Link
                href="/#upload"
                className="inline-flex h-12 items-center justify-center rounded-md bg-solar-amber px-8 py-3 text-base font-semibold text-graphite-ink hover:bg-solar-amber/90 transition-colors"
              >
                立即开始分析
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </div>
          </div>
        </section>

        {/* 服务类型 */}
        <section className="py-16">
          <div className="container max-w-4xl">
            <h2 className="text-3xl font-bold text-graphite-ink mb-4 text-center">
              我们提供的服务
            </h2>
            <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
              根据您的需求，选择合适的分析服务
            </p>
            
            <div className="grid md:grid-cols-2 gap-6">
              {serviceTypes.map((service, i) => (
                <div 
                  key={i} 
                  className={`rounded-xl border-2 p-6 ${service.tier === 'plus' ? 'border-solar-amber bg-solar-amber/5' : 'border-border bg-white'}`}
                >
                  {service.tier === 'plus' && (
                    <div className="inline-block bg-solar-amber text-white px-3 py-1 rounded-full text-xs font-semibold mb-3">
                      推荐
                    </div>
                  )}
                  <h3 className="text-2xl font-bold text-graphite-ink mb-2">
                    {service.name}
                  </h3>
                  <p className="text-solar-amber font-semibold mb-3">{service.price}</p>
                  <p className="text-muted-foreground text-sm mb-4">{service.description}</p>
                  
                  <div className="mb-4">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                      <Clock className="w-4 h-4" />
                      分析时间: {service.analysisTime}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="w-4 h-4" />
                      适合: {service.bestFor}
                    </div>
                  </div>
                  
                  <ul className="space-y-2 mb-4">
                    {service.features.map((feature, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-graphite-ink">
                        <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 所需资料 */}
        <section className="py-16 bg-neutral-50">
          <div className="container max-w-4xl">
            <h2 className="text-3xl font-bold text-graphite-ink mb-4 text-center">
              您需要准备什么？
            </h2>
            <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
              开始分析前，请准备好以下资料。必需资料即可完成基础分析，提供可选资料可获得更精准的建议。
            </p>
            
            <div className="space-y-8">
              {requiredMaterials.map((section, i) => (
                <div key={i} className="rounded-xl border border-border bg-white p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <h3 className="text-xl font-semibold text-graphite-ink">{section.category}</h3>
                    {section.required && (
                      <span className="bg-red-100 text-red-600 px-2 py-0.5 rounded text-xs font-medium">
                        必需
                      </span>
                    )}
                    {!section.required && (
                      <span className="bg-blue-100 text-blue-600 px-2 py-0.5 rounded text-xs font-medium">
                        可选
                      </span>
                    )}
                  </div>
                  
                  <div className="space-y-4">
                    {section.items.map((item, j) => (
                      <div key={j} className="flex items-start gap-4 p-4 rounded-lg bg-neutral-50 border border-neutral-200">
                        <div className="bg-solar-amber/10 p-2 rounded-lg shrink-0">
                          <item.icon className="w-5 h-5 text-solar-amber" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-semibold text-graphite-ink">{item.name}</h4>
                          </div>
                          <div className="flex flex-wrap gap-3 text-sm text-muted-foreground mb-2">
                            <span className="bg-neutral-200 px-2 py-0.5 rounded">{item.formats}</span>
                            {item.maxSize !== '-' && (
                              <span className="bg-neutral-200 px-2 py-0.5 rounded">{item.maxSize}</span>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground">{item.note}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 服务流程 */}
        <section className="py-16">
          <div className="container max-w-4xl">
            <h2 className="text-3xl font-bold text-graphite-ink mb-4 text-center">
              使用流程
            </h2>
            <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
              只需4步，即可获得专业的Logo分析报告
            </p>
            
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-solar-amber/30 hidden md:block" />
              
              <div className="space-y-6">
                {serviceSteps.map((step, i) => (
                  <div key={i} className="relative flex items-start gap-4 md:gap-8">
                    {/* Step number */}
                    <div className="relative z-10 flex items-center justify-center w-16 h-16 rounded-full bg-solar-amber text-white font-bold text-xl shrink-0">
                      {step.step}
                    </div>
                    
                    {/* Content */}
                    <div className="flex-1 bg-white rounded-xl border border-border p-6 shadow-sm">
                      <div className="flex items-center gap-2 mb-2">
                        <step.icon className="w-5 h-5 text-solar-amber" />
                        <h3 className="text-xl font-semibold text-graphite-ink">{step.title}</h3>
                        <span className="bg-green-100 text-green-600 px-2 py-0.5 rounded text-xs font-medium">
                          {step.time}
                        </span>
                      </div>
                      <p className="text-muted-foreground mb-2">{step.description}</p>
                      <div className="flex items-center gap-2 text-sm">
                        <ArrowRight className="w-4 h-4 text-solar-amber" />
                        <span className="text-graphite-ink font-medium">操作:</span>
                        <span className="text-muted-foreground">{step.action}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 注意事项 */}
        <section className="py-16 bg-neutral-50">
          <div className="container max-w-4xl">
            <h2 className="text-3xl font-bold text-graphite-ink mb-8 text-center">
              注意事项
            </h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="rounded-xl border border-green-200 bg-green-50 p-6">
                <div className="flex items-center gap-2 mb-4">
                  <CheckCircle2 className="w-6 h-6 text-green-600" />
                  <h3 className="text-lg font-semibold text-graphite-ink">建议做法</h3>
                </div>
                <ul className="space-y-2 text-sm text-graphite-ink">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                    上传高分辨率图片(建议500x500像素以上)
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                    使用透明背景或纯色背景的Logo
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                    上传SVG格式可获得最精准的分析
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                    提供品牌名称和行业信息帮助精准分析
                  </li>
                </ul>
              </div>
              
              <div className="rounded-xl border border-red-200 bg-red-50 p-6">
                <div className="flex items-center gap-2 mb-4">
                  <AlertCircle className="w-6 h-6 text-red-600" />
                  <h3 className="text-lg font-semibold text-graphite-ink">避免做法</h3>
                </div>
                <ul className="space-y-2 text-sm text-graphite-ink">
                  <li className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                    上传模糊或低分辨率的图片
                  </li>
                  <li className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                    上传复杂背景下的Logo截图
                  </li>
                  <li className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                    上传超过5MB的大文件
                  </li>
                  <li className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                    上传不支持的格式(GIF, BMP等)
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16">
          <div className="container max-w-3xl">
            <h2 className="text-2xl font-bold text-graphite-ink mb-8 text-center">
              常见问题
            </h2>
            
            <div className="space-y-4">
              {faqs.map((faq, i) => (
                <details key={i} className="border border-border rounded-lg bg-white p-4 group">
                  <summary className="font-semibold cursor-pointer text-graphite-ink flex items-center gap-2">
                    <HelpCircle className="w-5 h-5 text-solar-amber shrink-0" />
                    {faq.question}
                  </summary>
                  <p className="mt-3 text-muted-foreground pl-7">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-graphite-ink">
          <div className="container max-w-4xl text-center">
            <h2 className="text-2xl font-bold text-white mb-4">
              准备好开始了吗？
            </h2>
            <p className="text-neutral-300 mb-6">
              上传您的Logo，立即获得专业的分析报告
            </p>
            <Link
              href="/#upload"
              className="inline-flex h-12 items-center justify-center rounded-md bg-solar-amber px-8 py-3 text-base font-semibold text-graphite-ink hover:bg-solar-amber/90 transition-colors"
            >
              开始免费分析
            </Link>
          </div>
        </section>
      </section>
  );
}

