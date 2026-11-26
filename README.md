# 个人学术主页与课题组官方网站

基于 **Astro + TypeScript + Markdown** 构建的静态中英文双语学术网站，适用于 GitHub Pages 免费托管，无后端服务器、无数据库、无付费 API，第三方依赖极简（仅 Astro 及类型检查工具）。

---

## 目录结构

```text
.
├── .github/workflows/deploy.yml   # GitHub Pages 自动构建与发布工作流
├── materials/                     # 原始资料存放处（不会发布到网站）
├── public/                        # 静态资源（图片、论文 PDF、favicon 等）
│   ├── favicon.svg
│   ├── images/                    # 建议按 profile / research / team / publications / news 分类存放
│   └── papers/                    # 论文 PDF（可选，确认版权允许后再放入）
├── scripts/
│   └── check-links.mjs            # 构建后站内链接与锚点完整性检查脚本
├── src/
│   ├── config/site.ts             # 站点级技术配置（本人作者名加粗规则、首页条数等）
│   ├── content.config.ts          # Markdown 内容集合的字段校验（Schema）
│   ├── content/                   # 【日常维护只需要改这里】所有网站内容（Markdown）
│   │   ├── profile/               # 个人简介（zh.md / en.md）
│   │   ├── settings/contact.md    # 联系方式与学术链接（中英文共用）
│   │   ├── research/              # 研究方向（zh/ 与 en/）
│   │   ├── publications/          # 论文发表（每篇一个 .md）
│   │   ├── team/                  # 团队成员（每人一个 .md，含 _template.md 模板）
│   │   ├── news/                  # 新闻动态（zh/ 与 en/，含 _template.md 模板）
│   │   └── join/                  # 招生招聘（zh.md / en.md）
│   ├── i18n/                      # 界面文字中英文对照表与路径工具
│   ├── layouts/BaseLayout.astro   # 全站基础布局（SEO、CSP、hreflang、JSON-LD）
│   ├── components/                # 通用组件（页眉、页脚、论文条目、新闻列表等）
│   ├── pages/                     # 页面路由、sitemap.xml.ts、robots.txt.ts
│   └── styles/global.css          # 全局样式（白底、深蓝主色、浅灰辅助色）
├── astro.config.mjs               # Astro 配置
├── package.json
└── AGENTS.md                      # 面向 AI 助手与协作者的维护规范
```

---

## 上线前待完善清单

开发时 `materials/` 目录为空，因此部分个人信息暂以「待填写」占位符显示，不会虚构任何经历、成员或链接。上线前请检查并补充：

1. **个人信息**：编辑 `src/content/profile/zh.md` 与 `src/content/profile/en.md`，补充中文姓名、学院/研究院、教育与工作经历、荣誉资助，以及简介正文。
2. **个人照片**：将照片放到 `public/images/profile/pi.jpg`，并在 `profile/zh.md`、`profile/en.md` 和 `src/content/team/pi.md` 中填写 `photo: "/images/profile/pi.jpg"`。
3. **联系方式**：编辑 `src/content/settings/contact.md`，补充公开邮箱、通讯地址、Google Scholar、学校主页等链接。
4. **研究方向与示意图**：核对 `src/content/research/zh/` 与 `en/` 下的三篇文档；如有示意图，放入 `public/images/research/` 并填写 `image` 字段。
5. **论文核实**：当前 `src/content/publications/` 中的 14 篇论文来自 ORCID（`0000-0002-7544-4293`）与 Crossref 公开元数据，请逐篇核对共同第一作者、通讯作者标注（`contributions`）及代表作置顶（`featured: true`）。
6. **招生信息**：编辑 `src/content/join/zh.md` 与 `en.md`，补充招生专业、待遇与具体要求。

---

## 日常内容更新方式（无需修改网页代码）

### 1. 新增论文

在 `src/content/publications/` 下新建一个 `.md` 文件（例如 `2027-nature-xxx.md`）：

