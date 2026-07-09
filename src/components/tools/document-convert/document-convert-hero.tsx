"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { useDropzone } from "react-dropzone"
import { useTranslations } from "next-intl"
import { motion, AnimatePresence } from "framer-motion"
import { Chip, Modal } from "@heroui/react"
import ToolButton from "@/components/tools/tool-button"
import {
  Upload,
  FileText,
  AlertCircle,
  Download,
  X,
  RotateCcw,
  Loader2,
  CheckCircle2,
  Trash2,
  FileArchive,
  FolderOpen,
  Check,
} from "lucide-react"
import { usePdfToMarkdownConverter } from "@/hooks/use-pdf-to-markdown-converter"
import { useMarkdownToPdfConverter } from "@/hooks/use-markdown-to-pdf-converter"

export type DocumentAccentColor = "ocean" | "plum"

export interface DocumentConvertHeroConfig {
  tNamespace: string
  mode: "pdf-to-markdown" | "markdown-to-pdf"
  accentColor: DocumentAccentColor
  accept: Record<string, string[]>
  downloadPrefix: string
}

const ACCENT_MAP: Record<
  DocumentAccentColor,
  {
    dot: string
    bg500_10: string
    bg500_5: string
    border500_40: string
    text400: string
    text300: string
    rgb: string
    shadow: string
  }
> = {
  ocean: {
    dot: "bg-ocean-400",
    bg500_10: "bg-ocean-500/10",
    bg500_5: "bg-ocean-500/5",
    border500_40: "border-ocean-500/40",
    text400: "text-ocean-400",
    text300: "text-ocean-300",
    rgb: "14 165 233",
    shadow: "rgba(14_165_233_0.06)",
  },
  plum: {
    dot: "bg-plum-400",
    bg500_10: "bg-plum-500/10",
    bg500_5: "bg-plum-500/5",
    border500_40: "border-plum-500/40",
    text400: "text-plum-400",
    text300: "text-plum-300",
    rgb: "217 70 239",
    shadow: "rgba(217_70_239_0.06)",
  },
}

type FileStatus = "pending" | "queued" | "converting" | "done" | "error"

