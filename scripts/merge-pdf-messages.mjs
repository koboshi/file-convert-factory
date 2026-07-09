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
const tmpDir = path.resolve("tmp")

/**
 * Recursively merge source object into target.
 * Arrays are replaced; objects are merged.
 */
function deepMerge(target, source) {
  if (source === null || typeof source !== "object") return source
  if (Array.isArray(source)) return source.slice()

  const result = { ...target }
  for (const key of Object.keys(source)) {
    if (
      key in result &&
      typeof result[key] === "object" &&
      !Array.isArray(result[key]) &&
      typeof source[key] === "object" &&
      !Array.isArray(source[key])
    ) {
      result[key] = deepMerge(result[key], source[key])
    } else {
      result[key] = source[key]
    }
  }
  return result
}

for (const locale of locales) {
  const messagesPath = path.join(messagesDir, `${locale}.json`)
  const pdfPath = path.join(tmpDir, `pdf-messages-${locale}.json`)

  if (!fs.existsSync(messagesPath)) {
    console.error(`Missing messages file: ${messagesPath}`)
    process.exitCode = 1
    continue
  }
  if (!fs.existsSync(pdfPath)) {
    console.error(`Missing PDF translation file: ${pdfPath}`)
    process.exitCode = 1
    continue
  }

  const existing = JSON.parse(fs.readFileSync(messagesPath, "utf-8"))
  const pdfMessages = JSON.parse(fs.readFileSync(pdfPath, "utf-8"))

  const merged = deepMerge(existing, pdfMessages)

  fs.writeFileSync(
    messagesPath,
    JSON.stringify(merged, null, 2) + "\n",
    "utf-8"
  )
  console.log(`Merged PDF messages into ${locale}.json`)
}
