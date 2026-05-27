import { getTranslations } from "next-intl/server"
import { getCloudflareContext } from "@opennextjs/cloudflare"
import { TOOL_CATEGORIES, ALL_TOOLS } from "@/config/tools"
import { buildGraph } from "./jsonld"
import type { Graph } from "schema-dts"

/**
 * 构建工具页的 JSON-LD（SoftwareApplication + BreadcrumbList）
 */
export async function buildToolJsonLd(
  toolId: string,
  locale: string
): Promise<Graph> {
  const { env } = await getCloudflareContext({ async: true })
  const baseUrl = env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"

  const tool = ALL_TOOLS.find((t) => t.id === toolId)
  if (!tool) throw new Error(`Tool not found: ${toolId}`)

  const category = TOOL_CATEGORIES.find((c) =>
    c.items.some((item) => item.id === toolId)
  )

  // kebab-case → camelCase（heic-to-jpg → heicToJpg）
  const toolNamespace = toolId.replace(/-([a-z])/g, (_, letter: string) =>
    letter.toUpperCase()
  ) as "heicToJpg" | "heicToPng" | "heicToWebp"

  const t = await getTranslations({ locale })

  const toolName = t(`sidebar.tools.${toolNamespace}` as never)
  const toolDesc = t(`metadata.tools.${toolNamespace}.description` as never)
  const toolUrl = `${baseUrl}/${locale}${tool.href}`
  const siteUrl = `${baseUrl}/${locale}`

  // 分类名称（nameKey 如 categories.imageConversion，需加上 sidebar. 前缀）
  const categoryName = category ? t(`sidebar.${category.nameKey}` as never) : ""

  return buildGraph(
    {
      "@type": "SoftwareApplication",
      name: toolName,
      description: toolDesc,
      applicationCategory: "ImageConverter",
      operatingSystem: "Web Browser",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      featureList: [
        "Batch conversion",
        "100% client-side processing",
        "No signup required",
        "No file size limit",
        "Privacy-first — files never leave your device",
      ],
      softwareVersion: env.NEXT_PUBLIC_APP_VERSION || "0.1",
      url: toolUrl,
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: siteUrl,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: categoryName,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: toolName,
          item: toolUrl,
        },
      ],
    }
  )
}
