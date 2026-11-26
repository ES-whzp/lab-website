/**
 * 自动生成 sitemap.xml（含中英文 hreflang 对应关系），无需第三方插件。
 * 新增新闻等内容后会自动更新。
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { localePath, locales, splitId } from '../i18n/utils';

const staticPaths = ['', 'research/', 'publications/', 'team/', 'news/', 'join/', 'contact/'];

export const GET: APIRoute = async ({ site }) => {
  if (!site) throw new Error('请在 astro.config.mjs 中设置 site（或环境变量 SITE_URL）');
  const abs = (p: string) => new URL(p, site).href;

  const entries: { loc: string; alts: Record<string, string> }[] = [];
  for (const p of staticPaths) {
    const alts = Object.fromEntries(locales.map((l) => [l, abs(localePath(l, p))]));
    for (const l of locales) entries.push({ loc: alts[l], alts });
  }

  const news = await getCollection('news', (e) => !e.data.draft);
  const bySlug = new Map<string, string[]>();
  for (const n of news) {
    const { lang, slug } = splitId(n.id);
    bySlug.set(slug, [...(bySlug.get(slug) ?? []), lang]);
  }
  for (const [slug, langs] of bySlug) {
    const alts = Object.fromEntries(
      langs.map((l) => [l, abs(localePath(l as 'zh' | 'en', `news/${slug}/`))]),
    );
    for (const l of langs) entries.push({ loc: alts[l], alts: langs.length > 1 ? alts : {} });
  }

  const hreflang = (l: string) => (l === 'zh' ? 'zh-CN' : l);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries
  .map(
    (e) => `  <url>
    <loc>${e.loc}</loc>
${Object.entries(e.alts)
  .map(([l, href]) => `    <xhtml:link rel="alternate" hreflang="${hreflang(l)}" href="${href}"/>`)
  .join('\n')}
  </url>`,
  )
  .join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
