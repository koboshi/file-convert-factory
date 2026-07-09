/**
 * 检测文件是否为 PDF 格式（魔数 %PDF）
 */
export async function isPdfFile(file: File): Promise<boolean> {
  const buffer = await file.slice(0, 4).arrayBuffer()
  const bytes = new Uint8Array(buffer)
  return (
    bytes[0] === 0x25 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x44 &&
    bytes[3] === 0x46
  )
}

/**
 * 检查文件扩展名是否为 PDF
 */
export function isPdfExtension(name: string): boolean {
  const ext = name.split(".").pop()?.toLowerCase()
  return ext === "pdf"
}

export type PdfOutputFormat = "jpg" | "png" | "webp"

/**
 * 将 PDF 文件的每一页渲染为图片
 *
 * @param file - PDF 文件
 * @param outputFormat - 输出图片格式
 * @param quality - 输出质量（仅对 lossy 格式生效）
 * @param scale - 渲染缩放比例（默认 1.5，约 108 DPI）
 */
export async function convertPdfToImages(
  file: File,
  outputFormat: PdfOutputFormat,
  quality: number,
  scale = 1.5
): Promise<{ blob: Blob; pageNum: number; width: number; height: number }[]> {
  const pdfjs = await import("pdfjs-dist/build/pdf.min.mjs")
  pdfjs.GlobalWorkerOptions.workerSrc = "/pdf/pdf.worker.min.mjs"

  const data = new Uint8Array(await file.arrayBuffer())
  const pdf = await pdfjs.getDocument({
    data,
    cMapUrl: "/pdf/cmaps/",
    cMapPacked: true,
    useSystemFonts: true,
  }).promise

  const mimeType =
    outputFormat === "jpg"
      ? "image/jpeg"
      : outputFormat === "png"
        ? "image/png"
        : "image/webp"

  const canvas = document.createElement("canvas")
  const results: {
    blob: Blob
    pageNum: number
    width: number
    height: number
  }[] = []

  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i)
    const viewport = page.getViewport({ scale })
    canvas.width = Math.floor(viewport.width)
    canvas.height = Math.floor(viewport.height)

    await page.render({
      canvas,
      canvasContext: canvas.getContext("2d")!,
      viewport,
    }).promise

    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (b) => {
          if (b) resolve(b)
          else reject(new Error("Canvas toBlob returned null"))
        },
        mimeType,
        quality
      )
    })

    results.push({
      blob,
      pageNum: i,
      width: canvas.width,
      height: canvas.height,
    })

    page.cleanup()
  }

  canvas.width = 0
  canvas.height = 0
  return results
}
