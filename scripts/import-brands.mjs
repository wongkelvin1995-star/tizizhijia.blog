import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const SOURCE_DIR = path.join(ROOT, 'data', 'source-md');
const OUT_JSON = path.join(ROOT, 'src', 'data', 'brands.generated.json');
const OUT_REPORT = path.join(ROOT, 'reports', 'brand-import-report.md');

const BRAND_SLUG_MAP = new Map([
  [1, 'lingdong'],
  [2, 'twilight'],
  [3, 'breezenet'],
  [4, 'flycat'],
  [5, 'dalaoyun'],
  [6, 'flyv'],
  [7, 'wavenet'],
  [8, 'invisible'],
  [9, 'laddercloud'],
  [10, 'worryfree'],
  [11, 'firefly'],
  [12, 'globalcloud'],
  [13, 'civet'],
  [14, 'flashleap'],
  [15, 'kuajie'],
  [16, 'sogo'],
  [17, 'u1s1'],
  [18, 'v2yun'],
]);

function ensureDir(filePath) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
}

function parseIndexFile() {
  const indexPath = path.join(SOURCE_DIR, '00_资料索引与排名说明.md');
  const text = fs.readFileSync(indexPath, 'utf8');
  const rows = [];
  for (const line of text.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed.startsWith('|')) continue;
    if (trimmed.includes('---') || trimmed.includes('编辑名次')) continue;
    const cols = trimmed.split('|').slice(1, -1).map((c) => c.trim());
    if (cols.length < 6) continue;
    const displayOrder = Number.parseInt(cols[0], 10);
    const editorRank = Number.parseInt(cols[1], 10);
    const name = cols[2];
    const fileMatch = cols[3].match(/\(\.\/([^)]+)\)/);
    const sourceFile = fileMatch ? fileMatch[1] : cols[3];
    const expectedPlanCount = Number.parseInt(cols[4], 10);
    const affMatch = cols[5].match(/\((https?:\/\/[^)]+)\)/);
    const affiliateUrl = affMatch ? affMatch[1] : cols[5];
    rows.push({
      displayOrder,
      editorRank,
      name,
      sourceFile,
      expectedPlanCount,
      affiliateUrl,
      brandId: BRAND_SLUG_MAP.get(displayOrder) || `brand-${displayOrder}`,
    });
  }
  return rows;
}

