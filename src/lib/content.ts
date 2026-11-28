/**
 * 内容读取工具函数。页面通过这些函数读取 Markdown 内容，无需关心文件位置。
 */
import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/utils';
import { splitId } from '../i18n/utils';

export async function getProfile(lang: Lang) {
  const entry = await getEntry('profile', lang);
  if (!entry) throw new Error(`缺少个人信息文件 src/content/profile/${lang}.md`);
  return entry;
}

export async function getContact() {
  const entry = await getEntry('settings', 'contact');
  if (!entry) throw new Error('缺少联系方式文件 src/content/settings/contact.md');
  return entry.data;
}

export async function getResearch(lang: Lang) {
  const all = await getCollection('research', (e) => splitId(e.id).lang === lang);
  return all.sort((a, b) => a.data.order - b.data.order);
}

export type Publication = CollectionEntry<'publications'>;

export async function getPublications() {
  const all = await getCollection('publications');
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export function groupByYear(pubs: Publication[]) {
  const map = new Map<number, Publication[]>();
  for (const p of pubs) {
    const list = map.get(p.data.year) ?? [];
    list.push(p);
    map.set(p.data.year, list);
  }
  return [...map.entries()].sort((a, b) => b[0] - a[0]);
}

export async function getNews(lang: Lang) {
  const all = await getCollection(
    'news',
    (e) => splitId(e.id).lang === lang && !e.data.draft,
  );
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export async function getTeam() {
  const all = await getCollection('team');
  return all.sort((a, b) => a.data.order - b.data.order);
}

export async function getJoin(lang: Lang) {
  const entry = await getEntry('join', lang);
  if (!entry) throw new Error(`缺少招生信息文件 src/content/join/${lang}.md`);
  return entry;
}

export async function getPageIntro(section: 'research' | 'publications' | 'team' | 'news') {
  const entry = await getEntry('pageIntros', `${section}/_intro`);
  return entry?.data.intro ?? '';
}
