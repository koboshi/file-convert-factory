/**
 * 工具菜单配置中心
 * sidebar 与 CommandPalette 共用此配置
 */

export interface ToolItem {
  /** 唯一标识 */
  id: string
  /** i18n 名称翻译 key */
  nameKey: string
  /** i18n 描述翻译 key */
  descKey: string
  /** 路由路径 */
  href: string
  /** 搜索关键词（空格分隔） */
  keywords: string
  /** 是否在 Popular Tools 区域展示 */
  popular?: boolean
  /** lucide-react 图标名 */
  icon?: string
  /** 颜色标识 */
  color:
    | "blue"
    | "emerald"
    | "amber"
    | "rose"
    | "violet"
    | "cyan"
    | "orange"
    | "zinc"
    | "teal"
    | "fuchsia"
    | "indigo"
    | "lime"
    | "sky"
    | "red"
    | "yellow"
    | "purple"
    | "pink"
    | "coral"
    | "mint"
    | "lavender"
    | "ocean"
    | "plum"
  /** i18n FAQ 翻译 key */
  faqKey?: string
  /** i18n About 翻译 key */
  aboutKey?: string
  /** i18n HowTo 翻译 key */
  howToKey?: string
  /** i18n Tips 翻译 key */
  tipsKey?: string
  /** 相关工具ID列表(用于Try Other组件推荐) */
  relatedToolIds?: string[]
  /** 相关博客文章slug列表(用于Related Posts组件推荐) */
  relatedBlogSlugs?: string[]
}

export interface ToolCategory {
  /** 唯一标识 */
  id: string
  /** i18n 翻译 key */
  nameKey: string
  /** 分类下的工具项 */
  items: ToolItem[]
}

/** Home 项配置 */
export const HOME_ITEM: ToolItem = {
  id: "home",
  nameKey: "home",
  descKey: "home",
  href: "/",
  keywords: "home",
  color: "zinc",
}

