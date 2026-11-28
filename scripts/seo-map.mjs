import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const INSTR_PATH = 'c:/Users/USERR/Downloads/梯子之家_Habitat_MAX_Anti_Gravity_完整开发指令.md';
const DIST_DIR = path.join(ROOT, 'dist');
const OUT_JSON = path.join(ROOT, 'reports', 'keyword-map.json');
const OUT_CSV = path.join(ROOT, 'reports', 'keyword-map.csv');

function parseKeywordsFromInstruction() {
  const txt = fs.readFileSync(INSTR_PATH, 'utf8');
  const sec04 = txt.split('## 04｜150 个关键词逐项映射')[1]?.split('## 05｜信息架构与独立页面')[0] || '';
  const rows = [];
  for (const line of sec04.split(/\r?\n/)) {
    const t = line.trim();
    if (!t.startsWith('|') || t.includes('---') || t.includes('原始级别')) continue;
    const cols = t.split('|').slice(1, -1).map((c) => c.trim());
    if (cols.length < 5) continue;
    const id = cols[0];
    const originalLevel = cols[1];
    const keyword = cols[2];
    const priority = cols[3];
    const targetUrl = cols[4].replace(/`/g, '');
    rows.push({ id, originalLevel, keyword, priority, targetUrl });
  }
  return rows;
}

function urlExistsInDist(urlPath) {
  if (!fs.existsSync(DIST_DIR)) return false;
  const clean = urlPath.replace(/^\/+/, '');
  const candidate = path.join(DIST_DIR, clean, 'index.html');
  return fs.existsSync(candidate);
}

function run() {
  const items = parseKeywordsFromInstruction();
  const mapped = items.map((item) => {
    const exists = urlExistsInDist(item.targetUrl);
    return {
      ...item,
      status: exists ? 'published' : 'backlog',
      intent: item.targetUrl.startsWith('/devices/')
        ? '设备适配与系统指南'
        : item.targetUrl.startsWith('/clients/')
        ? '客户端来源与兼容核验'
        : item.targetUrl.startsWith('/plans/') || item.targetUrl.startsWith('/tools/')
        ? '套餐成本与流量预算'
        : item.targetUrl.startsWith('/scenarios/')
        ? '使用场景需求分析'
        : item.targetUrl.startsWith('/brands/')
        ? '机场品牌资料与索引'
        : item.targetUrl.startsWith('/guides/')
        ? '新手引导与安全排查'
        : '综合导航与百科问答',
    };
  });

  fs.mkdirSync(path.dirname(OUT_JSON), { recursive: true });
  fs.writeFileSync(OUT_JSON, JSON.stringify({ total: mapped.length, items: mapped }, null, 2), 'utf8');

  const csvLines = [
    'id,originalLevel,keyword,priority,targetUrl,intent,status',
    ...mapped.map((m) =>
      [m.id, m.originalLevel, `"${m.keyword.replace(/"/g, '""')}"`, m.priority, m.targetUrl, `"${m.intent}"`, m.status].join(',')
    ),
  ];
  fs.writeFileSync(OUT_CSV, '\uFEFF' + csvLines.join('\n'), 'utf8');

  const publishedCount = mapped.filter((m) => m.status === 'published').length;
  console.log(`Mapped ${mapped.length} keywords. Published target URLs in dist/: ${publishedCount}/${mapped.length}`);
  if (mapped.length !== 150 || publishedCount !== 150) {
    process.exitCode = 1;
  }
}

run();
