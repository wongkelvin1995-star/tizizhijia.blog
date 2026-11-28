export { DEVICE_GUIDES, PRIMARY_DEVICE_GUIDES, type DeviceGuideMeta } from './devices';
export { CLIENTS, CLIENT_COMPARISONS, type ClientMeta, type ClientComparisonTopic } from './clients';
export { SCENARIOS, type ScenarioMeta } from './scenarios';
export {
  ORIGINAL_ARTICLES,
  ARTICLE_CATEGORIES,
  type ArticleMeta,
  type ArticleCategory,
  type ArticleCategoryMeta,
} from './articles';

export interface GlobalRegionMeta {
  id: string;
  name: string;
  enName: string;
  typicalUse: string;
  caution: string;
}

export const GLOBAL_REGIONS: GlobalRegionMeta[] = [
  { id: 'hk', name: '香港', enName: 'Hong Kong', typicalUse: '物理距离近、通常基础往返延迟较低，常用于日常浏览与中文区邻近访问。', caution: '部分海外 AI 或特定流媒体服务可能限制香港地区 IP 访问。' },
  { id: 'jp', name: '日本', enName: 'Japan', typicalUse: '亚太重要互联枢纽，兼顾较低延迟与较广的流媒体、开发资源覆盖。', caution: '晚高峰国际出口拥塞情况受具体线路架构影响显著。' },
  { id: 'sg', name: '新加坡', enName: 'Singapore', typicalUse: '东南亚网络中心，常见于跨国办公工具、AI 服务与亚太节点分流。', caution: '部分地区流媒体片库与日美区存在差异。' },
  { id: 'tw', name: '台湾', enName: 'Taiwan', typicalUse: '繁体中文内容生态与特定区域服务访问的常见地区选项。', caution: '实际出口 IP 归属以服务商面板与检测结果为准，地区名称仅作参考。' },
  { id: 'us', name: '美国', enName: 'United States', typicalUse: '全球云服务、AI 平台及北美流媒体内容源最集中的地区。', caution: '跨太平洋物理距离远，基础延迟通常高于亚太邻近地区。' },
  { id: 'kr', name: '韩国', enName: 'South Korea', typicalUse: '东北亚邻近地区，适用于特定韩区内容与开发镜像访问。', caution: '不同品牌对韩国节点的配置数量差异较大，需购前核对面板。' },
  { id: 'eu', name: '欧洲（英/德等）', enName: 'Europe', typicalUse: '面向欧洲学术机构、跨境电商与特定区域服务的访问需求。', caution: '跨洲链路延迟较高，不建议作为对延迟敏感的实时交互首选。' },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  condition: string;
  relatedLabel: string;
  relatedHref: string;
}

