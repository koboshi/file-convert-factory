export type RealFormat = "heic" | "jpeg" | "png" | "webp" | "unknown"

/**
 * 读取文件头前 12 字节，检测图片真实格式
 */
export async function detectRealFormat(file: File): Promise<RealFormat> {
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

  // HEIF/HEIC: ftyp box 位于文件头，第 4-7 字节为 "ftyp"
  if (
    bytes[4] === 0x66 &&
    bytes[5] === 0x74 &&
    bytes[6] === 0x79 &&
    bytes[7] === 0x70
  ) {
    return "heic"
  }

  return "unknown"
}

/**
 * 检查文件扩展名是否为 HEIC 相关格式
 */
export function isHeicExtension(name: string): boolean {
  const ext = name.split(".").pop()?.toLowerCase()
  return ext === "heic" || ext === "heif" || ext === "hif"
}

/**
 * 递归遍历目录，返回所有文件
 */
function readEntriesPromise(
  reader: FileSystemDirectoryReader
): Promise<FileSystemEntry[]> {
  return new Promise((resolve, reject) => {
    reader.readEntries(resolve, reject)
  })
}

function filePromise(entry: FileSystemFileEntry): Promise<File> {
  return new Promise((resolve, reject) => {
    entry.file(resolve, reject)
  })
}

async function traverseFileEntry(entry: FileSystemEntry): Promise<File[]> {
  if (entry.isFile) {
    const file = await filePromise(entry as FileSystemFileEntry)
    return [file]
  }
  if (entry.isDirectory) {
    const dirReader = (entry as FileSystemDirectoryEntry).createReader()
    const files: File[] = []
    let entries: FileSystemEntry[] = []
    do {
      entries = await readEntriesPromise(dirReader)
      for (const childEntry of entries) {
        const childFiles = await traverseFileEntry(childEntry)
        files.push(...childFiles)
      }
    } while (entries.length > 0)
    return files
  }
  return []
}

/**
 * 从 DataTransferItemList 中提取文件（支持文件夹递归）
 */
export async function getFilesFromDataTransferItems(
  items: DataTransferItemList
): Promise<File[]> {
  const files: File[] = []
  const entryPromises: Promise<File[]>[] = []

  for (let i = 0; i < items.length; i++) {
    const item = items[i]
    const entry = item.webkitGetAsEntry()
    if (entry) {
      entryPromises.push(traverseFileEntry(entry))
    }
  }

  const results = await Promise.all(entryPromises)
  for (const result of results) {
    files.push(...result)
  }

  return files
}
