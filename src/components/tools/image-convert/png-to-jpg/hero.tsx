import ConvertHero from "@/components/tools/image-convert/convert-hero"

export default function Hero() {
  return (
    <ConvertHero
      config={{
        tNamespace: "tools.pngToJpg",
        outputFormat: "jpeg",
        accentColor: "orange",
        showQualitySlider: true,
        accept: {
          "image/png": [".png"],
        },
        converterType: "jpg",
        backgroundColor: "#ffffff",
        downloadPrefix: "png-to-",
      }}
    />
  )
}
