#!/usr/bin/env node
/**
 * 构建后检查站内链接（无第三方依赖）：
 * 扫描 dist/ 下所有 HTML 的 href/src，确认站内链接指向的文件都存在、页内锚点存在。
 * 用法：npm run build && npm run check:links
 */
import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';

const DIST = path.resolve('dist');
const BASE = (process.env.BASE_PATH || '/').replace(/\/?$/, '/');

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (e.name.endsWith('.html')) out.push(p);
  }
  return out;
}

async function exists(p) {
  try {
    await stat(p);
    return true;
  } catch {
    return false;
  }
}

/** 将 URL 路径解析为 dist 内文件，并确保不越出 dist 目录 */
function toFile(urlPath) {
  let rel = decodeURIComponent(urlPath);
  if (!rel.startsWith(BASE)) return null;
  rel = rel.slice(BASE.length);
  if (rel === '' || rel.endsWith('/')) rel += 'index.html';
  const resolved = path.resolve(DIST, rel);
  if (resolved !== DIST && !resolved.startsWith(DIST + path.sep)) return null;
  return resolved;
}

const files = await walk(DIST);
const idCache = new Map();
async function ids(file) {
  if (!idCache.has(file)) {
    const html = await readFile(file, 'utf8');
    idCache.set(file, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  }
  return idCache.get(file);
}

let broken = 0;
let checked = 0;
for (const file of files) {
  const html = await readFile(file, 'utf8');
  const pageUrl = '/' + path.relative(DIST, file).split(path.sep).join('/');
  for (const m of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const raw = m[1].replace(/&amp;/g, '&');
    if (/^(https?:|mailto:|tel:|data:)/.test(raw)) continue;
    checked++;
    const url = new URL(raw, 'http://x' + BASE + pageUrl.slice(1));
    const target = url.pathname === new URL('http://x' + BASE + pageUrl.slice(1)).pathname && raw.startsWith('#') ? file : toFile(url.pathname);
    if (!target || !(await exists(target))) {
      broken++;
      console.error(`✗ ${path.relative(DIST, file)} → ${raw}`);
      continue;
    }
    if (url.hash && target.endsWith('.html')) {
      const id = decodeURIComponent(url.hash.slice(1));
      if (!(await ids(target)).has(id)) {
        broken++;
        console.error(`✗ ${path.relative(DIST, file)} → ${raw}（锚点不存在）`);
      }
    }
  }
}

console.log(`检查了 ${files.length} 个页面中的 ${checked} 个站内链接，发现 ${broken} 个失效链接。`);
process.exit(broken ? 1 : 0);
