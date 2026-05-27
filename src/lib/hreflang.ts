import { getCloudflareContext } from "@opennextjs/cloudflare"
import { routing } from "@/i18n/routing"

/**
 * 生成页面的 hreflang alternates（含 x-default）
 * @param pathWithoutLocale - 不带 locale 前缀的路径，如 "/" 或 "/blog/what-is-heic"
 */
export async function getAlternates(pathWithoutLocale: string) {
  const { env } = await getCloudflareContext({ async: true })
  const baseUrl = env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"

  const languages: Record<string, string> = {}

  for (const locale of routing.locales) {
    languages[locale] = `${baseUrl}/${locale}${pathWithoutLocale}`
  }

  languages["x-default"] =
    `${baseUrl}/${routing.defaultLocale}${pathWithoutLocale}`

  return { languages }
}