export const CORE_FAQS: FaqItem[] = [
  {
    id: 'what-is-site',
    question: '1. 梯子之家是什么网站？',
    answer: '梯子之家（tizizhijia.blog）是一个专注于网络工具知识、机场品牌历史资料整理、套餐成本研究及全平台设备适配指南的内容博客。',
    condition: '本站不是任何机场品牌或客户端软件的官方服务商，也不直接销售网络代理服务。',
    relatedLabel: '关于梯子之家',
    relatedHref: '/about/',
  },
  {
    id: 'airport-vs-vpn',
    question: '2. 机场与传统 VPN 服务有什么区别？',
    answer: '“机场”通常指提供 Shadowsocks、VMess、Trojan 等代理协议订阅链接的服务商，需配合 Clash、Shadowrocket、v2rayN 等客户端使用；传统商业 VPN 则多提供一体化专用客户端。',
    condition: '机场方案在分流规则与多客户端选择上更灵活，但也要求用户核对客户端来源与订阅兼容性。',
    relatedLabel: '新手成长路线',
    relatedHref: '/guides/',
  },
  {
    id: 'verify-device-support',
    question: '3. 如何确认一个品牌支持自己的设备？',
    answer: '需同时核对两项条件：该品牌是否提供对应系统的官方客户端，或是否允许导出通用订阅格式（如 Clash/Xray）以供第三方客户端使用。',
    condition: '本轮资料中部分品牌未从可读入口取得完整客户端清单，具体兼容请向品牌客服核实，切勿凭主观推测下单。',
    relatedLabel: '全平台设备指南',
    relatedHref: '/devices/',
  },
  {
    id: 'win-vs-mac',
    question: '4. Windows 与 Mac 客户端有何不同？',
    answer: 'Windows 端多区分 x64/ARM64 与服务模式 TUN 权限；macOS 端则需区分 Apple Silicon (M 系列) 与 Intel 芯片，并处理 Gatekeeper 及系统网络扩展授权。',
    condition: '两者均应从官方 GitHub Release 或正规渠道下载，切勿关闭系统核心安全保护。',
    relatedLabel: 'Windows / macOS 指南',
    relatedHref: '/devices/windows/',
  },
  {
    id: 'android-source',
    question: '5. 安卓如何核对客户端来源？',
    answer: '应优先核对开源项目的官方 GitHub Releases 仓库作者与校验值，或通过正规应用商店获取，避免从第三方软件下载站直接下载 APK。',
    condition: '安装时需留意安装包架构（常见 arm64-v8a），并了解 Android 仅允许同时运行一个系统 VPN 服务。',
    relatedLabel: 'Android 设备指南',
    relatedHref: '/devices/android/',
  },
  {
    id: 'ios-condition',
    question: '6. iPhone/iPad 应用获取有什么条件？',
    answer: 'iOS 与 iPadOS 的网络扩展应用（如 Shadowrocket）均须通过 Apple App Store 获取，部分工具未在中国大陆区上架，需要对应地区的 Apple ID。',
    condition: '请勿在系统 iCloud 登录来源不明的共享账号，以免造成设备锁定或个人数据泄露。',
    relatedLabel: 'iOS / iPadOS 指南',
    relatedHref: '/devices/ios/',
  },
  {
    id: 'multi-device-limit',
    question: '7. 家庭多设备如何理解在线限制？',
    answer: '“可安装设备数”“同时在线连接数”与“允许同时在线的 IP 数”是三个不同概念。家庭多终端共用时，实际受限于套餐规定的同时在线数与风控规则。',
    condition: '各品牌不同价位档位的设备限制可能不同，购买前应在品牌订单页确认最新条款。',
    relatedLabel: '家庭多设备指南',
    relatedHref: '/devices/multi-device/',
  },
  {
    id: 'router-prereq',
    question: '8. 路由器支持有哪些前提？',
    answer: '第一，路由器硬件需支持 OpenWrt 等可扩展固件且具备足够的内存与 CPU 性能；第二，机场品牌提供通用订阅且服务条款允许路由器端使用。',
    condition: '路由器部署影响全屋终端，建议保留一键旁路或回退方案。',
    relatedLabel: '路由器适配指南',
    relatedHref: '/devices/router/',
  },
  {
    id: 'monthly-vs-yearly',
    question: '9. 月付年付有什么差异？',
    answer: '月付单次投入低，适合先验证真实设备兼容性与网络体验；年付折合月均成本通常更低，但承担较长的预付款周期与服务变更风险。',
    condition: '对比年付时必须确认流量是“每月重置”还是“全年总量”，不可混用计算口径。',
    relatedLabel: '月付年付与成本计算',
    relatedHref: '/plans/billing/',
  },
  {
    id: 'estimate-data',
    question: '10. 如何估算家庭流量？',
    answer: '可按“每日使用时长 × 设备数 × 活动每小时消耗 GB × 每月天数 + 固定大文件下载”计算基础需求，并额外预留 10%–30% 的浮动余量。',
    condition: '若多人共用同一活动或通过路由器集中代理，注意不要重复计算共享设备流量。',
    relatedLabel: '家庭流量估算器',
    relatedHref: '/tools/data-estimator/',
  },
  {
    id: 'sub-link-all',
    question: '11. 订阅链接是否适用所有套餐？',
    answer: '不一定。部分品牌存在“仅限专用客户端”或“仅高于特定金额档位才开放通用订阅”的限制（如部分历史记录曾提及高价位附送订阅规则）。',
    condition: '下单前务必核对目标套餐是否包含通用订阅格式支持。',
    relatedLabel: '订阅管理指南',
    relatedHref: '/guides/subscriptions/',
  },
  {
    id: 'protect-credentials',
    question: '12. 如何保护订阅凭据？',
    answer: '订阅 URL 等同于您的账户访问凭据。不要在公开论坛、工单截图或他人工具中明文暴露完整订阅链接；更换或弃用旧设备时应及时撤销授权或重置订阅。',
    condition: '若怀疑订阅链接泄露，应第一时间在服务商面板重置订阅令牌。',
    relatedLabel: '订阅安全与隐私',
    relatedHref: '/guides/security/',
  },
  {
    id: 'troubleshoot',
    question: '13. 连接出现问题如何判断？',
    answer: '建议按“本地基础网络 → 系统时间与客户端版本 → 订阅有效期与剩余流量 → 设备数量是否超限 → 服务商公告状态”五步依次排查。',
    condition: '不要盲目重装系统或关闭防火墙，先定位故障属于本地端还是服务端。',
    relatedLabel: '连接故障排查',
    relatedHref: '/guides/troubleshooting/',
  },
  {
    id: 'update-and-disclosure',
    question: '14. 本站如何更新资料及披露推广？',
    answer: '本站 34 家品牌资料均标注了索引来源日期（2026-11-28）与历史参考属性，重要变动会在服务动态页记录。页面中的“推广入口”均带有明确标识及 rel="sponsored nofollow"。',
    condition: '编辑排序不等于客观性能排名，历史价格不代表商家今日实时售价。',
    relatedLabel: '推广合作披露',
    relatedHref: '/disclosure/',
  },
  {
    id: 'feedback-errors',
    question: '15. 怎样反馈错误或补充资料？',
    answer: '若您发现套餐历史口径、设备兼容记录或客户端官方仓库链接有误，可参考联系与纠错页面提供的核对说明反馈具体条目与可验证来源。',
    condition: '本站仅采纳可核验的公开来源或官方说明，不收录无依据的匿名评价。',
    relatedLabel: '联系与资料纠错',
    relatedHref: '/corrections/',
  },
];

