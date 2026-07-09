import ConvertHero from "@/components/tools/image-convert/convert-hero"

export default function Hero() {
  return (
    <ConvertHero
      config={{
        tNamespace: "tools.webpToPng",
        outputFormat: "png",
        accentColor: "teal",
        showQualitySlider: false,
        accept: {
          "image/webp": [".webp"],
        },
        converterType: "jpg",
        downloadPrefix: "webp-to-",
      }}
    />
  )
}
