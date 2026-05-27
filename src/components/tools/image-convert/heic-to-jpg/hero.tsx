"use client"

import ConvertHero from "@/components/tools/image-convert/convert-hero"

export default function Hero() {
  return (
    <ConvertHero
      config={{
        tNamespace: "tools.heicToJpg.hero",
        outputFormat: "jpg",
        accentColor: "amber",
        showQualitySlider: true,
      }}
    />
  )
}
