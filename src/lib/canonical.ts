import { getCloudflareContext } from "@opennextjs/cloudflare"

/**
 * 生成指定路径的 canonical URL（含 locale 前缀）
 * 所有可索引页面都应设置 self-referencing canonical
 */
export async function getCanonicalUrl(
  pathWithoutLocale: string,
  locale: string
): Promise<string> {
  const { env } = await getCloudflareContext({ async: true })
  const baseUrl = env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  if (pathWithoutLocale === "/") {
    return `${baseUrl}/${locale}`
  }
  return `${baseUrl}/${locale}${pathWithoutLocale}`
}
