import fs from "node:fs"
import path from "node:path"

const locales = [
  "en",
  "zh-Hans",
  "zh-Hant",
  "ja",
  "de",
  "fr",
  "es",
  "it",
  "ko",
  "pt",
  "ru",
  "hi",
]

const messagesDir = path.resolve("src/messages")

function get(obj, path) {
  return path.split(".").reduce((acc, key) => (acc ? acc[key] : undefined), obj)
}

function set(obj, path, value) {
  const keys = path.split(".")
  const last = keys.pop()
  const target = keys.reduce((acc, key) => {
    if (!acc[key]) acc[key] = {}
    return acc[key]
  }, obj)
  target[last] = value
}

for (const locale of locales) {
  const filePath = path.join(messagesDir, `${locale}.json`)
  const data = JSON.parse(fs.readFileSync(filePath, "utf-8"))

  const sourceNs = "tools.heicToJpg.hero"
  const targetNs = "tools.pdfToImage.hero"

  const keys = [
    "clearAllModalTitle",
    "clearAllModalDescription",
    "confirmClear",
  ]

  for (const key of keys) {
    const value = get(data, `${sourceNs}.${key}`)
    if (value === undefined) {
      console.warn(`Missing source key in ${locale}: ${sourceNs}.${key}`)
      continue
    }
    set(data, `${targetNs}.${key}`, value)
  }

  fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + "\n", "utf-8")
  console.log(`Updated ${locale}.json`)
}
