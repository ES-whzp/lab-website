import { defineConfig } from 'astro/config';

/**
 * 部署地址配置：
 * - GitHub Actions 会自动注入 SITE_URL 与 BASE_PATH（见 .github/workflows/deploy.yml）。
 * - 本地开发默认 http://localhost:4321 与根路径 /。
 * - 若绑定自定义域名（如 https://wanglab.cpu.edu.cn），在仓库 Settings → Pages 中配置后无需改代码。
 */
const site = process.env.SITE_URL || 'http://localhost:4321';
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
