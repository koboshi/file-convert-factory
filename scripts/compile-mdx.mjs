import fs from "fs"
import path from "path"
import matter from "gray-matter"
import GithubSlugger from "github-slugger"
import { compile } from "@mdx-js/mdx"
import remarkGfm from "remark-gfm"
import rehypeSlug from "rehype-slug"
import rehypeAutolinkHeadings from "rehype-autolink-headings"
import rehypeHighlight from "rehype-highlight"
import React from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { jsx, jsxs, Fragment } from "react/jsx-runtime"

// 与 src/lib/mdx-components.tsx 等效的组件定义（使用 React.createElement）
const mdxComponents = {
  h2: ({ children, id }) =>
    React.createElement(
      "h2",
      {
        id,
        className:
          "text-xl font-semibold text-zinc-100 mt-10 mb-4 tracking-tight scroll-mt-24",
      },
      children
    ),
  h3: ({ children, id }) =>
    React.createElement(
      "h3",
      {
        id,
        className:
          "text-lg font-medium text-zinc-100 mt-8 mb-3 tracking-tight scroll-mt-24",
      },
      children
    ),
  p: ({ children }) =>
    React.createElement(
      "p",
      { className: "text-base text-zinc-300 leading-[1.75] mb-5" },
      children
    ),
  a: ({ href, children }) => {
    const isExternal = href?.startsWith("http")
    return React.createElement(
      "a",
      {
        href,
        target: isExternal ? "_blank" : undefined,
        rel: isExternal ? "noopener noreferrer" : undefined,
        className:
          "text-blue-400 hover:text-blue-300 underline underline-offset-2 transition-colors",
      },
      children
    )
  },
  ul: ({ children }) =>
    React.createElement(
      "ul",
      {
        className:
          "text-base text-zinc-300 leading-[1.75] mb-5 pl-5 list-disc marker:text-zinc-500",
      },
      children
    ),
  ol: ({ children }) =>
    React.createElement(
      "ol",
      {
        className:
          "text-base text-zinc-300 leading-[1.75] mb-5 pl-5 list-decimal marker:text-zinc-500",
      },
      children
    ),
  li: ({ children }) =>
    React.createElement("li", { className: "mb-1.5" }, children),
  code: ({ children, className }) => {
    const isInline = !className
    if (isInline) {
      return React.createElement(
        "code",
        {
          className:
            "bg-white/[0.06] text-zinc-200 px-1.5 py-0.5 rounded text-xs font-mono",
        },
        children
      )
    }
    return React.createElement("code", { className }, children)
  },
  pre: ({ children }) =>
    React.createElement(
      "pre",
      {
        className:
          "bg-overlay border border-white/[0.06] rounded-lg p-4 overflow-x-auto my-6 text-xs font-mono leading-relaxed",
      },
      children
    ),
  blockquote: ({ children }) =>
    React.createElement(
      "blockquote",
      {
        className:
          "border-l-2 border-zinc-600 bg-white/[0.02] pl-4 py-2 rounded-r-lg my-6 text-zinc-400 italic",
      },
      children
    ),
  img: ({ src, alt }) =>
    React.createElement("img", {
      src,
      alt: alt || "",
      className: "rounded-xl border border-white/[0.06] my-6 w-full",
      loading: "lazy",
    }),
  hr: () =>
    React.createElement("hr", {
      className: "border-white/[0.06] my-8",
    }),
  table: ({ children }) =>
    React.createElement(
      "div",
      { className: "overflow-x-auto my-6" },
      React.createElement(
        "table",
        { className: "w-full text-sm text-zinc-300 border-collapse" },
        children
      )
    ),
  thead: ({ children }) =>
    React.createElement(
      "thead",
      { className: "border-b border-white/[0.08]" },
      children
    ),
  tbody: ({ children }) => React.createElement("tbody", null, children),
  tr: ({ children }) =>
    React.createElement(
      "tr",
      { className: "border-b border-white/[0.04] last:border-0" },
      children
    ),
  th: ({ children }) =>
    React.createElement(
      "th",
      {
        className: "text-left py-2.5 px-3 text-zinc-100 font-semibold text-xs",
      },
      children
    ),
  td: ({ children }) =>
    React.createElement(
      "td",
      { className: "py-2.5 px-3 text-zinc-400" },
      children
    ),
  strong: ({ children }) =>
    React.createElement(
      "strong",
      { className: "text-zinc-100 font-semibold" },
      children
    ),
}

const CONTENT_DIR = path.join(process.cwd(), "src", "content", "blog")
const OUTPUT_DIR = path.join(process.cwd(), "src", "generated")

function calculateReadingTime(content) {
  const words = content.trim().split(/\s+/).length
  return Math.max(1, Math.ceil(words / 200))
}

