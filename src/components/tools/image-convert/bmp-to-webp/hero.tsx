import ConvertHero from "@/components/tools/image-convert/convert-hero"

export default function Hero() {
  return (
    <ConvertHero
      config={{
        tNamespace: "tools.bmpToWebp",
        outputFormat: "webp",
        accentColor: "violet",
        showQualitySlider: true,
        accept: {
          "image/bmp": [".bmp"],
        },
        converterType: "jpg",
        downloadPrefix: "bmp-to-",
      }}
    />
  )
}
