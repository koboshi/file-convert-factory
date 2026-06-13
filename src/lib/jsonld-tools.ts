import { getTranslations } from "next-intl/server"
import { getCloudflareContext } from "@opennextjs/cloudflare"
import { ALL_TOOLS } from "@/config/tools"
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

  // kebab-case → camelCase（heic-to-jpg → heicToJpg）
  const toolNamespace = toolId.replace(/-([a-z])/g, (_, letter: string) =>
    letter.toUpperCase()
  )

  const t = await getTranslations({ locale })

  const toolName = t(`sidebar.tools.${toolNamespace}` as never)
  const toolDesc = t(`metadata.tools.${toolNamespace}.description` as never)
  const toolUrl = `${baseUrl}/${locale}${tool.href}`
  const siteUrl = `${baseUrl}/${locale}`

  const applicationCategory = "UtilitiesApplication"
  const featureList =
    toolId === "text-repeater"
      ? [
          "100% client-side processing",
          "No signup required",
          "Basic, Numbered, and WhatsApp modes",
          "Custom separator support",
          "Emoji and Unicode support",
          "Up to 10,000 repeats",
          "Your text never leaves your browser",
        ]
      : [
          "Batch conversion",
          "100% client-side processing",
          "No signup required",
          "No file size limit",
          "Privacy-first — files never leave your device",
        ]

  return buildGraph(
    {
      "@type": "SoftwareApplication",
      name: toolName,
      description: toolDesc,
      applicationCategory,
      operatingSystem: "Web Browser",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      featureList,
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
          name: toolName,
          item: toolUrl,
        },
      ],
    }
  )
}
