import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
const OUT_REPORT = path.join(ROOT, 'reports', 'e2e-mobile-report.md');

function startStaticServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const reqPath = (req.url || '/').split('?')[0];
      let filePath = path.join(DIST, reqPath === '/' ? 'index.html' : reqPath);
      if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
        filePath = path.join(filePath, 'index.html');
      }
      if (!fs.existsSync(filePath)) {
        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(fs.readFileSync(path.join(DIST, '404.html')));
        return;
      }
      const ext = path.extname(filePath);
      const mime =
        ext === '.html' ? 'text/html; charset=utf-8' :
        ext === '.css' ? 'text/css; charset=utf-8' :
        ext === '.js' ? 'application/javascript; charset=utf-8' :
        ext === '.json' ? 'application/json; charset=utf-8' :
        ext === '.xml' ? 'application/xml; charset=utf-8' :
        ext === '.svg' ? 'image/svg+xml' : 'text/plain; charset=utf-8';
      res.writeHead(200, { 'Content-Type': mime });
      res.end(fs.readFileSync(filePath));
    });
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, baseUrl: `http://127.0.0.1:${addr.port}` });
    });
  });
}

async function run() {
  const { server, baseUrl } = await startStaticServer();
  const routesToCheck = [
    '/',
    '/brands/',
    '/brands/lingdong/',
    '/brands/flashleap/',
    '/brands/v2yun/',
    '/devices/',
    '/devices/windows/',
    '/devices/macos/',
    '/devices/android/',
    '/devices/ios/',
    '/devices/apple/',
    '/devices/router/',
    '/devices/multi-device/',
    '/clients/',
    '/clients/clash/',
    '/clients/shadowrocket/',
    '/plans/',
    '/plans/billing/',
    '/tools/data-estimator/',
    '/guides/',
    '/scenarios/',
    '/articles/',
    '/faq/',
    '/search/',
    '/account/',
    '/sitemap.xml',
    '/robots.txt',
    '/search-index.json',
  ];

  const results = [];
  let failures = 0;

  try {
    for (const r of routesToCheck) {
      const res = await fetch(`${baseUrl}${r}`);
      const ok = res.status === 200;
      if (!ok) failures++;
      results.push({ route: r, status: res.status, ok });
    }

    const res404 = await fetch(`${baseUrl}/non-existent-page-check/`);
    const ok404 = res404.status === 404;
    if (!ok404) failures++;
    results.push({ route: '/non-existent-page-check/', status: res404.status, ok: ok404 });

    // Check search-index.json structure
    const idxRes = await fetch(`${baseUrl}/search-index.json`);
    const idxJson = await idxRes.json();

    // Check CSS responsive & overflow rules
    const cssFiles = fs.readdirSync(path.join(DIST, '_astro')).filter((f) => f.endsWith('.css'));
    const cssBundle = cssFiles.map((f) => fs.readFileSync(path.join(DIST, '_astro', f), 'utf8')).join('\n');
    const hasOverflowClip = cssBundle.includes('overflow-x:clip') || cssBundle.includes('overflow-x: clip');
    const hasReducedMotion = cssBundle.includes('prefers-reduced-motion');
    const hasMobileBreakpoint = cssBundle.includes('767px') && cssBundle.includes('359px');
    const cssBytes = Buffer.byteLength(cssBundle, 'utf8');

    const report = [
      '# 站点路由 HTTP 状态与移动端样式核验报告',
      '',
      `测试时间：${new Date().toISOString()}`,
      `本地静态服务地址：${baseUrl}`,
      `检测路由数：${results.length}（含 404 校验）`,
      `失败数：${failures}`,
      `search-index.json 条目数：${idxJson.length}`,
      `CSS 打包体积：${(cssBytes / 1024).toFixed(2)} KB`,
      `横向溢出防护 (overflow-x: clip)：${hasOverflowClip ? '已启用' : '缺失'}`,
      `减弱动画偏好 (prefers-reduced-motion)：${hasReducedMotion ? '已启用' : '缺失'}`,
      `移动端断点 (767px / 359px)：${hasMobileBreakpoint ? '已启用' : '缺失'}`,
      '',
      '注：本脚本验证静态 HTTP 200/404 响应、JSON 搜索索引及响应式 CSS 规则；未运行真实 Chromium/Playwright 浏览器渲染与真实用户 CrUX Core Web Vitals 采样（LCP/INP/CLS 实验室与真实用户指标需线上部署后实测）。',
    ].join('\n');

    fs.mkdirSync(path.dirname(OUT_REPORT), { recursive: true });
    fs.writeFileSync(OUT_REPORT, report, 'utf8');
    console.log(`E2E HTTP & CSS check: ${results.length} routes checked, failures=${failures}, search-index=${idxJson.length} items, CSS=${(cssBytes / 1024).toFixed(2)} KB`);
    if (failures > 0) process.exitCode = 1;
  } finally {
    server.close();
  }
}

run();
