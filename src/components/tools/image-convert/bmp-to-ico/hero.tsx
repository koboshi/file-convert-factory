import ConvertHero from "@/components/tools/image-convert/convert-hero"

export default function Hero() {
  return (
    <ConvertHero
      config={{
        tNamespace: "tools.bmpToIco",
        outputFormat: "ico",
        accentColor: "fuchsia",
        showQualitySlider: false,
        accept: {
          "image/bmp": [".bmp"],
        },
        converterType: "jpg",
        icoSizes: [16, 24, 32, 48, 64, 128, 256],
        downloadPrefix: "bmp-to-",
      }}
    />
  )
}