function splitSections(mdText) {
  const sections = {};
  const lines = mdText.split(/\r?\n/);
  let currentKey = 'header';
  let buffer = [];
  for (const line of lines) {
    const m = line.match(/^##\s+(\d{2})\.\s+(.+?)\s*$/);
    if (m) {
      sections[currentKey] = buffer.join('\n').trim();
      currentKey = `${m[1]}_${m[2]}`;
      buffer = [];
    } else {
      buffer.push(line);
    }
  }
  sections[currentKey] = buffer.join('\n').trim();
  return sections;
}

function getSectionByPrefix(sections, prefix) {
  const key = Object.keys(sections).find((k) => k.startsWith(prefix + '_'));
  return key ? sections[key] : '';
}

function parsePriceNumber(raw) {
  if (!raw) return null;
  const m = raw.replace(/,/g, '').match(/(\d+(?:\.\d+)?)/);
  return m ? Number.parseFloat(m[1]) : null;
}

function detectCurrency(raw) {
  if (!raw) return null;
  if (raw.includes('¥') || raw.includes('元') || raw.includes('RMB')) return 'CNY';
  if (raw.includes('$') || raw.includes('USD')) return 'USD';
  return 'CNY';
}

function parseCycleMonths(cycleRaw) {
  if (!cycleRaw) return null;
  if (cycleRaw.includes('月付')) return 1;
  if (cycleRaw.includes('季付')) return 3;
  if (cycleRaw.includes('半年付')) return 6;
  if (cycleRaw.includes('年付')) return 12;
  if (cycleRaw.includes('两年付')) return 24;
  if (cycleRaw.includes('三年付')) return 36;
  return null;
}

function parseQuota(quotaRaw) {
  if (!quotaRaw) return { quotaGb: null, quotaPeriod: 'unknown', isUnlimited: false, hasConflict: false };
  const hasConflict = /冲突|不明|未知|见说明|待核/.test(quotaRaw);
  const isUnlimited = /不限/.test(quotaRaw);
  let quotaGb = null;
  const tbMatch = quotaRaw.match(/(\d+(?:\.\d+)?)\s*TB/i);
  const gbMatch = quotaRaw.match(/(\d+(?:\.\d+)?)\s*GB/i);
  if (tbMatch) quotaGb = Number.parseFloat(tbMatch[1]) * 1024;
  else if (gbMatch) quotaGb = Number.parseFloat(gbMatch[1]);

  let quotaPeriod = 'unknown';
  if (quotaRaw.includes('周期月') || quotaRaw.includes('每月') || quotaRaw.includes('/月')) quotaPeriod = 'monthly';
  else if (quotaRaw.includes('总量') || quotaRaw.includes('一次性')) quotaPeriod = 'total';
  else if (quotaRaw.includes('每年') || quotaRaw.includes('年')) quotaPeriod = 'yearly';
  return { quotaGb, quotaPeriod, isUnlimited, hasConflict };
}

function parsePlans(sec07Text, brandId) {
  const plans = [];
  const lines = sec07Text.split(/\r?\n/);
  let headers = [];
  let rowIndex = 0;

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed.startsWith('|')) continue;
    const cols = trimmed.split('|').slice(1, -1).map((c) => c.trim());
    if (cols.some((c) => /^[-:]+$/.test(c))) continue;
    if (headers.length === 0 && (cols[0].includes('套餐') || cols[0].includes('名称'))) {
      headers = cols;
      continue;
    }
    if (cols.length < 4) continue;
    rowIndex += 1;

    const rawName = cols[0];
    const rawPrice = cols[1] || '';
    const rawCycle = cols[2] || '';
    const rawQuota = cols[3] || '';
    const rawMonthly = cols[4] || '';
    const rawPerGb = cols[5] || '';
    const rawExtra = cols.slice(6).join(' | ');

    const currency = detectCurrency(rawPrice);
    const totalPrice = parsePriceNumber(rawPrice);
    const validMonths = parseCycleMonths(rawCycle);
    const { quotaGb, quotaPeriod, isUnlimited, hasConflict } = parseQuota(rawQuota);

    const isOneTime = rawCycle.includes('一次性') || rawQuota.includes('总量');
    const perGbUncalculated = /不计算|不适用|口径不明|冲突/.test(rawPerGb);
    const monthlyUncalculated = /不适用|不计算|不明/.test(rawMonthly);

    let resetRule = '未知/待订单页确认';
    if (isOneTime) resetRule = '一次性总量包（非周期重置）';
    else if (hasConflict) resetRule = '存在来源冲突（见差异与限制说明）';
    else if (quotaPeriod === 'monthly') resetRule = '按周期月重置（历史标注）';

    let monthlyEquivalent = null;
    if (!monthlyUncalculated && totalPrice !== null && validMonths !== null && validMonths > 0) {
      monthlyEquivalent = Number((totalPrice / validMonths).toFixed(2));
    }

    let costPerGb = null;
    if (!perGbUncalculated && !hasConflict && !isUnlimited && totalPrice !== null && quotaGb !== null && quotaGb > 0) {
      if (isOneTime) {
        costPerGb = Number((totalPrice / quotaGb).toFixed(3));
      } else if (validMonths !== null && quotaPeriod === 'monthly') {
        costPerGb = Number((totalPrice / (quotaGb * validMonths)).toFixed(3));
      }
    }

    const isComparable = !hasConflict && !isUnlimited && totalPrice !== null && validMonths !== null && quotaGb !== null && quotaPeriod === 'monthly';

    plans.push({
      planId: `${brandId}-plan-${rowIndex}`,
      name: rawName,
      rawPrice,
      rawCycle,
      rawQuota,
      rawMonthly,
      rawPerGb,
      currency,
      totalPrice,
      billingCycle: rawCycle,
      validMonths,
      quotaGb,
      quotaPeriod,
      isOneTime,
      isUnlimited,
      resetRule,
      deviceLimit: null,
      versionOrConflictNote: [hasConflict ? '口径冲突/不明' : '', rawExtra].filter(Boolean).join('；') || null,
      monthlyEquivalent,
      costPerGb,
      isComparable,
      source: 'section-07',
    });
  }

  const diffMatch = sec07Text.match(/\*\*差异与限制[：:]\*\*\s*([\s\S]*)/);
  const conflictNote = diffMatch ? diffMatch[1].trim() : null;
  return { plans, conflictNote };
}

