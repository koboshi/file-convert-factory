import { defineRouting } from "next-intl/routing"
import { createNavigation } from "next-intl/navigation"

export const routing = defineRouting({
  locales: [
    "en",
    "zh-Hans",
    "zh-Hant",
    "ja",
    "de",
    "fr",
    "es",
    "it",
    "ko",
    "pt",
    "ru",
    "hi",
  ],
  defaultLocale: "en",
  localePrefix: "always",
})

export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing)
