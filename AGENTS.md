# AGENTS.md —— 项目维护与 AI 协作规范

本文件面向后续维护本网站的开发者与 AI 编程助手，约定了内容真实性原则、架构边界、视觉规范与变更验证流程。

---

## 1. 核心原则

1. **内容真实性（严禁虚构）**
   - 不得虚构论文、作者贡献、个人教育/工作经历、荣誉资助、团队成员、邮箱、通讯地址或外部学术链接。
   - 优先从 `materials/` 目录或用户明确提供的公开数据源（如 ORCID）读取真实资料。
   - 缺失的信息必须保持空值或明确的「待填写 / To be added」占位符，由 PI 本人补全。
2. **内容与代码分离**
   - 日常更新（简介、研究方向、论文、成员、新闻、招生、联系方式）**只能修改 `src/content/` 下的 Markdown 文件**以及 `public/` 下的静态资源，不得为新增条目去修改页面模板代码。
   - 模板文件以 `_` 开头（如 `_template.md`），内容加载器会自动忽略。
3. **中英文双语一致性**
   - 默认语言为中文（路径无前缀，如 `/research/`），英文使用 `/en/` 前缀（如 `/en/research/`）。
   - `profile/`、`research/`、`news/`、`join/` 均需同步维护中英文版本；新闻文章的中英文版本应使用相同文件名，以确保语言切换按钮及 `hreflang` 准确互指。
   - 界面固定文案统一维护在 `src/i18n/ui.ts`。
4. **零冗余依赖与纯静态**
   - 本站为纯静态输出（`output: 'static'`），不引入后端服务、数据库、付费 API 或外部 CDN 字体/脚本。
   - 尽量避免新增第三方 npm 依赖；移动端导航使用原生 `<details>` 实现，无客户端 JS 依赖。
5. **发布边界**
   - 未经用户明确确认，不得执行 `git push` 或任何将网站发布到公网的操作。

---

## 2. 视觉与排版规范

- **配色**：白色背景（`#ffffff`）、深蓝主色（`#0b2a4a`）、浅灰辅助背景（`#f5f7f9`）、细分割线（`#e3e7ec`）。
- **克制原则**：避免大面积渐变、重阴影、多层卡片堆叠与夸张动画；优先通过字体层级、间距留白和网格对齐建立学术专业感。
- **响应式**：需同时保证桌面端（>=1024px）、平板端（~768px）与手机端（~375px）的清晰阅读体验与无横向溢出。

---

## 3. 安全与 SEO 规范

- **XSS 防护**：禁止在模板中使用未转义的 HTML 字符串；论文标题等短文本斜体统一使用 `src/lib/text.ts` 中的 `inlineMd()`（先转义 HTML 再转换 `*斜体*`）。
- **外链安全**：所有 `target="_blank"` 外链必须附带 `rel="noopener noreferrer"`。
- **CSP 与样式**：`astro.config.mjs` 中保持 `inlineStylesheets: 'never'`，配合 `BaseLayout.astro` 中的严格 `Content-Security-Policy`（不含 `unsafe-inline` / `unsafe-eval`）。
- **本地服务**：开发与预览服务器仅绑定 `127.0.0.1`（见 `package.json` 中的 `--host 127.0.0.1`）。
- **SEO**：每个页面必须具备语义化 `<title>`、`<meta name="description">`、`canonical` 及中英文 `hreflang`；首页包含 `ProfilePage`/`Person` JSON-LD，论文页包含 `ScholarlyArticle` JSON-LD，新闻详情页包含 `NewsArticle` JSON-LD；保持 `sitemap.xml` 与 `robots.txt` 自动生成。

---

## 4. 变更后的必做验证

每次修改代码或内容后，提交前务必执行：

```bash
npm run verify
```

该命令依次执行：
1. `astro check`：TypeScript 与 Astro 模板类型检查、内容集合 Schema 校验；
2. `astro build`：生成生产静态文件到 `dist/`；
3. `node scripts/check-links.mjs`：扫描所有生成的 HTML，验证站内链接、资源路径及页内锚点均有效。

如涉及布局或样式修改，需启动 `npm run preview` 并在桌面端与移动端视口下核对页面渲染、导航菜单及双语切换。
