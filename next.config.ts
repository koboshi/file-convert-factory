import type { NextConfig } from "next"
import createNextIntlPlugin from "next-intl/plugin"

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts")

const nextConfig: NextConfig = {
  // 静态页面生成超时上限，避免重型依赖或大 JSON 导致 60 秒超时
  staticPageGenerationTimeout: 180,
  images: {
    // 禁用 Next.js 图片优化：项目运行在 Cloudflare Worker 上，
    // open-nextjs 默认使用 Cloudflare Images binding 处理 /_next/image。
    // 免费账户的 Cloudflare Images 转换额度已耗尽（IMAGES_TRANSFORM_ERROR 9422），
    // 继续走该路径会导致 Worker 抛出 1101 异常，页面图片全部失败。
    // 禁用优化后，next/image 会直接渲染原图 URL，绕过 /_next/image。
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "img.file-convert-factory.org",
      },
    ],
  },
  outputFileTracingIncludes: {
    "/[locale]/blog": ["./src/generated/**/*"],
    "/[locale]/blog/[slug]": ["./src/generated/**/*"],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains; preload",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Content-Security-Policy",
            value:
              "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https://img.file-convert-factory.org; font-src 'self' https://cdn.jsdelivr.net; connect-src 'self' https://www.google-analytics.com https://*.google-analytics.com https://cdn.jsdelivr.net blob:; worker-src blob:; frame-ancestors 'self'; base-uri 'self'; form-action 'self';",
          },
        ],
      },
    ]
  },
}

export default withNextIntl(nextConfig)

// Enable calling `getCloudflareContext()` in `next dev`.
// See https://opennext.js.org/cloudflare/bindings#local-access-to-bindings.
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare"
initOpenNextCloudflareForDev()
