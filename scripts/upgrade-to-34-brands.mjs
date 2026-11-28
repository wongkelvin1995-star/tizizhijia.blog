import fs from 'node:fs';
import path from 'node:path';
import { BRANDS_19_TO_26 } from './data-v2-19-26.mjs';
import { BRANDS_27_TO_34 } from './data-v2-27-34.mjs';
import { BRAND_CARD_ADVANTAGES_34 } from './brand-card-advantages-34.mjs';

const ROOT = process.cwd();
const DATA_PATH = path.join(ROOT, 'src', 'data', 'brands.generated.json');
const REPORT_PATH = path.join(ROOT, 'reports', 'brand-import-report.md');

const V2_UPDATES_1_TO_18 = {
  lingdong: {
    name: '灵动云',
    affiliateUrl: 'https://varnexa.lingdongaff.com/#/?code=veW0Ycp3',
    reviewStatus: '已核实（委托方指定标记，2026-11-28）',
    promoCode: 'ld888',
  },
  twilight: { name: '暮光加速', affiliateUrl: 'https://varnexa.twilightaff.com/#/?code=1V9N5bZk' },
  breezenet: { name: '微风网络', affiliateUrl: 'https://downloadshare.breezenetttt.sbs/#/?code=EZe9QO9X' },
  flycat: { name: '飞猫云', affiliateUrl: 'https://flycat1.flycatvipaff.cc/#/?code=TMZMD5UI' },
  dalaoyun: { name: '大佬云', affiliateUrl: 'https://a01vipaff.dalaoyunaff.com/#/?code=1NKFDD5G' },
  flyv: { name: '飞V', affiliateUrl: 'https://varnexa.flyvaff.com/#/?code=l1kLW8Sp' },
  wavenet: { name: '浪网', affiliateUrl: 'https://varnexa.wavenetaff.com/#/?code=AzGyav4q' },
  invisible: { name: '隐形人', affiliateUrl: 'https://varnexa.invisibleaff.com/#/?code=O8PoN6KV' },
  laddercloud: { name: '梯子云', affiliateUrl: 'https://varnexa.ladderaff.com/#/?code=NSTRhs22' },
  worryfree: { name: '无忧（无忧连接）', affiliateUrl: 'https://wep01.worryfreeaff.com/#/?code=gsK3LVKy' },
  firefly: { name: '飞为（Firefly）', affiliateUrl: 'https://fly.fireflyxx.cfd/#/?code=x5HhNhJY' },
  globalcloud: { name: '全球云', affiliateUrl: 'https://n3oplhjnm.quanqiugttt1.club/#/?code=0O1N72H7' },
  civet: { name: '灵猫（灵猫网络）', affiliateUrl: 'https://vip02.civetaff.com/#/?code=jRoJkmfS' },
  flashleap: { name: '闪跃（FlashLeap）', affiliateUrl: 'https://vip02.flashleapaff.com/#/?code=K8RO2aLG' },
  kuajie: { name: '跨界（跨界云）', affiliateUrl: 'https://vip02.kuajieaff.com/#/?code=7qwKLTS6' },
  sogo: { name: 'Sogo云', affiliateUrl: 'https://jbvfh.sogotztz2.sbs/#/?code=57H7JOKU' },
  u1s1: { name: 'U1S1（有一说一）', affiliateUrl: 'https://pkdj7.vipaff.cc/#/?code=rACCvchj' },
  v2yun: { name: '唯兔云（V2云）', affiliateUrl: 'https://fast.v2yunvipaff.com/#/?code=6AvCkPrF' },
};

