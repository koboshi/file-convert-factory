"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import pLimit from "p-limit"
import { formatBytes } from "@/lib/format-bytes"
import {
  isPdfFile,
  convertPdfToImages,
  type PdfOutputFormat,
} from "@/lib/pdf-utils"
import { canCanvasEncodeWebP } from "@/lib/jpg-utils"
import JSZip from "jszip"

export type FileStatus = "pending" | "queued" | "converting" | "done" | "error"

export interface FileItem {
  id: string
  file: File
  name: string
  size: number
  status: FileStatus
  previewUrl?: string
  downloadUrl?: string
  outputName?: string
  error?: string
}

let idCounter = 0
function generateId() {
  return `pdf-${Date.now()}-${++idCounter}`
}

const limit = pLimit(1)

export function usePdfConverter(
  outputFormat: PdfOutputFormat = "jpg",
  options?: {
    defaultErrorMessage?: string
    downloadPrefix?: string
  }
) {
  const defaultErrorMessage =
    options?.defaultErrorMessage ?? "Conversion failed"
  const downloadPrefix = options?.downloadPrefix ?? "pdf-to-"
  const [files, setFiles] = useState<FileItem[]>([])
  const [quality, setQuality] = useState(0.9)
  const filesRef = useRef<FileItem[]>(files)
  const [webpSupported, setWebpSupported] = useState(true)

  useEffect(() => {
    filesRef.current = files
  }, [files])

  // WebP 特性检测
  useEffect(() => {
    if (outputFormat === "webp") {
      canCanvasEncodeWebP().then((supported) => {
        setWebpSupported(supported)
      })
    }
  }, [outputFormat])

  // 添加 PDF 文件，只接受真实 PDF
  const addFiles = useCallback(async (newFiles: File[]) => {
    const validItems: FileItem[] = []

    for (const file of newFiles) {
      if (await isPdfFile(file)) {
        validItems.push({
          id: generateId(),
          file,
          name: file.name,
          size: file.size,
          status: "pending" as const,
        })
      }
      // 非 PDF 文件静默跳过
    }

    setFiles((prev) => [...validItems, ...prev])
    return validItems.length
  }, [])

  const removeFile = useCallback((id: string) => {
    setFiles((prev) => {
      const item = prev.find((f) => f.id === id)
      if (item?.downloadUrl) {
        URL.revokeObjectURL(item.downloadUrl)
      }
      if (item?.previewUrl) {
        URL.revokeObjectURL(item.previewUrl)
      }
      return prev.filter((f) => f.id !== id)
    })
  }, [])

  // 核心转换逻辑
  const processItem = useCallback(
    async (item: FileItem) => {
      setFiles((prev) =>
        prev.map((f) =>
          f.id === item.id ? { ...f, status: "converting" as const } : f
        )
      )

      try {
        if (outputFormat === "webp" && !webpSupported) {
          throw new Error(
            "Your browser does not support WebP encoding. Please use a modern browser."
          )
        }

        const pages = await convertPdfToImages(
          item.file,
          outputFormat,
          outputFormat === "png" ? 1 : quality
        )

        const ext =
          outputFormat === "jpg"
            ? ".jpg"
            : outputFormat === "png"
              ? ".png"
              : ".webp"
        const baseName = item.name.replace(/\.pdf$/i, "")

        const pageItems: FileItem[] = pages.map((page, index) => {
          const downloadUrl = URL.createObjectURL(page.blob)
          let previewUrl: string | undefined
          try {
            previewUrl = URL.createObjectURL(page.blob)
          } catch {
            // 忽略预览生成失败
          }

          const outputName =
            pages.length === 1
              ? `${baseName}${ext}`
              : `${baseName}_page_${page.pageNum}${ext}`

          return {
            id: `${item.id}-page-${index}`,
            file: item.file,
            name: outputName,
            size: page.blob.size,
            status: "done" as const,
            downloadUrl,
            previewUrl,
            outputName,
          }
        })

        // 将原 PDF item 替换为每页独立 item
        setFiles((prev) => {
          const index = prev.findIndex((f) => f.id === item.id)
          if (index === -1) return prev
          return [
            ...prev.slice(0, index),
            ...pageItems,
            ...prev.slice(index + 1),
          ]
        })
      } catch (err) {
        setFiles((prev) =>
          prev.map((f) =>
            f.id === item.id
              ? {
                  ...f,
                  status: "error" as const,
                  error:
                    err instanceof Error ? err.message : defaultErrorMessage,
                }
              : f
          )
        )
      }
    },
    [quality, outputFormat, webpSupported, defaultErrorMessage]
  )

  const retryFile = useCallback(
    (id: string) => {
      const item = filesRef.current.find((f) => f.id === id)
      if (!item || item.status !== "error") return
      limit(() => processItem(item))
    },
    [processItem]
  )

  const convertAll = useCallback(() => {
    const pendingItems = filesRef.current.filter((f) => f.status === "pending")
    if (pendingItems.length === 0) return

    setFiles((prev) =>
      prev.map((f) =>
        f.status === "pending" ? { ...f, status: "queued" as const } : f
      )
    )

    for (const item of pendingItems) {
      limit(() => processItem(item))
    }
  }, [processItem])

  const clearFailed = useCallback(() => {
    setFiles((prev) => prev.filter((f) => f.status !== "error"))
  }, [])

  const clearAll = useCallback(() => {
    setFiles((prev) => {
      for (const item of prev) {
        if (item.downloadUrl) URL.revokeObjectURL(item.downloadUrl)
        if (item.previewUrl) URL.revokeObjectURL(item.previewUrl)
      }
      return []
    })
  }, [])

  const downloadFile = useCallback((item: FileItem) => {
    if (!item.downloadUrl || !item.outputName) return
    const a = document.createElement("a")
    a.href = item.downloadUrl
    a.download = item.outputName
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
  }, [])

  const downloadAll = useCallback(async () => {
    const doneFiles = filesRef.current.filter(
      (f) => f.status === "done" && f.downloadUrl
    )
    if (doneFiles.length === 0) return

    if (doneFiles.length === 1) {
      downloadFile(doneFiles[0])
      return
    }

    const zip = new JSZip()
    const usedNames = new Set<string>()

    for (const item of doneFiles) {
      if (item.downloadUrl && item.outputName) {
        const response = await fetch(item.downloadUrl)
        const blob = await response.blob()

        let finalName = item.outputName
        if (usedNames.has(finalName)) {
          const extMatch = finalName.match(/\.[^.]+$/)
          const ext = extMatch ? extMatch[0] : ""
          const base = extMatch ? finalName.slice(0, -ext.length) : finalName
          let counter = 1
          do {
            finalName = `${base} (${counter})${ext}`
            counter++
          } while (usedNames.has(finalName))
        }
        usedNames.add(finalName)

        zip.file(finalName, blob)
      }
    }

    const zipBlob = await zip.generateAsync({ type: "blob" })
    const url = URL.createObjectURL(zipBlob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${downloadPrefix}${outputFormat}-${Date.now()}.zip`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }, [downloadFile, outputFormat, downloadPrefix])

  useEffect(() => {
    return () => {
      for (const item of filesRef.current) {
        if (item.downloadUrl) URL.revokeObjectURL(item.downloadUrl)
        if (item.previewUrl) URL.revokeObjectURL(item.previewUrl)
      }
    }
  }, [])

  const doneCount = files.filter((f) => f.status === "done").length
  const failedCount = files.filter((f) => f.status === "error").length
  const pendingCount = files.filter((f) => f.status === "pending").length
  const isConverting = files.some((f) => f.status === "converting")

  return {
    files,
    quality,
    setQuality,
    addFiles,
    removeFile,
    retryFile,
    convertAll,
    clearFailed,
    clearAll,
    downloadFile,
    downloadAll,
    doneCount,
    failedCount,
    pendingCount,
    isConverting,
    formatBytes,
    webpSupported,
  }
}
