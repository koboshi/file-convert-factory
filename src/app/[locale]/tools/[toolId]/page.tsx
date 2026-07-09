import type { ComponentType } from "react"
import { notFound } from "next/navigation"
import { getTranslations } from "next-intl/server"
import { getBaseUrl, getAppFullName } from "@/lib/env"
import { buildToolJsonLd } from "@/lib/jsonld-tools"
import { getAlternates } from "@/lib/hreflang"
import { getCanonicalUrl } from "@/lib/canonical"
import JsonLdScript from "@/components/jsonld-script"
import Breadcrumb from "@/components/breadcrumb"
import Tips from "@/components/tools/tips"
import HowTo from "@/components/tools/how-to"
import About from "@/components/tools/about"
import FAQ from "@/components/tools/faq"
import TryOther from "@/components/tools/try-other"
import RelatedPosts from "@/components/tools/related-posts"
import { TOOL_PAGE_CONFIGS } from "@/config/tools"
import type { Metadata } from "next"

const heroImports: Record<string, () => Promise<{ default: ComponentType }>> = {
  "heic-to-jpg": () =>
    import("@/components/tools/image-convert/heic-to-jpg/hero"),
  "heic-to-png": () =>
    import("@/components/tools/image-convert/heic-to-png/hero"),
  "heic-to-webp": () =>
    import("@/components/tools/image-convert/heic-to-webp/hero"),
  "jpg-to-png": () =>
    import("@/components/tools/image-convert/jpg-to-png/hero"),
  "jpg-to-webp": () =>
    import("@/components/tools/image-convert/jpg-to-webp/hero"),
  "jpg-to-ico": () =>
    import("@/components/tools/image-convert/jpg-to-ico/hero"),
  "webp-to-png": () =>
    import("@/components/tools/image-convert/webp-to-png/hero"),
  "webp-to-jpg": () =>
    import("@/components/tools/image-convert/webp-to-jpg/hero"),
  "webp-to-ico": () =>
    import("@/components/tools/image-convert/webp-to-ico/hero"),
  "png-to-jpg": () =>
    import("@/components/tools/image-convert/png-to-jpg/hero"),
  "png-to-webp": () =>
    import("@/components/tools/image-convert/png-to-webp/hero"),
  "png-to-ico": () =>
    import("@/components/tools/image-convert/png-to-ico/hero"),
  "bmp-to-jpg": () =>
    import("@/components/tools/image-convert/bmp-to-jpg/hero"),
  "bmp-to-png": () =>
    import("@/components/tools/image-convert/bmp-to-png/hero"),
  "bmp-to-webp": () =>
    import("@/components/tools/image-convert/bmp-to-webp/hero"),
  "bmp-to-ico": () =>
    import("@/components/tools/image-convert/bmp-to-ico/hero"),
  "text-repeater": () => import("@/components/tools/text-repeater/hero"),
  "pdf-to-jpg": () => import("@/components/tools/pdf-convert/pdf-to-jpg/hero"),
  "pdf-to-png": () => import("@/components/tools/pdf-convert/pdf-to-png/hero"),
  "pdf-to-webp": () =>
    import("@/components/tools/pdf-convert/pdf-to-webp/hero"),
  "pdf-to-markdown": () =>
    import("@/components/tools/document-convert/pdf-to-markdown/hero"),
  "markdown-to-pdf": () =>
    import("@/components/tools/document-convert/markdown-to-pdf/hero"),
}

export async function generateStaticParams() {
  return Object.keys(TOOL_PAGE_CONFIGS).map((toolId) => ({ toolId }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; toolId: string }>
}): Promise<Metadata> {
  const { locale, toolId } = await params
  const config = TOOL_PAGE_CONFIGS[toolId]
  if (!config) return { title: "Not Found" }

  const t = await getTranslations({
    locale,
    namespace: config.metadataNamespace,
  })
  const baseUrl = getBaseUrl()
  const name = getAppFullName()
  const toolUrl = `${baseUrl}/${locale}/tools/${toolId}`

  return {
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical: await getCanonicalUrl(`/tools/${toolId}`, locale),
      ...(await getAlternates(`/tools/${toolId}`)),
    },
    openGraph: {
      title: t("title"),
      description: t("description"),
      url: toolUrl,
      siteName: name,
      type: "website",
      locale,
      images: [
        {
          url: "https://img.file-convert-factory.org/preview.jpg",
          width: 1200,
          height: 630,
          alt: name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("description"),
      images: ["https://img.file-convert-factory.org/preview.jpg"],
    },
  }
}

export default async function ToolPage({
  params,
}: {
  params: Promise<{ locale: string; toolId: string }>
}) {
  const { locale, toolId } = await params
  const config = TOOL_PAGE_CONFIGS[toolId]
  if (!config) notFound()

  const heroImport = heroImports[toolId]
  if (!heroImport) notFound()

  const { default: Hero } = await heroImport()
  const jsonLd = await buildToolJsonLd(toolId, locale)

  return (
    <>
      <JsonLdScript data={jsonLd} />
      <Breadcrumb toolId={toolId} />
      <Hero />
      <Tips toolId={toolId} />
      <TryOther toolId={toolId} />
      <div className="mt-12 py-12 border-t border-white/[0.04]">
        <HowTo toolId={toolId} />
        <About toolId={toolId} />
        <FAQ toolId={toolId} />
        <RelatedPosts toolId={toolId} />
      </div>
    </>
  )
}
