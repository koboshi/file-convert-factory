import ConvertHero from "@/components/tools/image-convert/convert-hero"

export default function Hero() {
  return (
    <ConvertHero
      config={{
        tNamespace: "tools.bmpToPng",
        outputFormat: "png",
        accentColor: "amber",
        showQualitySlider: false,
        accept: {
          "image/bmp": [".bmp"],
        },
        converterType: "jpg",
        downloadPrefix: "bmp-to-",
      }}
    />
  )
}
