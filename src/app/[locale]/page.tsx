import Hero from "@/components/home/hero"
import Features from "@/components/home/fetures"
import RecentTools from "@/components/home/recent-tools"
import PopularTools from "@/components/home/popular-tools"
import AllTools from "@/components/home/all-tools"
import WhyChoose from "@/components/home/why-choose"
import WhatIsHeic from "@/components/home/what-is-heic"
import HowItWorks from "@/components/home/how-it-works"
import FormatComparison from "@/components/home/format-comparison"
import HomeFaq from "@/components/home/faq-section"
import JsonLdScript from "@/components/jsonld-script"
import { getAlternates } from "@/lib/hreflang"
import { getCanonicalUrl } from "@/lib/canonical"
import { getTranslations } from "next-intl/server"
import { getCloudflareContext } from "@opennextjs/cloudflare"
import { buildGraph } from "@/lib/jsonld"
import type { Metadata } from "next"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({
    locale,
    namespace: "metadata.home",
  })
  const { env } = await getCloudflareContext({ async: true })
  const baseUrl = env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  const siteUrl = `${baseUrl}/${locale}`
  const name = env.NEXT_PUBLIC_APP_FULL_NAME || "File Convert Factory"

  return {
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical: await getCanonicalUrl("/", locale),
      ...(await getAlternates("/")),
    },
    openGraph: {
      title: t("title"),
      description: t("description"),
      url: siteUrl,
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

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const { env } = await getCloudflareContext({ async: true })
  const baseUrl = env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  const t = await getTranslations({ locale, namespace: "metadata.home" })
  const siteUrl = `${baseUrl}/${locale}`
  const name = env.NEXT_PUBLIC_APP_FULL_NAME || "File Convert Factory"
  const description = t("description")

  const jsonLd = buildGraph(
    {
      "@type": "WebSite",
      name,
      url: siteUrl,
      description,
    },
    {
      "@type": "Organization",
      name,
      url: siteUrl,
      logo: `${baseUrl}/logo.png`,
      description,
      sameAs: [
        "https://github.com/koboshi/file-convert-factory",
        "https://gitee.com/koboshi/file-convert-factory",
      ],
    }
  )

  return (
    <>
      <JsonLdScript data={jsonLd} />
      <main className="flex-1 min-w-0">
        <div className="px-4 sm:px-6 md:px-8 py-4 sm:py-6">
          <Hero />
          <RecentTools />
          <PopularTools />
          <AllTools />
          <Features />
          <WhatIsHeic />
          <FormatComparison />
          <HowItWorks />
          <WhyChoose />
          <HomeFaq />
        </div>
      </main>
    </>
  )
}
