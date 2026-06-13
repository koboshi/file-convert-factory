import ConvertHero from "@/components/tools/image-convert/convert-hero"

export default function Hero() {
  return (
    <ConvertHero
      config={{
        tNamespace: "tools.jpgToIco",
        outputFormat: "ico",
        accentColor: "violet",
        showQualitySlider: false,
        accept: {
          "image/jpeg": [".jpg", ".jpeg"],
        },
        converterType: "jpg",
        icoSizes: [16, 24, 32, 48, 64, 128, 256],
      }}
    />
  )
}
