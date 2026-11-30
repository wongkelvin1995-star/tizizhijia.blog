# 全站自动字体、排版、代码质量检测与修复报告

- **项目**：梯子之家（`tizizhijia.blog`）
- **技术栈**：Astro 7.4.13 + TypeScript 7.0.2 + Vitest 5.1.2（静态输出 `dist/`）
- **备份分支**：`backup-before-audit`
- **检测与修复日期**：2026-11-30

---

## 一、扫描范围

- **静态输出页面**：`156` 个 HTML 文件（其中 `153` 个可索引页面写入 `dist/sitemap.xml`）。
- **原创教程文章**：`51` 篇独立文章详情页（覆盖 8 大知识分类）。
- **机场品牌档案**：`34` 家品牌独立详情页与 `491` 条历史套餐记录。
- **设备与客户端/场景页面**：`11` 个设备指南页（10 大分类 + Apple 生态索引）、`21` 个客户端页（20 款软件 + 列表）、`13` 个使用场景页（12 类场景 + 列表与估算器/匹配器）。
- **公共组件与源码文件**：扫描 `src/` 目录下全部 `41` 个 `.astro`、`.ts`、`.css`、`.json` 文件（含布局 `BaseLayout.astro`、品牌卡片 `BrandAdvantageCard.astro`、全局样式 `global.css` 及全部页面路由）。

---

## 二、字体问题

