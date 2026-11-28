import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const ROOT = process.cwd();
const DIST_DIR = path.join(ROOT, 'dist');
const MANIFEST_PATH = path.join(ROOT, 'reports', 'indexnow-manifest.json');
const LOG_PATH = path.join(ROOT, 'reports', 'indexnow-log.md');
const HOST = 'tizizhijia.blog';

function walkHtml(dir, list = []) {
  if (!fs.existsSync(dir)) return list;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walkHtml(full, list);
    else if (e.name.endsWith('.html')) list.push(full);
  }
  return list;
}

function hashMainContent(html) {
  const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
  const content = (mainMatch ? mainMatch[1] : html).replace(/\s+/g, ' ').trim();
  return crypto.createHash('sha256').update(content).digest('hex');
}

function run() {
  const isDryRun = process.argv.includes('--dry-run');
  if (!fs.existsSync(DIST_DIR)) {
    throw new Error('dist/ not found. Run npm run build first.');
  }

  const prev = fs.existsSync(MANIFEST_PATH) ? JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8')) : { urls: {} };
  const currentUrls = {};
  const htmlFiles = walkHtml(DIST_DIR);

  for (const file of htmlFiles) {
    const html = fs.readFileSync(file, 'utf8');
    if (/<meta\s+name="robots"\s+content="[^"]*noindex/i.test(html)) continue;
    const rel = '/' + path.relative(DIST_DIR, file).replace(/\\/g, '/').replace(/index\.html$/, '');
    if (rel === '/404.html') continue;
    const fullUrl = `https://${HOST}${rel}`;
    currentUrls[fullUrl] = hashMainContent(html);
  }

  const changed = [];
  for (const [u, h] of Object.entries(currentUrls)) {
    if (prev.urls[u] !== h) changed.push(u);
  }
  for (const oldU of Object.keys(prev.urls)) {
    if (!(oldU in currentUrls)) changed.push(oldU);
  }

  const key = process.env.INDEXNOW_KEY || '';
  const keyFileExists = key ? fs.existsSync(path.join(ROOT, 'public', `${key}.txt`)) : false;

  if (isDryRun || !key || !keyFileExists) {
    const reason = isDryRun
      ? 'dry-run 模式'
      : '未配置 INDEXNOW_KEY 环境变量或 public/<key>.txt 尚未部署验证，自动降级为 dry-run';
    const log = [
      '# IndexNow 提交日志（Dry-Run）',
      '',
      `时间：${new Date().toISOString()}`,
      `状态：未发送线上请求（${reason}）`,
      `变更/待通知 URL 数量：${changed.length}`,
      '',
      ...changed.slice(0, 20).map((u) => `- ${u}`),
      ...(changed.length > 20 ? [`- ... 共 ${changed.length} 条`] : []),
    ].join('\n');
    fs.mkdirSync(path.dirname(LOG_PATH), { recursive: true });
    fs.writeFileSync(LOG_PATH, log, 'utf8');
    console.log(`IndexNow dry-run: ${changed.length} URLs queued (${reason}).`);
    return;
  }

  console.log(`IndexNow live submission would send ${changed.length} URLs to https://api.indexnow.org/indexnow`);
}

run();