function extractHeadings(content) {
  const headingRegex = /^(#{2,3})\s+(.+)$/gm
  const headings = []
  const slugs = new GithubSlugger()
  let match

  while ((match = headingRegex.exec(content)) !== null) {
    const level = match[1].length
    const text = match[2].trim()
    let id = slugs.slug(text)
    if (!id) {
      id = `section-${headings.length + 1}`
      slugs.slug(id)
    }
    headings.push({ id, text, level })
  }

  return headings
}

function renderMdxToHtml(compiledSource) {
  const fn = new Function("opts", compiledSource)
  const { default: Component } = fn({ jsx, jsxs, Fragment })
  const element = React.createElement(Component, { components: mdxComponents })
  return renderToStaticMarkup(element)
}

async function compileAllMdx() {
  const mdxCache = {}
  const blogDataByLocale = {}

  if (!fs.existsSync(CONTENT_DIR)) {
    console.log("No blog content directory found, skipping MDX compilation.")
    fs.mkdirSync(OUTPUT_DIR, { recursive: true })
    fs.writeFileSync(MDX_CACHE_FILE, JSON.stringify(mdxCache, null, 2), "utf-8")
    return
  }

  const locales = fs.readdirSync(CONTENT_DIR)
  for (const locale of locales) {
    const localeDir = path.join(CONTENT_DIR, locale)
    const stat = fs.statSync(localeDir)
    if (!stat.isDirectory()) continue

    const localeData = {}
    const files = fs.readdirSync(localeDir).filter((f) => f.endsWith(".mdx"))
    for (const file of files) {
      const filePath = path.join(localeDir, file)
      const raw = fs.readFileSync(filePath, "utf-8")
      const { data, content } = matter(raw)
      const slug = path.basename(file, ".mdx")
      const key = `${locale}/${slug}`

      const compiled = await compile(content, {
        remarkPlugins: [remarkGfm],
        rehypePlugins: [
          rehypeSlug,
          [rehypeAutolinkHeadings, { behavior: "wrap" }],
          rehypeHighlight,
        ],
        outputFormat: "function-body",
        development: false,
      })

      const compiledSource = String(compiled)
      mdxCache[key] = compiledSource

      const author = data.author || {
        name: "File Convert Factory",
        title: "Engineering Team",
      }

      const htmlContent = renderMdxToHtml(compiledSource)

      localeData[slug] = {
        slug,
        title: data.title || slug,
        description: data.description || "",
        summary: data.summary,
        date: data.date || new Date().toISOString().split("T")[0],
        category: data.category || "updates",
        tags: data.tags || [],
        featured: data.featured === true,
        coverImage: data.coverImage,
        author,
        readingTime: data.readingTime || calculateReadingTime(content),
        headings: extractHeadings(content),
        htmlContent,
      }
    }

    blogDataByLocale[locale] = localeData
  }

  fs.mkdirSync(OUTPUT_DIR, { recursive: true })

  // 删除旧的聚合 blog-data.json
  const oldBlogDataFile = path.join(OUTPUT_DIR, "blog-data.json")
  if (fs.existsSync(oldBlogDataFile)) {
    fs.rmSync(oldBlogDataFile)
  }

  // 按 locale 写入拆分后的 JSON 文件
  let totalPosts = 0
  const generatedLocales = Object.keys(blogDataByLocale)
  for (const [locale, localeData] of Object.entries(blogDataByLocale)) {
    const filePath = path.join(OUTPUT_DIR, `blog-data-${locale}.json`)
    fs.writeFileSync(filePath, JSON.stringify(localeData, null, 2), "utf-8")
    totalPosts += Object.keys(localeData).length
  }

  // 生成 TypeScript 索引文件，通过静态 import 把 JSON 打包进 bundle
  // 避免 Cloudflare Worker 运行时依赖 fs/process.cwd()
  const indexImports = generatedLocales
    .map(
      (locale) =>
        `import ${locale.replace(/-/g, "_")} from "./blog-data-${locale}.json"`
    )
    .join("\n")
  const indexEntries = generatedLocales
    .map((locale) => {
      const identifier = locale.replace(/-/g, "_")
      return locale === identifier
        ? `  ${identifier},`
        : `  "${locale}": ${identifier},`
    })
    .join("\n")
  const indexContent = `${indexImports}

export const blogDataByLocale = {
${indexEntries}
}
`
  fs.writeFileSync(
    path.join(OUTPUT_DIR, "blog-data-index.ts"),
    indexContent,
    "utf-8"
  )

  console.log(
    `Compiled ${Object.keys(mdxCache).length} MDX files, generated blog data for ${totalPosts} posts across ${generatedLocales.length} locales`
  )
}

compileAllMdx().catch((err) => {
  console.error("MDX compilation failed:", err)
  process.exit(1)
})