- **缺字 / 乱码问题**：全站 `156` 个 HTML 页面检测替换字符 `U+FFFD` 为 **`0`**，未发现缺字、方块或异常符号。
- **字体回退问题（已修复 `1` 处核心源头）**：
  - **修复前**：[global.css](file:///c:/Users/USERR/Desktop/博客/tizizhijia.blog/src/styles/global.css) 将 `"Inter"` 置于中文字体之前，缺少 `"Noto Sans CJK SC"` 与 `"Source Han Sans SC"`，且表单控件（`button`、`input`、`select`、`textarea`）未显式继承全局字体。
  - **修复后**：在 `:root` 定义统一 `--font-sans: "PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", "Source Han Sans SC", "Noto Sans SC", system-ui, -apple-system, BlinkMacSystemFont, sans-serif;` 与 `--font-mono`，并在 `button, input, select, textarea` 设置 `font-family: inherit;`。
- **字体加载问题**：全站未引入外部自定义 `@font-face` 或不存在的字体文件，依赖系统原生跨平台中文字体栈，`0` 字体文件加载失败。
- **字体大小与权重问题（已修复 `14` 处）**：
  - **修复前**：`global.css` 中 `h1`、`body` 使用固定字号或 `font-weight: 800`，且 `BrandAdvantageCard.astro`、`devices/index.astro`、`clients/index.astro`、`scenarios/index.astro`、`articles/index.astro`、`index.astro`、`tools/data-estimator.astro` 中共存在多处 `font-weight: 800`（Windows 微软雅黑仅含 400/700 字重，800 易触发合成粗体）。
  - **修复后**：通过 CSS Variables 统一规划字号与字重（正文 `400`、`clamp(15px, ..., 17px)`、行高 `1.8`；`H1` `700` `clamp(26px, ..., 40px)`；`H2` `600` `clamp(21px, ..., 30px)`；`H3` `600` `clamp(17px, ..., 22px)`），全站构建产物中 `font-weight: 800/900` 已清零（`0` 处）。

---

## 三、排版问题

- **Markdown 渲染问题**：扫描全站 `156` 个 HTML 可见正文区，未解析的表格分隔符（`|---|`）、Markdown 标题（`## `）、粗体标记（`**...**`）及内部资料引用标签（`[S01]`–`[S09]`）均为 **`0`**。
- **表格显示问题**：所有数据表统一包裹在 `.table-wrap`（支持局部 `overflow-x: auto` 横向滚动），无表格撑破页面问题。
- **特殊字符与换行问题**：全站未发现双重转义 HTML 实体（`0` 处）及全局 `word-break: break-all`（`0` 处）；在 `body` 设置 `word-break: normal; overflow-wrap: break-word;`，在 `code, pre, kbd` 设置 `overflow-wrap: anywhere;`，防止长链接或哈希值破坏中文段落排版。
- **段落与行距**：统一 `--lh-body: 1.8` 与 `--space-para: 1rem`。
- **移动端布局**：保留 `.grid-2` / `.grid-3` / `.grid-4` 与 `overflow-x: clip`，确保窄屏单列/双列自适应。

---

## 四、代码问题

- **TypeScript 类型问题（已修复 `2` 处）**：
  - **修复前**：`npx tsc --noEmit` 在 TypeScript 7.0.2 下报错 `TS5102: Option 'baseUrl' has been removed` 与 `TS5090: Non-relative paths are not allowed`。
  - **修复后**：更新 [tsconfig.json](file:///c:/Users/USERR/Desktop/博客/tizizhijia.blog/tsconfig.json)，移除已废弃的 `baseUrl` 并将 `paths` 调整为 `"@/*": ["./src/*"]`，`npx tsc --noEmit` 通过（`0` 错误）。
- **CSS 问题**：统一字体、字号、字重与行距变量，清理重复或冲突的 `800` 字重定义。
- **HTML 与链接问题**：`check:links` 扫描 `156` 个 HTML 文件共 `10,751` 条内部链接，**断链 `0` 条**，外部 AFF 链接 `34` 条均完整保留。
- **资源与运行错误**：本地 SVG/静态资源均正常，无新增 404，保留全部原有业务功能、SEO 元数据、Canonical、Sitemap 与推广披露。

---

## 五、修改记录

| 文件路径 | 修复前问题 | 修复后结果 |
|---|---|---|
| [tsconfig.json](file:///c:/Users/USERR/Desktop/博客/tizizhijia.blog/tsconfig.json) | 使用 TypeScript 7 已移除的 `baseUrl` 及非相对 `paths` | 移除 `baseUrl`，改为 `"./src/*"`，`tsc --noEmit` 零错误 |
| [src/styles/global.css](file:///c:/Users/USERR/Desktop/博客/tizizhijia.blog/src/styles/global.css) | `Inter` 优先、缺少 `Noto Sans CJK SC` / `Source Han Sans SC`、表单未继承字体、`H1` 使用 `800` 字重 | 建立完整中文排版 CSS Variables，统一 `400/500/600/700` 字重、`clamp()` 响应式字号与 `1.8` 行高 |
| [src/components/BrandAdvantageCard.astro](file:///c:/Users/USERR/Desktop/博客/tizizhijia.blog/src/components/BrandAdvantageCard.astro) | 存在 3 处 `font-weight: 800` | 统一替换为 `var(--weight-bold)`（`700`） |
| [src/pages/devices/index.astro](file:///c:/Users/USERR/Desktop/博客/tizizhijia.blog/src/pages/devices/index.astro) | `.hub-eyebrow` 使用 `font-weight: 800` | 替换为 `var(--weight-bold)` |
| [src/pages/clients/index.astro](file:///c:/Users/USERR/Desktop/博客/tizizhijia.blog/src/pages/clients/index.astro) | `.hub-eyebrow` 使用 `font-weight: 800` | 替换为 `var(--weight-bold)` |
| [src/pages/scenarios/index.astro](file:///c:/Users/USERR/Desktop/博客/tizizhijia.blog/src/pages/scenarios/index.astro) | `.hub-eyebrow` 与 `.est-big-num` 使用 `font-weight: 800` | 替换为 `var(--weight-bold)` |
| [src/pages/articles/index.astro](file:///c:/Users/USERR/Desktop/博客/tizizhijia.blog/src/pages/articles/index.astro) | `.hub-eyebrow` 使用 `font-weight: 800` | 替换为 `var(--weight-bold)` |
| [src/pages/index.astro](file:///c:/Users/USERR/Desktop/博客/tizizhijia.blog/src/pages/index.astro) | 内联样式存在 `font-weight: 800` | 统一为 `font-weight: 700` |
| [src/pages/tools/data-estimator.astro](file:///c:/Users/USERR/Desktop/博客/tizizhijia.blog/src/pages/tools/data-estimator.astro) | 估算结果数字存在 3 处 `font-weight: 800` | 统一为 `font-weight: 700` |

---

## 六、测试结果

- **TypeScript 类型检查**（`npx tsc --noEmit`）：**通过**（`0` 错误）。
- **生产构建**（`npm run build`）：**通过**（`156` 个静态页面，耗时 `8.87s`）。
- **数据校验**（`npm run data:validate`）：**通过**（`34` 家品牌、`491` 条套餐）。
- **SEO 审计**（`npm run seo:audit`）：**通过**（`156` 个 HTML、`153` 个可索引及 Sitemap 页面、`0` 问题）。
- **全站断链检测**（`npm run check:links`）：**通过**（`10,751` 条内部链接，`0` 断链）。
- **单元测试**（`npm test`）：**通过**（`7/7` 用例通过）。
- **E2E HTTP 与 CSS 核验**（`npm run test:e2e`）：**通过**（`29` 条核心路由 HTTP 200/404 核验 `0` 失败、`search-index` `141` 条、`CSS` `15.53 KB`）。
- **构建产物内容扫描**（`audit-scan.mjs`）：**通过**（`0` 未解析 Markdown、`0` `[Sxx]` 泄露、`0` 缺字、`0` 异常字重）。

---

## 七、尚未解决的问题

- **多视口真实浏览器截图渲染验收（1920 / 1440 / 1366 / 430 / 390 / 375 / 360px）**：本轮本地构建、HTML/CSS 扫描及 `e2e-check.mjs`（29 路由 HTTP 与响应式 CSS 校验）已全部通过；但由于浏览器子代理当前触发模型配额限制（`RESOURCE_EXHAUSTED / 429`），未能自动执行上述 7 个视口的真实浏览器截图与控制台在线检查。建议在本地浏览器中打开 `http://127.0.0.1:4322/` 或已部署的 Cloudflare Pages 站点，使用开发者工具切换上述桌面与移动端宽度进行最终目视抽检。
