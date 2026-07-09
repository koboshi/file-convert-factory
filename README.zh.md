# File Convert Factory

[English](./README.md) | **简体中文**

一个基于浏览器的文件转换站点。图片、PDF 和文本的转换都在客户端完成，文件不会离开设备。

[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)

---

## 目录

- [功能](#功能)
- [工作原理](#工作原理)
- [技术栈](#技术栈)
- [项目结构](#项目结构)
- [快速开始](#快速开始)
- [环境变量](#环境变量)
- [部署](#部署)
- [贡献](#贡献)
- [许可证](#许可证)

---

## 功能

File Convert Factory 提供在浏览器中运行的转换工具，目前分为三类。

### 图片转换

支持 HEIC、JPG、PNG、WebP、BMP、ICO 之间的相互转换。所有图片处理都在本地完成。

| 源格式 / 目标格式 | JPG                               | PNG                               | WebP                                | ICO                               |
| ----------------- | --------------------------------- | --------------------------------- | ----------------------------------- | --------------------------------- |
| HEIC              | [heic-to-jpg](/tools/heic-to-jpg) | [heic-to-png](/tools/heic-to-png) | [heic-to-webp](/tools/heic-to-webp) | -                                 |
| JPG               | -                                 | [jpg-to-png](/tools/jpg-to-png)   | [jpg-to-webp](/tools/jpg-to-webp)   | [jpg-to-ico](/tools/jpg-to-ico)   |
| WebP              | [webp-to-jpg](/tools/webp-to-jpg) | [webp-to-png](/tools/webp-to-png) | -                                   | [webp-to-ico](/tools/webp-to-ico) |
| PNG               | [png-to-jpg](/tools/png-to-jpg)   | -                                 | [png-to-webp](/tools/png-to-webp)   | [png-to-ico](/tools/png-to-ico)   |
| BMP               | [bmp-to-jpg](/tools/bmp-to-jpg)   | [bmp-to-png](/tools/bmp-to-png)   | [bmp-to-webp](/tools/bmp-to-webp)   | [bmp-to-ico](/tools/bmp-to-ico)   |

图片工具的通用功能：

- 批量上传和批量转换。
- 多文件打包为 ZIP 下载。
- 实时预览缩略图。
- 有损格式支持质量调节。
- ICO 输出支持多尺寸。
- 转换前读取文件头进行格式校验。

### 文本工具

- [Text repeater](/tools/text-repeater)：按自定义分隔符、编号或 WhatsApp 格式重复文本。

### PDF 与文档转换

- [PDF to JPG](/tools/pdf-to-jpg)
- [PDF to PNG](/tools/pdf-to-png)
- [PDF to WebP](/tools/pdf-to-webp)
- [PDF to Markdown](/tools/pdf-to-markdown)
- [Markdown to PDF](/tools/markdown-to-pdf)

PDF 转图片使用 `pdfjs-dist` 在本地渲染页面。PDF 转 Markdown 使用 `@opendocsg/pdf2md`。Markdown 转 PDF 使用 `@react-pdf/renderer`。

### 国际化

站点支持 12 个语言区域：英语、简体中文、繁体中文、日语、德语、法语、西班牙语、意大利语、韩语、葡萄牙语、俄语、印地语。每个页面都带有 hreflang 替代链接和独立的 RSS 订阅源。

---

## 工作原理

### 客户端转换

大部分转换都在浏览器中完成：

- HEIC 解码使用 `heic-to`，它是 `libheif` 的 WebAssembly（WASM，一种在浏览器中运行的二进制格式）构建。
- 其他图片转换使用 HTML Canvas API。
- PDF 渲染使用 `pdfjs-dist`。
- Markdown 转 PDF 使用 `@react-pdf/renderer`。
- ZIP 打包使用 `JSZip`。

转换过程不会把文件上传到服务器。

### 托管

站点通过 OpenNextJS Cloudflare 适配器部署到 Cloudflare Workers。Worker 负责页面渲染、静态资源分发和绑定（binding）暴露。转换本身不依赖 Worker 计算。

### 绑定

`wrangler.jsonc` 声明了以下 Cloudflare 绑定：

- `ASSETS`：来自 `.open-next/assets` 的静态资源。
- `IMAGES`：Cloudflare Images 绑定。当前未使用，因为 `next.config.ts` 中已禁用图片优化。
- `WORKER_SELF_REFERENCE`：用于缓存的服务自引用绑定。
- `SITE-BUCKET`：R2 bucket 绑定。当前已声明但未启用为增量缓存，`open-next.config.ts` 中的 R2 缓存覆盖项处于注释状态。

---

## 技术栈

| 层级            | 技术                                                            | 版本 | 用途                                |
| --------------- | --------------------------------------------------------------- | ---- | ----------------------------------- |
| 框架            | [Next.js](https://nextjs.org/)                                  | 15   | App Router、静态生成                |
| UI              | [React](https://react.dev/)                                     | 19   | 组件库                              |
| 语言            | [TypeScript](https://www.typescriptlang.org/)                   | 5.7  | 类型检查                            |
| 样式            | [Tailwind CSS](https://tailwindcss.com/)                        | 4    | 工具类 CSS                          |
| 组件            | [HeroUI](https://heroui.com/)                                   | 3    | React 组件                          |
| 动画            | [Framer Motion](https://www.framer.com/motion/)                 | 12   | 页面过渡                            |
| 图标            | [Lucide React](https://lucide.dev/)                             | -    | 图标集                              |
| 国际化          | [next-intl](https://next-intl-docs.vercel.app/)                 | 4    | 路由与翻译                          |
| HEIC 解码       | [heic-to](https://github.com/catdad-experiments/heic-to)        | 1.4  | WASM HEIC 解码器                    |
| 文件拖拽        | [react-dropzone](https://react-dropzone.js.org/)                | 15   | 拖拽上传                            |
| ZIP             | [JSZip](https://stuk.github.io/jszip/)                          | 3.10 | 客户端 ZIP                          |
| 并发控制        | [p-limit](https://github.com/sindresorhus/p-limit)              | 7    | Promise 并发限制                    |
| PDF 渲染        | [pdfjs-dist](https://github.com/mozilla/pdf.js)                 | 6    | PDF 页面渲染                        |
| PDF 转 Markdown | [@opendocsg/pdf2md](https://github.com/opendocsg/pdf2md)        | 0.2  | PDF 文本提取                        |
| Markdown 转 PDF | [@react-pdf/renderer](https://react-pdf.org/)                   | 4.5  | PDF 生成                            |
| Markdown        | [markdown-it](https://github.com/markdown-it/markdown-it)       | 14   | Markdown 解析                       |
| 校验            | [zod](https://zod.dev/)                                         | 4    | 模式校验                            |
| HTTP            | [axios](https://axios-http.com/)                                | 1.16 | HTTP 客户端                         |
| 博客            | [next-mdx-remote](https://github.com/hashicorp/next-mdx-remote) | 6    | MDX 渲染                            |
| 前置元数据      | [gray-matter](https://github.com/jonschlinkert/gray-matter)     | 4    | YAML 解析                           |
| SEO             | 内置 + 自定义                                                   | -    | JSON-LD、站点地图、robots、hreflang |
| 部署            | [OpenNextJS Cloudflare](https://opennext.js.org/cloudflare)     | 1.19 | Cloudflare Workers 适配器           |
| CLI             | [Wrangler](https://developers.cloudflare.com/workers/wrangler/) | 4    | 部署命令行工具                      |

---

## 项目结构

```
.
├── public/                     # 静态资源与安全响应头
├── scripts/                    # 构建辅助脚本
│   ├── compile-mdx.mjs         # 将 MDX 编译为 src/generated
│   ├── copy-pdfjs.mjs          # 将 pdf.js worker 复制到 public
│   ├── generate-llms-txt.mjs   # 生成 llms.txt 与 llms-full.txt
│   └── ...
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── [locale]/           # 多语言路由
│   │   │   ├── tools/[toolId]/page.tsx   # 动态工具页面
│   │   │   ├── blog/           # 博客列表与文章
│   │   │   ├── (legal)/        # 隐私协议与服务条款
│   │   │   ├── feed.xml/route.ts         # RSS 订阅源
│   │   │   └── page.tsx        # 首页
│   │   ├── robots.ts           # 动态 robots.txt
│   │   ├── sitemap.ts          # 动态 sitemap.xml
│   │   └── layout.tsx          # 根布局
│   ├── components/
│   │   ├── home/               # 首页区块
│   │   ├── blog/               # 博客组件
│   │   ├── tools/
│   │   │   ├── image-convert/  # 图片工具 UI
│   │   │   ├── pdf-convert/    # PDF 工具 UI
│   │   │   ├── document-convert/   # Markdown 转 PDF 的 UI
│   │   │   └── text-repeater/  # 文本重复器 UI
│   │   ├── header.tsx
│   │   ├── footer.tsx
│   │   ├── sidebar.tsx
│   │   ├── command-palette.tsx
│   │   └── jsonld-script.tsx
│   ├── config/
│   │   └── tools.ts            # 工具注册中心
│   ├── content/blog/           # MDX 源文件（12 个语言区域）
│   ├── generated/              # compile-mdx.mjs 的构建产物
│   ├── hooks/                  # 转换与 UI 状态钩子
│   ├── i18n/                   # next-intl 路由与请求配置
│   ├── lib/                    # 转换、SEO、博客等工具函数
│   ├── messages/               # 翻译文件（12 个语言区域）
│   └── types/                  # 共享 TypeScript 类型
├── .env.example                # 环境变量模板
├── .env.development
├── .env.production
├── next.config.ts              # Next.js 配置
├── open-next.config.ts         # OpenNextJS Cloudflare 配置
├── wrangler.jsonc              # Wrangler 部署配置
├── eslint.config.mjs
├── .prettierrc
└── package.json
```

### 工具注册中心

所有工具都定义在 `src/config/tools.ts`。新增工具时，只需在该文件中添加条目、在 `src/components/tools/` 下创建 hero 组件、在 `src/messages/*.json` 中添加翻译 key。侧边栏、命令面板、首页、站点地图和结构化数据都读取同一个注册表。

---

## 快速开始

### 环境要求

- Node.js 20 或更高版本
- npm

### 安装

```bash
git clone <repo-url>
cd site-heic2jpg
npm install
```

### 开发

```bash
npm run dev
```

在浏览器中打开 http://localhost:3000。

### 构建

```bash
npm run build
```

### 质量检查

```bash
npm run ci
```

该命令依次执行格式化、代码检查和 TypeScript 类型检查。

---

## 环境变量

将 `.env.example` 复制为 `.env.local` 并填入对应值。

| 变量                          | 是否必填 | 说明                                              |
| ----------------------------- | -------- | ------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`        | 是       | 规范 URL，例如 `https://file-convert-factory.org` |
| `NEXT_PUBLIC_APP_FULL_NAME`   | 是       | 元数据中使用的完整应用名称                        |
| `NEXT_PUBLIC_APP_SHORT_NAME`  | 是       | UI 标签中使用的短名称                             |
| `NEXT_PUBLIC_APP_VERSION`     | 是       | 应用版本号                                        |
| `NEXT_PUBLIC_APP_DESCRIPTION` | 是       | 默认 meta 描述                                    |
| `GA4_ID`                      | 否       | Google Analytics 4 ID，例如 `G-XXXXXXXXXX`        |

这些值同样设置在 `wrangler.jsonc` 的 `vars` 中，用于生产部署。

---

## 部署

站点通过 OpenNextJS 部署到 Cloudflare Workers。

### 前置要求

- Cloudflare 账号
- 已登录的 Wrangler CLI：`npx wrangler login`
- `wrangler.jsonc` 中的绑定需要先在 Cloudflare 账号中创建

### 命令

```bash
# 构建并部署到生产环境
npm run deploy

# 构建并上传，但不创建新部署
npm run upload

# 构建并在本地预览
npm run preview
```

修改 `wrangler.jsonc` 的绑定或变量后，重新生成 TypeScript 类型：

```bash
npm run cf-typegen
```

不要手动编辑 `cloudflare-env.d.ts`。该文件由上述命令自动生成。

---

## 贡献

欢迎提交 Pull Request。请保持改动聚焦，并在提交前运行 `npm run ci`。

### 代码风格

- Prettier 格式化
- ESLint，使用 Next.js 与 TypeScript 规则
- LF 换行
- 无分号
- 双引号

### Git hooks

Husky 在提交时运行 `lint-staged`，使用 Prettier 格式化暂存文件。

---

## 许可证

[MIT](./LICENSE)
