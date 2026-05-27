"use client"

import ConvertHero from "@/components/tools/image-convert/convert-hero"

export default function Hero() {
  return (
    <ConvertHero
      config={{
        tNamespace: "tools.heicToWebp.hero",
        outputFormat: "webp",
        accentColor: "cyan",
        showQualitySlider: true,
      }}
    />
  )
}
