import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIST_DIR = path.join(ROOT, 'dist');
const OUT_REPORT = path.join(ROOT, 'reports', 'seo-audit-report.md');

function walkHtml(dir, list = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkHtml(full, list);
    else if (entry.name.endsWith('.html')) list.push(full);
  }
  return list;
}

function run() {
  if (!fs.existsSync(DIST_DIR)) {
    throw new Error('dist/ not found. Run npm run build first.');
  }

  const htmlFiles = walkHtml(DIST_DIR);
  const sitemapPath = path.join(DIST_DIR, 'sitemap.xml');
  const sitemapXml = fs.existsSync(sitemapPath) ? fs.readFileSync(sitemapPath, 'utf8') : '';
  const sitemapUrls = new Set([...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));

  const titles = new Map();
  const descs = new Map();
  const issues = [];
  let indexableCount = 0;

  for (const file of htmlFiles) {
    const html = fs.readFileSync(file, 'utf8');
    const rel = '/' + path.relative(DIST_DIR, file).replace(/\\/g, '/').replace(/index\.html$/, '');
    const is404 = rel === '/404.html';

    const title = (html.match(/<title>([^<]*)<\/title>/i) || [])[1]?.trim() || '';
    const desc = (html.match(/<meta\s+name="description"\s+content="([^"]*)"/i) || [])[1]?.trim() || '';
    const canonical = (html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/i) || [])[1]?.trim() || '';
    const hasNoindex = /<meta\s+name="robots"\s+content="[^"]*noindex/i.test(html);
    const hasLangZh = /<html[^>]+lang="zh-CN"/i.test(html);
    const h1Matches = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)];
    const jsonLdMatches = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];

    if (!hasLangZh) issues.push(`${rel}: missing lang="zh-CN"`);
    if (!title) issues.push(`${rel}: missing <title>`);
    if (!desc) issues.push(`${rel}: missing meta description`);
    if (!canonical) issues.push(`${rel}: missing canonical`);
    if (h1Matches.length !== 1) issues.push(`${rel}: expected 1 <h1>, found ${h1Matches.length}`);

    for (const m of jsonLdMatches) {
      try { JSON.parse(m[1]); } catch { issues.push(`${rel}: invalid JSON-LD`); }
    }

    if (!is404 && !hasNoindex) {
      indexableCount++;
      const expectedCanonical = `https://tizizhijia.blog${rel}`;
      if (canonical !== expectedCanonical) {
        issues.push(`${rel}: canonical mismatch (${canonical} vs ${expectedCanonical})`);
      }
      if (!sitemapUrls.has(expectedCanonical)) {
        issues.push(`${rel}: indexable page missing from sitemap.xml`);
      }
      if (titles.has(title)) issues.push(`${rel}: duplicate title with ${titles.get(title)}`);
      titles.set(title, rel);

      if (descs.has(desc)) issues.push(`${rel}: duplicate description with ${descs.get(desc)}`);
      descs.set(desc, rel);
    } else if (hasNoindex && canonical && sitemapUrls.has(canonical)) {
      issues.push(`${rel}: noindex page should not be in sitemap.xml`);
    }
  }

  const lines = [
    '# Bing 技术 SEO 审计报告',
    '',
    `审计时间：${new Date().toISOString()}`,
    `HTML 页面总数：${htmlFiles.length}`,
    `可索引页面数：${indexableCount}`,
    `Sitemap URL 数：${sitemapUrls.size}`,
    `发现问题数：${issues.length}`,
    '',
    ...(issues.length ? issues.map((i) => `- [问题] ${i}`) : ['- 全部可索引页面均通过唯一 Title、Description、单 H1、自引用 Canonical、lang="zh-CN"、JSON-LD 校验及 Sitemap 一致性检查。']),
  ];

  fs.mkdirSync(path.dirname(OUT_REPORT), { recursive: true });
  fs.writeFileSync(OUT_REPORT, lines.join('\n'), 'utf8');
  console.log(`SEO audit checked ${htmlFiles.length} HTML files (${indexableCount} indexable, ${sitemapUrls.size} in sitemap). Issues: ${issues.length}`);
  if (issues.length > 0) {
    console.error(issues);
    process.exitCode = 1;
  }
}

run();
