import type { APIRoute } from 'astro';
import { getAllBrands } from '../lib/brands';
import { DEVICE_GUIDES, CLIENTS, SCENARIOS, ORIGINAL_ARTICLES } from '../data/content';

export const GET: APIRoute = () => {
  const items: Array<{ title: string; url: string; category: string; summary: string; keywords: string }> = [];

  for (const b of getAllBrands()) {
    items.push({
      title: `${b.name}（品牌档案）`,
      url: b.url,
      category: '机场品牌',
      summary: `${b.planCount} 条历史套餐记录 · ${b.minMonthlyPrice !== null ? `月付参考 ¥${b.minMonthlyPrice}/月起` : '见详情口径'}`,
      keywords: [b.name, ...b.aliases, b.brandId, b.plans.map((p) => p.name).join(' ')].join(' '),
    });
  }

  for (const d of DEVICE_GUIDES) {
    items.push({
      title: d.shortTitle,
      url: d.url,
      category: '设备指南',
      summary: d.summary,
      keywords: `${d.name} ${d.slug} 梯子 设备适配`,
    });
  }

  for (const c of CLIENTS) {
    items.push({
      title: c.name,
      url: c.url,
      category: '客户端资源',
      summary: c.summary,
      keywords: `${c.name} ${c.platforms.join(' ')} 客户端 下载核验`,
    });
  }

  for (const s of SCENARIOS) {
    items.push({
      title: s.name,
      url: s.url,
      category: '使用场景',
      summary: s.summary,
      keywords: `${s.name} ${s.typicalDevices}`,
    });
  }

  for (const a of ORIGINAL_ARTICLES) {
    items.push({
      title: a.title,
      url: a.url,
      category: '原创文章',
      summary: a.summary,
      keywords: `${a.title} ${a.category}`,
    });
  }

  const staticPages = [
    { title: '梯子套餐研究与对比', url: '/plans/', category: '套餐研究', summary: '168 条历史记录同口径对比', keywords: '套餐 对比 月付 年付 价格' },
    { title: '月付、年付与每GB成本计算', url: '/plans/billing/', category: '套餐研究', summary: '折合月均与每GB成本计算公式', keywords: '月付 年付 每GB 成本' },
    { title: '家庭多设备月流量估算器', url: '/tools/data-estimator/', category: '实用工具', summary: '按场景与设备数计算月度流量', keywords: '流量 计算器 估算 家庭' },
    { title: '梯子之家新手成长路线', url: '/guides/', category: '使用指南', summary: '四阶段新手学习路径', keywords: '新手 教程 使用指南' },
    { title: '购买前核验清单', url: '/guides/buying/', category: '使用指南', summary: '预算、设备与退款检查', keywords: '购买 选购 核验' },
    { title: '订阅管理与设备限制', url: '/guides/subscriptions/', category: '使用指南', summary: '订阅链接、有效期与重置规则', keywords: '订阅 链接 有效期' },
    { title: '网络连接故障排查', url: '/guides/troubleshooting/', category: '使用指南', summary: '五步故障定位方法', keywords: '连不上 故障 排查' },
    { title: '网络工具安全与隐私', url: '/guides/security/', category: '使用指南', summary: '来源核验与凭据保护', keywords: '安全 隐私 凭据' },
    { title: '换机订阅迁移核验', url: '/guides/device-migration/', category: '使用指南', summary: '清理旧设备授权', keywords: '换机 迁移 旧设备' },
    { title: '免费网络工具风险说明', url: '/guides/free-services/', category: '使用指南', summary: '免费梯子条件与隐私风险', keywords: '免费梯子 风险' },
    { title: '全球网络地区知识索引', url: '/network/', category: '网络知识', summary: '香港、日本、新加坡、美国等地区特征', keywords: '香港 日本 新加坡 美国 台湾 韩国 欧洲' },
    { title: '常见问题中心 (FAQ)', url: '/faq/', category: '常见问题', summary: '15 项核心问题解答', keywords: 'FAQ 常见问题' },
  ];

  items.push(...staticPages);

  return new Response(JSON.stringify(items), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
