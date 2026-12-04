/**
 * 自动生成 sitemap.xml（英文单语版本），无需第三方插件。
 * 新增或删除新闻等内容后会在构建时自动更新；不虚构 lastmod。
 */
import type { APIRoute } from 'astro';
import { getNews } from '../lib/content';
import { escapeHtml } from '../lib/text';
import { localePath, splitId } from '../i18n/utils';

const staticPaths = ['', 'research/', 'publications/', 'team/', 'news/', 'join/', 'contact/'];

export const GET: APIRoute = async ({ site }) => {
  if (!site) throw new Error('请在 astro.config.mjs 中设置 site（或环境变量 SITE_URL）');
  const abs = (p: string) => new URL(p, site).href;

  const news = await getNews('en');
  const urls = [
    ...new Set([
      ...staticPaths.map((p) => abs(localePath('en', p))),
      ...news.map((n) => abs(localePath('en', `news/${splitId(n.id).slug}/`))),
    ]),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((loc) => `  <url>\n    <loc>${escapeHtml(loc)}</loc>\n  </url>`).join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
