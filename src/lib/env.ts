/**
 * 从 process.env 读取构建期/运行时环境变量
 * 避免在纯 SSG 场景中调用 getCloudflareContext，减少 Miniflare Worker 模拟通信带来的不稳定因素
 */

export function getBaseUrl(): string {
  return process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
}

export function getAppFullName(): string {
  return process.env.NEXT_PUBLIC_APP_FULL_NAME || "File Convert Factory"
}

export function getAppShortName(): string {
  return process.env.NEXT_PUBLIC_APP_SHORT_NAME || "Convert"
}

export function getAppVersion(): string {
  return process.env.NEXT_PUBLIC_APP_VERSION || "0.1"
}

export function getGa4Id(): string | undefined {
  return process.env.GA4_ID
}
