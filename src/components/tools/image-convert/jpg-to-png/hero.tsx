import ConvertHero from "@/components/tools/image-convert/convert-hero"

export default function Hero() {
  return (
    <ConvertHero
      config={{
        tNamespace: "tools.jpgToPng",
        outputFormat: "png",
        accentColor: "blue",
        showQualitySlider: false,
        accept: {
          "image/jpeg": [".jpg", ".jpeg"],
        },
        converterType: "jpg",
      }}
    />
  )
}