function parseFaqs(sec33Text) {
  if (!sec33Text) return [];
  const faqs = [];
  const blocks = sec33Text.split(/^###\s+/m).filter((b) => b.trim());
  for (const block of blocks) {
    const lines = block.split(/\r?\n/);
    const qLine = lines[0].replace(/^\d+\.\s*/, '').trim();
    const answer = lines.slice(1).join('\n').trim();
    if (qLine && answer) {
      faqs.push({ question: qLine, answer });
    }
  }
  return faqs;
}

function buildDeviceSupport(sections) {
  const sec19 = getSectionByPrefix(sections, '19');
  const sec20 = getSectionByPrefix(sections, '20');
  const sec21 = getSectionByPrefix(sections, '21');
  const sec22 = getSectionByPrefix(sections, '22');

  const combined = `${sec19}\n${sec20}\n${sec21}`;
  const hasExplicitLack = /没有从可读入口取得完整清单|未取得完整的当期官方兼容清单|未确认/.test(combined);
  const mentionsDedicatedClient = /专用客户端/.test(combined);
  const mentionsClash = /Clash/.test(combined) && !/Clash 系软件、Shadowrocket 等能否导入取决于/.test(combined);
  const deviceLimitLack = /本轮未读取完整现行设备数条款|未取得/.test(sec22);

  const makeEntry = (platform, label) => {
    const noteParts = [];
    if (mentionsDedicatedClient) noteParts.push('外部资料提及存在专用客户端，但当期官方下载地址与系统版本要求未从可读入口取得完整清单。');
    if (hasExplicitLack) noteParts.push('所提供资料未证实完整兼容清单与当期版本号。');
    if (noteParts.length === 0) noteParts.push('需购买前在品牌面板核对当期客户端版本与系统支持说明。');

    return {
      platform,
      label,
      status: 'unverified',
      statusText: '所提供资料未证实支持',
      clientCondition: mentionsDedicatedClient ? '外部资料提及专用客户端（待官网核验）' : '未证实官方或第三方兼容详情',
      note: noteParts.join(' '),
      sourceRef: '第19–21章（客户端兼容性、官方客户端、第三方订阅支持）',
    };
  };

  return {
    windows: makeEntry('windows', 'Windows'),
    macos: makeEntry('macos', 'macOS'),
    android: makeEntry('android', 'Android'),
    ios: makeEntry('ios', 'iOS / iPadOS'),
    router: {
      platform: 'router',
      label: '路由器',
      status: 'unverified',
      statusText: '所提供资料未证实支持',
      clientCondition: '取决于是否提供通用订阅及路由器固件支持（资料未证实）',
      note: '原资料未提供路由器固件兼容清单或通用订阅可用性确认。',
      sourceRef: '第19–21章',
    },
    multiDevice: {
      platform: 'multiDevice',
      label: '家庭多设备',
      status: deviceLimitLack ? 'unverified' : 'conditional',
      statusText: deviceLimitLack ? '同时在线设备限制未证实' : '需核对当前套餐设备限制条款',
      clientCondition: '设备安装数、同时在线数与共享政策以订单页条款为准',
      note: sec22.split(/\r?\n/)[0] || '原资料未读取完整现行设备数条款。',
      sourceRef: '第22章（设备连接限制）',
    },
  };
}

function extractAliases(sec01) {
  const m = sec01.match(/英文\/别名[：:]\s*([^。；\n]+)/);
  if (!m) return [];
  return m[1]
    .split(/[/、,，]/)
    .map((s) => s.trim())
    .filter(Boolean);
}

function extractPromoCode(sec24) {
  const m = sec24.match(/`([^`]+)`/);
  return m ? m[1].trim() : null;
}

function run() {
  const indexRows = parseIndexFile();
  const brands = [];
  const reportLines = [
    '# 18 家机场品牌资料导入与冲突检查报告',
    '',
    `生成时间：${new Date().toISOString()}`,
    `索引文件：data/source-md/00_资料索引与排名说明.md`,
    '',
    '| 序号 | 编辑名次 | 品牌 | 详情 URL | 预期档位 | 实采档位 | AFF 匹配 | 空/冲突字段说明 |',
    '|---:|---:|---|---|---:|---:|---|---|',
  ];

  let totalPlans = 0;
  let affMismatches = 0;
  let planCountMismatches = 0;

  for (const row of indexRows) {
    const filePath = path.join(SOURCE_DIR, row.sourceFile);
    if (!fs.existsSync(filePath)) {
      throw new Error(`Missing brand MD file: ${filePath}`);
    }
    const mdText = fs.readFileSync(filePath, 'utf8');
    const sections = splitSections(mdText);

    const sec01 = getSectionByPrefix(sections, '01');
    const sec02 = getSectionByPrefix(sections, '02');
    const sec03 = getSectionByPrefix(sections, '03');
    const sec04 = getSectionByPrefix(sections, '04');
    const sec05 = getSectionByPrefix(sections, '05');
    const sec06 = getSectionByPrefix(sections, '06');
    const sec07 = getSectionByPrefix(sections, '07');
    const sec11 = getSectionByPrefix(sections, '11');
    const sec12 = getSectionByPrefix(sections, '12');
    const sec13 = getSectionByPrefix(sections, '13');
    const sec14 = getSectionByPrefix(sections, '14');
    const sec19 = getSectionByPrefix(sections, '19');
    const sec20 = getSectionByPrefix(sections, '20');
    const sec21 = getSectionByPrefix(sections, '21');
    const sec22 = getSectionByPrefix(sections, '22');
    const sec23 = getSectionByPrefix(sections, '23');
    const sec24 = getSectionByPrefix(sections, '24');
    const sec25 = getSectionByPrefix(sections, '25');
    const sec26 = getSectionByPrefix(sections, '26');
    const sec27 = getSectionByPrefix(sections, '27');
    const sec28 = getSectionByPrefix(sections, '28');
    const sec30 = getSectionByPrefix(sections, '30');
    const sec31 = getSectionByPrefix(sections, '31');
    const sec32 = getSectionByPrefix(sections, '32');
    const sec33 = getSectionByPrefix(sections, '33');

    const affMatchInMd = sec06.match(/`(https:\/\/[^`]+)`/) || sec06.match(/\((https:\/\/[^)]+)\)/);
    const mdAffUrl = affMatchInMd ? affMatchInMd[1] : '';
    const affMatched = mdAffUrl === row.affiliateUrl;
    if (!affMatched) affMismatches += 1;

    const { plans, conflictNote } = parsePlans(sec07, row.brandId);
    if (plans.length !== row.expectedPlanCount) planCountMismatches += 1;
    totalPlans += plans.length;

    const aliases = extractAliases(sec01);
    const promoCode = extractPromoCode(sec24);
    const deviceSupport = buildDeviceSupport(sections);
    const faqs = parseFaqs(sec33);

    const entryFailed = /抓取失败|无法读取|线路检测|无可读套餐/.test(sec04 + sec05);
    const evidenceStatus = entryFailed ? 'partial-historical' : 'historical-reference';

    const comparablePlans = plans.filter((p) => p.isComparable);
    const minMonthlyPlan = comparablePlans.length
      ? [...comparablePlans].sort((a, b) => (a.monthlyEquivalent ?? Infinity) - (b.monthlyEquivalent ?? Infinity))[0]
      : null;

    const conflicts = [];
    if (conflictNote) conflicts.push('套餐口径/版本冲突');
    if (plans.some((p) => p.versionOrConflictNote)) conflicts.push('部分档位口径不明');
    if (entryFailed) conflicts.push('入口抓取受限/无可读结算页');
    conflicts.push('设备官方客户端清单未证实');

    brands.push({
      brandId: row.brandId,
      slug: row.brandId,
      url: `/brands/${row.brandId}/`,
      displayOrder: row.displayOrder,
      editorRank: row.editorRank,
      name: row.name,
      aliases,
      affiliateUrl: row.affiliateUrl,
      sourceFile: row.sourceFile,
      sourceDate: '2026-11-27',
      sourceRefs: ['00_资料索引与排名说明.md', row.sourceFile],
      evidenceStatus,
      entryStatusNote: sec05.split(/\r?\n/)[0] || '',
      promoCode,
      planCount: plans.length,
      minMonthlyPrice: minMonthlyPlan ? minMonthlyPlan.monthlyEquivalent : null,
      minMonthlyPlanName: minMonthlyPlan ? minMonthlyPlan.name : null,
      plans,
      conflictNote,
      deviceSupport,
      sections: {
        basic: sec01,
        intro: sec02,
        positioning: sec03,
        history: sec04,
        officialEntry: sec05,
        regions: sec11,
        architecture: sec12,
        protocols: sec13,
        performance: sec14,
        clientCompatibility: sec19,
        officialClients: sec20,
        thirdPartySub: sec21,
        deviceLimit: sec22,
        paymentMethods: sec23,
        promo: sec24,
        pros: sec25,
        cons: sec26,
        suitableFor: sec27,
        notSuitableFor: sec28,
        refundPolicy: sec30,
        support: sec31,
        summary: sec32,
      },
      faqs,
    });

    reportLines.push(
      `| ${row.displayOrder} | ${row.editorRank} | ${row.name} | \`/brands/${row.brandId}/\` | ${row.expectedPlanCount} | ${plans.length} | ${affMatched ? 'OK' : 'MISMATCH'} | ${conflicts.join('、')} |`
    );
  }

  reportLines.push('');
  reportLines.push(`## 汇总校验`);
  reportLines.push(`- 品牌总数：${brands.length}（预期 18）`);
  reportLines.push(`- 历史套餐总记录数：${totalPlans}（预期 168）`);
  reportLines.push(`- AFF 链接不一致数：${affMismatches}`);
  reportLines.push(`- 套餐数量不一致数：${planCountMismatches}`);

  ensureDir(OUT_JSON);
  fs.writeFileSync(OUT_JSON, JSON.stringify({ generatedAt: new Date().toISOString(), sourceDate: '2026-11-27', totalBrands: brands.length, totalPlans, brands }, null, 2), 'utf8');
  ensureDir(OUT_REPORT);
  fs.writeFileSync(OUT_REPORT, reportLines.join('\n'), 'utf8');

  console.log(`Imported ${brands.length} brands, ${totalPlans} plans. AFF mismatches: ${affMismatches}, plan count mismatches: ${planCountMismatches}`);
  if (brands.length !== 18 || totalPlans !== 168 || affMismatches > 0 || planCountMismatches > 0) {
    process.exitCode = 1;
  }
}

run();
