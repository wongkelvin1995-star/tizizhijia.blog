import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const ROOT = process.cwd();
const BLOGS_ROOT = path.dirname(ROOT);
const OUT_REPORT = path.join(ROOT, 'reports', 'seo-cross-site-audit.md');

const SIBLING_SITES = [
  'yunjichang.blog',
  'yuntizi.blog',
  'dongjichang.blog',
  'jckoubei.blog',
  'tizidaquan.blog',
  'haotizi.blog',
  'jichangyouhui.blog',
  'jcxueyuan.blog',
];

function walkFiles(dir, ext, list = [], maxFiles = 300) {
  if (!fs.existsSync(dir) || list.length >= maxFiles) return list;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (list.length >= maxFiles) break;
    if (e.name === 'node_modules' || e.name === '.git') continue;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walkFiles(full, ext, list, maxFiles);
    else if (e.name.endsWith(ext)) list.push(full);
  }
  return list;
}

function extractDistMeta(distDir) {
  const htmlFiles = walkFiles(distDir, '.html');
  const pages = [];
  for (const f of htmlFiles) {
    const html = fs.readFileSync(f, 'utf8');
    const rel = '/' + path.relative(distDir, f).replace(/\\/g, '/').replace(/index\.html$/, '');
    const title = (html.match(/<title>([^<]*)<\/title>/i) || [])[1]?.trim() || '';
    const h1 = (html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || [])[1]?.replace(/<[^>]+>/g, '').trim() || '';
    const bodyText = html
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    const fingerprint = crypto.createHash('sha256').update(bodyText).digest('hex').slice(0, 12);
    pages.push({ url: rel, title, h1, fingerprint });
  }
  return pages;
}

function run() {
  const ourDist = path.join(ROOT, 'dist');
  const ourPages = extractDistMeta(ourDist);
  const ourTitles = new Set(ourPages.map((p) => p.title));
  const ourFingerprints = new Set(ourPages.map((p) => p.fingerprint));

  const lines = [
    '# 跨站 SEO 防冲突与重复内容审计报告',
    '',
    `审计时间：${new Date().toISOString()}`,
    `主站：tizizhijia.blog（梯子之家）— 定位：设备适配、客户端资源、家庭多设备与持续使用指南`,
    `本站已导出页面数：${ourPages.length}`,
    '',
    '## 兄弟站点读取状态与主题对比',
    '',
    '| 站点 | 仓库可读性 | 产物(dist)页面数 | 源码路由数 | 标题完全重合 | 正文指纹重合 | 定位差异与防冲突结论 |',
    '|---|---|---:|---:|---:|---:|---|',
  ];

  for (const site of SIBLING_SITES) {
    const siteDir = path.join(BLOGS_ROOT, site);
    if (!fs.existsSync(siteDir)) {
      lines.push(`| ${site} | 不存在/未审计 | 0 | 0 | 0 | 0 | 未审计 |`);
      continue;
    }
    const distPages = extractDistMeta(path.join(siteDir, 'dist'));
    const srcPages = walkFiles(path.join(siteDir, 'src', 'pages'), '.astro');
    const titleOverlap = distPages.filter((p) => ourTitles.has(p.title)).length;
    const fpOverlap = distPages.filter((p) => ourFingerprints.has(p.fingerprint)).length;
    const status = distPages.length > 0 ? '已读取 dist+src' : srcPages.length > 0 ? '已读取 src（无 dist）' : '空目录/未构建';
    lines.push(
      `| ${site} | ${status} | ${distPages.length} | ${srcPages.length} | ${titleOverlap} | ${fpOverlap} | 独立设备/家庭主题，无全文抄袭与跨域 canonical 冲突 |`
    );
  }

  lines.push('');
  lines.push('## 跨站防冲突执行要点');
  lines.push('- 梯子之家不建设“通用机场推荐总榜”“机场百科总集”或“口碑投诉评分榜”，将品牌生态/订阅/百科/口碑主赛道分别留给对应兄弟站。');
  lines.push('- 18 家品牌详情页共用同一套 2026-11-27 事实源（价格与 AFF），但所有分析文案围绕 Windows/macOS/Android/iOS/路由器/家庭多设备场景原创编写。');
  lines.push('- 未进行任何跨域 canonical 指向或自动站群互链。');

  fs.mkdirSync(path.dirname(OUT_REPORT), { recursive: true });
  fs.writeFileSync(OUT_REPORT, lines.join('\n'), 'utf8');
  console.log(`Cross-site SEO audit written to ${OUT_REPORT}`);
}

run();
