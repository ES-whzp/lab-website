import { ui, defaultLang, type Lang, type UIKey } from './ui';

export { type Lang, defaultLang };
export const locales: Lang[] = ['en'];

export function t(lang: Lang, key: UIKey): string {
  return ui[lang][key] ?? ui[defaultLang][key];
}

/** 站点 base 路径（GitHub Pages 项目仓库时为 /仓库名/），始终以 / 结尾 */
const BASE = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

/**
 * 生成站内链接。path 为页面路径，如 'research/'。
 * 纯英文单语站点直接挂载在根路径 / 下。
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

/** getStaticPaths 使用的语言参数：默认英文 locale 为 undefined（根路径） */
export function localeParams() {
  return locales.map((lang) => ({
    params: { locale: lang === defaultLang ? undefined : lang },
    props: { lang },
  }));
}

export function formatDate(date: Date, _lang?: Lang): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'Asia/Shanghai',
  }).format(date);
}

/** 内容 id 形如 'en/xxx'，取出语言与 slug */
export function splitId(id: string): { lang: string; slug: string } {
  const [lang, ...rest] = id.split('/');
  return { lang, slug: rest.join('/') };
}