/** 工具分类配置 —— 新增工具时在此扩展 */
export const TOOL_CATEGORIES: ToolCategory[] = [
  {
    id: "image-conversion",
    nameKey: "categories.imageConversion",
    items: [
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
        aboutKey: "heicToJpg",
        howToKey: "heicToJpg",
        tipsKey: "heicToJpg",
        relatedToolIds: ["heic-to-png", "heic-to-webp"],
        relatedBlogSlugs: [
          "webassembly-explained",
          "what-is-heic",
          "history-of-jpg",
        ],
      },
      {
        id: "heic-to-png",
        nameKey: "tools.heicToPng",
        descKey: "tools.heicToPngDesc",
        href: "/tools/heic-to-png",
        keywords: "convert heic png image photo picture transparent lossless",
        color: "emerald",
        icon: "Image",
        faqKey: "heicToPng",
        aboutKey: "heicToPng",
        howToKey: "heicToPng",
        tipsKey: "heicToPng",
        relatedToolIds: ["heic-to-jpg", "heic-to-webp"],
        relatedBlogSlugs: [
          "webassembly-explained",
          "what-is-heic",
          "birth-of-png",
        ],
      },
      {
        id: "heic-to-webp",
        nameKey: "tools.heicToWebp",
        descKey: "tools.heicToWebpDesc",
        href: "/tools/heic-to-webp",
        keywords: "convert heic webp image photo picture modern web",
        color: "cyan",
        icon: "Image",
        faqKey: "heicToWebp",
        aboutKey: "heicToWebp",
        howToKey: "heicToWebp",
        tipsKey: "heicToWebp",
        relatedToolIds: ["heic-to-jpg", "heic-to-png"],
        relatedBlogSlugs: [
          "webassembly-explained",
          "what-is-heic",
          "birth-of-webp",
        ],
      },
      {
        id: "jpg-to-png",
        nameKey: "tools.jpgToPng",
        descKey: "tools.jpgToPngDesc",
        href: "/tools/jpg-to-png",
        keywords: "convert jpg jpeg png image photo transparent lossless batch",
        color: "blue",
        icon: "Image",
        faqKey: "jpgToPng",
        aboutKey: "jpgToPng",
        howToKey: "jpgToPng",
        tipsKey: "jpgToPng",
        relatedToolIds: ["jpg-to-webp", "jpg-to-ico"],
        relatedBlogSlugs: ["history-of-jpg", "birth-of-png"],
      },
      {
        id: "jpg-to-webp",
        nameKey: "tools.jpgToWebp",
        descKey: "tools.jpgToWebpDesc",
        href: "/tools/jpg-to-webp",
        keywords: "convert jpg jpeg webp image photo modern web batch optimize",
        color: "rose",
        icon: "Image",
        faqKey: "jpgToWebp",
        aboutKey: "jpgToWebp",
        howToKey: "jpgToWebp",
        tipsKey: "jpgToWebp",
        relatedToolIds: ["jpg-to-png", "jpg-to-ico"],
        relatedBlogSlugs: ["history-of-jpg", "birth-of-webp"],
      },
      {
        id: "jpg-to-ico",
        nameKey: "tools.jpgToIco",
        descKey: "tools.jpgToIcoDesc",
        href: "/tools/jpg-to-ico",
        keywords: "convert jpg jpeg ico icon favicon image photo windows batch",
        color: "violet",
        icon: "Image",
        faqKey: "jpgToIco",
        aboutKey: "jpgToIco",
        howToKey: "jpgToIco",
        tipsKey: "jpgToIco",
        relatedToolIds: ["jpg-to-png", "jpg-to-webp"],
        relatedBlogSlugs: ["ico-format-deep-dive", "history-of-jpg"],
      },
      {
        id: "webp-to-png",
        nameKey: "tools.webpToPng",
        descKey: "tools.webpToPngDesc",
        href: "/tools/webp-to-png",
        keywords: "convert webp png image photo transparent lossless batch",
        color: "teal",
        icon: "Image",
        faqKey: "webpToPng",
        aboutKey: "webpToPng",
        howToKey: "webpToPng",
        tipsKey: "webpToPng",
        relatedToolIds: ["webp-to-jpg", "webp-to-ico"],
        relatedBlogSlugs: ["birth-of-png", "birth-of-webp"],
      },
      {
        id: "webp-to-jpg",
        nameKey: "tools.webpToJpg",
        descKey: "tools.webpToJpgDesc",
        href: "/tools/webp-to-jpg",
        keywords: "convert webp jpg jpeg image photo batch optimize quality",
        color: "fuchsia",
        icon: "Image",
        faqKey: "webpToJpg",
        aboutKey: "webpToJpg",
        howToKey: "webpToJpg",
        tipsKey: "webpToJpg",
        relatedToolIds: ["webp-to-png", "webp-to-ico"],
        relatedBlogSlugs: ["history-of-jpg", "birth-of-webp"],
      },
      {
        id: "webp-to-ico",
        nameKey: "tools.webpToIco",
        descKey: "tools.webpToIcoDesc",
        href: "/tools/webp-to-ico",
        keywords: "convert webp ico icon favicon image photo windows batch",
        color: "indigo",
        icon: "Image",
        faqKey: "webpToIco",
        aboutKey: "webpToIco",
        howToKey: "webpToIco",
        tipsKey: "webpToIco",
        relatedToolIds: ["webp-to-png", "webp-to-jpg"],
        relatedBlogSlugs: ["ico-format-deep-dive", "birth-of-webp"],
      },
      {
        id: "png-to-jpg",
        nameKey: "tools.pngToJpg",
        descKey: "tools.pngToJpgDesc",
        href: "/tools/png-to-jpg",
        keywords: "convert png jpg jpeg image photo transparent batch",
        color: "orange",
        icon: "Image",
        faqKey: "pngToJpg",
        aboutKey: "pngToJpg",
        howToKey: "pngToJpg",
        tipsKey: "pngToJpg",
        relatedToolIds: ["png-to-webp", "png-to-ico"],
        relatedBlogSlugs: ["birth-of-png", "history-of-jpg"],
      },
      {
        id: "png-to-webp",
        nameKey: "tools.pngToWebp",
        descKey: "tools.pngToWebpDesc",
        href: "/tools/png-to-webp",
        keywords: "convert png webp image photo transparent modern web batch",
        color: "lime",
        icon: "Image",
        faqKey: "pngToWebp",
        aboutKey: "pngToWebp",
        howToKey: "pngToWebp",
        tipsKey: "pngToWebp",
        relatedToolIds: ["png-to-jpg", "png-to-ico"],
        relatedBlogSlugs: ["birth-of-png", "birth-of-webp"],
      },
      {
        id: "png-to-ico",
        nameKey: "tools.pngToIco",
        descKey: "tools.pngToIcoDesc",
        href: "/tools/png-to-ico",
        keywords:
          "convert png ico icon favicon image photo transparent windows batch",
        color: "sky",
        icon: "Image",
        faqKey: "pngToIco",
        aboutKey: "pngToIco",
        howToKey: "pngToIco",
        tipsKey: "pngToIco",
        relatedToolIds: ["png-to-jpg", "png-to-webp"],
        relatedBlogSlugs: ["birth-of-png", "ico-format-deep-dive"],
      },
      {
        id: "bmp-to-jpg",
        nameKey: "tools.bmpToJpg",
        descKey: "tools.bmpToJpgDesc",
        href: "/tools/bmp-to-jpg",
        keywords: "convert bmp jpg jpeg image photo picture batch",
        color: "red",
        icon: "Image",
        faqKey: "bmpToJpg",
        aboutKey: "bmpToJpg",
        howToKey: "bmpToJpg",
        tipsKey: "bmpToJpg",
        relatedToolIds: ["bmp-to-png", "bmp-to-webp", "bmp-to-ico"],
        relatedBlogSlugs: [
          "bmp-conversion-guide",
          "bmp-format-deep-dive",
          "history-of-jpg",
        ],
      },
      {
        id: "bmp-to-png",
        nameKey: "tools.bmpToPng",
        descKey: "tools.bmpToPngDesc",
        href: "/tools/bmp-to-png",
        keywords:
          "convert bmp png image photo picture transparent lossless batch",
        color: "yellow",
        icon: "Image",
        faqKey: "bmpToPng",
        aboutKey: "bmpToPng",
        howToKey: "bmpToPng",
        tipsKey: "bmpToPng",
        relatedToolIds: ["bmp-to-jpg", "bmp-to-webp", "bmp-to-ico"],
        relatedBlogSlugs: [
          "bmp-conversion-guide",
          "bmp-format-deep-dive",
          "birth-of-png",
        ],
      },
      {
        id: "bmp-to-webp",
        nameKey: "tools.bmpToWebp",
        descKey: "tools.bmpToWebpDesc",
        href: "/tools/bmp-to-webp",
        keywords: "convert bmp webp image photo picture modern web batch",
        color: "purple",
        icon: "Image",
        faqKey: "bmpToWebp",
        aboutKey: "bmpToWebp",
        howToKey: "bmpToWebp",
        tipsKey: "bmpToWebp",
        relatedToolIds: ["bmp-to-jpg", "bmp-to-png", "bmp-to-ico"],
        relatedBlogSlugs: [
          "bmp-conversion-guide",
          "bmp-format-deep-dive",
          "birth-of-webp",
        ],
      },
      {
        id: "bmp-to-ico",
        nameKey: "tools.bmpToIco",
        descKey: "tools.bmpToIcoDesc",
        href: "/tools/bmp-to-ico",
        keywords:
          "convert bmp ico icon favicon image photo picture windows batch",
        color: "pink",
        icon: "Image",
        faqKey: "bmpToIco",
        aboutKey: "bmpToIco",
        howToKey: "bmpToIco",
        tipsKey: "bmpToIco",
        relatedToolIds: ["bmp-to-jpg", "bmp-to-png", "bmp-to-webp"],
        relatedBlogSlugs: [
          "bmp-conversion-guide",
          "bmp-format-deep-dive",
          "ico-format-deep-dive",
        ],
      },
    ],
  },
  {
    id: "text-conversion",
    nameKey: "categories.textConversion",
    items: [
      {
        id: "text-repeater",
        nameKey: "tools.textRepeater",
        descKey: "tools.textRepeaterDesc",
        href: "/tools/text-repeater",
        keywords:
          "text repeat repeater duplicate copy multiply string generator emoji whatsapp",
        color: "orange",
        popular: true,
        icon: "Type",
        faqKey: "textRepeater",
        aboutKey: "textRepeater",
        howToKey: "textRepeater",
        tipsKey: "textRepeater",
        relatedToolIds: [],
      },
    ],
  },
  {
    id: "pdf-conversion",
    nameKey: "categories.pdfConversion",
    items: [
      {
        id: "pdf-to-jpg",
        nameKey: "tools.pdfToJpg",
        descKey: "tools.pdfToJpgDesc",
        href: "/tools/pdf-to-jpg",
        keywords:
          "convert pdf jpg jpeg image page batch browser private no upload",
        color: "coral",
        popular: true,
        icon: "FileText",
        faqKey: "pdfToJpg",
        aboutKey: "pdfToJpg",
        howToKey: "pdfToJpg",
        tipsKey: "pdfToJpg",
        relatedToolIds: ["pdf-to-png", "pdf-to-webp"],
        relatedBlogSlugs: [
          "history-of-pdf",
          "webassembly-explained",
          "history-of-jpg",
          "convert-pdf-to-images",
        ],
      },
      {
        id: "pdf-to-png",
        nameKey: "tools.pdfToPng",
        descKey: "tools.pdfToPngDesc",
        href: "/tools/pdf-to-png",
        keywords:
          "convert pdf png image page batch transparent lossless browser private",
        color: "mint",
        icon: "FileText",
        faqKey: "pdfToPng",
        aboutKey: "pdfToPng",
        howToKey: "pdfToPng",
        tipsKey: "pdfToPng",
        relatedToolIds: ["pdf-to-jpg", "pdf-to-webp"],
        relatedBlogSlugs: [
          "history-of-pdf",
          "webassembly-explained",
          "birth-of-png",
          "convert-pdf-to-images",
        ],
      },
      {
        id: "pdf-to-webp",
        nameKey: "tools.pdfToWebp",
        descKey: "tools.pdfToWebpDesc",
        href: "/tools/pdf-to-webp",
        keywords:
          "convert pdf webp image page batch modern web smaller browser private",
        color: "lavender",
        icon: "FileText",
        faqKey: "pdfToWebp",
        aboutKey: "pdfToWebp",
        howToKey: "pdfToWebp",
        tipsKey: "pdfToWebp",
        relatedToolIds: ["pdf-to-jpg", "pdf-to-png"],
        relatedBlogSlugs: [
          "history-of-pdf",
          "webassembly-explained",
          "birth-of-webp",
          "convert-pdf-to-images",
        ],
      },
      {
        id: "pdf-to-markdown",
        nameKey: "tools.pdfToMarkdown",
        descKey: "tools.pdfToMarkdownDesc",
        href: "/tools/pdf-to-markdown",
        keywords:
          "convert pdf markdown text md batch browser private no upload",
        color: "ocean",
        popular: true,
        icon: "FileText",
        faqKey: "pdfToMarkdown",
        aboutKey: "pdfToMarkdown",
        howToKey: "pdfToMarkdown",
        tipsKey: "pdfToMarkdown",
        relatedToolIds: ["markdown-to-pdf"],
        relatedBlogSlugs: ["birth-of-markdown", "markdown-cheatsheet"],
      },
      {
        id: "markdown-to-pdf",
        nameKey: "tools.markdownToPdf",
        descKey: "tools.markdownToPdfDesc",
        href: "/tools/markdown-to-pdf",
        keywords:
          "convert markdown pdf text md batch browser private no upload",
        color: "plum",
        popular: true,
        icon: "FileText",
        faqKey: "markdownToPdf",
        aboutKey: "markdownToPdf",
        howToKey: "markdownToPdf",
        tipsKey: "markdownToPdf",
        relatedToolIds: ["pdf-to-markdown"],
        relatedBlogSlugs: ["birth-of-markdown", "markdown-cheatsheet"],
      },
    ],
  },
]

