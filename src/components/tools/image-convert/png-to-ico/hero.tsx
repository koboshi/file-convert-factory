import ConvertHero from "@/components/tools/image-convert/convert-hero"

export default function Hero() {
  return (
    <ConvertHero
      config={{
        tNamespace: "tools.pngToIco",
        outputFormat: "ico",
        accentColor: "sky",
        showQualitySlider: false,
        accept: {
          "image/png": [".png"],
        },
        converterType: "jpg",
        icoSizes: [16, 24, 32, 48, 64, 128, 256],
        downloadPrefix: "png-to-",
      }}
    />
  )
}
