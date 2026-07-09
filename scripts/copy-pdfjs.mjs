import fs from "fs/promises"
import path from "path"

const src = path.resolve("node_modules/pdfjs-dist")
const dest = path.resolve("public/pdf")

await fs.mkdir(dest, { recursive: true })

await fs.copyFile(
  path.join(src, "build/pdf.min.mjs"),
  path.join(dest, "pdf.min.mjs")
)
await fs.copyFile(
  path.join(src, "build/pdf.worker.min.mjs"),
  path.join(dest, "pdf.worker.min.mjs")
)

// CMap 表用于正确渲染中日韩等字体缺失的 PDF
await fs.cp(path.join(src, "cmaps"), path.join(dest, "cmaps"), {
  recursive: true,
  force: true,
})

console.log("PDF.js static assets copied to public/pdf")
