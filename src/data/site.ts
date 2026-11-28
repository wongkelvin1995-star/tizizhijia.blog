export const SITE = {
  name: '梯子之家',
  enName: 'Ladder Home',
  subtitleTag: 'LADDER HOME · DIGITAL HABITAT',
  domain: 'https://tizizhijia.blog',
  title: '梯子之家｜2026 梯子推荐、电脑手机设备适配与使用指南',
  h1: '2026 梯子之家｜梯子推荐、全平台设备适配与使用指南',
  visualHeadline: '从一台设备到整个数字家园，找到适合自己的网络连接方案。',
  heroSubtitle: '汇集机场品牌资料、订阅套餐、客户端资源与设备适配指南，为个人及家庭多设备使用提供清晰参考。',
  description:
    '梯子之家整理机场品牌、订阅套餐、电脑手机及路由器设备适配、客户端资源、家庭流量预算与常见问题，帮助用户依据实际需求选择网络工具。',
  intro:
    '梯子之家（tizizhijia.blog）是一个专注于网络工具资源、机场品牌推荐、订阅套餐分析及全平台设备使用指南的综合内容博客。围绕电脑、手机、平板、路由器及家庭多设备需求，建立品牌资料、客户端知识、设备兼容性、套餐研究及常见问题解答体系。无论新手还是进阶用户，都可按设备与使用需求了解适用条件、选择标准及使用注意事项。平台重视资料真实性、服务透明度及长期使用成本，让网络工具选择更清晰。本站是内容博客，不是各机场或客户端官方服务商。',
  author: '梯子之家编辑部',
  publishedDate: '2026-11-28',
  updatedDate: '2026-11-28',
  sourceDate: '2026-11-27',
  contactNote: '如发现品牌资料、价格口径或客户端来源有误，请通过纠错页面提交说明（当前为纯静态站点，暂不提供在线表单提交，请在本地/仓库 Issue 或邮件渠道核对）。',
} as const;

export const MAIN_NAV = [
  { label: '首页', href: '/' },
  { label: '机场品牌', href: '/brands/' },
  { label: '设备指南', href: '/devices/' },
  { label: '客户端资源', href: '/clients/' },
  { label: '套餐研究', href: '/plans/' },
  { label: '使用场景', href: '/scenarios/' },
  { label: '阅读中心', href: '/articles/' },
] as const;

export const FOOTER_COLUMNS = [
  {
    title: '核心栏目',
    links: [
      { label: '首页', href: '/' },
      { label: '机场品牌索引', href: '/brands/' },
      { label: '套餐与成本研究', href: '/plans/' },
      { label: '月付年付与每GB计算', href: '/plans/billing/' },
      { label: '家庭流量估算器', href: '/tools/data-estimator/' },
    ],
  },
  {
    title: '全平台设备 (Device ONE)',
    links: [
      { label: '设备指南总览', href: '/devices/' },
      { label: 'Windows 适配指南', href: '/devices/windows/' },
      { label: 'macOS 适配指南', href: '/devices/macos/' },
      { label: 'Android 设备指南', href: '/devices/android/' },
      { label: 'iOS / iPadOS 指南', href: '/devices/ios/' },
      { label: '苹果设备索引', href: '/devices/apple/' },
      { label: '路由器适配条件', href: '/devices/router/' },
      { label: '家庭多设备规则', href: '/devices/multi-device/' },
    ],
  },
  {
    title: '客户端与新手指南',
    links: [
      { label: '客户端资源中心', href: '/clients/' },
      { label: 'Clash 系列来源核验', href: '/clients/clash/' },
      { label: 'Shadowrocket 条件', href: '/clients/shadowrocket/' },
      { label: 'v2rayN 系统适配', href: '/clients/v2rayn/' },
      { label: '新手成长路线', href: '/guides/' },
      { label: '常见问题 FAQ', href: '/faq/' },
    ],
  },
  {
    title: '站点规范与透明披露',
    links: [
      { label: '关于梯子之家', href: '/about/' },
      { label: '核验方法与口径', href: '/methodology/' },
      { label: '推广合作披露', href: '/disclosure/' },
      { label: '资料纠错与联系', href: '/corrections/' },
      { label: '隐私与本地存储', href: '/privacy/' },
      { label: '服务动态与修订', href: '/updates/' },
      { label: '全站搜索', href: '/search/' },
      { label: '个人中心', href: '/account/' },
    ],
  },
] as const;
