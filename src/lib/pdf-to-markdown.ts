/**
 * PDF 转 Markdown 工具函数
 * 在浏览器端调用 @opendocsg/pdf2md，无需服务器。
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

export interface PdfToMarkdownResult {
  markdown: string
  pageCount: number
}

/**
 * 判断字符是否属于 CJK 部首/兼容汉字/笔画区间
 * 这些区间内的字符需要通过 NFKC 归一化恢复为标准汉字
 */
function isCjkCompatibilityOrRadical(codePoint: number): boolean {
  return (
    (codePoint >= 0x2e80 && codePoint <= 0x2eff) || // CJK Radicals Supplement
    (codePoint >= 0x2f00 && codePoint <= 0x2fdf) || // Kangxi Radicals
    (codePoint >= 0x31c0 && codePoint <= 0x31ef) || // CJK Strokes
    (codePoint >= 0xf900 && codePoint <= 0xfaff) || // CJK Compatibility Ideographs
    (codePoint >= 0x2f800 && codePoint <= 0x2fa1f) // CJK Compatibility Ideographs Supplement
  )
}

/**
 * 清理 pdf2md 提取出的脏字符
 *
 * PDF 文本提取常会带入控制字符、PUA 图标以及 CJK 部首/兼容字形，
 * 这些字符在 Markdown 中通常没有语义，需要按最佳实践清理/归一化。
 */
function cleanMarkdown(text: string): string {
  // 仅对 CJK 部首/兼容区做 NFKC 归一化，避免破坏全角标点等其他字符
  let cleaned = Array.from(text)
    .map((ch) => {
      const codePoint = ch.codePointAt(0) ?? 0
      if (isCjkCompatibilityOrRadical(codePoint)) {
        return ch.normalize("NFKC")
      }
      return ch
    })
    .join("")

  // NFKC 未覆盖的部首手动映射（如 U+2ED3 ⻓ -> 长）
  cleaned = cleaned.replace(/\u2ED3/g, "长")

  // 删除零宽字符与变体选择符
  cleaned = cleaned.replace(/[\u200B-\u200F\uFEFF\u2060\uFE00-\uFE0F]/g, "")

  // 删除 Private Use Area（PUA）字符
  cleaned = cleaned.replace(
    /[\uE000-\uF8FF]|[\u{F0000}-\u{FFFFD}]|[\u{100000}-\u{10FFFD}]/gu,
    ""
  )

  // 非断空格转普通空格
  cleaned = cleaned.replace(/\u00A0/g, " ")

  // 删除控制字符（保留换行 \n 与制表符 \t）
  cleaned = cleaned.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x9F]/g, "")

  // 归一化换行
  cleaned = cleaned.replace(/\r\n/g, "\n").replace(/\r/g, "\n")

  // 去除行尾空白
  cleaned = cleaned.replace(/[ \t]+$/gm, "")

  return cleaned
}

/**
 * 将单个 PDF 文件转换为 Markdown 字符串
 *
 * @param file - PDF 文件
 * @returns 包含 markdown 字符串和页数的结果
 */
export async function convertPdfToMarkdown(
  file: File
): Promise<PdfToMarkdownResult> {
  // 动态导入，避免进入 SSR bundle
  const pdf2md = (await import("@opendocsg/pdf2md")).default
  const arrayBuffer = await file.arrayBuffer()
  const rawMarkdown = await pdf2md(new Uint8Array(arrayBuffer))

  // 先清理提取出的脏字符
  const cleanedMarkdown = cleanMarkdown(rawMarkdown)

  // 清理 PAGE_BREAK 标记，保留空行作为视觉分隔
  const cleaned = cleanedMarkdown
    .split(/\n?<!-- PAGE_BREAK -->\n?/g)
    .join("\n\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim()

  // 通过原始标记数量估算页数；若无法估算则返回 1
  const pageCount = Math.max(
    1,
    (cleanedMarkdown.match(/<!-- PAGE_BREAK -->/g) || []).length + 1
  )

  return { markdown: cleaned, pageCount }
}