/** 扁平化工具列表（供 CommandPalette 搜索使用） */
export const ALL_TOOLS: ToolItem[] = TOOL_CATEGORIES.flatMap(
  (category) => category.items
)

/** Popular 工具列表（供首页 Popular Tools 区域使用） */
export const POPULAR_TOOLS: ToolItem[] = ALL_TOOLS.filter(
  (tool) => tool.popular
)

/** 工具页面配置（用于动态路由） */
export interface ToolPageConfig {
  id: string
  metadataNamespace: string
}

export const TOOL_PAGE_CONFIGS: Record<string, ToolPageConfig> = {
  "heic-to-jpg": {
    id: "heic-to-jpg",
    metadataNamespace: "metadata.tools.heicToJpg",
  },
  "heic-to-png": {
    id: "heic-to-png",
    metadataNamespace: "metadata.tools.heicToPng",
  },
  "heic-to-webp": {
    id: "heic-to-webp",
    metadataNamespace: "metadata.tools.heicToWebp",
  },
  "jpg-to-png": {
    id: "jpg-to-png",
    metadataNamespace: "metadata.tools.jpgToPng",
  },
  "jpg-to-webp": {
    id: "jpg-to-webp",
    metadataNamespace: "metadata.tools.jpgToWebp",
  },
  "jpg-to-ico": {
    id: "jpg-to-ico",
    metadataNamespace: "metadata.tools.jpgToIco",
  },
  "webp-to-png": {
    id: "webp-to-png",
    metadataNamespace: "metadata.tools.webpToPng",
  },
  "webp-to-jpg": {
    id: "webp-to-jpg",
    metadataNamespace: "metadata.tools.webpToJpg",
  },
  "webp-to-ico": {
    id: "webp-to-ico",
    metadataNamespace: "metadata.tools.webpToIco",
  },
  "png-to-jpg": {
    id: "png-to-jpg",
    metadataNamespace: "metadata.tools.pngToJpg",
  },
  "png-to-webp": {
    id: "png-to-webp",
    metadataNamespace: "metadata.tools.pngToWebp",
  },
  "png-to-ico": {
    id: "png-to-ico",
    metadataNamespace: "metadata.tools.pngToIco",
  },
  "bmp-to-jpg": {
    id: "bmp-to-jpg",
    metadataNamespace: "metadata.tools.bmpToJpg",
  },
  "bmp-to-png": {
    id: "bmp-to-png",
    metadataNamespace: "metadata.tools.bmpToPng",
  },
  "bmp-to-webp": {
    id: "bmp-to-webp",
    metadataNamespace: "metadata.tools.bmpToWebp",
  },
  "bmp-to-ico": {
    id: "bmp-to-ico",
    metadataNamespace: "metadata.tools.bmpToIco",
  },
  "text-repeater": {
    id: "text-repeater",
    metadataNamespace: "metadata.tools.textRepeater",
  },
  "pdf-to-jpg": {
    id: "pdf-to-jpg",
    metadataNamespace: "metadata.tools.pdfToJpg",
  },
  "pdf-to-png": {
    id: "pdf-to-png",
    metadataNamespace: "metadata.tools.pdfToPng",
  },
  "pdf-to-webp": {
    id: "pdf-to-webp",
    metadataNamespace: "metadata.tools.pdfToWebp",
  },
  "pdf-to-markdown": {
    id: "pdf-to-markdown",
    metadataNamespace: "metadata.tools.pdfToMarkdown",
  },
  "markdown-to-pdf": {
    id: "markdown-to-pdf",
    metadataNamespace: "metadata.tools.markdownToPdf",
  },
}

