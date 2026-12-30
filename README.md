# Codeasy AI

中英双语个人技术主页 · A bilingual personal technology website.

Live: https://codeasyai.github.io/

## 技术栈 / Stack

Astro + TypeScript + Tailwind CSS v4 + Markdown content collections. Static pages, no client-side JavaScript framework required. GitHub Actions validates and deploys the built `dist/` directory.

## 本地开发 / Development

Node.js 24 and npm recommended.

```sh
npm ci
npm run dev        # local development server
npm run validate   # Astro type check + production build + route/link checks
npm run preview    # preview dist after building
```

## 维护 / Maintenance

- `src/i18n.ts` — Chinese and English homepage copy, shared links and route helpers.
- `src/components/` — reusable sections, project and article cards, header/footer.
- `src/layouts/SiteLayout.astro` — shared HTML layout, metadata and language links.
- `src/styles/global.css` — original visual design with Tailwind v4 utility composition. Tailwind preflight is intentionally omitted to preserve the existing appearance.
- `src/content/blog/zh/` and `src/content/blog/en/` — Markdown posts.

新增文章只需要创建一个 Markdown 文件。使用相同的 `slug`、不同的 `locale` 创建中英互译版本，首页、文章路由和 RSS 会自动更新。

To publish a new post, create a Markdown file with the following frontmatter. An optional translation shares the same slug and uses the other locale.

```yaml
---
title: Article title
description: A short summary.
locale: en
slug: example-post
date: 2026-12-30
category: ENGINEERING
---
```

Then write the article below the frontmatter. Optional fields: `projectName` and `projectUrl`. A post can be published in one language; its language switch falls back to the other homepage until a translation exists.

## GitHub Pages 部署 / Deployment

**One-time migration step:** Before merging the Astro migration, open repository **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions** (instead of Deploy from a branch). See [Astro deployment docs](https://docs.astro.build/en/guides/deploy/github/).

The workflow checks pull requests and deploys the built website only from `main`. After merging, verify the workflow in the Actions tab. If needed, manually run **Validate and deploy Pages**.

原有主页和博客 URL 保持不变；RSS 为 `/rss.xml` 和 `/en/rss.xml`，站点地图为 `/sitemap-index.xml`（保留 `/sitemap.xml` 兼容入口）。微信公众号信息仍有待补充。
