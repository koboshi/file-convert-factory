import ConvertHero from "@/components/tools/image-convert/convert-hero"

export default function Hero() {
  return (
    <ConvertHero
      config={{
        tNamespace: "tools.webpToIco",
        outputFormat: "ico",
        accentColor: "indigo",
        showQualitySlider: false,
        accept: {
          "image/webp": [".webp"],
        },
        converterType: "jpg",
        icoSizes: [16, 24, 32, 48, 64, 128, 256],
        downloadPrefix: "webp-to-",
      }}
    />
  )
}