/** 颜色到 Tailwind 类的映射 */
export const COLOR_MAP: Record<
  ToolItem["color"],
  { bg: string; border: string; text: string; dot: string }
> = {
  blue: {
    bg: "bg-blue-500/10",
    border: "border-blue-500/20",
    text: "text-blue-400",
    dot: "bg-blue-400",
  },
  emerald: {
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/20",
    text: "text-emerald-400",
    dot: "bg-emerald-400",
  },
  amber: {
    bg: "bg-amber-500/10",
    border: "border-amber-500/20",
    text: "text-amber-400",
    dot: "bg-amber-400",
  },
  rose: {
    bg: "bg-rose-500/10",
    border: "border-rose-500/20",
    text: "text-rose-400",
    dot: "bg-rose-400",
  },
  violet: {
    bg: "bg-violet-500/10",
    border: "border-violet-500/20",
    text: "text-violet-400",
    dot: "bg-violet-400",
  },
  cyan: {
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/20",
    text: "text-cyan-400",
    dot: "bg-cyan-400",
  },
  orange: {
    bg: "bg-orange-500/10",
    border: "border-orange-500/20",
    text: "text-orange-400",
    dot: "bg-orange-400",
  },
  zinc: {
    bg: "bg-zinc-500/10",
    border: "border-zinc-500/20",
    text: "text-zinc-400",
    dot: "bg-zinc-400",
  },
  teal: {
    bg: "bg-teal-500/10",
    border: "border-teal-500/20",
    text: "text-teal-400",
    dot: "bg-teal-400",
  },
  fuchsia: {
    bg: "bg-fuchsia-500/10",
    border: "border-fuchsia-500/20",
    text: "text-fuchsia-400",
    dot: "bg-fuchsia-400",
  },
  indigo: {
    bg: "bg-indigo-500/10",
    border: "border-indigo-500/20",
    text: "text-indigo-400",
    dot: "bg-indigo-400",
  },
  lime: {
    bg: "bg-lime-500/10",
    border: "border-lime-500/20",
    text: "text-lime-400",
    dot: "bg-lime-400",
  },
  sky: {
    bg: "bg-sky-500/10",
    border: "border-sky-500/20",
    text: "text-sky-400",
    dot: "bg-sky-400",
  },
  red: {
    bg: "bg-red-500/10",
    border: "border-red-500/20",
    text: "text-red-400",
    dot: "bg-red-400",
  },
  yellow: {
    bg: "bg-yellow-500/10",
    border: "border-yellow-500/20",
    text: "text-yellow-400",
    dot: "bg-yellow-400",
  },
  purple: {
    bg: "bg-purple-500/10",
    border: "border-purple-500/20",
    text: "text-purple-400",
    dot: "bg-purple-400",
  },
  pink: {
    bg: "bg-pink-500/10",
    border: "border-pink-500/20",
    text: "text-pink-400",
    dot: "bg-pink-400",
  },
  coral: {
    bg: "bg-coral-500/10",
    border: "border-coral-500/20",
    text: "text-coral-400",
    dot: "bg-coral-400",
  },
  mint: {
    bg: "bg-mint-500/10",
    border: "border-mint-500/20",
    text: "text-mint-400",
    dot: "bg-mint-400",
  },
  lavender: {
    bg: "bg-lavender-500/10",
    border: "border-lavender-500/20",
    text: "text-lavender-400",
    dot: "bg-lavender-400",
  },
  ocean: {
    bg: "bg-ocean-500/10",
    border: "border-ocean-500/20",
    text: "text-ocean-400",
    dot: "bg-ocean-400",
  },
  plum: {
    bg: "bg-plum-500/10",
    border: "border-plum-500/20",
    text: "text-plum-400",
    dot: "bg-plum-400",
  },
}
