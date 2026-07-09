/**
 * 检测图片输入格式（支持 jpg/jpeg/png/webp/bmp）
 */
export async function detectInputFormat(
  file: File
): Promise<"jpeg" | "png" | "webp" | "bmp" | "unknown"> {
  const buffer = await file.slice(0, 12).arrayBuffer()
  const bytes = new Uint8Array(buffer)

  // JPEG: FF D8 FF
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return "jpeg"
  }

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47 &&
    bytes[4] === 0x0d &&
    bytes[5] === 0x0a &&
    bytes[6] === 0x1a &&
    bytes[7] === 0x0a
  ) {
    return "png"
  }

  // WebP: RIFF....WEBP
  if (
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50
  ) {
    return "webp"
  }

  // BMP: BM
  if (bytes[0] === 0x42 && bytes[1] === 0x4d) {
    return "bmp"
  }

  return "unknown"
}

/**
 * 检查文件扩展名是否为 JPG 工具支持的图片格式
 */
export function isImageExtension(name: string): boolean {
  const ext = name.split(".").pop()?.toLowerCase()
  return (
    ext === "jpg" ||
    ext === "jpeg" ||
    ext === "png" ||
    ext === "webp" ||
    ext === "bmp"
  )
}

/**
 * ICO 图像数据项
 */
export interface IcoImageData {
  size: number
  buffer: ArrayBuffer
}

/**
 * 将多个 PNG 数据组装为 ICO 文件
 * ICO 格式：ICONDIR(6B) + ICONDIRENTRY(16B * n) + PNG 数据
 */
export function encodeIco(images: IcoImageData[]): Blob {
  // 按尺寸从大到小排序，使 Windows 资源管理器显示最大尺寸
  const sortedImages = [...images].sort((a, b) => b.size - a.size)
  const numImages = sortedImages.length
  const headerSize = 6
  const dirEntrySize = 16
  const dirSize = headerSize + dirEntrySize * numImages

  let offset = dirSize
  const parts: Uint8Array[] = []

  // ICONDIR
  const header = new Uint8Array(headerSize)
  header[0] = 0x00
  header[1] = 0x00 // Reserved
  header[2] = 0x01
  header[3] = 0x00 // Type: ICO
  header[4] = numImages & 0xff
  header[5] = (numImages >> 8) & 0xff
  parts.push(header)

  // ICONDIRENTRYs
  for (let i = 0; i < numImages; i++) {
    const img = sortedImages[i]
    const buf = img.buffer
    const entry = new Uint8Array(dirEntrySize)
    // Width/Height: 0 means 256 in ICO format
    entry[0] = img.size > 255 ? 0 : img.size
    entry[1] = img.size > 255 ? 0 : img.size
    entry[2] = 0 // Colors
    entry[3] = 0 // Reserved
    entry[4] = 0x00
    entry[5] = 0x00 // Planes = 0 (PNG自带此信息)
    entry[6] = 0x00
    entry[7] = 0x00 // Bits per pixel = 0 (PNG自带此信息)

    const len = buf.byteLength
    entry[8] = len & 0xff
    entry[9] = (len >> 8) & 0xff
    entry[10] = (len >> 16) & 0xff
    entry[11] = (len >> 24) & 0xff

    entry[12] = offset & 0xff
    entry[13] = (offset >> 8) & 0xff
    entry[14] = (offset >> 16) & 0xff
    entry[15] = (offset >> 24) & 0xff

    parts.push(entry)
    offset += len
  }

  // PNG data
  for (const img of sortedImages) {
    parts.push(new Uint8Array(img.buffer))
  }

  const totalLen = parts.reduce((sum, p) => sum + p.length, 0)
  const result = new Uint8Array(totalLen)
  let pos = 0
  for (const p of parts) {
    result.set(p, pos)
    pos += p.length
  }

  return new Blob([result], { type: "image/x-icon" })
}

/**
 * Canvas 转换图片为指定格式
 */
export async function convertImageToFormat(
  file: File,
  outputFormat: "png" | "webp" | "ico" | "jpeg",
  quality: number,
  icoSizes?: number[],
  backgroundColor?: string
): Promise<Blob> {
  const bitmap = await createImageBitmap(file)

  if (outputFormat === "ico") {
    const maxDim = Math.max(bitmap.width, bitmap.height)
    const defaultSizes = [16, 24, 32, 48, 64, 128, 256].filter(
      (s) => s <= maxDim
    )
    if (defaultSizes.length === 0) {
      defaultSizes.push(maxDim)
    }
    const sizes =
      icoSizes && icoSizes.length > 0
        ? icoSizes.filter((s) => s <= maxDim)
        : defaultSizes
    if (sizes.length === 0) {
      sizes.push(maxDim)
    }

    const images: IcoImageData[] = await Promise.all(
      sizes.map(async (size) => {
        const canvas = document.createElement("canvas")
        canvas.width = size
        canvas.height = size
        const ctx = canvas.getContext("2d")!
        ctx.drawImage(bitmap, 0, 0, size, size)
        const blob = await new Promise<Blob>((resolve, reject) => {
          canvas.toBlob((b) => {
            if (b) resolve(b)
            else reject(new Error(`ICO size ${size} failed`))
          }, "image/png")
        })
        const buffer = await blob.arrayBuffer()
        return { size, buffer }
      })
    )

    return encodeIco(images)
  }

  const canvas = document.createElement("canvas")
  canvas.width = bitmap.width
  canvas.height = bitmap.height
  const ctx = canvas.getContext("2d")!

  // JPG/JPEG 不支持透明度，绘制前先填充背景色
  if (outputFormat === "jpeg" && backgroundColor) {
    ctx.fillStyle = backgroundColor
    ctx.fillRect(0, 0, canvas.width, canvas.height)
  }

  ctx.drawImage(bitmap, 0, 0)

  if (outputFormat === "png") {
    return new Promise((resolve, reject) => {
      canvas.toBlob((blob) => {
        if (blob) resolve(blob)
        else reject(new Error("PNG conversion failed"))
      }, "image/png")
    })
  }

  if (outputFormat === "jpeg") {
    return new Promise((resolve, reject) => {
      canvas.toBlob(
        (blob) => {
          if (blob) resolve(blob)
          else reject(new Error("JPEG conversion failed"))
        },
        "image/jpeg",
        quality
      )
    })
  }

  // webp
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob)
        else reject(new Error("WebP conversion failed"))
      },
      "image/webp",
      quality
    )
  })
}

/**
 * 检测浏览器是否支持 Canvas 编码 WebP
 */
let _canvasWebPSupport: boolean | null = null

export async function canCanvasEncodeWebP(): Promise<boolean> {
  if (_canvasWebPSupport !== null) return _canvasWebPSupport
  try {
    const c = document.createElement("canvas")
    c.width = 1
    c.height = 1
    const blob = await new Promise<Blob | null>((resolve) => {
      c.toBlob((b) => resolve(b), "image/webp")
    })
    _canvasWebPSupport = blob?.type === "image/webp"
  } catch {
    _canvasWebPSupport = false
  }
  return _canvasWebPSupport
}
