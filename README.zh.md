# File Convert Factory

<!-- README-I18N:START -->

[English](./README.md) | **简体中文**

<!-- README-I18N:END -->

一款快速、隐私优先的在线文件转换工具集，完全在你的浏览器中运行。无需上传到任何服务器，即可将 HEIC 图片转换为 JPG、PNG 或 WebP 格式。

[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)

---

## 目录

- [项目概述](#项目概述)
- [功能特性](#功能特性)
- [技术栈](#技术栈)
- [架构设计](#架构设计)
- [项目结构](#项目结构)
- [快速开始](#快速开始)
- [环境变量](#环境变量)
- [核心概念](#核心概念)
- [SEO 与性能](#seo-与性能)
- [部署指南](#部署指南)
- [贡献指南](#贡献指南)
- [许可证](#许可证)

---

## 项目概述

**File Convert Factory** 是一款面向全球用户的现代化在线文件转换平台。其核心功能是将 Apple 的 HEIC/HEIF 图片格式（自 iOS 11 起成为 iPhone 默认格式）转换为 universally compatible 的格式，如 JPG、PNG 和 WebP。

与传统转换服务不同，File Convert Factory 使用 WebAssembly 在客户端完成所有处理。你的文件永远不会离开设备，确保完全隐私，同时零服务器带宽成本。

该网站完整支持 **12 种语言** 的国际化，并通过结构化数据、动态站点地图和全面的 hreflang 覆盖进行了搜索引擎优化。

**在线站点：** [https://file-convert-factory.org](https://file-convert-factory.org)

---

## 功能特性

### 图片转换

- **HEIC 转 JPG** — 将 HEIC/HEIF 图片转换为 JPEG，支持可调节质量（0–100%）
- **HEIC 转 PNG** — 无损转换为 PNG，支持透明通道
- **HEIC 转 WebP** — 输出现代 WebP 格式，在同等质量下文件更小
- **批量处理** — 同时转换多个文件，通过并发限制防止浏览器卡顿（最多 2 个并发）
- **文件夹拖拽** — 直接拖放整个文件夹，通过 File System Access API 递归查找所有 HEIC 文件
- **ZIP 打包下载** — 将所有转换后的文件打包为一个 ZIP 压缩包，自动处理文件名冲突
- **格式自动检测** — 读取拖放文件的前 12 个字节，验证其是否真正为 HEIC 格式（防止重命名的 JPEG/PNG 文件混入）
- **实时预览** — 下载前可查看转换后的缩略图
- **失败重试** — 单个文件转换失败时可一键重试

### 用户体验

- **命令面板** — 按 `Cmd/Ctrl + K` 瞬间搜索并导航到任意工具
- **最近使用** — 基于 LocalStorage 记录最近访问的工具，在首页展示
- **响应式设计** — 从移动端到桌面端完全自适应，配备可折叠侧边栏
- **深色主题** — 由 HeroUI 和 Tailwind CSS 打造的深色优先 UI
- **流畅动画** — 通过 Framer Motion 实现页面过渡和微交互动效

### 内容与 SEO

- **多语言博客** — 基于 MDX 的博客系统，支持 YAML 前置元数据、阅读时间估算、分类、标签和精选文章
- **RSS 订阅** — 每个语言区域均提供 RSS 订阅源，位于 `/{locale}/feed.xml`
- **结构化数据** — 为 WebSite、Organization 和 SoftwareApplication 提供 JSON-LD 支持
- **动态站点地图** — 自动生成 `sitemap.xml`，包含最后修改日期和 hreflang 多语言链接
- **Robots.txt** — 精细的爬虫规则（包括 AI 机器人策略）
- **Hreflang 与 Canonical URL** — 每个页面均提供完整的替代语言链接

### 国际化

完整支持 12 个语言区域：

| 区域代码  | 语言            |
| --------- | --------------- |
| `en`      | English（默认） |
| `zh-Hans` | 简体中文        |
| `zh-Hant` | 繁體中文        |
| `ja`      | 日本語          |
| `de`      | Deutsch         |
| `fr`      | Français        |
| `es`      | Español         |
| `it`      | Italiano        |
| `ko`      | 한국어          |
| `pt`      | Português       |
| `ru`      | Русский         |
| `hi`      | हिन्दी          |

---

## 技术栈

| 层级       | 技术                                                            | 版本 | 用途                                 |
| ---------- | --------------------------------------------------------------- | ---- | ------------------------------------ |
| 框架       | [Next.js](https://nextjs.org/)                                  | 15   | React 框架，使用 App Router          |
| 运行时     | [React](https://react.dev/)                                     | 19   | UI 库                                |
| 语言       | [TypeScript](https://www.typescriptlang.org/)                   | 5.7  | 类型安全开发                         |
| 样式       | [Tailwind CSS](https://tailwindcss.com/)                        | 4    | Utility-first CSS                    |
| 组件库     | [HeroUI](https://heroui.com/)                                   | 3    | React 组件库                         |
| 动画       | [Framer Motion](https://www.framer.com/motion/)                 | 12   | 页面过渡与微交互                     |
| 图标       | [Lucide React](https://lucide.dev/)                             | —    | 统一图标集                           |
| 国际化     | [next-intl](https://next-intl-docs.vercel.app/)                 | 4    | 国际化路由与消息                     |
| HEIC 解码  | [heic-to](https://github.com/catdad-experiments/heic-to)        | 1.4  | 基于 WASM 的客户端 HEIC 解码         |
| 文件拖拽   | [react-dropzone](https://react-dropzone.js.org/)                | 15   | 拖拽文件输入                         |
| ZIP 压缩   | [JSZip](https://stuk.github.io/jszip/)                          | 3.10 | 客户端 ZIP 生成                      |
| 并发控制   | [p-limit](https://github.com/sindresorhus/p-limit)              | 7    | Promise 并发限制                     |
| 博客       | [next-mdx-remote](https://github.com/hashicorp/next-mdx-remote) | 6    | 博客文章的 MDX 渲染                  |
| 前置元数据 | [gray-matter](https://github.com/jonschlinkert/gray-matter)     | 4    | YAML 前置元数据解析                  |
| SEO        | 内置 + 自定义                                                   | —    | JSON-LD、站点地图、robots、hreflang  |
| 部署       | [OpenNextJS Cloudflare](https://opennext.js.org/cloudflare)     | 1.19 | Next.js 的 Cloudflare Workers 适配器 |
| CLI        | [Wrangler](https://developers.cloudflare.com/workers/wrangler/) | 4    | Cloudflare 部署工具                  |

---

## 架构设计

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

### 关键架构决策

1. **客户端转换** — 所有图片处理均在浏览器内通过 `heic-to` 的 WASM 解码器完成。无需服务端图片处理，无需文件上传，零隐私风险。

2. **边缘部署** — 应用部署在 Cloudflare Workers 边缘节点，最大程度降低静态 HTML 和 API 路由的全球延迟。

3. **静态生成 + Edge Runtime** — 页面尽可能在构建时静态生成。动态路由（站点地图、robots、JSON-LD）使用 `getCloudflareContext()` 在边缘读取环境变量。

4. **中心化工具配置** — 所有工具元数据（名称、描述、路由、颜色、FAQ key）集中在 `src/config/tools.ts` 中，由侧边栏、命令面板、首页区域和 SEO 生成器统一消费。

---

## 项目结构

```
.
├── public/                     # 静态资源
│   ├── _headers                # Cloudflare 安全响应头
│   ├── favicon.svg
│   └── blog/                   # 博客图片
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── [locale]/           # 国际化路由页面
│   │   │   ├── (legal)/        # 路由组：法律页面
│   │   │   │   ├── privacy/page.tsx
│   │   │   │   └── terms/page.tsx
│   │   │   ├── tools/          # 工具页面
│   │   │   │   └── (image-convert)/
│   │   │   │       ├── heic-to-jpg/page.tsx
│   │   │   │       ├── heic-to-png/page.tsx
│   │   │   │       └── heic-to-webp/page.tsx
│   │   │   ├── blog/           # 博客列表与文章
│   │   │   │   ├── page.tsx
│   │   │   │   └── [slug]/page.tsx
│   │   │   ├── feed.xml/route.ts   # RSS 订阅源
│   │   │   ├── page.tsx        # 首页
│   │   │   ├── layout.tsx      # 区域布局（根容器）
│   │   │   ├── not-found.tsx
│   │   │   └── error.tsx
│   │   ├── robots.ts           # 动态 robots.txt
│   │   ├── sitemap.ts          # 动态 sitemap.xml
│   │   ├── layout.tsx          # 根布局（透传）
│   │   └── globals.css         # 全局样式 + 设计令牌
│   ├── components/
│   │   ├── home/               # 首页区块
│   │   ├── tools/              # 工具专属组件
│   │   │   ├── image-convert/  # 图片转换工具 Hero 组件
│   │   │   ├── about.tsx       # 工具关于区块
│   │   │   ├── faq.tsx         # 工具 FAQ 区块
│   │   │   ├── how-to.tsx      # 工具使用指南区块
│   │   │   ├── tips.tsx        # 工具技巧区块
│   │   │   ├── tool-button.tsx # 工具操作按钮
│   │   │   └── try-other.tsx   # 相关工具推荐
│   │   ├── blog/               # 博客组件
│   │   ├── header.tsx          # 顶部导航栏
│   │   ├── footer.tsx          # 站点页脚
│   │   ├── sidebar.tsx         # 工具导航侧边栏
│   │   ├── mobile-sidebar.tsx  # 响应式移动端抽屉
│   │   ├── command-palette.tsx # 全局 Cmd+K 搜索
│   │   ├── jsonld-script.tsx   # JSON-LD 注入器
│   │   └── page-transition.tsx # Framer Motion 页面包装器
│   ├── config/
│   │   └── tools.ts            # 中心化工具配置
│   ├── content/blog/           # MDX 博客文章（按语言区域）
│   ├── hooks/
│   │   ├── use-heic-converter.ts   # 核心转换逻辑
│   │   └── use-recent-tools.ts     # 最近使用工具追踪
│   ├── i18n/
│   │   ├── request.ts          # next-intl 请求配置
│   │   └── routing.ts          # 区域路由定义
│   ├── lib/
│   │   ├── heic-utils.ts       # 文件格式检测与 DataTransfer 助手
│   │   ├── blog.ts             # 博客数据层（gray-matter + fs）
│   │   ├── animations.ts       # Framer Motion 动画变体
│   │   ├── jsonld.ts           # JSON-LD 构建工具
│   │   ├── jsonld-tools.ts     # 工具专属结构化数据
│   │   ├── canonical.ts        # Canonical URL 助手
│   │   └── hreflang.ts         # Hreflang 替代链接
│   ├── messages/               # i18n 消息文件（12 个语言区域）
│   │   ├── en.json
│   │   ├── zh-Hans.json
│   │   ├── zh-Hant.json
│   │   └── ...
│   └── types/                  # 共享 TypeScript 类型
├── .env.example                # 环境变量模板
├── .env.development
├── .env.production
├── next.config.ts              # Next.js 配置（含 next-intl 插件）
├── open-next.config.ts         # OpenNextJS Cloudflare 配置
├── wrangler.jsonc              # Wrangler 部署配置
├── postcss.config.mjs
├── eslint.config.mjs
├── .prettierrc
└── package.json
```

---

## 快速开始

### 前置要求

- [Node.js](https://nodejs.org/) 20 或更高版本
- [npm](https://www.npmjs.com/)（随 Node.js 附带）

### 安装

```bash
# 克隆仓库
git clone <repo-url>
cd site-heic2jpg

# 安装依赖
npm install
```

### 开发

```bash
# 启动开发服务器
npm run dev
```

在浏览器中打开 [http://localhost:3000](http://localhost:3000)。

### 构建

```bash
# 生产构建
npm run build
```

### 质量检查

```bash
# 运行完整 CI 流水线：格式化 + 代码检查 + 类型检查
npm run ci
```

单独执行各项检查：

```bash
npm run format      # Prettier 格式化
npm run lint        # ESLint
npm run typecheck   # TypeScript 严格类型检查
```

---

## 环境变量

复制 `.env.example` 为 `.env.local` 并填入你的值：

| 变量                          | 是否必填 | 说明                                                    |
| ----------------------------- | -------- | ------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`        | 是       | 规范站点 URL（例如 `https://file-convert-factory.org`） |
| `NEXT_PUBLIC_APP_FULL_NAME`   | 是       | 元数据中显示的完整应用名称                              |
| `NEXT_PUBLIC_APP_SHORT_NAME`  | 是       | UI 标签中使用的短名称                                   |
| `NEXT_PUBLIC_APP_VERSION`     | 是       | 应用版本字符串                                          |
| `NEXT_PUBLIC_APP_DESCRIPTION` | 是       | 默认 meta 描述                                          |
| `GA4_ID`                      | 否       | Google Analytics 4 衡量 ID（例如 `G-XXXXXXXXXX`）       |

这些变量同样在 `wrangler.jsonc` 的 `vars` 字段中声明，用于 Cloudflare 部署。

---

## 核心概念

### 客户端 HEIC 转换

转换流程完全在浏览器中完成：

1. **文件验证** — `detectRealFormat()` 读取文件前 12 个字节，验证文件是否真正为 HEIC/HEIF 格式（而非重命名的 JPEG/PNG）。
2. **解码** — `heic-to` 使用 `libheif` 的 WebAssembly 构建解码 HEIC 容器并提取 HEVC 编码的图像。
3. **编码** — 解码后的位图通过浏览器 Canvas API 重新编码为目标格式（JPEG/PNG/WebP）。
4. **下载** — 生成的 `Blob` 被转换为 Object URL 供即时下载，或打包为 ZIP。

数据永远不会发送到远程服务器。

### 工具配置系统

所有工具在 `src/config/tools.ts` 中通过 `TOOL_CATEGORIES` 数组定义。添加新工具只需扩展此配置：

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

这一单一数据源驱动侧边栏、命令面板、首页区域和 JSON-LD 结构化数据。

### 博客系统

博客文章使用带有 YAML 前置元数据的 MDX 编写：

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

文章存放在 `src/content/blog/[locale]/`。如果某个语言区域缺少翻译，系统会自动回退到英文。

---

## SEO 与性能

### 结构化数据

每个页面通过 `JsonLdScript` 注入相关的 JSON-LD：

- **首页** — `WebSite` + `Organization`
- **工具页面** — `SoftwareApplication`，包含综合评分、操作系统和功能列表
- **博客文章** — `BlogPosting`，包含作者、日期和发布者

### 站点地图

`src/app/sitemap.ts` 在构建时生成多语言站点地图：

- 带语言区域的静态路由 URL
- 从 `src/content/blog/en/` 自动发现的博客文章路由
- 基于实际文件修改时间的 `lastModified`
- 每条目的 `hreflang` 替代语言链接

### 缓存与响应头

`public/_headers` 配置 Cloudflare 静态资源缓存：

```
/_next/static/*
  Cache-Control: public,max-age=31536000,immutable
```

安全响应头包括 HSTS、X-Frame-Options、X-Content-Type-Options、Referrer-Policy 和 Permissions-Policy。

### Core Web Vitals

- 服务端渲染（SSR）页面以实现快速的首屏内容绘制（FCP）
- 通过 `next/font/google` 进行字体子集化
- 所有区域页面均静态生成
- 通过 Cloudflare Images binding 进行图片优化

---

## 部署指南

本项目通过 OpenNextJS 部署到 **Cloudflare Workers**。

### 前置要求

- [Cloudflare](https://dash.cloudflare.com/) 账号
- 已认证的 [Wrangler](https://developers.cloudflare.com/workers/wrangler/) CLI（`npx wrangler login`）

### 部署

```bash
# 构建并部署到生产环境
npm run deploy
```

该命令执行：

1. `opennextjs-cloudflare build` — 构建 Next.js 应用并包装为 Cloudflare 格式
2. `opennextjs-cloudflare deploy` — 使用 Wrangler 部署 Worker

### 预览

```bash
# 构建并在本地预览
npm run preview
```

### Cloudflare 类型生成

更新 `wrangler.jsonc` 的绑定或变量后，重新生成 TypeScript 类型：

```bash
npm run cf-typegen
```

> **注意：** 请勿手动编辑 `cloudflare-env.d.ts`。该文件由上述命令自动生成。

---

## 贡献指南

欢迎贡献。请遵循现有的代码风格和规范。

### 代码风格

- **格式化工具：** Prettier（配置位于 `.prettierrc`）
- **代码检查器：** ESLint，使用 Next.js 推荐规则 + TypeScript
- **换行符：** LF（`endOfLine: "lf"`）
- **分号：** 无
- **引号：** 双引号

### Git Hooks

Husky pre-commit hooks 通过 `lint-staged` 配置：

- 所有 `.{js,ts,tsx,jsx,vue}` 文件 — Prettier 格式化
- 所有 `.{json,md,yaml,yml,css,scss,less,html}` 文件 — Prettier 格式化

### CI 流水线

在提交 Pull Request 前，确保所有检查通过：

```bash
npm run ci
```

该命令依次执行格式化、代码检查和 TypeScript 类型检查。

### 添加新工具

1. 在 `src/config/tools.ts` 中添加工具定义
2. 在所有 `src/messages/*.json` 文件中添加翻译 key
3. 在 `src/app/[locale]/tools/(group)/tool-id/page.tsx` 创建页面
4. 在 `src/components/tools/(group)/tool-id/hero.tsx` 创建 Hero 组件
5. 在 `src/app/sitemap.ts` 的 `ROUTE_SOURCE_MAP` 中添加路由
6. 在 `src/lib/jsonld-tools.ts` 中添加结构化数据支持

---

## 许可证

[MIT](./LICENSE)
