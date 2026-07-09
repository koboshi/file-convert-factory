import { getBaseUrl } from "@/lib/env"

/**
 * 生成指定路径的 canonical URL（含 locale 前缀）
 * 所有可索引页面都应设置 self-referencing canonical
 */
export async function getCanonicalUrl(
  pathWithoutLocale: string,
  locale: string
): Promise<string> {
  const baseUrl = getBaseUrl()
  if (pathWithoutLocale === "/") {
    return `${baseUrl}/${locale}`
  }
  return `${baseUrl}/${locale}${pathWithoutLocale}`
}
