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
        relatedBlogSlugs: ["what-is-heic", "history-of-jpg"],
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
        relatedBlogSlugs: ["what-is-heic", "birth-of-png"],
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
        relatedBlogSlugs: ["what-is-heic", "birth-of-webp"],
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
        popular: false,
        icon: "Type",
        faqKey: "textRepeater",
        aboutKey: "textRepeater",
        howToKey: "textRepeater",
        tipsKey: "textRepeater",
        relatedToolIds: [],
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
  "text-repeater": {
    id: "text-repeater",
    metadataNamespace: "metadata.tools.textRepeater",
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
}
