import { ui, defaultLang, type Lang, type UIKey } from './ui';

export { type Lang, defaultLang };
export const locales: Lang[] = ['zh', 'en'];

export function t(lang: Lang, key: UIKey): string {
  return ui[lang][key] ?? ui[defaultLang][key];
}

/** 站点 base 路径（GitHub Pages 项目仓库时为 /仓库名/），始终以 / 结尾 */
const BASE = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

/**
 * 生成站内链接。path 为不含语言前缀的路径，如 'research/'。
 * 中文为默认语言（无前缀），英文使用 /en/ 前缀。
 */
export function localePath(lang: Lang, path = ''): string {
  const clean = path.replace(/^\/+/, '');
  const prefix = lang === defaultLang ? '' : `${lang}/`;
  return `${BASE}${prefix}${clean}`;
}

/** 将内容中的站内资源路径（/images/...）加上 base；外链原样返回 */
export function asset(path: string): string {
  if (!path) return '';
  if (/^https?:\/\//.test(path)) return path;
  return `${BASE}${path.replace(/^\/+/, '')}`;
}

/** getStaticPaths 使用的语言参数：中文 locale 为 undefined（根路径），英文为 'en' */
export function localeParams() {
  return locales.map((lang) => ({
    params: { locale: lang === defaultLang ? undefined : lang },
    props: { lang },
  }));
}

export function otherLang(lang: Lang): Lang {
  return lang === 'zh' ? 'en' : 'zh';
}

export function formatDate(date: Date, lang: Lang): string {
  return new Intl.DateTimeFormat(lang === 'zh' ? 'zh-CN' : 'en-US', {
    year: 'numeric',
    month: lang === 'zh' ? 'long' : 'short',
    day: 'numeric',
    timeZone: 'Asia/Shanghai',
  }).format(date);
}

/** 内容 id 形如 'zh/xxx'，取出语言与 slug */
export function splitId(id: string): { lang: string; slug: string } {
  const [lang, ...rest] = id.split('/');
  return { lang, slug: rest.join('/') };
}
