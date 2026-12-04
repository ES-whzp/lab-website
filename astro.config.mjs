import { defineConfig } from 'astro/config';

/**
 * 部署地址配置：
 * - GitHub Actions 会自动注入 SITE_URL 与 BASE_PATH（见 .github/workflows/deploy.yml）。
 * - 本地构建默认使用正式规范域名 https://www.wangzhp.com 与根路径 /，确保本地产物中的 sitemap.xml、robots.txt 与 canonical 一致。
 */
const site = process.env.SITE_URL || 'https://www.wangzhp.com';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  build: {
    format: 'directory',
    // 样式输出为外部文件，配合严格的 Content-Security-Policy（不允许内联样式）
    inlineStylesheets: 'never',
  },
  // 静态站点，不需要服务器
  output: 'static',
  devToolbar: { enabled: false },
});
