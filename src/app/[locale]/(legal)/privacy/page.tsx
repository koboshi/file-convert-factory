import { getTranslations } from "next-intl/server"
import { getAlternates } from "@/lib/hreflang"
import { getCanonicalUrl } from "@/lib/canonical"
import JsonLdScript from "@/components/jsonld-script"
import { buildGraph } from "@/lib/jsonld"
import { getCloudflareContext } from "@opennextjs/cloudflare"
import type { Metadata } from "next"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations("legal.privacy")
  return {
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical: await getCanonicalUrl("/privacy", locale),
      ...(await getAlternates("/privacy")),
    },
  }
}

interface LegalSection {
  title: string
  content: string[]
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const t = await getTranslations("legal.privacy")
  const sections = t.raw("sections") as LegalSection[]

  const { env } = await getCloudflareContext({ async: true })
  const baseUrl = env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  const canonicalUrl = `${baseUrl}/${locale}/privacy`

  const jsonLd = buildGraph({
    "@type": "WebPage",
    name: t("title"),
    description: t("description"),
    url: canonicalUrl,
  })

  return (
    <>
      <JsonLdScript data={jsonLd} />
      <main className="flex-1">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 md:px-8 py-4 sm:py-6">
          <h1 className="text-3xl sm:text-4xl font-bold text-zinc-100 mb-2">
            {t("title")}
          </h1>
          <p className="text-sm text-zinc-400 mb-10">{t("lastUpdated")}</p>
          <div className="space-y-8">
            {sections.map((section, index) => (
              <section key={index}>
                <h2 className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-3">
                  {section.title}
                </h2>
                <div className="space-y-3">
                  {section.content.map((paragraph, pIndex) => (
                    <p
                      key={pIndex}
                      className={`text-sm leading-relaxed ${
                        paragraph.startsWith("- ")
                          ? "text-zinc-400 pl-4"
                          : "text-zinc-400"
                      }`}
                    >
                      {paragraph.startsWith("- ")
                        ? paragraph.slice(2)
                        : paragraph}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>
    </>
  )
}
