import ConvertHero from "@/components/tools/image-convert/convert-hero"

export default function Hero() {
  return (
    <ConvertHero
      config={{
        tNamespace: "tools.jpgToWebp",
        outputFormat: "webp",
        accentColor: "rose",
        showQualitySlider: true,
        accept: {
          "image/jpeg": [".jpg", ".jpeg"],
        },
        converterType: "jpg",
      }}
    />
  )
}
