"use client"

import ConvertHero from "@/components/tools/image-convert/convert-hero"

export default function Hero() {
  return (
    <ConvertHero
      config={{
        tNamespace: "tools.pdfToImage.hero",
        outputFormat: "jpg",
        accentColor: "coral",
        showQualitySlider: true,
        converterType: "pdf",
        accept: {
          "application/pdf": [".pdf"],
        },
        downloadPrefix: "pdf-to-jpg-",
      }}
    />
  )
}
