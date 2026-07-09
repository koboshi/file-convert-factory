# File Convert Factory

**English** | [简体中文](./README.zh.md)

A browser-based file conversion site. It converts images, PDFs, and text on the client side, so files do not leave the device.

[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)

---

## Table of contents

- [What it does](#what-it-does)
- [How it works](#how-it-works)
- [Tech stack](#tech-stack)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
- [Environment variables](#environment-variables)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [License](#license)

---

## What it does

File Convert Factory hosts conversion tools that run in the browser. The current tools are grouped into three categories.

### Image conversion

Convert between HEIC, JPG, PNG, WebP, BMP, and ICO. All image processing happens locally.

| From / to | JPG                               | PNG                               | WebP                                | ICO                               |
| --------- | --------------------------------- | --------------------------------- | ----------------------------------- | --------------------------------- |
| HEIC      | [heic-to-jpg](/tools/heic-to-jpg) | [heic-to-png](/tools/heic-to-png) | [heic-to-webp](/tools/heic-to-webp) | -                                 |
| JPG       | -                                 | [jpg-to-png](/tools/jpg-to-png)   | [jpg-to-webp](/tools/jpg-to-webp)   | [jpg-to-ico](/tools/jpg-to-ico)   |
| WebP      | [webp-to-jpg](/tools/webp-to-jpg) | [webp-to-png](/tools/webp-to-png) | -                                   | [webp-to-ico](/tools/webp-to-ico) |
| PNG       | [png-to-jpg](/tools/png-to-jpg)   | -                                 | [png-to-webp](/tools/png-to-webp)   | [png-to-ico](/tools/png-to-ico)   |
| BMP       | [bmp-to-jpg](/tools/bmp-to-jpg)   | [bmp-to-png](/tools/bmp-to-png)   | [bmp-to-webp](/tools/bmp-to-webp)   | [bmp-to-ico](/tools/bmp-to-ico)   |

Shared features across image tools:

- Batch upload and conversion.
- ZIP download for multiple outputs.
- Live preview thumbnails.
- Quality slider for lossy formats.
- ICO output supports multiple sizes.
- Files are validated by reading their headers before conversion.

### Text tools

- [Text repeater](/tools/text-repeater): repeat text with custom separators, numbering, or WhatsApp formatting.

### PDF and document conversion

- [PDF to JPG](/tools/pdf-to-jpg)
- [PDF to PNG](/tools/pdf-to-png)
- [PDF to WebP](/tools/pdf-to-webp)
- [PDF to Markdown](/tools/pdf-to-markdown)
- [Markdown to PDF](/tools/markdown-to-pdf)

PDF-to-image tools render pages locally with `pdfjs-dist`. PDF-to-Markdown uses `@opendocsg/pdf2md`. Markdown-to-PDF uses `@react-pdf/renderer`.

### Internationalization

The site supports 12 locales: English, Simplified Chinese, Traditional Chinese, Japanese, German, French, Spanish, Italian, Korean, Portuguese, Russian, and Hindi. Each page has hreflang alternates and a per-locale RSS feed.

---

## How it works

### Client-side conversion

Most conversions run in the browser:

- HEIC decoding uses `heic-to`, a WebAssembly build of `libheif`.
- Other image conversions use the HTML Canvas API.
- PDF rendering uses `pdfjs-dist`.
- Markdown-to-PDF uses `@react-pdf/renderer`.
- ZIP packaging uses `JSZip`.

Files are not uploaded to a server for conversion.

### Hosting

The site is deployed to Cloudflare Workers through the OpenNextJS Cloudflare adapter. The Worker renders pages, serves static assets, and exposes bindings. Conversion itself does not use the Worker.

### Bindings

`wrangler.jsonc` declares these Cloudflare bindings:

- `ASSETS`: static assets from `.open-next/assets`.
- `IMAGES`: Cloudflare Images binding. Currently unused because image optimization is disabled in `next.config.ts`.
- `WORKER_SELF_REFERENCE`: service binding for caching.
- `SITE-BUCKET`: R2 bucket binding. It is declared but not yet enabled as the incremental cache. `open-next.config.ts` has the R2 cache override commented out.

---

## Tech stack

| Layer       | Technology                                                      | Version | Purpose                            |
| ----------- | --------------------------------------------------------------- | ------- | ---------------------------------- |
| Framework   | [Next.js](https://nextjs.org/)                                  | 15      | App Router, static generation      |
| UI          | [React](https://react.dev/)                                     | 19      | Component library                  |
| Language    | [TypeScript](https://www.typescriptlang.org/)                   | 5.7     | Type checking                      |
| Styling     | [Tailwind CSS](https://tailwindcss.com/)                        | 4       | Utility CSS                        |
| Components  | [HeroUI](https://heroui.com/)                                   | 3       | React components                   |
| Animation   | [Framer Motion](https://www.framer.com/motion/)                 | 12      | Page transitions                   |
| Icons       | [Lucide React](https://lucide.dev/)                             | -       | Icon set                           |
| i18n        | [next-intl](https://next-intl-docs.vercel.app/)                 | 4       | Routing and translations           |
| HEIC decode | [heic-to](https://github.com/catdad-experiments/heic-to)        | 1.4     | WASM HEIC decoder                  |
| File drop   | [react-dropzone](https://react-dropzone.js.org/)                | 15      | Drag-and-drop input                |
| ZIP         | [JSZip](https://stuk.github.io/jszip/)                          | 3.10    | Client-side ZIP                    |
| Concurrency | [p-limit](https://github.com/sindresorhus/p-limit)              | 7       | Promise limiting                   |
| PDF render  | [pdfjs-dist](https://github.com/mozilla/pdf.js)                 | 6       | PDF page rendering                 |
| PDF to MD   | [@opendocsg/pdf2md](https://github.com/opendocsg/pdf2md)        | 0.2     | PDF text extraction                |
| MD to PDF   | [@react-pdf/renderer](https://react-pdf.org/)                   | 4.5     | PDF generation                     |
| Markdown    | [markdown-it](https://github.com/markdown-it/markdown-it)       | 14      | Markdown parsing                   |
| Validation  | [zod](https://zod.dev/)                                         | 4       | Schema validation                  |
| HTTP        | [axios](https://axios-http.com/)                                | 1.16    | HTTP client                        |
| Blog        | [next-mdx-remote](https://github.com/hashicorp/next-mdx-remote) | 6       | MDX rendering                      |
| Frontmatter | [gray-matter](https://github.com/jonschlinkert/gray-matter)     | 4       | YAML parsing                       |
| SEO         | Built-in + custom                                               | -       | JSON-LD, sitemap, robots, hreflang |
| Deployment  | [OpenNextJS Cloudflare](https://opennext.js.org/cloudflare)     | 1.19    | Cloudflare Workers adapter         |
| CLI         | [Wrangler](https://developers.cloudflare.com/workers/wrangler/) | 4       | Deployment CLI                     |

---

## Project structure

```
.
├── public/                     # Static assets and security headers
├── scripts/                    # Build helpers
│   ├── compile-mdx.mjs         # Compiles MDX into src/generated
│   ├── copy-pdfjs.mjs          # Copies pdf.js worker to public
│   ├── generate-llms-txt.mjs   # Generates llms.txt and llms-full.txt
│   └── ...
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── [locale]/           # Localized routes
│   │   │   ├── tools/[toolId]/page.tsx   # Dynamic tool pages
│   │   │   ├── blog/           # Blog listing and posts
│   │   │   ├── (legal)/        # Privacy and terms pages
│   │   │   ├── feed.xml/route.ts         # RSS feed
│   │   │   └── page.tsx        # Homepage
│   │   ├── robots.ts           # Dynamic robots.txt
│   │   ├── sitemap.ts          # Dynamic sitemap.xml
│   │   └── layout.tsx          # Root layout
│   ├── components/
│   │   ├── home/               # Homepage sections
│   │   ├── blog/               # Blog components
│   │   ├── tools/
│   │   │   ├── image-convert/  # Image tool UI
│   │   │   ├── pdf-convert/    # PDF tool UI
│   │   │   ├── document-convert/   # Markdown-to-PDF UI
│   │   │   └── text-repeater/  # Text repeater UI
│   │   ├── header.tsx
│   │   ├── footer.tsx
│   │   ├── sidebar.tsx
│   │   ├── command-palette.tsx
│   │   └── jsonld-script.tsx
│   ├── config/
│   │   └── tools.ts            # Central tool registry
│   ├── content/blog/           # MDX source files (12 locales)
│   ├── generated/              # Build output from compile-mdx.mjs
│   ├── hooks/                  # Conversion and UI state hooks
│   ├── i18n/                   # next-intl routing and request config
│   ├── lib/                    # Utilities for conversion, SEO, blog
│   ├── messages/               # Translation files (12 locales)
│   └── types/                  # Shared TypeScript types
├── .env.example                # Environment variable template
├── .env.development
├── .env.production
├── next.config.ts              # Next.js config
├── open-next.config.ts         # OpenNextJS Cloudflare config
├── wrangler.jsonc              # Wrangler deployment config
├── eslint.config.mjs
├── .prettierrc
└── package.json
```

### Central tool registry

All tools are defined in `src/config/tools.ts`. Adding a tool means adding an entry there, creating a hero component under `src/components/tools/`, and adding translation keys to `src/messages/*.json`. The sidebar, command palette, homepage, sitemap, and structured data all read from the same registry.

---

## Getting started

### Requirements

- Node.js 20 or later
- npm

### Install

```bash
git clone <repo-url>
cd site-heic2jpg
npm install
```

### Development

```bash
npm run dev
```

Open http://localhost:3000.

### Build

```bash
npm run build
```

### Quality checks

```bash
npm run ci
```

This runs formatting, linting, and TypeScript type checking in sequence.

---

## Environment variables

Copy `.env.example` to `.env.local` and fill in the values.

| Variable                      | Required | Description                                            |
| ----------------------------- | -------- | ------------------------------------------------------ |
| `NEXT_PUBLIC_SITE_URL`        | Yes      | Canonical URL, e.g. `https://file-convert-factory.org` |
| `NEXT_PUBLIC_APP_FULL_NAME`   | Yes      | Full app name for metadata                             |
| `NEXT_PUBLIC_APP_SHORT_NAME`  | Yes      | Short name for UI labels                               |
| `NEXT_PUBLIC_APP_VERSION`     | Yes      | App version string                                     |
| `NEXT_PUBLIC_APP_DESCRIPTION` | Yes      | Default meta description                               |
| `GA4_ID`                      | No       | Google Analytics 4 ID, e.g. `G-XXXXXXXXXX`             |

These values are also set in `wrangler.jsonc` under `vars` for production deployments.

---

## Deployment

The site deploys to Cloudflare Workers using OpenNextJS.

### Requirements

- A Cloudflare account
- Wrangler CLI authenticated: `npx wrangler login`
- The bindings in `wrangler.jsonc` must exist in your Cloudflare account before deploy

### Commands

```bash
# Build and deploy to production
npm run deploy

# Build and upload without creating a new deployment
npm run upload

# Build and preview locally
npm run preview
```

After changing bindings or vars in `wrangler.jsonc`, regenerate TypeScript types:

```bash
npm run cf-typegen
```

Do not edit `cloudflare-env.d.ts` by hand. It is generated by the command above.

---

## Contributing

Pull requests are welcome. Please keep changes focused and run `npm run ci` before submitting.

### Code style

- Prettier for formatting
- ESLint with Next.js and TypeScript rules
- LF line endings
- No semicolons
- Double quotes

### Git hooks

Husky runs `lint-staged` on commit, which formats staged files with Prettier.

---

## License

[MIT](./LICENSE)
