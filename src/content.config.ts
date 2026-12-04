/**
 * 内容集合（Content Collections）定义。
 * 所有网站内容都以 Markdown 文件存放在 src/content/ 下，这里只定义字段格式（schema）。
 * 字段填写错误时，构建会报错并提示具体文件，以保证内容质量。
 * 以下划线开头的文件（如 _template.md）为模板，不会被加载。
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const md = (base: string) => glob({ pattern: '**/[^_]*.md', base: `./src/content/${base}` });

/** 链接字段：允许留空、站内绝对路径（/xxx）或 http(s) 外链 */
const link = z
  .string()
  .default('')
  .refine((v) => v === '' || v.startsWith('/') || /^https?:\/\//.test(v), {
    message: '链接必须为空、以 / 开头的站内路径或 http(s):// 外链',
  });

const profile = defineCollection({
  loader: md('profile'),
  schema: z.object({
    name: z.string().default(''),
    nameEn: z.string(),
    labName: z.string(),
    title: z.string(),
    affiliation: z.string(),
    photo: link,
    photoCaption: z.string().default(''),
    tagline: z.string().default(''),
    seoTitle: z.string().default(''),
    seoDescription: z.string(),
    vision: z.string().default(''),
    education: z
      .array(z.object({ period: z.string(), degree: z.string(), org: z.string() }))
      .default([]),
    experience: z
      .array(z.object({ period: z.string(), role: z.string(), org: z.string() }))
      .default([]),
    honors: z.array(z.string()).default([]),
  }),
});

const settings = defineCollection({
  loader: md('settings'),
  schema: z.object({
    intro: z.string().default(''),
    email: z.string().default(''),
    researchGate: link,
    github: link,
    pubmed: link,
    institutionPage: link,
    address_zh: z.string().default(''),
    address_en: z.string().default(''),
    showWhenEmpty: z.array(z.string()).default([]),
  }),
});

const research = defineCollection({
  loader: md('research'),
  schema: z.object({
    title: z.string(),
    order: z.number(),
    summary: z.string().default(''),
    image: link,
    imageAlt: z.string().default(''),
    caption: z.string().default(''),
    keywords: z.array(z.string()).default([]),
  }),
});

const publications = defineCollection({
  loader: md('publications'),
  schema: z.object({
    title: z.string(),
    authors: z.string(),
    year: z.number().int(),
    date: z.coerce.date(),
    venue: z.string(),
    volume: z.string().optional(),
    issue: z.string().optional(),
    pages: z.string().optional(),
    doi: z.string().default(''),
    type: z.enum(['journal', 'chapter', 'preprint', 'conference', 'patent']).default('journal'),
    featured: z.boolean().default(false),
    featuredOrder: z.number().optional(),
    contributions: z
      .array(z.enum(['first', 'co-first', 'corresponding', 'co-corresponding']))
      .default([]),
    pdf: link,
    code: link,
    figure: link,
    summary_zh: z.string().default(''),
    summary_en: z.string().default(''),
  }),
});

const team = defineCollection({
  loader: md('team'),
  schema: z.object({
    name_zh: z.string().default(''),
    name_en: z.string(),
    role: z.enum(['pi', 'postdoc', 'phd', 'master', 'undergrad', 'staff', 'alumni']),
    title_zh: z.string().default(''),
    title_en: z.string().default(''),
    photo: link,
    email: z.string().default(''),
    interests_zh: z.string().default(''),
    interests_en: z.string().default(''),
    joined: z.coerce.string().default(''),
    graduated: z.coerce.string().default(''),
    destination_zh: z.string().default(''),
    destination_en: z.string().default(''),
    order: z.number().default(100),
  }),
});

const news = defineCollection({
  loader: md('news'),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    category: z.enum(['publication', 'research', 'exchange', 'team']),
    summary: z.string().default(''),
    seoDescription: z.string().default(''),
    link: link,
    image: link,
    draft: z.boolean().default(false),
  }),
});

const join = defineCollection({
  loader: md('join'),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    positions: z.array(z.object({ name: z.string(), detail: z.string() })).default([]),
    apply: z
      .object({
        email: z.string().default(''),
        subject: z.string().default(''),
        note: z.string().default(''),
      })
      .optional(),
  }),
});

const pageIntros = defineCollection({
  loader: glob({ pattern: '*/_intro.md', base: './src/content' }),
  schema: z.object({
    intro: z.string().default(''),
  }),
});

export const collections = { profile, settings, research, publications, team, news, join, pageIntros };
