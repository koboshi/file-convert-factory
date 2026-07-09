"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import pLimit from "p-limit"
import JSZip from "jszip"
import { formatBytes } from "@/lib/format-bytes"
import { isPdfFile, convertPdfToMarkdown } from "@/lib/pdf-to-markdown"

export type FileStatus = "pending" | "queued" | "converting" | "done" | "error"

export interface FileItem {
  id: string
  file: File
  name: string
  size: number
  status: FileStatus
  outputName?: string
  downloadUrl?: string
  markdown?: string
  pageCount?: number
  error?: string
}

let idCounter = 0
function generateId() {
  return `pdf2md-${Date.now()}-${++idCounter}`
}

const limit = pLimit(1)

export function usePdfToMarkdownConverter(options?: {
  defaultErrorMessage?: string
  downloadPrefix?: string
}) {
  const defaultErrorMessage =
    options?.defaultErrorMessage ?? "Conversion failed"
  const downloadPrefix = options?.downloadPrefix ?? "pdf-to-markdown-"
  const [files, setFiles] = useState<FileItem[]>([])
  const filesRef = useRef<FileItem[]>(files)

  useEffect(() => {
    filesRef.current = files
  }, [files])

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
      return prev.filter((f) => f.id !== id)
    })
  }, [])

  const processItem = useCallback(
    async (item: FileItem) => {
      setFiles((prev) =>
        prev.map((f) =>
          f.id === item.id ? { ...f, status: "converting" as const } : f
        )
      )

      try {
        const { markdown, pageCount } = await convertPdfToMarkdown(item.file)
        const baseName = item.name.replace(/\.pdf$/i, "")
        const outputName = `${baseName}.md`
        const blob = new Blob([markdown], { type: "text/markdown" })
        const downloadUrl = URL.createObjectURL(blob)

        setFiles((prev) =>
          prev.map((f) =>
            f.id === item.id
              ? {
                  ...f,
                  status: "done" as const,
                  outputName,
                  downloadUrl,
                  markdown,
                  pageCount,
                  size: blob.size,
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
    [defaultErrorMessage]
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
    a.download = `${downloadPrefix}${Date.now()}.zip`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }, [downloadFile, downloadPrefix])

  useEffect(() => {
    return () => {
      for (const item of filesRef.current) {
        if (item.downloadUrl) URL.revokeObjectURL(item.downloadUrl)
      }
    }
  }, [])

  const doneCount = files.filter((f) => f.status === "done").length
  const failedCount = files.filter((f) => f.status === "error").length
  const pendingCount = files.filter((f) => f.status === "pending").length
  const isConverting = files.some((f) => f.status === "converting")

  return {
    files,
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
  }
}
