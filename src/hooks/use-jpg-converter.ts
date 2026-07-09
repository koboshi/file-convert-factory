"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import pLimit from "p-limit"
import { formatBytes } from "@/lib/format-bytes"
import {
  detectInputFormat,
  convertImageToFormat,
  canCanvasEncodeWebP,
} from "@/lib/jpg-utils"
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
  return `jpg-${Date.now()}-${++idCounter}`
}

const limit = pLimit(2)

export type JpgOutputFormat = "png" | "webp" | "ico" | "jpeg"

export function useJpgConverter(
  outputFormat: JpgOutputFormat = "png",
  options?: {
    defaultErrorMessage?: string
    backgroundColor?: string
    downloadPrefix?: string
  }
) {
  const defaultErrorMessage =
    options?.defaultErrorMessage ?? "Conversion failed"
  const backgroundColor = options?.backgroundColor ?? "#ffffff"
  const downloadPrefix = options?.downloadPrefix ?? "jpg-to-"
  const [files, setFiles] = useState<FileItem[]>([])
  const [quality, setQuality] = useState(0.9)
  const [icoSizes, setIcoSizes] = useState<number[]>([])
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

  // 添加图片文件，只接受 jpg/jpeg/png/webp/bmp
  const addFiles = useCallback(async (newFiles: File[]) => {
    const validItems: FileItem[] = []

    for (const file of newFiles) {
      const realFormat = await detectInputFormat(file)
      if (
        realFormat === "jpeg" ||
        realFormat === "png" ||
        realFormat === "webp" ||
        realFormat === "bmp"
      ) {
        validItems.push({
          id: generateId(),
          file,
          name: file.name,
          size: file.size,
          status: "pending" as const,
        })
      }
      // 不支持的格式静默跳过，不加入列表，不报错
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
      // 标记为 converting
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

        const convertedBlob = await convertImageToFormat(
          item.file,
          outputFormat,
          outputFormat === "png" || outputFormat === "ico" ? 1 : quality,
          outputFormat === "ico" ? icoSizes : undefined,
          outputFormat === "jpeg" ? backgroundColor : undefined
        )

        const downloadUrl = URL.createObjectURL(convertedBlob)

        // 生成预览缩略图
        let previewUrl: string | undefined
        try {
          previewUrl = URL.createObjectURL(convertedBlob)
        } catch {
          // 忽略预览生成失败
        }

        const ext =
          outputFormat === "png"
            ? ".png"
            : outputFormat === "webp"
              ? ".webp"
              : outputFormat === "jpeg"
                ? ".jpg"
                : ".ico"
        const outputName = item.name.replace(/\.(jpg|jpeg|png|webp|bmp)$/i, ext)

        setFiles((prev) =>
          prev.map((f) =>
            f.id === item.id
              ? {
                  ...f,
                  status: "done" as const,
                  downloadUrl,
                  previewUrl,
                  outputName,
                  size: convertedBlob.size,
                }
              : f
          )
        )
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
    [quality, outputFormat, webpSupported, icoSizes]
  )

  const retryFile = useCallback(
    (id: string) => {
      const item = filesRef.current.find((f) => f.id === id)
      if (!item || item.status !== "error") return

      // 直接启动转换，跳过 queued 中间状态
      limit(() => processItem(item))
    },
    [processItem]
  )

  const convertAll = useCallback(() => {
    const pendingItems = filesRef.current.filter((f) => f.status === "pending")
    if (pendingItems.length === 0) return

    // 将 pending 标记为 queued（UI 上显示等待）
    setFiles((prev) =>
      prev.map((f) =>
        f.status === "pending" ? { ...f, status: "queued" as const } : f
      )
    )

    // 逐个处理，p-limit 控制并发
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

        // 处理 ZIP 内文件名冲突：同名文件自动添加 (1), (2)... 序号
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
    a.download = `${downloadPrefix}${outputFormat === "jpeg" ? "jpg" : outputFormat}-${Date.now()}.zip`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }, [downloadFile, outputFormat])

  // 组件卸载时清理所有 blob URL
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
    icoSizes,
    setIcoSizes,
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
