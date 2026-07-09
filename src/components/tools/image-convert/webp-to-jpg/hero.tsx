import ConvertHero from "@/components/tools/image-convert/convert-hero"

export default function Hero() {
  return (
    <ConvertHero
      config={{
        tNamespace: "tools.webpToJpg",
        outputFormat: "jpeg",
        accentColor: "fuchsia",
        showQualitySlider: true,
        accept: {
          "image/webp": [".webp"],
        },
        converterType: "jpg",
        backgroundColor: "#ffffff",
        downloadPrefix: "webp-to-",
      }}
    />
  )
}