interface FileItem {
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

function StatusChip({
  status,
  t,
}: {
  status: FileStatus
  t: ReturnType<typeof useTranslations>
}) {
  switch (status) {
    case "pending":
      return (
        <Chip color="default" variant="secondary" size="sm">
          {t("statusPending")}
        </Chip>
      )
    case "queued":
      return (
        <Chip color="default" variant="secondary" size="sm">
          {t("statusQueued")}
        </Chip>
      )
    case "converting":
      return (
        <Chip color="warning" variant="soft" size="sm">
          <Loader2 className="w-3 h-3 animate-spin mr-1" />
          {t("statusConverting")}
        </Chip>
      )
    case "done":
      return (
        <Chip color="success" variant="soft" size="sm">
          <CheckCircle2 className="w-3 h-3 mr-1" />
          {t("statusDone")}
        </Chip>
      )
    case "error":
      return (
        <Chip color="danger" variant="soft" size="sm">
          <AlertCircle className="w-3 h-3 mr-1" />
          {t("statusError")}
        </Chip>
      )
  }
}

function FileCard({
  item,
  mode,
  onRemove,
  onRetry,
  onDownload,
  onPreview,
  formatBytes,
  t,
  accentColor,
}: {
  item: FileItem
  mode: DocumentConvertHeroConfig["mode"]
  onRemove: (id: string) => void
  onRetry: (id: string) => void
  onDownload: (item: FileItem) => void
  onPreview: (item: FileItem) => void
  formatBytes: (bytes: number) => string
  t: ReturnType<typeof useTranslations>
  accentColor: DocumentAccentColor
}) {
  const [showRemoveModal, setShowRemoveModal] = useState(false)

  const handleRemoveConfirm = useCallback(() => {
    onRemove(item.id)
    setShowRemoveModal(false)
  }, [item.id, onRemove])

  const color = ACCENT_MAP[accentColor]

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.2 }}
      className="flex items-center gap-3 p-3 rounded-xl bg-elevated border border-divider hover:border-divider-hover transition-colors"
    >
      {/* thumbnail */}
      <div className="flex-shrink-0 w-14 h-14 rounded-lg bg-white/[0.04] flex items-center justify-center overflow-hidden">
        {item.status === "error" ? (
          <AlertCircle className="w-5 h-5 text-rose-500" />
        ) : item.status === "converting" || item.status === "queued" ? (
          <Loader2 className={`w-5 h-5 ${color.text400} animate-spin`} />
        ) : item.status === "done" ? (
          <FileText className={`w-5 h-5 ${color.text400}`} />
        ) : (
          <FileText className="w-5 h-5 text-zinc-400" />
        )}
      </div>

      {/* info */}
      <div className="flex-1 min-w-0">
        <p className="text-sm text-zinc-200 truncate font-medium">
          {item.status === "done" && item.outputName
            ? item.outputName
            : item.name}
        </p>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-xs text-zinc-400">
            {formatBytes(item.size)}
          </span>
          <StatusChip status={item.status} t={t} />
          {mode === "pdf-to-markdown" &&
            item.status === "done" &&
            item.pageCount !== undefined && (
              <span className="text-xs text-zinc-500">
                {t("pageCount", { count: item.pageCount })}
              </span>
            )}
          {item.error && (
            <span className="text-xs text-rose-400 truncate">{item.error}</span>
          )}
        </div>
      </div>

      {/* actions */}
      <div className="flex items-center gap-2">
        {item.status === "done" && (
          <>
            {mode === "pdf-to-markdown" && item.markdown && (
              <button
                onClick={() => onPreview(item)}
                className="p-1.5 rounded-lg bg-transparent hover:bg-white/[0.06] text-zinc-400 hover:text-zinc-200 transition-colors cursor-pointer"
                aria-label={t("preview")}
              >
                <FileText className="w-4 h-4" />
              </button>
            )}
            <button
              onClick={() => onDownload(item)}
              className="p-1.5 rounded-lg bg-transparent hover:bg-white/[0.06] text-zinc-400 hover:text-zinc-200 transition-colors cursor-pointer"
              aria-label={t("downloadAll")}
            >
              <Download className="w-4 h-4" />
            </button>
          </>
        )}
        {item.status === "error" && (
          <button
            onClick={() => onRetry(item.id)}
            className="p-1.5 rounded-lg bg-transparent hover:bg-white/[0.06] text-zinc-400 hover:text-zinc-200 transition-colors cursor-pointer"
            aria-label={t("clearFailed")}
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        )}
        <div className="w-px h-4 bg-white/[0.06]" />
        <button
          onClick={() => setShowRemoveModal(true)}
          className="p-1.5 rounded-lg bg-transparent hover:bg-white/[0.06] text-zinc-400 hover:text-rose-400 transition-colors cursor-pointer"
          aria-label={t("confirmRemove")}
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Remove Confirmation Modal */}
      <Modal.Backdrop
        isOpen={showRemoveModal}
        onOpenChange={setShowRemoveModal}
      >
        <Modal.Container placement="center">
          <Modal.Dialog className="sm:max-w-[400px] bg-overlay border border-white/[0.08] shadow-2xl">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Icon className="bg-rose-500/10 text-rose-400">
                <AlertCircle className="size-5" />
              </Modal.Icon>
              <Modal.Heading className="text-zinc-100">
                {t("removeModalTitle")}
              </Modal.Heading>
            </Modal.Header>
            <Modal.Body>
              <p className="text-sm text-zinc-400">
                {t("removeModalDescription", { name: item.name })}
              </p>
            </Modal.Body>
            <Modal.Footer className="flex gap-2">
              <ToolButton
                variant="cancel"
                onPress={() => setShowRemoveModal(false)}
                slot="close"
              >
                {t("cancel")}
              </ToolButton>
              <ToolButton variant="confirmDanger" onPress={handleRemoveConfirm}>
                {t("confirmRemove")}
              </ToolButton>
            </Modal.Footer>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </motion.div>
  )
}

