# File Convert Factory

<!-- README-I18N:START -->

**English** | [简体中文](./README.zh.md)

<!-- README-I18N:END -->

A fast, privacy-first online file conversion toolkit that runs entirely in your browser. Convert HEIC images to JPG, PNG, or WebP without uploading anything to a server.

[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Core Concepts](#core-concepts)
- [SEO & Performance](#seo--performance)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [License](#license)

---

## Overview

**File Convert Factory** is a modern, web-based file conversion platform built for global users. Its flagship tool converts Apple's HEIC/HEIF image format — the default on iPhones since iOS 11 — into universally compatible formats like JPG, PNG, and WebP.

Unlike traditional conversion services, File Convert Factory performs all processing **client-side** using WebAssembly. Your files never leave your device, ensuring complete privacy and zero server bandwidth costs for image conversion.

The site is fully internationalized into **12 languages** and optimized for search engines with structured data, dynamic sitemaps, and comprehensive hreflang coverage.

**Live Site:** [https://file-convert-factory.org](https://file-convert-factory.org)

---

## Features

### Image Conversion

- **HEIC to JPG** — Convert HEIC/HEIF images to JPEG with adjustable quality (0–100%)
- **HEIC to PNG** — Lossless conversion to PNG with transparency support
- **HEIC to WebP** — Modern WebP output for smaller file sizes at comparable quality
- **Batch Processing** — Convert multiple files simultaneously with concurrency limiting (max 2 concurrent to prevent browser freeze)
- **Folder Drag & Drop** — Drop entire folders; recursively finds all HEIC files via the File System Access API
- **ZIP Download** — Download all converted files as a single ZIP archive with automatic filename deduplication
- **Format Auto-Detection** — Reads the first 12 bytes of any dropped file to verify it is actually HEIC (guards against renamed JPEG/PNG files)
- **Live Preview** — See converted thumbnails before downloading
- **Retry on Failure** — One-click retry for individual failed conversions

### User Experience

- **Command Palette** — Press `Cmd/Ctrl + K` to instantly search and navigate to any tool
- **Recent Tools** — LocalStorage-based tracking of recently visited tools, shown on the homepage
- **Responsive Design** — Fully adaptive layout from mobile to desktop with a collapsible sidebar
- **Dark Theme** — Sleek dark-mode-first UI powered by HeroUI and Tailwind CSS
- **Smooth Animations** — Page transitions and micro-interactions via Framer Motion

### Content & SEO

- **Multi-language Blog** — MDX-powered blog with frontmatter, reading time estimation, categories, tags, and featured posts
- **RSS Feed** — Per-locale RSS feed at `/[locale]/feed.xml`
- **Structured Data** — JSON-LD for WebSite, Organization, and SoftwareApplication schemas
- **Dynamic Sitemap** — Auto-generated `sitemap.xml` with last-modified dates and hreflang alternates
- **Robots.txt** — Fine-grained crawler rules (including AI bot policies)
- **Hreflang & Canonical URLs** — Full alternate language linking for every page

### Internationalization

Full support for 12 locales:

| Locale    | Language          |
| --------- | ----------------- |
| `en`      | English (default) |
| `zh-Hans` | 简体中文          |
| `zh-Hant` | 繁體中文          |
| `ja`      | 日本語            |
| `de`      | Deutsch           |
| `fr`      | Français          |
| `es`      | Español           |
| `it`      | Italiano          |
| `ko`      | 한국어            |
| `pt`      | Português         |
| `ru`      | Русский           |
| `hi`      | हिन्दी            |

---

## Tech Stack

| Layer       | Technology                                                      | Version | Purpose                                 |
| ----------- | --------------------------------------------------------------- | ------- | --------------------------------------- |
| Framework   | [Next.js](https://nextjs.org/)                                  | 15      | React framework with App Router         |
| Runtime     | [React](https://react.dev/)                                     | 19      | UI library                              |
| Language    | [TypeScript](https://www.typescriptlang.org/)                   | 5.7     | Type-safe development                   |
| Styling     | [Tailwind CSS](https://tailwindcss.com/)                        | 4       | Utility-first CSS                       |
| Components  | [HeroUI](https://heroui.com/)                                   | 3       | React component library                 |
| Animation   | [Framer Motion](https://www.framer.com/motion/)                 | 12      | Page transitions & micro-interactions   |
| Icons       | [Lucide React](https://lucide.dev/)                             | —       | Consistent icon set                     |
| i18n        | [next-intl](https://next-intl-docs.vercel.app/)                 | 4       | Internationalization routing & messages |
| HEIC Decode | [heic-to](https://github.com/catdad-experiments/heic-to)        | 1.4     | Client-side HEIC decoding via WASM      |
| File Drop   | [react-dropzone](https://react-dropzone.js.org/)                | 15      | Drag-and-drop file input                |
| ZIP         | [JSZip](https://stuk.github.io/jszip/)                          | 3.10    | Client-side ZIP generation              |
| Concurrency | [p-limit](https://github.com/sindresorhus/p-limit)              | 7       | Promise concurrency limiting            |
| Blog        | [next-mdx-remote](https://github.com/hashicorp/next-mdx-remote) | 6       | MDX rendering for blog posts            |
| Frontmatter | [gray-matter](https://github.com/jonschlinkert/gray-matter)     | 4       | YAML frontmatter parsing                |
| SEO         | Built-in + custom                                               | —       | JSON-LD, sitemap, robots, hreflang      |
| Deployment  | [OpenNextJS Cloudflare](https://opennext.js.org/cloudflare)     | 1.19    | Next.js adapter for Cloudflare Workers  |
| CLI         | [Wrangler](https://developers.cloudflare.com/workers/wrangler/) | 4       | Cloudflare deployment tooling           |

---

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      Cloudflare Edge                         │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐  │
│  │   Worker    │  │   Assets    │  │   Image Service     │  │
│  │  (OpenNext) │  │  (Static)   │  │  (IMAGES binding)   │  │
│  └─────────────┘  └─────────────┘  └─────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                              │
        ┌─────────────────────┼─────────────────────┐
        ▼                     ▼                     ▼
  ┌─────────────┐      ┌─────────────┐      ┌─────────────┐
  │   Browser   │      │   Browser   │      │   Browser   │
  │   (User 1)  │      │   (User 2)  │      │   (User N)  │
  └─────────────┘      └─────────────┘      └─────────────┘
        │
        ▼
  ┌─────────────────────────────────────────────────────────┐
  │              Client-Side Conversion Engine               │
  │  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌───────────┐  │
  │  │heic-to  │  │p-limit  │  │ JSZip   │  │File Reader│  │
  │  │(WASM)   │  │(async)  │  │(ZIP)    │  │(12-byte)  │  │
  │  └─────────┘  └─────────┘  └─────────┘  └───────────┘  │
  └─────────────────────────────────────────────────────────┘
```

### Key Architectural Decisions

1. **Client-Side Conversion** — All image processing happens in the browser via `heic-to`'s WASM decoder. No server-side image processing, no file uploads, zero privacy risk.

2. **Edge Deployment** — The application runs on Cloudflare Workers at the edge, minimizing latency for static HTML and API routes worldwide.

3. **Static Generation + Edge Runtime** — Pages are statically generated at build time where possible. Dynamic routes (sitemap, robots, JSON-LD) use `getCloudflareContext()` to read environment variables at the edge.

4. **Centralized Tool Config** — All tool metadata (names, descriptions, routes, colors, FAQ keys) lives in `src/config/tools.ts`, consumed by the sidebar, command palette, homepage sections, and SEO generators.

---

## Project Structure

```
.
├── public/                     # Static assets
│   ├── _headers                # Cloudflare security headers
│   ├── favicon.svg
│   └── blog/                   # Blog images
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── [locale]/           # i18n-routed pages
│   │   │   ├── (legal)/        # Group: legal pages
│   │   │   │   ├── privacy/page.tsx
│   │   │   │   └── terms/page.tsx
│   │   │   ├── tools/          # Tool pages
│   │   │   │   └── (image-convert)/
│   │   │   │       ├── heic-to-jpg/page.tsx
│   │   │   │       ├── heic-to-png/page.tsx
│   │   │   │       └── heic-to-webp/page.tsx
│   │   │   ├── blog/           # Blog listing & articles
│   │   │   │   ├── page.tsx
│   │   │   │   └── [slug]/page.tsx
│   │   │   ├── feed.xml/route.ts   # RSS feed
│   │   │   ├── page.tsx        # Homepage
│   │   │   ├── layout.tsx      # Locale layout (root shell)
│   │   │   ├── not-found.tsx
│   │   │   └── error.tsx
│   │   ├── robots.ts           # Dynamic robots.txt
│   │   ├── sitemap.ts          # Dynamic sitemap.xml
│   │   ├── layout.tsx          # Root layout (pass-through)
│   │   └── globals.css         # Global styles + design tokens
│   ├── components/
│   │   ├── home/               # Homepage sections
│   │   ├── tools/              # Tool-specific components
│   │   │   ├── image-convert/  # Image conversion tool heroes
│   │   │   ├── about.tsx       # Tool about section
│   │   │   ├── faq.tsx         # Tool FAQ section
│   │   │   ├── how-to.tsx      # Tool how-to guide section
│   │   │   ├── tips.tsx        # Tool tips section
│   │   │   ├── tool-button.tsx # Tool action button
│   │   │   └── try-other.tsx   # Related tools recommendation
│   │   ├── blog/               # Blog components
│   │   ├── header.tsx          # Top navigation bar
│   │   ├── footer.tsx          # Site footer
│   │   ├── sidebar.tsx         # Tool navigation sidebar
│   │   ├── mobile-sidebar.tsx  # Responsive mobile drawer
│   │   ├── command-palette.tsx # Global Cmd+K search
│   │   ├── jsonld-script.tsx   # JSON-LD injector
│   │   └── page-transition.tsx # Framer Motion page wrapper
│   ├── config/
│   │   └── tools.ts            # Central tool configuration
│   ├── content/blog/           # MDX blog posts (per locale)
│   ├── hooks/
│   │   ├── use-heic-converter.ts   # Core conversion logic
│   │   └── use-recent-tools.ts     # Recent tools tracking
│   ├── i18n/
│   │   ├── request.ts          # next-intl request config
│   │   └── routing.ts          # Locale routing definition
│   ├── lib/
│   │   ├── heic-utils.ts       # File format detection & DataTransfer helpers
│   │   ├── blog.ts             # Blog data layer (gray-matter + fs)
│   │   ├── animations.ts       # Framer Motion variants
│   │   ├── jsonld.ts           # JSON-LD builder utilities
│   │   ├── jsonld-tools.ts     # Tool-specific structured data
│   │   ├── canonical.ts        # Canonical URL helper
│   │   └── hreflang.ts         # Hreflang alternate links
│   ├── messages/               # i18n message files (12 locales)
│   │   ├── en.json
│   │   ├── zh-Hans.json
│   │   ├── zh-Hant.json
│   │   └── ...
│   └── types/                  # Shared TypeScript types
├── .env.example                # Environment variable template
├── .env.development
├── .env.production
├── next.config.ts              # Next.js config (with next-intl plugin)
├── open-next.config.ts         # OpenNextJS Cloudflare config
├── wrangler.jsonc              # Wrangler deployment config
├── postcss.config.mjs
├── eslint.config.mjs
├── .prettierrc
└── package.json
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 20 or later
- [npm](https://www.npmjs.com/) (comes with Node.js)

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd site-heic2jpg

# Install dependencies
npm install
```

### Development

```bash
# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
# Production build
npm run build
```

### Quality Checks

```bash
# Run the full CI pipeline: format + lint + typecheck
npm run ci
```

Individual checks:

```bash
npm run format      # Prettier formatting
npm run lint        # ESLint
npm run typecheck   # TypeScript strict check
```

---

## Environment Variables

Copy `.env.example` to `.env.local` and fill in your values:

| Variable                      | Required | Description                                                  |
| ----------------------------- | -------- | ------------------------------------------------------------ |
| `NEXT_PUBLIC_SITE_URL`        | Yes      | Canonical site URL (e.g. `https://file-convert-factory.org`) |
| `NEXT_PUBLIC_APP_FULL_NAME`   | Yes      | Full application name shown in metadata                      |
| `NEXT_PUBLIC_APP_SHORT_NAME`  | Yes      | Short name for UI labels                                     |
| `NEXT_PUBLIC_APP_VERSION`     | Yes      | Application version string                                   |
| `NEXT_PUBLIC_APP_DESCRIPTION` | Yes      | Default meta description                                     |
| `GA4_ID`                      | No       | Google Analytics 4 measurement ID (e.g. `G-XXXXXXXXXX`)      |

These variables are also declared in `wrangler.jsonc` under the `vars` field for Cloudflare deployment.

---

## Core Concepts

### Client-Side HEIC Conversion

The conversion pipeline works entirely in the browser:

1. **File Validation** — `detectRealFormat()` reads the first 12 bytes to verify the file is genuinely HEIC/HEIF (not a renamed JPEG/PNG).
2. **Decoding** — `heic-to` uses a WebAssembly build of `libheif` to decode the HEIC container and extract the HEVC-encoded image.
3. **Encoding** — The decoded bitmap is re-encoded to the target format (JPEG/PNG/WebP) using the browser's Canvas API.
4. **Download** — The resulting `Blob` is converted to an object URL for immediate download or bundled into a ZIP.

No data is ever sent to a remote server.

### Tool Configuration System

All tools are defined in `src/config/tools.ts` via the `TOOL_CATEGORIES` array. Adding a new tool requires only extending this config:

```typescript
{
  id: "heic-to-jpg",
  nameKey: "tools.heicToJpg",
  descKey: "tools.heicToJpgDesc",
  href: "/tools/heic-to-jpg",
  keywords: "convert heic jpg jpeg image photo picture",
  color: "amber",
  popular: true,
  icon: "Image",
  faqKey: "heicToJpg",
  relatedToolIds: ["heic-to-png", "heic-to-webp"],
}
```

This single source of truth drives the sidebar, command palette, homepage sections, and JSON-LD structured data.

### Blog System

Blog posts are authored in MDX with YAML frontmatter:

```mdx
---
title: "What Is HEIC?"
description: "A technical deep dive into HEIC file signatures."
date: "2026-05-22"
category: "deep-dives"
tags: ["heic", "image-formats"]
featured: true
author:
  name: "koboshi"
  title: "Co-founder"
---
```

Posts live in `src/content/blog/[locale]/`. If a locale lacks a translation, the system falls back to English.

---

## SEO & Performance

### Structured Data

Every page injects relevant JSON-LD via `JsonLdScript`:

- **Homepage** — `WebSite` + `Organization`
- **Tool Pages** — `SoftwareApplication` with aggregate rating, operating system, and feature list
- **Blog Posts** — `BlogPosting` with author, date, and publisher

### Sitemap

`src/app/sitemap.ts` generates a multi-locale sitemap at build time:

- Static routes with per-locale URLs
- Blog post routes discovered from `src/content/blog/en/`
- `lastModified` derived from actual file mtime
- `hreflang` alternate links for every entry

### Caching & Headers

`public/_headers` configures Cloudflare static asset caching:

```
/_next/static/*
  Cache-Control: public,max-age=31536000,immutable
```

Security headers include HSTS, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, and Permissions-Policy.

### Core Web Vitals

- Server-side rendered (SSR) pages for fast First Contentful Paint
- Font subsetting via `next/font/google`
- Static generation for all locale pages
- Image optimization via Cloudflare Images binding

---

## Deployment

The project is deployed to **Cloudflare Workers** using OpenNextJS.

### Prerequisites

- A [Cloudflare](https://dash.cloudflare.com/) account
- [Wrangler](https://developers.cloudflare.com/workers/wrangler/) CLI authenticated (`npx wrangler login`)

### Deploy

```bash
# Build and deploy to production
npm run deploy
```

This runs:

1. `opennextjs-cloudflare build` — Builds the Next.js app and wraps it for Cloudflare
2. `opennextjs-cloudflare deploy` — Deploys the worker using Wrangler

### Preview

```bash
# Build and preview locally
npm run preview
```

### Cloudflare Type Generation

After updating `wrangler.jsonc` bindings or vars, regenerate TypeScript types:

```bash
npm run cf-typegen
```

> **Note:** Do not manually edit `cloudflare-env.d.ts`. It is auto-generated by the command above.

---

## Contributing

We welcome contributions. Please follow the existing code style and conventions.

### Code Style

- **Formatter:** Prettier (configured in `.prettierrc`)
- **Linter:** ESLint with Next.js recommended rules + TypeScript
- **Line endings:** LF (`endOfLine: "lf"`)
- **Semicolons:** None
- **Quotes:** Double quotes

### Git Hooks

Husky pre-commit hooks are configured via `lint-staged`:

- All `.{js,ts,tsx,jsx,vue}` files — Prettier write
- All `.{json,md,yaml,yml,css,scss,less,html}` files — Prettier write

### CI Pipeline

Before opening a pull request, ensure all checks pass:

```bash
npm run ci
```

This runs formatting, linting, and TypeScript type checking in sequence.

### Adding a New Tool

1. Add the tool definition to `src/config/tools.ts`
2. Add translation keys to all `src/messages/*.json` files
3. Create the page at `src/app/[locale]/tools/(group)/tool-id/page.tsx`
4. Create the hero component at `src/components/tools/(group)/tool-id/hero.tsx`
5. Add the route to `ROUTE_SOURCE_MAP` in `src/app/sitemap.ts`
6. Add structured data support in `src/lib/jsonld-tools.ts`

---

## License

[MIT](./LICENSE)