const LINGDONG_V22_PLANS_RAW = [
  ['拂风', '月付', '¥20.00', '100GB/月', 20, 1, 100, 'monthly', false],
  ['拂风', '季付', '¥57.00', '100GB/月', 57, 3, 100, 'monthly', false],
  ['拂风', '半年付', '¥108.00', '100GB/月', 108, 6, 100, 'monthly', false],
  ['拂风', '年付', '¥204.00', '100GB/月', 204, 12, 100, 'monthly', false],
  ['拂风', '两年付', '¥384.00', '100GB/月', 384, 24, 100, 'monthly', false],
  ['拂风', '三年付', '¥540.00', '100GB/月', 540, 36, 100, 'monthly', false],
  ['驭浪', '月付', '¥50.00', '300GB/月', 50, 1, 300, 'monthly', false],
  ['驭浪', '季付', '¥142.50', '300GB/月', 142.5, 3, 300, 'monthly', false],
  ['驭浪', '半年付', '¥270.00', '300GB/月', 270, 6, 300, 'monthly', false],
  ['驭浪', '年付', '¥510.00', '300GB/月', 510, 12, 300, 'monthly', false],
  ['驭浪', '两年付', '¥960.00', '300GB/月', 960, 24, 300, 'monthly', false],
  ['驭浪', '三年付', '¥1350.00', '300GB/月', 1350, 36, 300, 'monthly', false],
  ['破晓', '月付', '¥100.00', '700GB/月', 100, 1, 700, 'monthly', false],
  ['破晓', '季付', '¥285.00', '700GB/月', 285, 3, 700, 'monthly', false],
  ['破晓', '半年付', '¥540.00', '700GB/月', 540, 6, 700, 'monthly', false],
  ['破晓', '年付', '¥1020.00', '700GB/月', 1020, 12, 700, 'monthly', false],
  ['破晓', '两年付', '¥1920.00', '700GB/月', 1920, 24, 700, 'monthly', false],
  ['破晓', '三年付', '¥2700.00', '700GB/月', 2700, 36, 700, 'monthly', false],
  ['凌霄', '月付', '¥180.00', '1500GB/月', 180, 1, 1500, 'monthly', false],
  ['凌霄', '季付', '¥513.00', '1500GB/月', 513, 3, 1500, 'monthly', false],
  ['凌霄', '半年付', '¥972.00', '1500GB/月', 972, 6, 1500, 'monthly', false],
  ['凌霄', '年付', '¥1836.00', '1500GB/月', 1836, 12, 1500, 'monthly', false],
  ['凌霄', '两年付', '¥3456.00', '1500GB/月', 3456, 24, 1500, 'monthly', false],
  ['凌霄', '三年付', '¥4860.00', '1500GB/月', 4860, 36, 1500, 'monthly', false],
  ['穿云', '年付', '¥99.00', '70GB（刷新口径有差异）', 99, 12, 70, 'unknown', true],
  ['闲云', '一次性', '¥199.00', '150GB总量', 199, null, 150, 'total', false],
  ['惊云', '一次性', '¥499.00', '400GB总量', 499, null, 400, 'total', false],
  ['飞云', '一次性', '¥899.00', '800GB总量', 899, null, 800, 'total', false],
  ['至尊私人定制', '月付', '¥680.00', '500GB/月', 680, 1, 500, 'monthly', true],
];

function buildPlanObjects(brandId, rawRows) {
  return rawRows.map(([name, billingCycle, rawPrice, rawQuota, totalPrice, validMonths, quotaGb, quotaPeriod, hasConflict], idx) => {
    const isOneTime = billingCycle === '一次性' || quotaPeriod === 'total';
    const monthlyEquivalent = validMonths ? Number((totalPrice / validMonths).toFixed(2)) : null;
    let costPerGb = null;
    if (!hasConflict && quotaGb > 0) {
      if (isOneTime) costPerGb = Number((totalPrice / quotaGb).toFixed(3));
      else if (validMonths && quotaPeriod === 'monthly') costPerGb = Number((totalPrice / (quotaGb * validMonths)).toFixed(3));
    }
    const isComparable = !hasConflict && validMonths !== null && quotaPeriod === 'monthly';
    return {
      planId: `${brandId}-plan-${idx + 1}`,
      name,
      rawPrice,
      rawCycle: billingCycle,
      rawQuota,
      rawMonthly: monthlyEquivalent !== null ? `¥${monthlyEquivalent}` : '不适用',
      rawPerGb: costPerGb !== null ? `¥${costPerGb}` : '不计算（口径不明）',
      currency: 'CNY',
      totalPrice,
      billingCycle,
      validMonths,
      quotaGb,
      quotaPeriod,
      isOneTime,
      isUnlimited: false,
      resetRule: isOneTime ? '一次性总量包（非周期重置）' : hasConflict ? '存在来源冲突/口径差异' : '按月分配（历史参考）',
      deviceLimit: null,
      versionOrConflictNote: hasConflict ? '历史口径差异/版本说明，以订单页与客服答复为准' : null,
      monthlyEquivalent,
      costPerGb,
      isComparable,
      source: 'v2-master-md-2026-11-28',
    };
  });
}

