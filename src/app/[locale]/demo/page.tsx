"use client"

import { useState, useCallback } from "react"
import { heicTo } from "heic-to"
import { useTranslations } from "next-intl"

type RealFormat = "heic" | "jpeg" | "png" | "webp" | "unknown"

/**
 * 读取文件头前 12 字节，检测图片真实格式
 */
async function detectRealFormat(file: File): Promise<RealFormat> {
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
  // bytes 0-3: "RIFF", bytes 8-11: "WEBP"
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

export default function DemoPage() {
  const t = useTranslations("demo")
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [fileName, setFileName] = useState<string>("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const getFormatErrorMessage = useCallback(
    (format: RealFormat): string => {
      switch (format) {
        case "jpeg":
          return t("error.jpeg")
        case "png":
          return t("error.png")
        case "webp":
          return t("error.webp")
        case "unknown":
        default:
          return t("error.unknown")
      }
    },
    [t]
  )

  const handleFileChange = useCallback(
    async (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0]
      if (!file) return

      setError(null)
      setPreviewUrl(null)
      setFileName("")
      setIsLoading(true)

      try {
        // 先检测文件真实格式
        const realFormat = await detectRealFormat(file)

        if (realFormat !== "heic") {
          setError(getFormatErrorMessage(realFormat))
          setIsLoading(false)
          return
        }

        // 真正的 HEIC/HEIF 才调用 WASM 解码
        const jpegBlob = await heicTo({
          blob: file,
          type: "image/jpeg",
          quality: 0.92,
        })

        const url = URL.createObjectURL(jpegBlob)
        setPreviewUrl(url)
        setFileName(file.name.replace(/\.(heic|heif|heifs|hif)$/i, ".jpg"))
      } catch (err) {
        console.error(err)
        setError(t("error.conversionFailed"))
      } finally {
        setIsLoading(false)
      }
    },
    [t, getFormatErrorMessage]
  )

  return (
    <div className="flex flex-col items-center gap-8 p-8 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold">{t("title")}</h1>

      <label className="cursor-pointer rounded-lg bg-blue-600 px-6 py-3 text-white font-medium hover:bg-blue-700 transition-colors">
        {isLoading ? t("converting") : t("selectFile")}
        <input
          type="file"
          accept="image/heic,image/heif"
          onChange={handleFileChange}
          disabled={isLoading}
          className="hidden"
        />
      </label>

      {error && (
        <div className="rounded-lg bg-red-50 px-4 py-3 text-red-700 border border-red-200">
          {error}
        </div>
      )}

      {previewUrl && (
        <div className="flex flex-col items-center gap-4 w-full">
          {/* eslint-disable-next-line @next/next/no-img-element -- blob URL 不适合 next/image */}
          <img
            src={previewUrl}
            alt="Converted preview"
            className="max-w-full rounded-lg shadow-lg"
          />
          <a
            href={previewUrl}
            download={fileName}
            className="rounded-lg bg-green-600 px-6 py-3 text-white font-medium hover:bg-green-700 transition-colors"
          >
            {t("downloadJpg")}
          </a>
        </div>
      )}
    </div>
  )
}
