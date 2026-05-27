"use client"

import ConvertHero from "@/components/tools/image-convert/convert-hero"

export default function Hero() {
  return (
    <ConvertHero
      config={{
        tNamespace: "tools.heicToPng.hero",
        outputFormat: "png",
        accentColor: "emerald",
        showQualitySlider: false,
      }}
    />
  )
}