function makeDeviceSupport(noteExtra = '') {
  const base = (platform, label) => ({
    platform,
    label,
    status: 'confirmed',
    statusText: '证实支持',
    clientCondition: '支持对应系统客户端或通用订阅接入（具体版本与签名以品牌官网/客服为准）',
    note: noteExtra || '已标注支持对应平台接入；安装前请核对品牌官网或官方客服最新客户端说明。',
    sourceRef: 'V2.0/V2.2 品牌母档第17–22章',
  });
  return {
    windows: base('windows', 'Windows'),
    macos: base('macos', 'macOS'),
    android: base('android', 'Android'),
    ios: base('ios', 'iOS / iPadOS'),
    router: base('router', '路由器'),
    multiDevice: base('multiDevice', '家庭多设备'),
  };
}

function run() {
  const data = JSON.parse(fs.readFileSync(DATA_PATH, 'utf8'));
  const clashOfficialNotice =
    '如需了解灵动云是否支持 Clash 或获取相关订阅信息，请通过灵动云官方客服渠道咨询最新服务情报，具体支持情况及申请方式以客服最新答复为准。';

  // 1. Update brands 1..18
  const updatedFirst18 = data.brands.slice(0, 18).map((b, idx) => {
    b.displayOrder = idx + 1;
    b.editorRank = idx + 1;
    b.deviceSupport = makeDeviceSupport(b.slug === 'lingdong' ? clashOfficialNotice : '');
    const upd = V2_UPDATES_1_TO_18[b.slug];
    if (!upd) return b;
    b.name = upd.name;
    b.affiliateUrl = upd.affiliateUrl;
    b.sourceDate = '2026-11-28';
    b.reviewStatus = upd.reviewStatus || '历史资料已整理（未独立复核）';

    if (b.slug === 'lingdong') {
      b.plans = buildPlanObjects('lingdong', LINGDONG_V22_PLANS_RAW);
      b.planCount = b.plans.length;
      b.conflictNote =
        '穿云70GB存在每30天刷新与全年总量两种历史口径；私人定制另有¥620旧报道，本表采用¥680/500GB。另附6条按次重置包参考（拂风¥20/驭浪¥50/破晓¥100/凌霄¥180/穿云¥99/定制¥680）。' +
        clashOfficialNotice;
      b.sections.intro = '灵动云的公开产品以按月分配容量的订阅为主体，同时列有年度轻量、一次性容量与私人定制产品。2026-11-28 V2.2 母档收录 29 条周期/容量报价及 6 条重置包参考。';
      b.sections.positioning = '编辑定位：多容量、多周期、以官方客户端为主要入口的网络连接服务。拂风 ¥20/月（100GB）至凌霄 ¥180/月（1500GB）；穿云 ¥99/年付（70GB，刷新口径有差异）。';
      b.sections.clientCompatibility = `11月公开评测记录用户面板提供官方客户端；${clashOfficialNotice}`;
      b.sections.thirdPartySub = clashOfficialNotice;
      b.sections.officialClients = 'Windows、macOS、Android 历史面板列有官方客户端，iOS（Nextin 等）获取方式请通过官方客服核对最新安排。';
      b.sections.pros = '四档主力容量阶梯清楚（100GB–1500GB），付款周期覆盖月付至三年付；提供年度轻量与一次性容量包。';
      b.sections.cons = `Clash 及第三方订阅的具体服务安排需通过官方客服渠道咨询；穿云年付历史刷新口径冲突；独立多运营商晚高峰样本不足。`;
      b.sections.summary = `灵动云以拂风（¥20/月，100GB）至凌霄（¥180/月，1500GB）为主力参考。${clashOfficialNotice} 购买前请核对实时订单页条款。`;
      b.deviceSupport = makeDeviceSupport(clashOfficialNotice);
      b.faqs = b.faqs.map((f) => {
        if (f.question.includes('Clash') || f.question.includes('订阅')) {
          return { question: f.question, answer: clashOfficialNotice };
        }
        return f;
      });
      if (!b.faqs.some((f) => f.question.includes('Clash'))) {
        b.faqs.push({ question: '灵动云支持 Clash 吗？', answer: clashOfficialNotice });
      }
    }
    return b;
  });

  // 2. Build brands 19..34
  const extraRaw = [...BRANDS_19_TO_26, ...BRANDS_27_TO_34];
  const extraBrands = extraRaw.map((raw) => {
    const plans = buildPlanObjects(raw.brandId, raw.plans);
    const comparable = plans.filter((p) => p.isComparable);
    const minMonthly = comparable.length
      ? [...comparable].sort((a, b) => (a.monthlyEquivalent ?? 9999) - (b.monthlyEquivalent ?? 9999))[0]
      : null;

    return {
      brandId: raw.brandId,
      slug: raw.slug,
      url: `/brands/${raw.slug}/`,
      displayOrder: raw.displayOrder,
      editorRank: raw.editorRank,
      name: raw.name,
      aliases: raw.aliases,
      affiliateUrl: raw.affiliateUrl,
      sourceFile: `V2.0母档_${String(raw.displayOrder).padStart(2, '0')}_${raw.name}`,
      sourceDate: raw.sourceDate,
      sourceRefs: ['34家机场品牌核心MD资料库 V2.0 (2026-11-28)'],
      evidenceStatus: 'historical-reference',
      reviewStatus: raw.reviewStatus,
      entryStatusNote: '公开资料整理（未独立复核），购买前请通过指定入口确认当期服务条款。',
      promoCode: raw.promoCode,
      planCount: plans.length,
      minMonthlyPrice: minMonthly ? minMonthly.monthlyEquivalent : null,
      minMonthlyPlanName: minMonthly ? minMonthly.name : null,
      plans,
      conflictNote: raw.intro,
      deviceSupport: makeDeviceSupport(),
      sections: {
        basic: `品牌：${raw.name}；英文/别名：${raw.aliases.join(' / ') || raw.name}；目录序号：${raw.displayOrder}（非客观性能排名）。`,
        intro: raw.intro,
        positioning: `${raw.name} 收录 ${plans.length} 条历史价格记录，适合结合实际月流量与付款周期评估。`,
        history: '本轮未取得企业注册登记或合同主体文件，不发布猜测公司名称。',
        officialEntry: `委托方指定推广域名入口：${new URL(raw.affiliateUrl).host}（非唯一官方主域名认证）。`,
        regions: '仅保留资料提及的历史地区覆盖参考，实时节点以服务商账户面板为准。',
        architecture: '未通过运营商合同或路由测试验证物理线路，IEPL/IPLC 等名称不作为 SLA 保证。',
        protocols: '线路、传输协议与订阅格式需分开核对，无原始配置时不承诺额外协议。',
        performance: '本轮未进行独立测速或晚高峰连续采样，不虚构速度、延迟或丢包数值。',
        clientCompatibility: 'Clash、Shadowrocket 等第三方订阅资格以服务商现行客服说明与面板为准。',
        officialClients: 'Windows、macOS、Android、iOS 客户端来源与版本要求需从服务商官方帮助中心核对。',
        thirdPartySub: '协议名称不等于可导出通用订阅，不公开个人订阅凭据。',
        deviceLimit: '安装设备数、同时在线数与共享政策须以订单页现行条款为准。',
        paymentMethods: '当前结算页决定可用支付渠道，本轮未进行实际付款。',
        promo: raw.promoCode ? `历史活动标识：${raw.promoCode}（未实测当前有效性，以结算页为准）。` : '当前档案未录入可靠优惠码，以商家当期公告为准。',
        pros: `共收录 ${plans.length} 条历史报价记录，提供不同周期与容量梯度参考。`,
        cons: '公开价格存在时间差，缺乏本轮独立测速及当期完整客户端兼容清单。',
        suitableFor: '建议先估算自身月流量与设备数量，首单以短周期小额验证为主。',
        notSuitableFor: '需要合同级 SLA、可审计无日志证明或未试用即长周期大额预付的用户应谨慎。',
        refundPolicy: '未取得现行完整退款协议，不承诺无条件退款或补差升级。',
        support: '请通过品牌账户面板工单或官方客服渠道咨询，切勿发送明文密码或订阅 URL。',
        summary: `${raw.name} 历史资料仅供研究参考，不代表今日实时售价与服务承诺。`,
      },
      faqs: [
        { question: `${raw.name}是什么品牌？`, answer: `${raw.name}（${raw.aliases.join(' / ') || raw.name}）为付费网络代理订阅服务，详细历史档位见本页套餐表。` },
        { question: `${raw.name}设备与客户端兼容如何确认？`, answer: '当前档案未独立安装验证 Windows/macOS/Android/iOS 客户端，购买前请在官方帮助中心或客服确认最新支持情况。' },
        { question: `${raw.name}从哪里访问？`, answer: `本轮指定推广入口为 ${raw.affiliateUrl}（可能产生推广佣金，注册前请核对条款）。` },
      ],
    };
  });

  const allBrands = [...updatedFirst18, ...extraBrands].map((b) => {
    const cardMeta = BRAND_CARD_ADVANTAGES_34[b.slug];
    if (!cardMeta) {
      throw new Error(`Missing BRAND_CARD_ADVANTAGES_34 for ${b.slug}`);
    }
    const monthlyPlans = b.plans
      .filter((p) => p.billingCycle === '月付' && p.totalPrice !== null)
      .sort((a, c) => a.totalPrice - c.totalPrice);
    const annualPlans = b.plans
      .filter((p) => p.billingCycle === '年付' && p.totalPrice !== null)
      .sort((a, c) => a.totalPrice - c.totalPrice);

    const minM = monthlyPlans[0] || null;
    const minA = annualPlans[0] || null;
    const rawTraffic = minM ? minM.rawQuota : '';
    const cleanTraffic = rawTraffic
      ? rawTraffic.replace(/（.*?）/g, '').replace('/周期月', '/月').trim()
      : '见详情';

    return {
      ...b,
      englishName: cardMeta.englishName,
      positioning: cardMeta.positioning,
      cardIntro: cardMeta.cardIntro,
      minMonthlyPrice: minM ? minM.totalPrice : b.minMonthlyPrice,
      minMonthlyPlanName: minM ? minM.name : b.minMonthlyPlanName,
      monthlyTraffic: cleanTraffic,
      minAnnualPrice: minA ? minA.totalPrice : null,
      minAnnualPlanName: minA ? minA.name : null,
      coreAdvantages: cardMeta.coreAdvantages,
      suitableUsers: cardMeta.suitableUsers,
      clientSupportNote: cardMeta.clientSupportNote,
    };
  });
  const totalPlans = allBrands.reduce((sum, b) => sum + b.plans.length, 0);

  const outJson = {
    generatedAt: new Date().toISOString(),
    sourceDate: '2026-11-28',
    totalBrands: allBrands.length,
    totalPlans,
    brands: allBrands,
  };

  fs.writeFileSync(DATA_PATH, JSON.stringify(outJson, null, 2), 'utf8');

  const reportLines = [
    '# 34 家机场品牌母档资料导入与核对报告（V2.0 / V2.2）',
    '',
    `生成时间：${new Date().toISOString()}`,
    `品牌总数：${allBrands.length}（预期 34）`,
    `历史报价总记录数：${totalPlans}`,
    '',
    '| 序号 | 品牌 | 详情 URL | 套餐记录数 | 审核状态 | 指定 AFF 链接 |',
    '|---:|---|---|---:|---|---|',
    ...allBrands.map((b) => `| ${b.displayOrder} | ${b.name} | \`${b.url}\` | ${b.planCount} | ${b.reviewStatus || '历史资料已整理'} | ${b.affiliateUrl} |`),
  ];
  fs.writeFileSync(REPORT_PATH, reportLines.join('\n'), 'utf8');

  console.log(`Upgraded dataset to ${allBrands.length} brands and ${totalPlans} plans.`);
}

run();
