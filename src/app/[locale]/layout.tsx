import type { Metadata, Viewport } from "next"
import { Space_Grotesk, JetBrains_Mono } from "next/font/google"
import { getCloudflareContext } from "@opennextjs/cloudflare"
import { hasLocale, NextIntlClientProvider } from "next-intl"
import { getMessages, setRequestLocale } from "next-intl/server"
import { notFound } from "next/navigation"
import { routing } from "@/i18n/routing"
import { GoogleAnalytics } from "@/components/google-analytics"
import Header from "@/components/header"
import Footer from "@/components/footer"
import Sidebar from "@/components/sidebar"
import PageTransition from "@/components/page-transition"
import { TOOL_CATEGORIES } from "@/config/tools"
import "../globals.css"

const spaceGrotesk = Space_Grotesk({
  variable: "--font-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
})

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
})

export const metadata: Metadata = {
  title: "File Convert Factory",
  description: "File Convert Factory, That Just Works",
}

export const viewport: Viewport = {
  themeColor: "#09090b",
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode
  params: Promise<{ locale: string }>
}>) {
  const { locale } = await params

  if (!hasLocale(routing.locales, locale)) {
    notFound()
  }

  setRequestLocale(locale)

  const messages = await getMessages()
  const { env } = await getCloudflareContext({ async: true })

  return (
    <html lang={locale} className="dark">
      <head></head>
      <body
        className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} font-sans antialiased flex flex-col h-screen overflow-hidden`}
      >
        <GoogleAnalytics ga4Id={env.GA4_ID} />
        <NextIntlClientProvider messages={messages}>
          <Header
            appShortName={env.NEXT_PUBLIC_APP_SHORT_NAME}
            appVersion={env.NEXT_PUBLIC_APP_VERSION}
          />
          <div className="flex flex-1 min-h-0 overflow-hidden">
            <Sidebar categories={TOOL_CATEGORIES} />
            <div id="main-scroll" className="flex-1 min-w-0 overflow-y-auto">
              <PageTransition>{children}</PageTransition>
            </div>
          </div>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
