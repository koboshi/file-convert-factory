import fs from "fs"
import path from "path"
import { fileURLToPath } from "url"
import { execSync } from "child_process"
import matter from "gray-matter"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const ROOT = path.resolve(__dirname, "..")

const MESSAGES_PATH = path.join(ROOT, "src", "messages", "en.json")
const TOOLS_TS_PATH = path.join(ROOT, "src", "config", "tools.ts")
const BLOG_DIR = path.join(ROOT, "src", "content", "blog", "en")
const PUBLIC_DIR = path.join(ROOT, "public")

const BASE_URL = "https://file-convert-factory.org"
const DEFAULT_LOCALE = "en"
const SUPPORTED_LOCALES = [
  "en",
  "de",
  "es",
  "fr",
  "hi",
  "it",
  "ja",
  "ko",
  "pt",
  "ru",
  "zh-Hans",
  "zh-Hant",
]

/**
 * 将短横线连接的工具 ID 转换为 camelCase
 * 例如 heic-to-jpg -> heicToJpg
 */
function toCamelCase(str) {
  return str.replace(/-([a-z])/g, (_, char) => char.toUpperCase())
}

/**
 * 根据点分路径从对象中安全取值
 */
function get(obj, pathStr, fallback = "") {
  return (
    pathStr.split(".").reduce((acc, key) => {
      if (acc && typeof acc === "object" && key in acc) {
        return acc[key]
      }
      return undefined
    }, obj) ?? fallback
  )
}

/**
 * 读取 src/config/tools.ts 的工具配置
 * 使用 Node.js 的实验性 TypeScript transform 支持
 */
function loadTools() {
  const extractScript = `import('./src/config/tools.ts')
  .then(m => {
    const categories = m.TOOL_CATEGORIES.map(c => ({
      id: c.id,
      items: c.items.map(i => ({
        id: i.id,
        nameKey: i.nameKey,
        descKey: i.descKey,
        href: i.href,
        faqKey: i.faqKey,
        aboutKey: i.aboutKey,
        howToKey: i.howToKey,
        tipsKey: i.tipsKey,
      }))
    }))
    console.log(JSON.stringify(categories))
  })
  .catch(e => {
    console.error(e)
    process.exit(1)
  })
`
  const tmpFile = path.join(ROOT, ".tmp-extract-tools.mjs")
  fs.writeFileSync(tmpFile, extractScript, "utf-8")

  try {
    const stdout = execSync(
      `node --experimental-transform-types "${tmpFile}"`,
      {
        cwd: ROOT,
        encoding: "utf-8",
        stdio: ["pipe", "pipe", "inherit"],
      }
    )
    return JSON.parse(stdout.trim())
  } finally {
    fs.unlinkSync(tmpFile)
  }
}

/**
 * 读取英文文案
 */
function loadMessages() {
  return JSON.parse(fs.readFileSync(MESSAGES_PATH, "utf-8"))
}

/**
 * 读取英文博客 frontmatter 与正文
 */
function loadBlogPosts() {
  if (!fs.existsSync(BLOG_DIR)) {
    return []
  }

  const files = fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith(".mdx") || f.endsWith(".md"))

  const posts = files.map((file) => {
    const filePath = path.join(BLOG_DIR, file)
    const raw = fs.readFileSync(filePath, "utf-8")
    const { data, content } = matter(raw)
    const slug = path.basename(file, path.extname(file))

    return {
      slug,
      title: data.title || slug,
      description: data.description || "",
      summary: data.summary || data.description || "",
      date: data.date || "",
      category: data.category || "",
      tags: Array.isArray(data.tags) ? data.tags : [],
      content: content.trim(),
    }
  })

  // 按日期降序排列
  return posts.sort((a, b) => new Date(b.date) - new Date(a.date))
}

/**
 * 生成 llms.txt：面向 AI 爬虫的精选索引
 */
