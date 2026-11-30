# 全站字体、Markdown 渲染与排版深度修复报告 V2

- **站点**：梯子之家（`tizizhijia.blog`）
- **基线提交 / 备份**：`backup-before-audit`
- **执行日期**：2026-11-30

---

## 1. 实际扫描页面数量

- 本次实际扫描 `dist/` 静态产物共 **`156`** 个 HTML 页面（含首页、34 家品牌详情页、11 个设备页面、21 个客户端页面、13 个使用场景页面、51 篇教程文章详情页、套餐对比、FAQ、关于/披露/纠错/搜索/个人中心等全部路由；其中 `153` 个可索引页面写入 `dist/sitemap.xml`）。
- 同步核查 `src/` 全部 **`41`** 个源码与数据文件，并交叉排查同目录兄弟站点 `jckoubei.blog` 的 `88` 个静态 HTML 页面及 `render-md.ts`。

## 2. 实际扫描文章数量

- 原创阅读中心实际扫描并构建 **`51`** 篇独立文章（覆盖 8 大知识分类）。

## 3. 发现的 Markdown 问题数量

- 在 `tizizhijia.blog` 全站 `156` 个 HTML 可见正文区中，未解析的 Markdown 表格分隔符（`|---|` / `|-----|`）、未解析标题标记（`## `）及未解析粗体标记（`**...**`）数量均为 **`0`**。
- 交叉排查 `jckoubei.blog` `88` 个 HTML 页面及 `src/lib/render-md.ts`，确认 GFM 表格与内联格式化均已正确解析为 HTML `<table>`，未解析分隔符为 **`0`**。

## 4. 发现的原始代码泄漏数量

- 在 `tizizhijia.blog` 全站 `156` 个 HTML 页面中，内部资料引用标签（`[S01]`–`[S09]`）、双重转义 HTML 实体（`&amp;lt;` 等）及字符替换符（`U+FFFD`）数量均为 **`0`**。
- 在全站 `src/` 中检查截断规则，**`0`** 处 `line-clamp`，**`0`** 处 `text-overflow: ellipsis`，**`0`** 处全局 `word-break: break-all`。

## 5. 发现的字体异常数量

- **跨平台 Windows 优先中文字体栈调整（1 处核心源头）**：V1 中 `--font-sans` 以 `"PingFang SC"` 居首；V2 按要求调整为 Windows 无衬线清晰优先栈 `"Microsoft YaHei", "微软雅黑", "PingFang SC", "Noto Sans CJK SC", "Source Han Sans SC", sans-serif`，避免 Windows 环境下回退异常。
- **字号与行高规范统一（4 项核心 CSS 变量）**：调整为正文桌面 `16px` / 手机 `15px`、行高 `1.85`、`H1` `36px/28px`（`700`）、`H2` `27px/23px`（`700`）、`H3` `21px/19px`（`600`）、辅助文字 `14px`（`400`），并显式覆盖 `article, .prose, .card, .notice, .faq-item, .site-header, .site-footer` 及表单控件字体继承。
- **异常字重检查**：全站 `font-weight: 800/900` 在本次复扫中为 **`0`**。

## 6. 修复的文件路径

- [src/styles/global.css](file:///c:/Users/USERR/Desktop/博客/tizizhijia.blog/src/styles/global.css)

## 7. 修改前后的差异

| 维度 | 修改前（V1） | 修改后（V2） |
|---|---|---|
| `--font-sans` 顺序 | `"PingFang SC", "Microsoft YaHei", ...` | `"Microsoft YaHei", "微软雅黑", "PingFang SC", "Noto Sans CJK SC", "Source Han Sans SC", sans-serif` |
| 正文尺寸与行高 | `15px–17px`，`line-height: 1.8` | 桌面 `16px` / 手机 `15px`（`clamp`），`line-height: 1.85` |
| 标题尺度与字重 | `H1` 26–40px，`H2` 21–30px（`600`），`H3` 17–22px（`600`） | `H1` `36px/28px`（`700`），`H2` `27px/23px`（`700`），`H3` `21px/19px`（`600`） |
| 组件字体继承范围 | 仅 `body` 与表单控件继承 | 显式声明 `article, .prose, .card, .notice, .faq-item, .site-header, .site-footer` 统一继承 `--font-sans`，`code, pre, kbd` 保留 `--font-mono` |

## 8. Build 结果

- `npx tsc --noEmit`：**通过**（`0` 错误）。
- `npm run build`：**通过**（`156 page(s) built in 6.98s`）。
- `npm run data:validate`：**通过**（`Validated 34 brands and 491 plans`，67 条母档保留历史冲突提示）。
- `npm run seo:audit`：**通过**（`156` HTML、`153` Sitemap、`0` 问题）。
- `npm run check:links`：**通过**（`10,751` 站内链接、`0` 断链、`34` AFF 链接）。
- `npm test`：**通过**（`7/7` 单元测试通过）。
- `npm run test:e2e`：**通过**（`29` 路由 HTTP 200/404 校验、`0` 失败、`search-index=141 items`、`CSS=15.57 KB`）。

## 9. 桌面端检查结果

- `test:e2e` 对 29 条核心路由的 HTTP 状态、静态资源及响应式 CSS 规则校验均通过；真实桌面端多宽度（`1920px` / `1440px` / `1366px`）浏览器像素级渲染及控制台尚待人工打开预览核对。

## 10. 手机端检查结果

- CSS 媒体查询（`< 768px` 单列、`overflow-x: clip`、`.table-wrap` 局部横向滚动）与 `e2e-check.mjs` 均已通过；真实手机端视口（`430px` / `390px` / `375px` / `360px`）浏览器实时渲染尚待人工抽检。

## 11. 尚未解决的问题

1. **多视口真实浏览器渲染与 Console 验收**：当前环境下浏览器子代理因配额限制（`429 RESOURCE_EXHAUSTED`）且本机 PATH 未暴露 `msedge`/`chrome` CLI，未能自动执行 7 个视口的真实浏览器截图与在线 Console 检查；建议您直接在浏览器打开本地预览（`http://127.0.0.1:4322/`）或 Cloudflare Pages 线上站点按 F12 切换视口抽检。
2. **截图来源站点核对**：本次指令中提及的「`10. 应用场景及适合人群` 出现 `|-----|` 与 `[S02][S05][S08]`」在 `tizizhijia.blog`（156 页）与 `jckoubei.blog`（88 页）当前构建产物中均未检测到（`0` 处）。若您截图来自同目录其他兄弟博客项目或缓存旧版本，请告知具体域名或目录名，我可立即对该站点执行同样的源头与渲染修复。