```markdown
---
title: "Paper title with *italic species name*"
authors: "Zhipeng Wang, Coauthor A, Coauthor B"
year: 2027
date: 2027-03-15
venue: "Nature"
volume: "600"
issue: "1"
pages: "100-110"
doi: "10.1038/xxxxxx"
type: journal                  # journal / chapter / preprint / conference / patent
featured: true                 # 设为 true 将置顶在代表作区域及首页
contributions: [corresponding] # 可多选：first / co-first / corresponding / co-corresponding
pdf: ""                        # 例如 /papers/2027-xxx.pdf 或外部链接
code: ""                       # GitHub 仓库链接
figure: ""                     # 示意图，例如 /images/publications/2027-xxx.png
summary_zh: ""                 # 可选：一句话中文简介
summary_en: ""                 # 可选：一句话英文简介
---
```

> 提示：作者列表中匹配 `src/config/site.ts` 中 `selfNames` 的姓名会自动加粗；如需调整代表作在首页显示的数量，也可在 `src/config/site.ts` 中修改。

### 2. 新增团队成员

复制 `src/content/team/_template.md`，去掉文件名前的下划线（例如 `2027-zhang-san.md`），按注释填写中英文姓名、角色（`pi` / `postdoc` / `phd` / `master` / `undergrad` / `staff` / `alumni`）、研究兴趣和照片路径即可。学生毕业后只需将 `role` 改为 `alumni` 并补充 `graduated` 与 `destination_zh/en`。

### 3. 新增新闻动态

复制 `src/content/news/_template.md` 到 `src/content/news/zh/` 和 `src/content/news/en/`，使用**相同文件名**（例如 `2027-05-grant.md`），系统会自动建立中英文页面切换关联。若暂不发布，可将 `draft: true`。

### 4. 修改研究方向或招生信息

直接编辑 `src/content/research/zh/`（及 `en/`）或 `src/content/join/zh.md`（及 `en.md`）中的 Markdown 文本即可。

---

## 本地开发与预览

环境要求：**Node.js >= 22.12.0**（推荐 Node 22 LTS 或 Node 24 LTS）。

```bash
# 1. 安装依赖（首次拉取代码后执行）
npm install

# 2. 启动本地开发服务器（支持热更新，默认仅监听 127.0.0.1）
npm run dev
# 访问 http://127.0.0.1:4321

# 3. 完整检查（TypeScript 与内容字段校验 + 静态构建 + 站内链接检查）
npm run verify

# 4. 预览构建后的生产版本
npm run preview
# 访问 http://127.0.0.1:4321
```

---

## 部署到 GitHub Pages

本项目已配置 `.github/workflows/deploy.yml`，**不会在未经确认的情况下自动发布**。当您核对完内容、准备上线时，按以下步骤操作即可：

1. 在 GitHub 上新建一个公开仓库（例如 `<用户名>.github.io` 作为主站，或 `lab-website` 作为项目站）。
2. 在本地将项目推送到该仓库的 `main` 分支：
   ```bash
   git init
   git branch -M main
   git add .
   git commit -m "Initial commit: academic lab website"
   git remote add origin https://github.com/<你的用户名>/<仓库名>.git
   git push -u origin main
   ```
3. 打开 GitHub 仓库页面，进入 **Settings → Pages → Build and deployment**，将 **Source** 改为 **GitHub Actions**。
4. 之后每次向 `main` 分支推送提交，GitHub Actions 会自动执行类型检查、构建、站内链接检查并发布到 GitHub Pages（工作流会自动适配 `<用户名>.github.io` 根路径或 `<用户名>.github.io/<仓库名>/` 子路径）。
5. 如需绑定自定义域名（例如 `https://wanglab.cpu.edu.cn`），在 **Settings → Pages → Custom domain** 中填写并完成 DNS 解析即可，无需修改站点代码。