export interface GuideDetail {
  slug: string;
  title: string;
  description: string;
  badge: string;
  sections: Array<{ heading: string; points: string[] }>;
}

export const GUIDE_DETAILS: GuideDetail[] = [
  {
    slug: 'buying',
    title: '购买前的设备适配与订阅核验清单',
    description: '在购买或续费任何机场订阅前，核对预算、付款周期、设备兼容条件、退款政策与入口真实性。',
    badge: '选购核验',
    sections: [
      {
        heading: '1. 下单前必查的五项核心问题',
        points: [
          '确认自己的常用设备（Windows / macOS / Android / iOS / 路由器）是否有对应的官方客户端或明确支持的通用订阅格式。',
          '先使用家庭流量估算器测算合理月用量，避免只看低价年付或盲目购买超大月流量包。',
          '核对付款周期与重置规则：确认标注额度是“每月重置”还是“一次性/全年总量”。',
          '查看设备连接限制条款，区分“可安装数”与“同时在线设备数”。',
          '在未核实退款政策与当期服务状态前，优先采用最小可验证周期（如月付）试用。',
        ],
      },
      {
        heading: '2. 续费前二次核验',
        points: [
          '续费前重新确认原入口域名、套餐额度及设备限制是否发生变更。',
          '保留订单凭证或交易记录，勿在未确认服务商官方通知的情况下向不明个人账户转账。',
        ],
      },
    ],
  },
  {
    slug: 'free-services',
    title: '免费网络工具的使用条件与风险',
    description: '客观分析免费梯子或免费试用服务的真实限制、隐私边界与带宽瓶颈，不虚构免费资源列表。',
    badge: '风险认知',
    sections: [
      {
        heading: '1. 为什么“永久免费且高速不限流”难以成立',
        points: [
          '跨境国际带宽、服务器租赁与节点运维均存在持续刚性成本。',
          '部分无明确商业模式支撑的“完全免费”工具，可能伴随广告注入、流量劫持、数据记录或随时停服风险。',
        ],
      },
      {
        heading: '2. 合理看待有限试用与开源工具',
        points: [
          '正规开源项目（如 Clash Verge Rev、v2rayN）是免费的本地客户端软件本身，不含代理节点服务。',
          '部分服务商提供的限时或小流量试用，应视作验证设备兼容性与基础连通性的手段，而非长期主力依赖。',
        ],
      },
    ],
  },
  {
    slug: 'subscriptions',
    title: '订阅管理：有效期、设备限制与更新规则',
    description: '了解梯子订阅链接的工作方式、有效期与流量重置日、设备数限制以及订阅更新失败的常见原因。',
    badge: '订阅管理',
    sections: [
      {
        heading: '1. 订阅链接的本质与使用边界',
        points: [
          '订阅链接通常包含您的账户身份令牌（Token），客户端通过拉取该链接获取最新的节点与路由配置。',
          '并非所有品牌套餐都开放通用订阅链接：部分品牌仅限官方专用客户端，或设定了金额门槛才附送通用订阅。',
        ],
      },
      {
        heading: '2. 有效期与流量重置规则',
        points: [
          '周期月付通常按“购买日对应日”或“自然月 1 日”重置，具体以服务商面板显示为准。',
          '一次性总量包在流量用尽或达到标注有效期后即失效，不会按月自动补充。',
        ],
      },
    ],
  },
  {
    slug: 'troubleshooting',
    title: '设备网络连接问题与常见故障判断',
    description: '当电脑或手机梯子无法连接、订阅更新失败或提示权限异常时，按五步顺序定位问题原因。',
    badge: '故障排查',
    sections: [
      {
        heading: '1. 五步标准排查顺序',
        points: [
          '第一步（本地基础网络）：关闭代理后测试普通网页能否打开，确认 Wi-Fi 或移动数据本身正常。',
          '第二步（系统时间与客户端版本）：校准系统时间误差（误差过大会导致 TLS 握手失败），核对客户端是否为官方较新版本。',
          '第三步（订阅状态与余量）：检查账户是否已过期、本月流量是否已用尽或订阅链接是否已被重置。',
          '第四步（设备数量超限）：排查是否同时在线了过多手机、电脑或旧设备，导致服务端触发风控断开。',
          '第五步（系统权限与服务商公告）：检查 Windows 防火墙/macOS 网络扩展授权，或查看服务商官方面板公告。',
        ],
      },
    ],
  },
  {
    slug: 'security',
    title: '网络工具安全与订阅隐私指南',
    description: '从客户端来源核验、订阅链接凭据保护到多设备家庭隐私管理的实用安全准则。',
    badge: '安全与隐私',
    sections: [
      {
        heading: '1. 客户端来源与安装安全',
        points: [
          '仅从上游开源项目官方 GitHub Release 或合法地区 App Store 获取客户端，核对开发者与校验值。',
          '不要为了安装来历不明的软件而关闭 Windows Defender、macOS SIP 或安装不明根证书。',
        ],
      },
      {
        heading: '2. 订阅凭据保护',
        points: [
          '绝不将包含完整订阅 URL 的截图、配置文件或日志发布到公开论坛或工单系统。',
          '一旦怀疑链接泄露或发现异常流量扣减，立即在服务商面板执行“重置订阅链接”并重新导入受信任设备。',
        ],
      },
    ],
  },
  {
    slug: 'device-migration',
    title: '更换手机或电脑前的订阅迁移核验',
    description: '换新手机或新电脑时如何清理旧设备授权、备份配置并重新核验新终端兼容性。',
    badge: '设备迁移',
    sections: [
      {
        heading: '1. 换机前准备清单',
        points: [
          '在旧设备上断开连接并导出脱敏后的自定义分流规则（如有）。',
          '在旧设备上删除配置文件或卸载客户端，避免旧机继续后台拉取订阅占用在线名额。',
        ],
      },
      {
        heading: '2. 新设备启用与核验',
        points: [
          '按新设备的系统与芯片架构（如 Apple Silicon / Android arm64-v8a）重新获取官方客户端。',
          '如旧设备将转赠或出售，建议同时在服务商后台重置一次订阅链接以确保凭据彻底隔离。',
        ],
      },
    ],
  },
];