export default function DocumentConvertHero({
  config,
}: {
  config: DocumentConvertHeroConfig
}) {
  const { tNamespace, mode, accentColor, accept, downloadPrefix } = config
  const t = useTranslations(tNamespace)

  const pdfConverter = usePdfToMarkdownConverter({
    defaultErrorMessage: t("error.conversionFailed"),
    downloadPrefix,
  })
  const mdConverter = useMarkdownToPdfConverter({
    defaultErrorMessage: t("error.conversionFailed"),
    downloadPrefix,
  })

  const isPdfToMarkdown = mode === "pdf-to-markdown"
  const converter = isPdfToMarkdown ? pdfConverter : mdConverter

  const {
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
  } = converter

  const [showClearAllModal, setShowClearAllModal] = useState(false)
  const [noFileNotice, setNoFileNotice] = useState(false)
  const [addedNotice, setAddedNotice] = useState<{
    count: number
    show: boolean
  }>({ count: 0, show: false })
  const [previewItem, setPreviewItem] = useState<FileItem | null>(null)
  const folderInputRef = useRef<HTMLInputElement>(null)
  const fileListRef = useRef<HTMLDivElement>(null)
  const addedNoticeTimerRef = useRef<NodeJS.Timeout | null>(null)

  const color = ACCENT_MAP[accentColor]

  const handleDrop = useCallback(
    async (acceptedFiles: File[]) => {
      const added = await addFiles(acceptedFiles)
      if (added === 0) {
        setNoFileNotice(true)
        setTimeout(() => setNoFileNotice(false), 4000)
        return
      }

      if (addedNoticeTimerRef.current) {
        clearTimeout(addedNoticeTimerRef.current)
      }
      setAddedNotice({ count: added, show: true })
      addedNoticeTimerRef.current = setTimeout(() => {
        setAddedNotice((prev) => ({ ...prev, show: false }))
      }, 2500)

      setTimeout(() => {
        fileListRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
        })
      }, 100)
    },
    [addFiles]
  )

  useEffect(() => {
    return () => {
      if (addedNoticeTimerRef.current) {
        clearTimeout(addedNoticeTimerRef.current)
      }
    }
  }, [])

  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    onDrop: handleDrop,
    accept,
    noClick: true,
  })

  const handleClickBrowse = useCallback(() => {
    open()
  }, [open])

  const handleChooseFolder = useCallback(() => {
    folderInputRef.current?.click()
  }, [])

  const handleFolderChange = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      const selectedFiles = Array.from(e.target.files || [])
      if (selectedFiles.length === 0) return
      const added = await addFiles(selectedFiles)
      if (added === 0) {
        setNoFileNotice(true)
        setTimeout(() => setNoFileNotice(false), 4000)
        return
      }
      if (addedNoticeTimerRef.current) {
        clearTimeout(addedNoticeTimerRef.current)
      }
      setAddedNotice({ count: added, show: true })
      addedNoticeTimerRef.current = setTimeout(() => {
        setAddedNotice((prev) => ({ ...prev, show: false }))
      }, 2500)
      setTimeout(() => {
        fileListRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
        })
      }, 100)
      e.target.value = ""
    },
    [addFiles]
  )

  const handleClearAllConfirm = useCallback(() => {
    clearAll()
    setShowClearAllModal(false)
  }, [clearAll])

  const handleConvert = useCallback(() => {
    convertAll()
  }, [convertAll])

  const handlePreview = useCallback((item: FileItem) => {
    setPreviewItem(item)
  }, [])

  const queuedCount = files.filter((f) => f.status === "queued").length
  const convertingCount = files.filter((f) => f.status === "converting").length

  const hasFiles = files.length > 0

  return (
    <div className="space-y-4">
      {/* an niu hang */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 flex-wrap">
          <ToolButton variant="action" onPress={handleClickBrowse}>
            <span
              className={`flex items-center justify-center w-6 h-6 rounded-md ${color.bg500_10}`}
            >
              <FileText className={`w-3.5 h-3.5 ${color.text400}`} />
            </span>
            {isPdfToMarkdown ? t("chooseFiles") : t("chooseMarkdownFiles")}
          </ToolButton>
          <ToolButton variant="action" onPress={handleChooseFolder}>
            <span className="flex items-center justify-center w-6 h-6 rounded-md bg-sky-500/10">
              <FolderOpen className="w-3.5 h-3.5 text-sky-400" />
            </span>
            {t("chooseFolder")}
          </ToolButton>
        </div>
        <div className="flex items-center gap-2">
          <ToolButton
            variant="primary"
            accentColor={accentColor}
            onPress={handleConvert}
            isDisabled={pendingCount === 0 || isConverting}
          >
            <RotateCcw className="w-4 h-4" />
            {t("convert")}
          </ToolButton>
          <ToolButton
            variant="danger"
            onPress={() => setShowClearAllModal(true)}
            isDisabled={files.length === 0}
          >
            <Trash2 className="w-4 h-4" />
            {t("clearAll")}
          </ToolButton>
        </div>
      </div>

      {/* yin cang de wen jian xuan ze input（yong yu xuan ze wen jian jia） */}
      <input
        ref={folderInputRef}
        type="file"
        multiple
        className="hidden"
        onChange={handleFolderChange}
        {...({
          webkitdirectory: "",
          directory: "",
        } as React.InputHTMLAttributes<HTMLInputElement>)}
      />

      {/* Dropzone Panel */}
      <div className="rounded-xl bg-elevated border border-divider overflow-hidden min-h-[300px] lg:min-h-[360px] flex flex-col">
        {/* biao ti lan */}
        <div className="px-5 py-3 border-b border-white/[0.06] flex items-center gap-2">
          <div className={`w-1.5 h-1.5 rounded-full ${color.dot}`} />
          <span className="text-xs font-bold uppercase tracking-widest text-zinc-400">
            {t("uploadTitle")}
          </span>
        </div>

        {/* nei rong qu */}
        <div className="flex-1 flex flex-col items-center justify-center relative px-4 py-6">
          <div
            {...getRootProps()}
            onClick={(e) => {
              e.stopPropagation()
              handleClickBrowse()
            }}
            className={`
              relative rounded-2xl border-2 transition-all duration-base cursor-pointer
              flex flex-col items-center justify-center text-center
              w-full
              ${hasFiles ? "max-w-[440px] px-5 py-4" : "max-w-[320px] px-6 py-8"}
              ${
                isDragActive
                  ? `${color.border500_40} ${color.bg500_5} shadow-[inset_0_0_30px_${color.shadow}] scale-[1.02]`
                  : hasFiles
                    ? "border-solid border-divider-hover bg-white/[0.03]"
                    : "border-dashed border-white/[0.14] bg-white/[0.02] hover:border-white/30 hover:bg-white/[0.04]"
              }
            `}
          >
            <input {...getInputProps()} />

            {/* drag zhuang tai */}
            {isDragActive && (
              <div className="flex flex-col items-center justify-center">
                <div
                  className={`w-12 h-12 rounded-xl ${color.bg500_10} flex items-center justify-center mb-4`}
                >
                  <Upload className={`w-6 h-6 ${color.text400}`} />
                </div>
                <p className="text-base font-medium text-zinc-300 mb-1">
                  {t("dropzoneActive")}
                </p>
              </div>
            )}

            {/* kong zhuang tai */}
            {!isDragActive && !hasFiles && (
              <>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 bg-white/[0.04]">
                  <Upload className="w-6 h-6 text-zinc-400" />
                </div>
                <p className="text-base font-medium text-zinc-300 mb-1">
                  {isPdfToMarkdown
                    ? t("dropzoneTitle")
                    : t("dropzoneTitleMarkdown")}
                </p>
                <p className="text-sm text-zinc-400">{t("dropzoneHint")}</p>
              </>
            )}

            {/* you wen jian zhuang tai */}
            {!isDragActive && hasFiles && (
              <div className="w-full text-left">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 bg-white/[0.04]">
                    <Upload className="w-5 h-5 text-zinc-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-zinc-300">
                      {t("dropzoneTitleWithFiles", { count: files.length })}
                    </p>
                    <p className="text-xs text-zinc-400">
                      {t("dropzoneHintWithFiles")}
                    </p>
                  </div>
                </div>

                {/* zhuang tai hui zhang tiao */}
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 mb-3">
                  {pendingCount > 0 && (
                    <span className="flex items-center gap-1.5 text-xs text-zinc-400">
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${color.dot}`}
                      />
                      {t("pendingCount", { count: pendingCount })}
                    </span>
                  )}
                  {queuedCount > 0 && (
                    <span className="flex items-center gap-1.5 text-xs text-zinc-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-zinc-500" />
                      {t("queuedCount", { count: queuedCount })}
                    </span>
                  )}
                  {convertingCount > 0 && (
                    <span className="flex items-center gap-1.5 text-xs text-zinc-400">
                      <Loader2
                        className={`w-3 h-3 ${color.text400} animate-spin`}
                      />
                      {t("convertingCount", { count: convertingCount })}
                    </span>
                  )}
                  {doneCount > 0 && (
                    <span className="flex items-center gap-1.5 text-xs text-emerald-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      {t("doneCount", { count: doneCount })}
                    </span>
                  )}
                  {failedCount > 0 && (
                    <span className="flex items-center gap-1.5 text-xs text-rose-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                      {t("failedCount", { count: failedCount })}
                    </span>
                  )}
                </div>

                {/* nei qian Convert an niu */}
                {pendingCount > 0 && !isConverting && (
                  <div onClick={(e) => e.stopPropagation()}>
                    <ToolButton
                      variant="primary"
                      accentColor={accentColor}
                      size="sm"
                      onPress={handleConvert}
                    >
                      <RotateCcw className="w-4 h-4" />
                      {t("convert")}
                    </ToolButton>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* cuo wu/ge shi ti shi */}
      <AnimatePresence>
        {noFileNotice && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className={`flex items-center gap-2 px-4 py-3 rounded-xl ${color.bg500_10} border ${color.border500_40}`}
          >
            <AlertCircle className={`w-4 h-4 ${color.text400} flex-shrink-0`} />
            <p className={`text-sm ${color.text300}`}>
              {isPdfToMarkdown ? t("noPdfFound") : t("noMarkdownFound")}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* lin shi tian jia fan kui */}
      <AnimatePresence>
        {addedNotice.show && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20"
          >
            <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
            <p className="text-sm text-emerald-300">
              {addedNotice.count === 1
                ? t("fileAdded")
                : t("filesAdded", { count: addedNotice.count })}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* File list */}
      {files.length > 0 && (
        <div
          ref={fileListRef}
          className="rounded-xl bg-elevated border border-divider overflow-hidden flex flex-col"
        >
          {/* biao ti lan */}
          <div className="px-5 py-3 border-b border-white/[0.06] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span className="text-xs font-bold uppercase tracking-widest text-zinc-400">
                {t("fileListTitle", { count: files.length })}
              </span>
            </div>
            <div className="flex items-center gap-2">
              {pendingCount > 0 && (
                <span className="text-xs text-zinc-400">
                  {t("pendingCount", { count: pendingCount })}
                </span>
              )}
              {doneCount > 0 && (
                <span className="text-xs text-emerald-400">
                  {t("doneCount", { count: doneCount })}
                </span>
              )}
              {failedCount > 0 && (
                <span className="text-xs text-rose-400">
                  {t("failedCount", { count: failedCount })}
                </span>
              )}
              {doneCount > 0 && (
                <ToolButton
                  variant="primary"
                  accentColor={accentColor}
                  size="sm"
                  onPress={downloadAll}
                >
                  <FileArchive className="w-4 h-4" />
                  {t("downloadAll")}
                </ToolButton>
              )}
            </div>
          </div>

          {/* nei rong qu */}
          <div className="px-4 py-4">
            <motion.div layout className="space-y-2">
              <AnimatePresence mode="popLayout">
                {files.map((item) => (
                  <FileCard
                    key={item.id}
                    item={item}
                    mode={mode}
                    onRemove={removeFile}
                    onRetry={retryFile}
                    onDownload={downloadFile}
                    onPreview={handlePreview}
                    formatBytes={formatBytes}
                    t={t}
                    accentColor={accentColor}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          </div>

          {/* di bu batch actions */}
          <div className="px-4 py-3 border-t border-white/[0.06] flex flex-wrap items-center gap-2">
            {doneCount > 0 && (
              <ToolButton
                variant="primary"
                accentColor={accentColor}
                size="sm"
                onPress={downloadAll}
              >
                <FileArchive className="w-4 h-4" />
                {t("downloadAll")}
              </ToolButton>
            )}
            {failedCount > 0 && (
              <ToolButton variant="subtle" size="sm" onPress={clearFailed}>
                <Trash2 className="w-4 h-4" />
                {t("clearFailed")}
              </ToolButton>
            )}
          </div>
        </div>
      )}

      {/* Markdown Preview Modal */}
      {isPdfToMarkdown && (
        <Modal.Backdrop
          isOpen={previewItem !== null}
          onOpenChange={() => setPreviewItem(null)}
        >
          <Modal.Container placement="center">
            <Modal.Dialog className="sm:max-w-[720px] w-[calc(100%-2rem)] max-h-[80vh] bg-overlay border border-white/[0.08] shadow-2xl flex flex-col">
              <Modal.CloseTrigger />
              <Modal.Header>
                <Modal.Icon className={`${color.bg500_10} ${color.text400}`}>
                  <FileText className="size-5" />
                </Modal.Icon>
                <Modal.Heading className="text-zinc-100 truncate">
                  {previewItem?.outputName ?? t("preview")}
                </Modal.Heading>
              </Modal.Header>
              <Modal.Body className="overflow-hidden flex-1 min-h-0">
                <textarea
                  readOnly
                  value={previewItem?.markdown ?? ""}
                  className="w-full h-full min-h-[320px] bg-zinc-950/60 border border-white/[0.06] rounded-lg p-4 text-sm text-zinc-200 font-mono resize-none focus:outline-none overflow-auto"
                />
              </Modal.Body>
              <Modal.Footer className="flex gap-2">
                <ToolButton
                  variant="cancel"
                  onPress={() => setPreviewItem(null)}
                  slot="close"
                >
                  {t("close")}
                </ToolButton>
                {previewItem && (
                  <ToolButton
                    variant="primary"
                    accentColor={accentColor}
                    onPress={() => {
                      downloadFile(previewItem)
                      setPreviewItem(null)
                    }}
                  >
                    <Download className="w-4 h-4" />
                    {t("download")}
                  </ToolButton>
                )}
              </Modal.Footer>
            </Modal.Dialog>
          </Modal.Container>
        </Modal.Backdrop>
      )}

      {/* Clear All Confirmation Modal */}
      <Modal.Backdrop
        isOpen={showClearAllModal}
        onOpenChange={setShowClearAllModal}
      >
        <Modal.Container placement="center">
          <Modal.Dialog className="sm:max-w-[400px] bg-overlay border border-white/[0.08] shadow-2xl">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Icon className="bg-rose-500/10 text-rose-400">
                <AlertCircle className="size-5" />
              </Modal.Icon>
              <Modal.Heading className="text-zinc-100">
                {t("clearAllModalTitle")}
              </Modal.Heading>
            </Modal.Header>
            <Modal.Body>
              <p className="text-sm text-zinc-400">
                {t("clearAllModalDescription")}
              </p>
            </Modal.Body>
            <Modal.Footer className="flex gap-2">
              <ToolButton
                variant="cancel"
                onPress={() => setShowClearAllModal(false)}
                slot="close"
              >
                {t("cancel")}
              </ToolButton>
              <ToolButton
                variant="confirmDanger"
                onPress={handleClearAllConfirm}
              >
                {t("confirmClear")}
              </ToolButton>
            </Modal.Footer>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </div>
  )
}
