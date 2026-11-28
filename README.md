# Wang Lab 个人学术主页与课题组官方网站

基于 **Astro + TypeScript + Markdown** 构建的纯静态英文学术网站，托管于 GitHub Pages（自定义域名 `https://wangzhp.com`），无后端服务器、无数据库、无付费 API，仅依赖 Astro 及类型检查工具。

---

## 目录结构

```text
.
├── .github/workflows/deploy.yml   # GitHub Pages 自动构建与发布工作流
├── materials/                     # 原始资料存放处（不会发布到网站）
├── public/                        # 静态资源（WebP 图片、论文 PDF、favicon 等）
│   ├── favicon.svg
│   ├── images/
│   │   ├── profile/               # 首页主图（TheEternalGame.webp）、PI 头像（pi-2.webp）、默认校徽
│   │   └── research/              # 研究方向水墨示意图（direction-1/2/3.webp）
│   └── papers/                    # 论文 PDF（可选，确认版权允许后再放入）
├── scripts/
│   └── check-links.mjs            # 构建后站内链接与锚点完整性检查脚本
├── src/
│   ├── config/site.ts             # 站点级技术配置（作者加粗名、主题色 #063190）
│   ├── content.config.ts          # Markdown 内容集合的字段校验（Schema）
│   ├── content/                   # 【日常维护只需要改这里】所有网站内容（Markdown）
│   │   ├── profile/en.md          # 课题组/PI 基本信息、首页 Research Vision、教育与工作经历
│   │   ├── settings/contact.md    # 联系方式页面导语、邮箱、通讯地址及学术主页链接
│   │   ├── research/              # _intro.md（栏目导语）+ en/（三大研究方向）
│   │   ├── publications/          # _intro.md（栏目导语）+ 每篇论文一个 .md
│   │   ├── team/                  # _intro.md（栏目导语）+ _template.md + 每位成员一个 .md
│   │   ├── news/                  # _intro.md（栏目导语）+ _template.md + en/（新闻条目）
│   │   └── join/en.md             # 招募岗位（positions）、申请方式（apply）与通用要求
│   ├── i18n/                      # 界面固定文案（ui.ts）与路径工具（utils.ts）
│   ├── layouts/BaseLayout.astro   # 全站基础布局（SEO、CSP、JSON-LD）
│   ├── components/                # 通用组件（悬浮液态玻璃顶栏、页脚、论文条目、新闻列表等）
│   ├── pages/                     # 页面路由、sitemap.xml.ts、robots.txt.ts
│   └── styles/global.css          # 全局样式（白底、药大蓝 #063190、液态玻璃导航与按钮）
├── astro.config.mjs               # Astro 配置
├── package.json
└── AGENTS.md                      # 面向 AI 助手与协作者的维护规范
```

---

## 日常内容更新方式（无需修改网页代码）

### 1. 修改各栏目标题下方导语

- **Research**：编辑 `src/content/research/_intro.md` 中的 `intro`
- **Publications**：编辑 `src/content/publications/_intro.md` 中的 `intro`
- **Team**：编辑 `src/content/team/_intro.md` 中的 `intro`
- **News**：编辑 `src/content/news/_intro.md` 中的 `intro`
- **Join Us**（同时同步到首页底部招募横幅）：编辑 `src/content/join/en.md` 中的 `summary`
- **Contact**：编辑 `src/content/settings/contact.md` 中的 `intro`

### 2. 新增论文

在 `src/content/publications/` 下新建一个 `.md` 文件（例如 `2027-nature-xxx.md`）：

```markdown
---
title: "Paper title with *italic species name*"
authors: "Zhipeng Wang*, Coauthor A#, Coauthor B#"
year: 2027
date: 2027-03-15
venue: "Nature"
volume: "600"
issue: "1"
pages: "100-110"
doi: "10.1038/xxxxxx"
type: journal                  # journal / chapter / preprint / conference / patent
featured: true                 # 设为 true 将置顶在 Selected Publications 区域
contributions: [corresponding] # 可多选：first / co-first / corresponding / co-corresponding
pdf: ""                        # 例如 /papers/2027-xxx.pdf 或外部链接
code: ""                       # GitHub 仓库链接
figure: ""                     # 示意图，例如 /images/publications/2027-xxx.webp
summary_en: ""                 # 可选：一句话英文简介
---
```

> 提示：作者姓名末尾的 `#`（共同一作）和 `*`（通讯作者）会自动渲染为上标，匹配 `src/config/site.ts` 中 `selfNames` 的姓名会自动加粗。

### 3. 新增团队成员

复制 `src/content/team/_template.md`，去掉文件名前的下划线（例如 `2027-san-zhang.md`），填写英文姓名、角色（`pi` / `postdoc` / `phd` / `master` / `undergrad` / `staff` / `alumni`）、职称、研究兴趣与照片路径即可。

- **空分组自动隐藏**：人数为 0 的角色分组（如 `Postdoctoral Fellows`、`Alumni`）不会显示在页面上，新增该角色成员文件后自动显示。
- **毕业成员**：将 `role` 改为 `alumni` 并填写 `graduated` 与 `destination_en`。

### 4. 新增新闻动态

复制 `src/content/news/_template.md` 到 `src/content/news/en/` 并重命名（例如 `2027-05-grant.md`）。若暂不发布，可将 `draft: true`。

### 5. 更新图片资源

为保证国内与海外加载速度，建议将新图片压缩为 **WebP**（首页横图宽度 ~1200px、研究示意图宽度 ~1200px、成员头像 ~480×640px `3:4` 竖图）后放入 `public/images/profile/` 或 `public/images/research/`。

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

本项目已配置 `.github/workflows/deploy.yml`，**未经确认不得自动向公网推送**。准备发布时执行：

```bash
git add -A
git commit -m "Update website content"
git push
```

推送到 `main` 分支后，GitHub Actions 会自动执行 `npm run check`、`npm run build`、`npm run check:links` 并发布至 `https://wangzhp.com/`。