function generateLlmsTxt(toolsCategories, messages, posts) {
  const lines = []

  lines.push("# File Convert Factory")
  lines.push("")
  lines.push(
    "> Free online image converter — 100% client-side, no uploads, no sign-up. Convert HEIC, JPG, PNG, WebP, and ICO directly in your browser. Also includes a free Text Repeater."
  )
  lines.push("")
  lines.push(
    "File Convert Factory is a browser-based file conversion suite. All image processing runs locally via WebAssembly (for HEIC) or the HTML5 Canvas API (for JPG, PNG, WebP, and ICO). Files never leave the device. The site is built with Next.js 15, React 19, and next-intl, and supports 12 locales."
  )
  lines.push("")

  lines.push("## Core Tools")
  lines.push("")

  for (const category of toolsCategories) {
    for (const tool of category.items) {
      const name = get(messages, `sidebar.${tool.nameKey}`, tool.id)
      const desc = get(messages, `sidebar.${tool.descKey}`, "")
      const url = `${BASE_URL}/${DEFAULT_LOCALE}${tool.href}`
      lines.push(`- [${name}](${url}): ${desc}`)
    }
  }

  lines.push("")
  lines.push("## Blog")
  lines.push("")

  for (const post of posts) {
    const url = `${BASE_URL}/${DEFAULT_LOCALE}/blog/${post.slug}`
    lines.push(`- [${post.title}](${url}): ${post.summary}`)
  }

  lines.push("")
  lines.push("## Legal & Information")
  lines.push("")
  lines.push(
    `- [Privacy Policy](${BASE_URL}/${DEFAULT_LOCALE}/privacy): All processing happens locally in the browser; no uploads, no server access, no data collection.`
  )
  lines.push(
    `- [Terms of Service](${BASE_URL}/${DEFAULT_LOCALE}/terms): Free browser-based service with no account required.`
  )
  lines.push(
    `- [Sitemap](${BASE_URL}/sitemap.xml): Complete URL inventory for all supported locales.`
  )
  lines.push(
    `- [Agents.txt](${BASE_URL}/agents.txt): Agent capability declaration — read-only site, no API or MCP.`
  )

  lines.push("")
  lines.push("## Optional")
  lines.push("")
  lines.push("These resources can be skipped if a shorter context is needed.")
  lines.push("")

  const localeLinks = SUPPORTED_LOCALES.map(
    (locale) => `[${locale}](${BASE_URL}/${locale}/)`
  ).join(", ")
  lines.push(`- Homepage translations: ${localeLinks}`)
  lines.push(
    `- [RSS Feed](${BASE_URL}/${DEFAULT_LOCALE}/feed.xml): Latest blog posts and updates.`
  )
  lines.push(
    `- [LLMs Full Export](${BASE_URL}/llms-full.txt): Complete content export of tools, FAQs, blog posts, and legal pages.`
  )

  return lines.join("\n") + "\n"
}

/**
 * 生成 llms-full.txt：完整内容导出
 */
