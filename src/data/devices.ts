export interface DeviceGuideMeta {
  slug: string;
  name: string;
  shortTitle: string;
  url: string;
  icon: string;
  accentColor: string;
  badgeLabel: string;
  isPrimaryCategory: boolean;
  summary: string;
  systemRequirements: string;
  architectureNotes: string;
  recommendedClients: Array<{ name: string; href: string; note: string }>;
  officialChannels: string[];
  installSteps: string[];
  securityNotes: string[];
  keyChecks: string[];
  commonIssues: string[];
  multiDeviceAdvice: string;
  trafficAnalysis: string;
  brandFilterKey: 'windows' | 'macos' | 'android' | 'ios' | 'router' | 'multiDevice';
  faqs: Array<{ question: string; answer: string }>;
  sources: string[];
  updatedAt: string;
}

export const DEVICE_GUIDES: DeviceGuideMeta[] = [
  {
    slug: 'windows',
    name: 'Windows 电脑',
    shortTitle: 'Windows 电脑梯子使用与客户端适配指南',
    url: '/devices/windows/',
    icon: '🖥️',
    accentColor: '#1E54D7',
    badgeLabel: 'Windows 10 / 11 · x64 / ARM64',
    isPrimaryCategory: true,
    summary:
      '针对 Windows 10 与 Windows 11 桌面及笔记本设备，梳理 x86_64 与 ARM64 架构区分、官方客户端来源核验、系统代理与 TUN 虚拟网卡权限及常见端口冲突排查。',
    systemRequirements:
      '不同客户端最低版本要求不同：如 Clash Verge Rev 与 v2rayN 7.x 通常建议 Windows 10 (1903+) 或 Windows 11；老旧 Windows 7/8.1 仅部分历史版本核心可运行，且存在 TLS 根证书与安全补丁缺失风险。',
    architectureNotes:
      '主流桌面处理器为 x86_64（64 位），部分骁龙笔记本为 ARM64；下载前须在「系统 → 系统信息」核对处理器架构，切勿混用 32 位与 ARM64 安装包。',
    recommendedClients: [
      { name: 'Clash Verge Rev', href: '/clients/clash-verge/', note: '开源桌面端，支持 Mihomo 内核、系统代理与 TUN 虚拟网卡' },
      { name: 'Clash Party (mihomo-party)', href: '/clients/clash-party/', note: '基于 Electron 与 Mihomo 的桌面客户端，界面直观' },
      { name: 'v2rayN', href: '/clients/v2rayn/', note: '支持多核心切换的 Windows 经典开源 GUI 客户端' },
      { name: 'Hiddify', href: '/clients/hiddify/', note: '基于 sing-box 的多平台开源客户端' },
    ],
    officialChannels: [
      'GitHub Releases 官方仓库（核对仓库所有者与最新 Tag，下载后比对 SHA-256 校验值）',
      '部分机场品牌提供自研 Windows 客户端，需登录品牌官网用户面板获取，避免搜索引擎广告位仿冒站',
    ],
    installSteps: [
      '确认本机 Windows 版本与 CPU 架构（x64 或 ARM64），从官方 Release 下载安装程序或便携压缩包。',
      '首次运行若触发 Microsoft Defender SmartScreen 提示，应先确认安装包数字签名与官方 SHA-256 哈希一致后再放行。',
      '在客户端内导入品牌提供的订阅链接或登录品牌官方客户端，先用「规则模式（Rule）」测试常用网页连通性。',
      '如需接管命令行、桌面端应用或游戏流量，再按需安装服务组件并开启 TUN 模式。',
    ],
    securityNotes: [
      '切勿从未知网盘、论坛搬运贴或搜索引擎竞价推广页下载所谓「绿色破解版」客户端。',
      'TUN 虚拟网卡（Wintun）需要管理员权限或系统服务权限，不建议长期在公共电脑或受控企业内网设备上开启。',
      '定期检查系统环境变量（HTTP_PROXY / HTTPS_PROXY）与浏览器代理插件，防止多层代理叠加导致断网。',
    ],
    keyChecks: [
      '核对发布页 SHA-256 校验值与开发者签名，避免下载第三方重打包安装器。',
      '确认机场套餐是否提供通用 Clash / Xray 订阅，或仅限品牌专用客户端。',
      '若同时运行系统安全软件或企业防火墙，需检查虚拟网卡驱动（Wintun）拦截情况。',
    ],
    commonIssues: [
      '开启系统代理后浏览器仍直连：检查 Chrome/Edge 是否安装了 SwitchyOmega 等冲突扩展，或系统代理端口被其他软件占用。',
      'TUN 模式无法启动：确认是否以管理员权限运行或已成功安装 Service Mode 服务组件。',
      '系统时间偏差过大导致 TLS 握手失败：进入 Windows「日期和时间」开启自动同步时间。',
    ],
    multiDeviceAdvice:
      'Windows 电脑通常与手机共享同一账号订阅；若公司电脑与家中台式机同时在线，请先确认机场条款是否限制同时在线 IP 数或客户端并发数。',
    trafficAnalysis:
      '桌面端常伴随系统更新、云盘同步、高清视频及开发工具包拉取，建议轻度办公预留 100GB/月，日常高清影音与 AI 工具用户建议评估 200GB–300GB/月档位。',
    brandFilterKey: 'windows',
    faqs: [
      { question: 'Windows 11 必须用管理员权限运行客户端吗？', answer: '仅使用系统代理模式时通常不需要管理员权限；只有启用 TUN 虚拟网卡或安装系统服务组件时才需要管理员权限。' },
      { question: '安装 Clash Verge Rev 和 v2rayN 可以同时保留吗？', answer: '可以同时安装，但同一时间只能启用其中一个的代理或 TUN 服务，避免本地监听端口（如 7890/10808）冲突。' },
      { question: 'Windows 客户端支持所有 34 家机场吗？', answer: '并非如此。部分品牌仅提供自研客户端，通用第三方客户端支持情况以各品牌最新说明为准；灵动云涉及 Clash 及第三方订阅需咨询官方客服。' },
    ],
    sources: ['Microsoft Windows 生命周期与架构文档', 'Clash Verge Rev / v2rayN 官方发布说明', '34家机场品牌MD资料库（2026-11-28）'],
    updatedAt: '2026-11-28',
  },
  {
    slug: 'macos',
    name: 'macOS 电脑',
    shortTitle: 'macOS (MacBook / iMac) 梯子适配与系统权限指南',
    url: '/devices/macos/',
    icon: '💻',
    accentColor: '#0284C7',
    badgeLabel: 'Apple Silicon / Intel · macOS',
    isPrimaryCategory: true,
    summary:
      '覆盖 MacBook Air/Pro、Mac mini 与 iMac，详解 Apple Silicon (M 系列) 与 Intel 芯片架构匹配、Gatekeeper 安全提示处理、网络扩展权限及终端代理设置。',
    systemRequirements:
      '各客户端要求有所差异：开源桌面端通常支持 macOS 11/12 及以上版本；部分 App Store 商业客户端（如 Surge Mac、Stash）有各自明确的最低 macOS 版本要求，需以官方页面为准。',
    architectureNotes:
      'M1/M2/M3/M4 芯片请选择 arm64（Apple Silicon）或 Universal 通用包，避免依赖 Rosetta 2 转译增加后台耗电；Intel 芯片选择 x86_64 版本。',
    recommendedClients: [
      { name: 'Clash Verge Rev', href: '/clients/clash-verge/', note: '提供 macOS arm64 与 x64 独立 DMG 构建' },
      { name: 'Clash Party (mihomo-party)', href: '/clients/clash-party/', note: '支持 macOS 系统代理与增强模式' },
      { name: 'Surge', href: '/clients/surge/', note: 'macOS 老牌商业网络工具（官方独立授权）' },
      { name: 'Stash', href: '/clients/stash/', note: '支持 macOS 与 iOS 的商业规则客户端' },
    ],
    officialChannels: [
      'GitHub Releases 官方仓库（开源桌面端 DMG）',
      'Mac App Store 或开发者官网（商业授权软件）',
      '机场品牌官方下载中心（若该品牌提供 macOS 自研客户端）',
    ],
    installSteps: [
      '点击左上角苹果图标「关于本机」确认芯片类型（Apple M 系列或 Intel）及当前 macOS 版本。',
      '从官方渠道下载对应架构的 DMG 镜像，将应用拖入「应用程序（Applications）」文件夹。',
      '首次打开如遇「无法验证开发者」提示，应在核实官方校验值后通过「系统设置 → 隐私与安全性」点击「仍要打开」，切勿关闭 SIP。',
      '开启系统代理或增强模式时，按系统弹窗输入开机密码以授权网络配置变更。',
    ],
    securityNotes: [
      '绝对不要为了运行来历不明的客户端而在恢复模式中关闭系统完整性保护（SIP）。',
      '授权辅助工具（Helper Tool）或 Network Extension 前，务必确认软件来自官方开发者。',
      '退出客户端前建议先关闭系统代理开关，避免 Mac 出现短暂无法联网的情况。',
    ],
    keyChecks: [
      '确认下载镜像与本机芯片架构（arm64 或 x86_64）一致。',
      '检查 Mac 合盖休眠唤醒后，客户端是否能自动恢复网络监听。',
      '排查终端（zsh/bash）或开发工具是否需要单独配置代理环境变量。',
    ],
    commonIssues: [
      '终端命令行 git/curl 不走代理：可在终端执行客户端提供的「复制终端代理命令」或启用 TUN 增强模式。',
      'Mac 休眠唤醒后网页加载缓慢：尝试重新切换节点或重启系统代理开关。',
      '拖拽安装后无法打开：检查是否在「隐私与安全性」中被拦截，并核对软件架构。',
    ],
    multiDeviceAdvice:
      'Mac 常与 iPhone/iPad 配合使用；若使用支持 iCloud 同步的商业客户端（如 Stash、Surge），需注意部分品牌按设备数或同时在线连接数计费限制。',
    trafficAnalysis:
      'macOS 开发与创意工作流常涉及 Docker 镜像、Homebrew、npm/pip 依赖及云端同步，建议按 150GB–300GB/月起规划，重度开发者可关注 500GB 以上档位。',
    brandFilterKey: 'macos',
    faqs: [
      { question: 'M 系列 Mac 下载了 Intel 版本还能用吗？', answer: '系统可能通过 Rosetta 2 运行，但内存占用与功耗更高，且部分底层网络组件可能异常，强烈建议下载原生 arm64 版本。' },
      { question: '可以在 Mac 上同时使用 iPhone 买的小火箭吗？', answer: '部分 Apple Silicon Mac 允许运行特定 iPad/iOS 应用，但桌面端体验与系统代理集成度通常不如原生 macOS 客户端。' },
      { question: 'macOS 需要关闭系统防火墙吗？', answer: '通常不需要关闭系统防火墙，只需在弹窗提示时允许客户端接收传入或本地网络请求即可。' },
    ],
    sources: ['Apple macOS 开发者与 Gatekeeper 安全文档', '各客户端官方 GitHub / App Store 页面', '34家机场品牌MD资料库（2026-11-28）'],
    updatedAt: '2026-11-28',
  },
  {
    slug: 'android',
    name: 'Android 手机',
    shortTitle: 'Android 安卓手机梯子客户端与后台保活指南',
    url: '/devices/android/',
    icon: '📱',
    accentColor: '#059669',
    badgeLabel: 'Android · arm64-v8a / APK',
    isPrimaryCategory: true,
    summary:
      '聚焦安卓手机 APK 官方获取渠道、arm64-v8a 与 universal 架构选择、Android VpnService 单通道机制、国产定制系统后台保活与耗电管理。',
    systemRequirements:
      '不同客户端对 Android 系统要求存在差异：主流活跃开源客户端（如 v2rayNG、FlClash、Hiddify、Surfboard）通常适配 Android 5.0/8.0 及以上，具体以各项目 Release 说明为准。',
    architectureNotes:
      '近五年主流安卓手机均为 arm64-v8a 架构；若不确定机型架构可选择 universal 通用包，但体积通常大于单架构 APK。',
    recommendedClients: [
      { name: 'v2rayNG', href: '/clients/v2rayng/', note: 'Android 端轻量级开源客户端，支持多协议核心' },
      { name: 'FlClash', href: '/clients/flclash/', note: '基于 Flutter 与 Mihomo 的多平台开源客户端' },
      { name: 'Surfboard', href: '/clients/surfboard/', note: '界面简洁的 Android 规则代理客户端' },
      { name: 'Hiddify', href: '/clients/hiddify/', note: '基于 sing-box 核心，操作门槛较低' },
    ],
    officialChannels: [
      'GitHub Releases 官方项目页面（核对包名与签名指纹）',
      'Google Play 商店（部分客户端如 Surfboard、v2rayNG 提供官方商店上架）',
      '机场品牌用户面板（若品牌提供自研安卓 APK，须从官网登录页获取）',
    ],
    installSteps: [
      '从官方 GitHub Release 或 Google Play 下载 APK 安装包，避免通过第三方下载站或群文件转存获取。',
      '安装时若国产系统提示「未知应用风险」，应先核对官方包名及 GitHub 发布页信息，切勿忽略不明来源的篡改警告。',
      '导入订阅链接或扫码配置，点击连接并在系统弹窗中同意创建「VPN 连接（VpnService）」。',
      '在系统「电池管理 / 应用启动管理」中将客户端设为允许后台运行，防止锁屏断连。',
    ],
    securityNotes: [
      'Android 系统同一时刻仅允许一个应用激活 VpnService，开启新的 VPN 或广告拦截工具会顶替当前代理。',
      '切勿安装要求「无障碍权限」或「设备管理器权限」的陌生代理软件。',
      '不要随意导入陌生人分享的本地配置文件，谨防恶意分流规则劫持正常流量。',
    ],
    keyChecks: [
      '核对官方 GitHub 仓库最新发布的 APK 文件名与架构后缀。',
      '在系统设置中关闭对客户端的「省电限制」或「深度睡眠」。',
      '开启「分应用代理（绕过国内/指定应用）」以减少银行、支付类 App 的误拦截。',
    ],
    commonIssues: [
      '锁屏几分钟后断网：国产定制系统（MIUI/ColorOS/OriginOS/HarmonyOS）默认清理后台网络，需锁定后台并关闭电池优化。',
      '手机耗电明显增加：检查是否开启了高频延迟测速、全量日志输出或全局路由模式。',
      '系统自带 VPN 图标消失：可能被系统内存回收或被其他安全/抓包软件的 VpnService 抢占。',
    ],
    multiDeviceAdvice:
      '手机移动网络切换（Wi-Fi ↔ 5G）频繁，建议客户端开启「网络切换自动重连」或使用支持多设备并发的品牌套餐。',
    trafficAnalysis:
      '手机端以短视频、社交、AI 问答与网页为主，轻度通勤用户每月 50GB–100GB 往往够用；若高频观看 1080P/4K 流媒体，建议按 150GB–300GB/月评估。',
    brandFilterKey: 'android',
    faqs: [
      { question: '安卓手机怎么选 arm64-v8a 还是 armeabi-v7a？', answer: '现代 64 位安卓手机一律优先选 arm64-v8a；仅极老旧 32 位设备需要 armeabi-v7a，不确定时可选 universal 包。' },
      { question: '为什么开启代理后国内银行 App 提示网络异常？', answer: '可在客户端开启绕过大陆（Rule 规则模式）或将银行、政务、支付类 App 加入「分应用代理排除列表」。' },
      { question: '安卓手机可以用原版 Clash for Android 吗？', answer: '原版 Clash for Android 已停止维护，建议优先关注活跃维护的客户端项目并从官方渠道获取。' },
    ],
    sources: ['Android Developer VpnService 文档', 'v2rayNG / Surfboard / FlClash 官方发布页', '34家机场品牌MD资料库（2026-11-28）'],
    updatedAt: '2026-11-28',
  },
  {
    slug: 'ios',
    name: 'iPhone',
    shortTitle: 'iPhone (iOS) 梯子应用获取与系统兼容指南',
    url: '/devices/ios/',
    icon: '📲',
    accentColor: '#2563EB',
    badgeLabel: 'iOS · App Store 合规获取',
    isPrimaryCategory: true,
    summary:
      '详解 iPhone 在 App Store 中的应用获取条件、Network Extension 内存上限机制、防锁机安全准则以及主流 iOS 客户端定位对比。',
    systemRequirements:
      '不同 iOS 客户端最低系统要求不同：如 Shadowrocket、Quantumult X、Loon、Stash、V2Box、Surge 各自在 App Store 标注了不同的最低 iOS 版本（常见为 iOS 13–15 起），请以 App Store 当前详情页为准。',
    architectureNotes:
      '所有 iOS 正规网络扩展应用均基于 Apple NetworkExtension（NEPacketTunnelProvider）框架，通过 App Store 统一分发，无需区分 CPU 架构。',
    recommendedClients: [
      { name: 'Shadowrocket（小火箭）', href: '/clients/shadowrocket/', note: 'App Store 付费工具，轻量直观，支持常见订阅格式' },
      { name: 'Stash', href: '/clients/stash/', note: '面向规则生态的 iOS/macOS 商业客户端' },
      { name: 'Quantumult X / Loon', href: '/clients/quantumult-x/', note: '支持进阶脚本与重写功能的商业工具' },
      { name: 'V2Box', href: '/clients/v2box/', note: 'App Store 免费基础工具（含应用内功能说明）' },
    ],
    officialChannels: [
      'Apple App Store 官方商店（需使用支持对应应用上架地区的合法个人 Apple ID）',
      '部分机场品牌在旧资料中曾提及 Nextin 等特定应用，具体获取方式须联系品牌官方客服确认',
    ],
    installSteps: [
      '在 App Store 切换至应用上架地区的个人 Apple ID（切勿登录系统 iCloud，仅在 App Store 媒体与购买项目登录）。',
      '搜索客户端完整英文名称并核对开发者信息（谨防高仿同名山寨软件）。',
      '下载完成后导入订阅链接，首次连接时允许 iPhone 添加「VPN 配置」并输入锁屏密码。',
      '日常使用时在「全局路由 → 配置 / 规则」模式下测试连通性。',
    ],
    securityNotes: [
      '绝对不要使用陌生人提供的共享 Apple ID 登录手机「设置 → iCloud」，否则可能被远程开启查找并锁死设备。',
      '不要下载企业签名包或未越狱侧载的破解版 IPA，存在账号凭据与订阅 Token 泄露风险。',
      '部分高仿 App 会在 App Store 买广告位诱导订阅高额周费会员，购买前务必核对开发者名称与价格。',
    ],
    keyChecks: [
      '确认个人 Apple ID 地区商店支持下载目标客户端。',
      '精简规则集体量，避免超出 iOS Network Extension 严格的内存上限导致断连。',
      '注意品牌是否提供通用订阅链接（如灵动云需先通过官方客服确认第三方订阅支持）。',
    ],
    commonIssues: [
      '连接后经常自动断开：常见原因为规则集/分流列表过大，触发 iOS 扩展进程内存超限（约 15MB–50MB 限制）。',
      '无法访问局域网设备（如 NAS/路由器后台）：在客户端设置中开启允许局域网或调整绕过私有网段规则。',
      '找不到小火箭或价格异常：确认当前 App Store 账号所属地区，并核对开发者是否为 Shadow Launch Technology Limited。',
    ],
    multiDeviceAdvice:
      'iPhone 常与 iPad、Mac 组成苹果多设备组合，建议优先查看 <a href="/devices/apple/">Apple 生态综合导航</a> 了解同一账号体系下的客户端联动与设备并发限制。',
    trafficAnalysis:
      'iPhone 移动场景以社交、网页、AI 与短视频为主，建议 50GB–150GB/月；若经常使用蜂窝网络观看高码率视频，需同步留意手机套餐流量与机场订阅余量。',
    brandFilterKey: 'ios',
    faqs: [
      { question: 'iPhone 必须购买付费的小火箭才能用吗？', answer: '并非必须，App Store 也存在 V2Box 等免费基础工具或机场品牌指定的特定客户端，具体取决于品牌订阅格式与个人预算。' },
      { question: '在 App Store 切换外区账号安全吗？', answer: '仅在 App Store（媒体与购买项目）切换自己的个人账号是安全的；危险行为是在系统「设置顶部 iCloud」登录他人共享账号。' },
      { question: 'iOS 端会和 Mac 冲突吗？', answer: '不会在本地产生软件冲突，但同时在线连接数需遵守所购机场品牌的设备并发规则。' },
    ],
    sources: ['Apple App Store 应用详情页与 NetworkExtension 文档', '34家机场品牌MD资料库（2026-11-28）'],
    updatedAt: '2026-11-28',
  },
  {
    slug: 'ipad',
    name: 'iPad 平板',
    shortTitle: 'iPad (iPadOS) 学习办公与多设备网络适配指南',
    url: '/devices/ipad/',
    icon: '📱',
    accentColor: '#4F46E5',
    badgeLabel: 'iPadOS · 学习 / 办公 / 分屏',
    isPrimaryCategory: true,
    summary:
      '面向 iPad Air、iPad Pro 与标准版 iPad 用户，整理 iPadOS 分屏学习与流媒体场景下的客户端选择、App Store 已购项目复用及多设备流量规划。',
    systemRequirements:
      '多数 iOS/iPadOS 网络扩展客户端共用同一通用安装包（Universal App），最低系统版本以各 App Store 页面标注的 iPadOS 要求为准。',
    architectureNotes:
      'iPadOS 同样运行在 Apple NetworkExtension 沙盒中，搭载 M 系列芯片的 iPad 在多任务后台调度上更从容，但网络扩展进程仍受系统内存上限约束。',
    recommendedClients: [
      { name: 'Shadowrocket（小火箭）', href: '/clients/shadowrocket/', note: '一次购买可在同一 Apple ID 的 iPhone 与 iPad 上下载使用' },
      { name: 'Stash', href: '/clients/stash/', note: '适配 iPadOS 大屏界面，支持跨设备规则同步' },
      { name: 'Loon', href: '/clients/loon/', note: '支持 iPadOS 横屏界面与丰富网络调试能力' },
      { name: 'Surge', href: '/clients/surge/', note: '支持 iPadOS 与多端高级网络规则管理' },
    ],
    officialChannels: [
      'Apple App Store（在 iPad 登录同一购买过应用的外区个人 Apple ID 即可在「已购项目」中直接下载，无需重复付费）',
    ],
    installSteps: [
      '在 iPad App Store 登录同一购买过客户端的个人 Apple ID，从「已购项目」安装对应客户端。',
      '导入机场订阅链接，或在支持扫码的客户端中直接扫描电脑/手机端二维码快速同步配置。',
      '授权 iPadOS 添加 VPN 配置，并根据需要启用分屏学习或流媒体规则。',
    ],
    securityNotes: [
      '与 iPhone 相同，切勿将他人共享账号登录至 iPad 系统 iCloud，避免锁机风险。',
      '校园网或公共图书馆 Wi-Fi 下可能存在强制认证页（Captive Portal），连接前需先完成网页认证再开启代理。',
    ],
    keyChecks: [
      '确认已购 App 是否支持 iPhone 与 iPad 通用授权。',
      '在校园网或公共 Wi-Fi 环境下，先完成认证后再启动网络扩展。',
      '注意 iPad 大屏观看 1080P/4K 课程或视频会显著拉高月度流量消耗。',
    ],
    commonIssues: [
      '连上校园网 Wi-Fi 后无法弹出登录认证页面：先关闭代理软件，待网页认证通过后再开启连接。',
      '后台挂起网课或文献 PDF 下载中断：在后台刷新与无线局域网设置中保持 Wi-Fi 不断开。',
    ],
    multiDeviceAdvice:
      '学生与办公用户常出现「笔记本 + 手机 + iPad」三端交替或同时在线，选购机场套餐时应重点核查并发设备数与月度流量余量。',
    trafficAnalysis:
      'iPad 若仅用于文献阅读、AI 助手与笔记同步，每月 50GB–100GB 足够；若高频观看 YouTube 1080P/4K 课程或海外剧集，建议按 200GB–400GB/月预算。',
    brandFilterKey: 'ios',
    faqs: [
      { question: 'iPhone 买过小火箭，iPad 还需要重新花钱买吗？', answer: '不需要。只要在 iPad 的 App Store 登录同一个购买过该应用的个人 Apple ID，即可在已购项目中免费下载安装。' },
      { question: 'iPad 和 iPhone 同时挂着代理算两台设备吗？', answer: '是的，在机场服务端的并发设备或连接统计中，iPad 与 iPhone 通常被视为两台独立设备。' },
      { question: 'iPad 适合用来共享热点给电脑用吗？', answer: 'iPadOS 系统级 VPN 流量通常不会通过个人热点直接转发给其他设备，建议电脑端单独安装客户端。' },
    ],
    sources: ['Apple iPadOS App Store 通用购买规则', '34家机场品牌MD资料库（2026-11-28）'],
    updatedAt: '2026-11-28',
  },
  {
    slug: 'linux',
    name: 'Linux 电脑',
    shortTitle: 'Linux 桌面与服务器梯子客户端及系统配置指南',
    url: '/devices/linux/',
    icon: '🐧',
    accentColor: '#0F766E',
    badgeLabel: 'Ubuntu / Debian / Arch · CLI & GUI',
    isPrimaryCategory: true,
    summary:
      '面向 Ubuntu、Debian、Fedora、Arch 等 Linux 发行版用户，整理 AppImage/deb/rpm 软件包获取、systemd 守护进程、TUN 权限及命令行代理环境变量配置。',
    systemRequirements:
      '支持常见现代 64 位 Linux 发行版（x86_64 与 arm64）；桌面 GUI 通常依赖 glibc 2.31+ 或 AppImage/Flatpak 运行环境，无桌面服务器环境可使用纯核心二进制程序。',
    architectureNotes:
      '服务器与桌面端需严格区分 amd64（x86_64）与 arm64（aarch64），可通过终端执行 `uname -m` 快速确认。',
    recommendedClients: [
      { name: 'Clash Verge Rev', href: '/clients/clash-verge/', note: '提供 .deb / .rpm / .AppImage 官方 Linux 构建' },
      { name: 'Clash Party (mihomo-party)', href: '/clients/clash-party/', note: '提供 Linux 桌面端软件包' },
      { name: 'Mihomo 核心', href: '/clients/mihomo/', note: '适合无桌面服务器或 systemd 托管运行' },
      { name: 'sing-box', href: '/clients/sing-box/', note: '高性能跨平台通用代理核心，适合 Linux 命令行与服务化部署' },
    ],
    officialChannels: [
      'GitHub Releases 官方仓库（下载 .deb / .rpm / .AppImage 或压缩二进制文件）',
      '部分发行版社区仓库（如 AUR，使用前请人工审查 PKGBUILD 来源是否指向官方上游）',
    ],
    installSteps: [
      '执行 `uname -m` 确认架构后，从官方 GitHub Release 下载对应 `.deb`、`.rpm` 或 `.AppImage`。',
      '桌面环境可直接运行 GUI 客户端并设置 GNOME/KDE 系统代理；无桌面环境可通过 systemd 服务托管 Mihomo 或 sing-box 核心。',
      '如需在终端使用，在 `~/.bashrc` 或 `~/.zshrc` 中按需配置 `http_proxy`、`https_proxy` 与 `all_proxy` 快捷开关函数。',
    ],
    securityNotes: [
      '不要以 root 身份直接运行未知来源的图形客户端；若核心需要开启 TUN 模式，优先使用 `setcap cap_net_admin,cap_net_bind_service=+ep` 授予最小权限。',
      '使用第三方 AUR 或脚本一键安装时，务必先阅读脚本源码与下载 URL。',
    ],
    keyChecks: [
      '确认系统 glibc 版本与桌面环境（X11 / Wayland）对 AppImage 或 Electron 应用的兼容性。',
      '检查 `ALL_PROXY` 与 `NO_PROXY` 配置，避免本地 Docker、内网仓库或 localhost 请求被误转发。',
      '确认所选机场套餐支持通用订阅格式（Clash/YAML 或 sing-box/JSON），不依赖仅 Windows/macOS 的闭源专用端。',
    ],
    commonIssues: [
      'AppImage 无法启动：检查是否缺少 `libfuse2` 依赖或未赋予可执行权限（`chmod +x`）。',
      'sudo 命令不走当前用户的代理环境变量：使用 `sudo -E` 或在 `/etc/sudoers` 中显式保留代理变量。',
      'Wayland 下系统代理设置不生效：部分程序需在命令行手动导出 `http_proxy` 环境变量或启用 TUN 模式。',
    ],
    multiDeviceAdvice:
      'Linux 开发机常与主力笔记本/手机共用账号；若同时在云服务器运行核心，需注意数据中心 IP 可能触发部分机场的风控或并发限制。',
    trafficAnalysis:
      'Linux 开发者常有 GitHub 仓库克隆、容器镜像拉取与包管理更新需求，建议预留 150GB–500GB/月流量，避免大镜像拉取意外耗尽基础小包额度。',
    brandFilterKey: 'windows',
    faqs: [
      { question: '无图形界面的 Ubuntu Server 能用哪些工具？', answer: '可使用 Mihomo 或 sing-box 纯核心二进制程序配合 systemd 服务，并搭配 Web 控制面板（如 Metacubexd）进行本地或内网管理。' },
      { question: 'Linux 端可以用品牌自研官方客户端吗？', answer: '极少机场品牌提供原生 Linux 自研端，Linux 用户购买前务必确认该品牌支持通用订阅导出。' },
      { question: '为什么配置了代理，Docker pull 还是不走代理？', answer: 'Docker 守护进程独立于终端环境变量，需要单独在 `/etc/systemd/system/docker.service.d/http-proxy.conf` 中配置代理。' },
    ],
    sources: ['Linux systemd / capabilities 官方文档', 'Mihomo / sing-box / Clash Verge Rev 官方仓库', '34家机场品牌MD资料库（2026-11-28）'],
    updatedAt: '2026-11-28',
  },
  {
    slug: 'router',
    name: '家庭路由器',
    shortTitle: '家庭路由器梯子固件兼容与硬件性能指南',
    url: '/devices/router/',
    icon: '📡',
    accentColor: '#7C3AED',
    badgeLabel: 'OpenWrt / Merlin · 家庭网关',
    isPrimaryCategory: true,
    summary:
      '解析家庭路由器部署网络工具的前提条件：OpenWrt / Merlin 固件环境、路由器 CPU 与内存瓶颈、OpenClash / PassWall 插件区别以及品牌订阅条款限制。',
    systemRequirements:
      '需要可刷写或原生支持插件的路由器固件（如 OpenWrt、ImmortalWrt、华硕 Merlin 改版固件或软路由 x86_64/ARM64）；普通运营商光猫与闭源家用路由通常不支持直接安装代理插件。',
    architectureNotes:
      '加密解密计算高度依赖路由器 CPU 单核性能与 AES 指令集；低功耗老旧 MIPS/ARM 路由器在开启规则分流或高并发时容易出现带宽跑不满或内存溢出。',
    recommendedClients: [
      { name: 'OpenClash', href: '/clients/openclash/', note: 'OpenWrt 生态主流图形化 Clash/Mihomo 管理插件' },
      { name: 'PassWall', href: '/clients/passwall/', note: 'OpenWrt 生态多核心代理插件，资源占用相对灵活' },
      { name: 'WireGuard', href: '/clients/wireguard/', note: '轻量级内核态 VPN 协议，适合点对点组网（非传统机场订阅）' },
    ],
    officialChannels: [
      'OpenWrt 官方固件下载站与插件开发者官方 GitHub 仓库（如 vernesong/OpenClash、xiaorouji/openwrt-passwall）',
    ],
    installSteps: [
      '确认路由器型号、剩余闪存（Flash）与运行内存（RAM，建议 256MB–512MB 以上再考虑复杂规则插件）。',
      '通过官方仓库获取对应固件版本的 ipk/apk 插件及核心二进制文件，切勿随意刷入来历不明的整合固件。',
      '在路由器后台配置订阅更新、DNS 转发与局域网绕过策略，先对单台测试设备验证连通性，再切换全家设备。',
    ],
    securityNotes: [
      '切勿将路由器后台管理界面或代理控制面板（如 9090 端口）直接暴露在公网 IP 上。',
      '警惕来源不明的「一键整合魔改固件」，可能内置恶意后门或窃取家庭局域网数据。',
      '路由层全局代理一旦配置错误会导致全家设备（含智能家居、网银终端）同时断网，建议保留旁路由或分设备策略。',
    ],
    keyChecks: [
      '确认目标机场明确支持通用订阅格式（非仅限官方桌面/手机客户端）。',
      '核实机场关于「路由器/共享设备」的服务条款，避免因并发连接数过高触发风控。',
      '检查路由器剩余闪存与内存空间是否足以加载 GeoIP / Rule 规则集。',
    ],
    commonIssues: [
      '安装插件后内存爆满重启：关闭不必要的 GeoSite 全量加载，改用精简规则集或精简模式。',
      '手机电脑连上路由器后国内网站变慢：排查路由器 DNS 解析链路（如 Fake-IP / Redir-Host 设置与国内外分流）。',
      '灵动云是否能直接导入路由器？请先通过灵动云官方客服咨询第三方订阅及路由器支持情报。',
    ],
    multiDeviceAdvice:
      '路由器可将无法安装客户端的智能电视、游戏机统一纳入局域网代理，但所有家庭设备流量均计入同一机场账号，需重点评估月度总流量与设备条款。',
    trafficAnalysis:
      '家庭路由器承载多台设备与电视流媒体，流量消耗往往高于单人使用，建议起步规划 300GB–700GB/月，多成员 4K 家庭建议关注 1000GB 以上档位。',
    brandFilterKey: 'router',
    faqs: [
      { question: '家里普通小米/TP-Link 路由器能直接装插件吗？', answer: '原厂闭源固件通常不支持直接安装代理插件，往往需要支持刷写 OpenWrt 的型号或额外配置一台旁路由设备。' },
      { question: '路由器挂了梯子，手机还需要开客户端吗？', answer: '在家里连接该路由器 Wi-Fi 时通常无需再开手机端；但出门使用 4G/5G 移动网络时，仍需在手机本地开启客户端。' },
      { question: '为什么不建议新手上来就折腾主路由？', answer: '主路由配置失误会导致全家断网，影响家人正常上网与智能家居，新手更建议先用单设备客户端或旁路由模式。' },
    ],
    sources: ['OpenWrt 官方文档与插件仓库说明', '34家机场品牌MD资料库（2026-11-28）'],
    updatedAt: '2026-11-28',
  },
  {
    slug: 'android-tv',
    name: 'Android TV / Google TV',
    shortTitle: 'Android TV 与 Google TV 电视盒子网络适配指南',
    url: '/devices/android-tv/',
    icon: '📺',
    accentColor: '#DB2777',
    badgeLabel: 'Android TV · 电视盒子 / 大屏',
    isPrimaryCategory: true,
    summary:
      '针对 Sony、TCL、小米海外版盒子、Shield TV 等 Android TV / Google TV 设备，梳理遥控器交互适配、APK 安装方式、大屏流媒体流量消耗与路由器替代方案。',
    systemRequirements:
      '建议 Android TV 9.0 及以上；部分老旧国内电视盒子系统经过深度魔改，可能裁剪了系统级 VpnService 组件，导致无法直接运行常规安卓客户端。',
    architectureNotes:
      '电视与电视盒子常见架构为 armeabi-v7a（32 位，入门盒子较多）或 arm64-v8a（高端盒子如 Shield TV），安装 APK 前务必核对盒子真实架构。',
    recommendedClients: [
      { name: 'v2rayNG', href: '/clients/v2rayng/', note: '支持基础电视端安装与遥控器方向键操作' },
      { name: 'NekoBox 相关项目', href: '/clients/nekobox/', note: '部分衍生分支提供基础大屏适配' },
      { name: 'OpenClash（路由器替代方案）', href: '/clients/openclash/', note: '当电视系统裁剪 VpnService 时，可通过路由器局域网接入' },
    ],
    officialChannels: [
      'Google Play TV 商店或客户端官方 GitHub Releases 页面（通过 U 盘或局域网 ADB 传输官方 APK）',
    ],
    installSteps: [
      '确认电视或盒子的 CPU 架构以及系统是否完整保留了 Android VpnService 授权弹窗。',
      '从官方 GitHub 下载对应架构 APK，通过 U 盘或本地文件管理器安装。',
      '由于遥控器输入订阅链接极不方便，优先使用客户端提供的「局域网网页后台配置」或「手机扫码导入」功能。',
    ],
    securityNotes: [
      '电视应用商店或第三方「当贝/沙发」论坛中常存在过时或被修改的代理 APK，务必坚持使用官方仓库原版包。',
      '部分国内品牌智能电视会限制 ADB 调试与第三方 VPN 权限，切勿刷入来路不明的破解固件。',
    ],
    keyChecks: [
      '确认电视盒子是否具备完整的 VpnService 系统组件。',
      '测试遥控器方向键与确认键能否正常选中节点并切换开关。',
      '若直接安装客户端体验较差，优先改用路由器或旁路由方案。',
    ],
    commonIssues: [
      '点击连接无任何反应或闪退：国产电视 ROM 可能移除了系统 `VpnDialogs` 组件，此情况只能通过路由器侧代理解决。',
      '4K 播放缓冲卡顿：排查电视 Wi-Fi 速率（建议使用 5GHz Wi-Fi 或千兆有线网口）以及套餐月度流量余量。',
    ],
    multiDeviceAdvice:
      '电视大屏通常长驻家庭客厅，使用路由器统一代理比在电视上反复用遥控器操作客户端更稳定省心。',
    trafficAnalysis:
      '大屏端观看 YouTube/Netflix 1080P 约消耗 1.5–3GB/小时，4K HDR 视频可达 7–15GB/小时，高频大屏家庭建议至少按 500GB–1500GB/月规划。',
    brandFilterKey: 'android',
    faqs: [
      { question: '国内买的小米电视能直接装安卓梯子 App 吗？', answer: '部分国内系统版本裁剪了 VPN 授权弹窗或拦截网络权限，即使装上也无法建立连接，此时通常需要路由器或外接电视盒子方案。' },
      { question: '电视盒子一般用 32 位还是 64 位 APK？', answer: '许多百元级电视盒子虽然处理器支持 64 位，但系统运行在 32 位模式（armeabi-v7a），安装失败时可核对设备参数或尝试 universal 包。' },
      { question: '机场套餐的「流媒体解锁」在电视上都有效吗？', answer: '流媒体播放受节点出口、IP 风控、版权地区与电视端 App 版本多重影响，建议先月付实测再决定是否长期使用。' },
    ],
    sources: ['Android TV 官方架构说明', '34家机场品牌MD资料库（2026-11-28）'],
    updatedAt: '2026-11-28',
  },
  {
    slug: 'apple-tv',
    name: 'Apple TV',
    shortTitle: 'Apple TV (tvOS) 应用生态与家庭客厅适配指南',
    url: '/devices/apple-tv/',
    icon: '🍎',
    accentColor: '#334155',
    badgeLabel: 'tvOS 17+ · 原生应用 / 网关',
    isPrimaryCategory: true,
    summary:
      '面向 Apple TV 4K（tvOS 17 及以上）用户，介绍 tvOS 原生 VPN 扩展支持现状、Stash / Surge / Shadowrocket 等应用生态及 Apple ID 商店获取条件。',
    systemRequirements:
      'tvOS 17.0 及以上系统开始正式向开发者开放原生 VPN / NetworkExtension 支持；更早期的 tvOS 版本仅能依赖旁路由/网关方式接入。',
    architectureNotes:
      'Apple TV 4K 搭载 A 系列仿生芯片，性能充沛且无国产系统后台清理问题，适合家庭客厅长期稳定运行。',
    recommendedClients: [
      { name: 'Stash (tvOS)', href: '/clients/stash/', note: '支持 tvOS 原生运行与 iCloud/局域网配置同步' },
      { name: 'Shadowrocket (tvOS)', href: '/clients/shadowrocket/', note: '在支持的 tvOS 版本与地区商店中提供对应适配' },
      { name: 'Surge (tvOS)', href: '/clients/surge/', note: '支持 Apple TV 端高级网络策略与网关模式' },
    ],
    officialChannels: [
      'Apple TV 内置 App Store（需登录与 iPhone/iPad 相同的已购外区个人 Apple ID）',
    ],
    installSteps: [
      '确认 Apple TV 已升级至 tvOS 17.0 或更高版本，并在 App Store 登录已购应用的个人 Apple ID。',
      '下载安装对应 tvOS 客户端后，通过同一局域网内的 iPhone 扫描屏幕二维码或 iCloud 同步导入配置。',
      '授权添加 tvOS VPN 配置后，即可在客厅大屏上直接切换节点或策略组。',
    ],
    securityNotes: [
      '务必使用本人管理的个人 Apple ID，勿在客厅公用电视盒上登录他人共享 iCloud。',
      'Apple TV 上部分应用支持开启「局域网网关/接管」功能，开启前需注意避免与家中已有路由器代理形成环路。',
    ],
    keyChecks: [
      '确认 Apple TV 系统已升级至支持原生 VPN 的 tvOS 版本。',
      '检查购买的机场品牌是否支持对应客户端的通用订阅格式。',
      '评估大屏 4K 流媒体对月度流量的高消耗特性。',
    ],
    commonIssues: [
      '电视端 App Store 搜不到对应应用：确认账号地区是否一致，以及该开发者是否开启了 tvOS 平台分发。',
      '部分流媒体 App 提示地区受限：除网络出口外，还需确认 Apple TV 账号地区与 DNS 解析配置。',
    ],
    multiDeviceAdvice:
      'Apple TV 通常与 iPhone、iPad、Mac 协同使用，详见 <a href="/devices/apple/">Apple 生态综合导航</a> 统筹管理多端应用与订阅。',
    trafficAnalysis:
      'Apple TV 以 4K Dolby Vision / HDR 流媒体播放为主，单部高码率电影即可消耗 10GB–25GB，高频观影家庭建议选择 500GB–1500GB/月以上套餐。',
    brandFilterKey: 'ios',
    faqs: [
      { question: '老款 Apple TV HD 还能用原生客户端吗？', answer: '只要能升级到 tvOS 17 及以上且满足应用最低版本要求即可；若硬件过老无法升级，仍可使用旁路由网关方案。' },
      { question: 'iPhone 上买过 Stash 或小火箭，Apple TV 要单独再买吗？', answer: '是否包含 tvOS 通用授权取决于开发者在 App Store 的定价与捆绑策略，请以 App Store 当前应用详情页说明为准。' },
      { question: 'Apple TV 当旁路由网关好用吗？', answer: '对于仅需少量设备接入且不想折腾 OpenWrt 路由器的苹果家庭用户，部分支持网关模式的 tvOS 客户端是一种可选方案。' },
    ],
    sources: ['Apple tvOS 17 NetworkExtension 说明', 'App Store 应用详情页', '34家机场品牌MD资料库（2026-11-28）'],
    updatedAt: '2026-11-28',
  },
  {
    slug: 'multi-device',
    name: '家庭多设备',
    shortTitle: '家庭多设备同时在线与流量共享规划指南',
    url: '/devices/multi-device/',
    icon: '🏠',
    accentColor: '#0D9488',
    badgeLabel: '家庭共享 · 并发设备与配额',
    isPrimaryCategory: true,
    summary:
      '帮助一人多机用户或三口之家梳理「设备安装数」「同时在线数」「同时在线 IP 数」的本质差异，并结合 34 家机场真实条款规划共享流量预算。',
    systemRequirements:
      '跨 Windows、macOS、Android、iOS、iPadOS 与路由器混合组网，关键在于品牌是否支持通用订阅格式以及账号并发策略。',
    architectureNotes:
      '混合设备家庭建议优先选用兼容同一规则体系（如 Mihomo / sing-box / 通用订阅）的客户端组合，降低维护与排错成本。',
    recommendedClients: [
      { name: 'Clash Verge Rev', href: '/clients/clash-verge/', note: '负责家中 Windows / Mac / Linux 桌面终端' },
      { name: 'Shadowrocket / Stash', href: '/clients/shadowrocket/', note: '负责 iPhone / iPad / Apple TV 端' },
      { name: 'v2rayNG / FlClash', href: '/clients/v2rayng/', note: '负责安卓手机与平板设备' },
      { name: 'OpenClash', href: '/clients/openclash/', note: '适合有软路由基础的家庭网关统一接入' },
    ],
    officialChannels: [
      '各平台客户端均需分别从对应的官方 GitHub Releases 或 App Store 独立获取，避免用同一非官方打包站覆盖多端',
    ],
    installSteps: [
      '先盘点家中实际需要联网的设备数量及「同一时刻同时在线」的最高并发数。',
      '核查拟选机场品牌的设备政策：区分「不限设备数」「限同时在线 IP/连接数」与「禁止账号共享给非同住人员」。',
      '使用本站交互式流量估算器测算全家月度总用量，并保留 20%–30% 的突发余量。',
    ],
    securityNotes: [
      '即使品牌宣传「不限设备」，也几乎均禁止将个人订阅公开转卖或跨地域多人拼车共享，违规可能导致订阅重置或封号。',
      '家庭成员更换旧手机或重装系统后，若品牌支持重置订阅链接（重置 Token），建议定期清理闲置旧设备授权。',
    ],
    keyChecks: [
      '区分「设备数」与「同时在线 IP 数」：手机开流量出门 + 家里电脑挂机属于两个不同公网 IP 同时在线。',
      '核对部分低价年付小包（如 45GB–70GB/月）是否够全家共用，避免月初即耗尽。',
      '确认流量重置包规则及是否会提前重置到期时间。',
    ],
    commonIssues: [
      '手机出门切 5G 后家里电脑突然断连：可能触发了品牌的「单 IP / 并发 IP 限制」，需向客服确认并发策略。',
      '全家流量消耗远超预期：排查是否有电脑/电视开启了 4K 自动播放、系统大更新或云盘后台同步。',
    ],
    multiDeviceAdvice:
      '「手机 + 电脑」双设备日常用户月均流量常在 120GB–250GB；三口之家含客厅流媒体建议重点评估 300GB–700GB 档位，重度家庭考虑 1000GB 以上。',
    trafficAnalysis:
      '多设备并发并非简单按设备数量翻倍，而应按「高耗流设备（电视/PC）+ 移动高频设备（手机/平板）」叠加估算，推荐使用 <a href="/scenarios/">场景流量计算器</a> 精确测算。',
    brandFilterKey: 'multiDevice',
    faqs: [
      { question: '宣传「不限设备数量」是不是可以和朋友拼单共用？', answer: '不建议。「不限设备」通常指本人名下的多台设备可同时安装使用，多数服务商条款仍严禁跨住址多人合租共享账号。' },
      { question: '一人用电脑和手机两台设备，买 100GB 月付够用吗？', answer: '如果以日常网页、文档和 AI 问答为主，100GB 通常足够；若经常看高清视频或下载大文件，建议升级至 200GB–300GB。' },
      { question: '如何快速匹配支持多设备的 34 家机场套餐？', answer: '可直接在本页下方品牌兼容查询区筛选，或前往使用场景中心的「34家机场套餐匹配器」按月度流量与预算一键筛选。' },
    ],
    sources: ['34家机场品牌MD资料库设备条款汇总（2026-11-28）'],
    updatedAt: '2026-11-28',
  },
  {
    slug: 'apple',
    name: 'Apple 生态综合导航',
    shortTitle: 'Apple 生态（Mac / iPhone / iPad / Apple TV）综合适配索引',
    url: '/devices/apple/',
    icon: '🍏',
    accentColor: '#1E54D7',
    badgeLabel: 'Apple Ecosystem Index',
    isPrimaryCategory: false,
    summary:
      '作为 macOS、iPhone、iPad 与 Apple TV 四大苹果设备的综合枢纽导航，汇总跨设备 App Store 购买规则、iCloud 配置同步与生态选型建议。',
    systemRequirements:
      '涵盖 macOS 12+、iOS / iPadOS 14+ 与 tvOS 17+；各终端的具体最低版本要求请分别进入对应设备指南页查看。',
    architectureNotes:
      '苹果全生态已全面向 Apple Silicon（M 系列 / A 系列）统一，跨端配置同步与通用购买授权是最大优势，但仍受品牌并发设备数约束。',
    recommendedClients: [
      { name: 'MacBook / iMac 指南', href: '/devices/macos/', note: 'Apple Silicon / Intel 架构与 Gatekeeper 权限' },
      { name: 'iPhone 指南', href: '/devices/ios/', note: 'App Store 获取条件与内存限制' },
      { name: 'iPad 平板指南', href: '/devices/ipad/', note: '通用购买复用与分屏学习场景' },
      { name: 'Apple TV 指南', href: '/devices/apple-tv/', note: 'tvOS 17+ 原生应用与大屏流媒体' },
    ],
    officialChannels: [
      'Mac / iOS / iPadOS / tvOS 均优先通过 Apple App Store 官方商店或桌面端官方 GitHub Releases 获取客户端',
    ],
    installSteps: [
      '先在个人外区 Apple ID 下于 iPhone 完成核心工具购买，再在 iPad / Apple TV 登录同一商店账号复用已购项目。',
      'Mac 端根据个人习惯选择开源桌面端（Clash Verge Rev / Clash Party）或商业生态工具（Surge / Stash）。',
    ],
    securityNotes: [
      '全生态设备切忌在系统级 iCloud 登录不明共享账号，仅在 App Store 媒体与购买项目中切换个人账号。',
    ],
    keyChecks: [
      '核对各端是否启用相同的规则集或订阅来源，避免不同端分流不一致。',
      '确认机场账号的并发设备限制能覆盖家中全部苹果终端。',
    ],
    commonIssues: [
      '同一 Apple ID 下为何部分应用在 Mac 或 Apple TV 上无法直接免费下载？取决于开发者是否开启通用购买（Universal Purchase），请以 App Store 标注为准。',
    ],
    multiDeviceAdvice:
      '苹果生态用户建议优先建立统一订阅管理习惯，并定期核对设备并发配额。',
    trafficAnalysis:
      '苹果全生态家庭（Mac + iPhone + iPad + Apple TV）日常流量建议按 300GB/月起步评估。',
    brandFilterKey: 'ios',
    faqs: [
      { question: '苹果全家桶用哪一款客户端最省心？', answer: '若希望跨 iOS/iPadOS/macOS/tvOS 统一规则与 iCloud 同步，可评估 Stash 或 Surge 等商业生态工具；若追求免费开源，Mac 可用 Clash Verge Rev 搭配移动端工具。' },
      { question: 'Apple 生态设备全部同时挂梯子需要买什么套餐？', answer: '需关注机场是否支持多设备并发（如 4 台以上同时在线）以及至少 200GB–500GB 的月度流量额度。' },
    ],
    sources: ['Apple 官方生态文档', '34家机场品牌MD资料库（2026-11-28）'],
    updatedAt: '2026-11-28',
  },
];

export const PRIMARY_DEVICE_GUIDES = DEVICE_GUIDES.filter((d) => d.isPrimaryCategory);
