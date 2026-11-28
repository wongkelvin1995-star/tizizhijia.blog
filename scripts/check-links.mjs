import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIST_DIR = path.join(ROOT, 'dist');
const OUT_REPORT = path.join(ROOT, 'reports', 'link-check-report.md');

function walkHtml(dir, list = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkHtml(full, list);
    else if (entry.name.endsWith('.html')) list.push(full);
  }
  return list;
}

function resolveInternal(href, currentFile) {
  const cleanHref = href.split('#')[0].split('?')[0];
  if (!cleanHref) return true;
  if (cleanHref.startsWith('/')) {
    const rel = cleanHref.replace(/^\/+/, '');
    if (fs.existsSync(path.join(DIST_DIR, rel)) && fs.statSync(path.join(DIST_DIR, rel)).isFile()) return true;
    if (fs.existsSync(path.join(DIST_DIR, rel, 'index.html'))) return true;
    return false;
  }
  const resolved = path.resolve(path.dirname(currentFile), cleanHref);
  return fs.existsSync(resolved) || fs.existsSync(path.join(resolved, 'index.html'));
}

function run() {
  if (!fs.existsSync(DIST_DIR)) {
    throw new Error('dist/ not found. Run npm run build first.');
  }
  const htmlFiles = walkHtml(DIST_DIR);
  const broken = [];
  const externalAffs = new Set();
  let internalChecked = 0;

  for (const file of htmlFiles) {
    const rawHtml = fs.readFileSync(file, 'utf8');
    const html = rawHtml.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ');
    const relFile = path.relative(DIST_DIR, file).replace(/\\/g, '/');
    const hrefs = [...html.matchAll(/<a\s+[^>]*href="([^"]+)"/gi)].map((m) => m[1]);
    for (const href of hrefs) {
      if (href.startsWith('http://') || href.startsWith('https://')) {
        if (href.includes('code=')) externalAffs.add(href);
        continue;
      }
      if (href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('javascript:')) continue;
      internalChecked++;
      if (!resolveInternal(href, file)) {
        broken.push(`${relFile} -> ${href}`);
      }
    }
  }

  const lines = [
    '# 全站链接检查报告',
    '',
    `检查时间：${new Date().toISOString()}`,
    `扫描 HTML 文件：${htmlFiles.length}`,
    `检查内部链接总数：${internalChecked}`,
    `死链数量：${broken.length}`,
    `保留外部推广链接（原样未改）：${externalAffs.size}`,
    '',
    ...(broken.length ? broken.map((b) => `- [死链] ${b}`) : ['- 未发现任何站内死链。']),
  ];

  fs.mkdirSync(path.dirname(OUT_REPORT), { recursive: true });
  fs.writeFileSync(OUT_REPORT, lines.join('\n'), 'utf8');
  console.log(`Checked ${internalChecked} internal links across ${htmlFiles.length} HTML files. Broken: ${broken.length}. External AFFs: ${externalAffs.size}`);
  if (broken.length > 0) {
    console.error(broken);
    process.exitCode = 1;
  }
}

run();