function generateLlmsFullTxt(toolsCategories, messages, posts) {
  const lines = []

  lines.push("# File Convert Factory — Full Content Export")
  lines.push("")
  lines.push(
    "> Free Online Image Converter — 100% client-side, no uploads, no sign-up. Supports HEIC, JPG, PNG, WebP, and ICO formats. All processing happens locally in your browser via WebAssembly (for HEIC) or the HTML5 Canvas API (for JPG, PNG, WebP, and ICO). Your files never leave your device."
  )
  lines.push("")

  lines.push("## Product Summary")
  lines.push("")
  lines.push(
    "File Convert Factory is a free browser-based image conversion tool built for speed, privacy, and simplicity."
  )
  lines.push("")
  lines.push("**Core Features:**")
  lines.push("")
  lines.push(
    "- **100% Private**: Your files never leave your device. All conversions run locally in your browser — no uploads, no servers, no logs."
  )
  lines.push(
    "- **Zero Friction**: No account, no watermark, no limits. Drop a file, convert it, download it."
  )
  lines.push(
    "- **Blazing Fast**: WebAssembly-powered processing at near-native speed. No server round-trips, no queues, no waiting."
  )
  lines.push(
    "- **Original Quality Preserved**: Every conversion keeps the original resolution and color accuracy."
  )
  lines.push("- **No Software to Install**: Your browser is all you need.")
  lines.push(
    "- **Truly Free, Forever**: No paywalls, no subscription tiers, no upgrade-for-HD traps."
  )
  lines.push("")
  lines.push("**Supported Conversions:**")
  lines.push("")
  lines.push("| Conversion | Input | Output | Technology |")
  lines.push("|---|---|---|---|")

  const conversionRows = [
    ["HEIC to JPG", ".heic, .heif, .hif", ".jpg", "WebAssembly (libheif)"],
    ["HEIC to PNG", ".heic, .heif, .hif", ".png", "WebAssembly (libheif)"],
    ["HEIC to WebP", ".heic, .heif, .hif", ".webp", "WebAssembly (libheif)"],
    ["JPG to PNG", ".jpg, .jpeg", ".png", "HTML5 Canvas API"],
    ["JPG to WebP", ".jpg, .jpeg", ".webp", "HTML5 Canvas API"],
    ["JPG to ICO", ".jpg, .jpeg", ".ico", "HTML5 Canvas API"],
    ["PNG to JPG", ".png", ".jpg", "HTML5 Canvas API"],
    ["PNG to WebP", ".png", ".webp", "HTML5 Canvas API"],
    ["PNG to ICO", ".png", ".ico", "HTML5 Canvas API"],
    ["WebP to PNG", ".webp", ".png", "HTML5 Canvas API"],
    ["WebP to JPG", ".webp", ".jpg", "HTML5 Canvas API"],
    ["WebP to ICO", ".webp", ".ico", "HTML5 Canvas API"],
  ]

  for (const row of conversionRows) {
    lines.push(`| ${row.join(" | ")} |`)
  }

  lines.push("")
  lines.push(
    "The site also includes a free [Text Repeater](/tools/text-repeater) for repeating text, emojis, and symbols with custom separators up to 10,000×."
  )
  lines.push("")

  lines.push("**Format Comparison:**")
  lines.push("")
  lines.push("| Format | Compression | Transparency | Best For |")
  lines.push("|---|---|---|---|")
  lines.push(
    "| JPG | Lossy | No | Sharing, printing, social media — opens everywhere |"
  )
  lines.push(
    "| PNG | Lossless | Yes | Design work, editing, archival — no quality loss |"
  )
  lines.push(
    "| WebP | Lossy / Lossless | Yes | Websites, apps, storage — 25–35% smaller than JPG |"
  )
  lines.push(
    "| ICO | Lossless | Yes | Windows icons, website favicons — multi-size container |"
  )
  lines.push("")

  lines.push("**How It Works:**")
  lines.push("")
  lines.push(
    "1. Drop your files — drag photos from your device or click to browse. Supports multiple files and entire folders."
  )
  lines.push(
    "2. Choose your format — pick the output format that fits your use case."
  )
  lines.push(
    "3. Convert locally — processing runs entirely inside your browser. No upload, no server queue."
  )
  lines.push(
    "4. Download — save individual images or grab everything as a ZIP archive."
  )
  lines.push("")

  lines.push("## Tools")
  lines.push("")

  for (const category of toolsCategories) {
    for (const tool of category.items) {
      const camelKey = toCamelCase(tool.id)
      const name = get(messages, `sidebar.${tool.nameKey}`, tool.id)
      const desc = get(messages, `sidebar.${tool.descKey}`, "")
      const about = get(messages, `about.tools.${camelKey}.heading`, "")
      const aboutParagraphs = get(
        messages,
        `about.tools.${camelKey}.paragraphs`,
        []
      )
      const howToHeading = get(messages, `howTo.tools.${camelKey}.heading`, "")
      const howToSteps = get(messages, `howTo.tools.${camelKey}.steps`, [])
      const faqItems = get(messages, `faq.tools.${camelKey}`, [])

      lines.push(`### ${name}`)
      lines.push("")
      lines.push(desc)
      lines.push("")

      if (aboutParagraphs.length > 0) {
        lines.push(`**${about}**`)
        lines.push("")
        for (const paragraph of aboutParagraphs) {
          lines.push(paragraph)
          lines.push("")
        }
      }

      if (howToSteps.length > 0) {
        lines.push(`**${howToHeading}**`)
        lines.push("")
        howToSteps.forEach((step, index) => {
          lines.push(`${index + 1}. ${step.title} — ${step.description}`)
        })
        lines.push("")
      }

      if (faqItems.length > 0) {
        lines.push("**Frequently Asked Questions:**")
        lines.push("")
        for (const item of faqItems) {
          lines.push(`- ${item.question} ${item.answer}`)
        }
        lines.push("")
      }
    }
  }

  lines.push("## Blog")
  lines.push("")

  for (const post of posts) {
    lines.push(`### ${post.title}`)
    lines.push("")
    if (post.date) {
      lines.push(`Published: ${post.date}`)
      lines.push("")
    }
    if (post.summary) {
      lines.push(post.summary)
      lines.push("")
    }
    lines.push(post.content)
    lines.push("")
  }

  lines.push("## Legal")
  lines.push("")

  const privacyTitle = get(messages, "legal.privacy.title", "Privacy Policy")
  const privacyLastUpdated = get(messages, "legal.privacy.lastUpdated", "")
  const privacySections = get(messages, "legal.privacy.sections", [])

  lines.push(`### ${privacyTitle}`)
  lines.push("")
  if (privacyLastUpdated) {
    lines.push(privacyLastUpdated)
    lines.push("")
  }
  for (const section of privacySections) {
    lines.push(`**${section.title}**`)
    lines.push("")
    for (const content of section.content) {
      lines.push(content)
      lines.push("")
    }
  }

  const termsTitle = get(messages, "legal.terms.title", "Terms of Service")
  const termsLastUpdated = get(messages, "legal.terms.lastUpdated", "")
  const termsSections = get(messages, "legal.terms.sections", [])

  lines.push(`### ${termsTitle}`)
  lines.push("")
  if (termsLastUpdated) {
    lines.push(termsLastUpdated)
    lines.push("")
  }
  for (const section of termsSections) {
    lines.push(`**${section.title}**`)
    lines.push("")
    for (const content of section.content) {
      lines.push(content)
      lines.push("")
    }
  }

  lines.push("## Optional")
  lines.push("")
  lines.push(
    `- [Sitemap](${BASE_URL}/sitemap.xml): Complete URL inventory for all ${SUPPORTED_LOCALES.length} supported locales.`
  )
  lines.push(
    `- [LLMs.txt](${BASE_URL}/llms.txt): Concise curated index with links to key pages.`
  )
  lines.push(
    `- [Agents.txt](${BASE_URL}/agents.txt): Agent capability declaration (read-only site, no API or MCP).`
  )
  lines.push("")
  lines.push(
    `This site supports ${SUPPORTED_LOCALES.length} locales: ${SUPPORTED_LOCALES.join(", ")}. All non-English content is available at the corresponding /{locale}/ path.`
  )

  return lines.join("\n") + "\n"
}

/**
 * 主入口
 */
function main() {
  console.log("Generating llms.txt and llms-full.txt...")

  const toolsCategories = loadTools()
  const messages = loadMessages()
  const posts = loadBlogPosts()

  const llmsTxt = generateLlmsTxt(toolsCategories, messages, posts)
  const llmsFullTxt = generateLlmsFullTxt(toolsCategories, messages, posts)

  fs.writeFileSync(path.join(PUBLIC_DIR, "llms.txt"), llmsTxt, "utf-8")
  fs.writeFileSync(path.join(PUBLIC_DIR, "llms-full.txt"), llmsFullTxt, "utf-8")

  console.log(
    `Generated llms.txt (${llmsTxt.length} bytes) and llms-full.txt (${llmsFullTxt.length} bytes).`
  )
}

main()
