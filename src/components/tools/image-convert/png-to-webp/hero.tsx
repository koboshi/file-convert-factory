import ConvertHero from "@/components/tools/image-convert/convert-hero"

export default function Hero() {
  return (
    <ConvertHero
      config={{
        tNamespace: "tools.pngToWebp",
        outputFormat: "webp",
        accentColor: "lime",
        showQualitySlider: true,
        accept: {
          "image/png": [".png"],
        },
        converterType: "jpg",
        downloadPrefix: "png-to-",
      }}
    />
  )
}
