# 梯子之家 · Ladder Home Habitat MAX (`tizizhijia.blog`)

基于 Astro + TypeScript 构建的静态内容博客，融合 **Habitat MAX（云端数字家园视觉）**、**Device ONE（全平台设备服务）** 与 **ONE ULTIMATE（综合内容架构）**。

## 核心目录

- `data/source-md/`：原始 00 索引与 18 家品牌全维度资料档案（2026-11-27 版本，原样保留）。
- `src/data/`：生成的结构化品牌数据 `brands.generated.json`、站点配置与专题内容。
- `src/pages/`：首页（15 个核心模块）、18 家品牌独立详情页、Device ONE 7 类设备页面、5 类客户端核验页面、套餐研究与对比、家庭流量估算器、6 类场景、8 篇原创文章、FAQ、个人中心与全站搜索。
- `scripts/`：数据导入、校验、150 关键词映射、Bing 技术 SEO 审计、跨站冲突审计、死链检测、HTTP/CSS 核验与 IndexNow 脚本。
- `reports/`：自动化生成的审计与数据报告。

## 可用命令

| 命令 | 说明 |
|---|---|
| `npm run dev` | 启动本地开发服务器 |
| `npm run build` | 执行 Astro 静态生产构建（输出到 `dist/`） |
| `npm run data:import` | 从 `data/source-md/` 提取 18 家品牌与 168 条历史套餐，输出校验报告 |
| `npm run data:validate` | 校验品牌 ID、AFF 链接与历史套餐口径 |
| `npm run seo:map` | 生成 150 个关键词完整映射表（CSV/JSON）并核对 `dist/` 路由 |
| `npm run seo:audit` | 检查所有 HTML 的 Title、Description、H1、Canonical、JSON-LD 与 Sitemap 一致性 |
| `npm run seo:cross-site` | 审计同目录兄弟站点，输出跨站重复内容与主题防冲突报告 |
| `npm run check:links` | 扫描 `dist/` 全部站内链接，核验零死链并统计外部 AFF 链接 |
| `npm run test` | 运行 Vitest 单元测试（流量估算模型与品牌数据集完整性） |
| `npm run test:e2e` | 启动本地静态服务器测试关键路由 HTTP 200/404 与响应式 CSS 规则 |
| `npm run seo:indexnow -- --dry-run` | 基于内容哈希清单生成变更 URL（dry-run 模式不发送请求） |
